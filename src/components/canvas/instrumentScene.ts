import {
  BufferAttribute,
  BufferGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  OrthographicCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
} from 'three';
import {
  DAMP,
  MAX_TILT_RAD,
  PULSE_FPS,
  SWAP_CUT_MS,
  SWAP_DRAW_MS,
  prefersReducedMotion,
  stepDamp,
  easeSwift,
} from '@/lib/motion';
import { getSchematic, type StrokeRole } from './schematics';

const MAX_VERTICES_PER_ROLE = 640; // Total pool = 1,920 vertices <= 2,000 budget
const ROLE_HEX: Record<StrokeRole, number> = {
  ink: 0x17191e,
  muted: 0x5b5f69,
  accent: 0xb4450f,
};

interface RolePool {
  role: StrokeRole;
  array: Float32Array;
  attr: BufferAttribute;
  geometry: BufferGeometry;
  material: LineBasicMaterial;
  lines: LineSegments;
  totalVertices: number;
  strokeBreaks: number[];
}

export interface InstrumentSceneController {
  mountTo(plateEl: HTMLElement): void;
  setSchematic(slug: string, immediate?: boolean): void;
  destroy(): void;
}

function toWorldX(x: number): number {
  return (x - 50) * 0.02;
}

function toWorldY(y: number): number {
  return -(y - 30) * 0.02;
}

export function createInstrumentScene(initialSlug: string): InstrumentSceneController | null {
  if (typeof window === 'undefined') return null;

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
  } catch {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const canvas = renderer.domElement;
  const scene = new Scene();
  const camera = new OrthographicCamera(-1.12, 1.12, 0.67, -0.67, 0.1, 10);
  camera.position.set(0, 0, 3);

  const group = new Group();
  scene.add(group);

  // Pre-allocated pooled buffers per role (zero per-frame allocations)
  const pools: Record<StrokeRole, RolePool> = {
    muted: createPool('muted'),
    ink: createPool('ink'),
    accent: createPool('accent'),
  };

  function createPool(role: StrokeRole): RolePool {
    const array = new Float32Array(MAX_VERTICES_PER_ROLE * 3);
    const attr = new BufferAttribute(array, 3);
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', attr);
    geometry.setDrawRange(0, 0);
    const material = new LineBasicMaterial({ color: ROLE_HEX[role] });
    const lines = new LineSegments(geometry, material);
    group.add(lines);
    return {
      role,
      array,
      attr,
      geometry,
      material,
      lines,
      totalVertices: 0,
      strokeBreaks: [],
    };
  }

  // Single pre-allocated pulse dot traveling along the primary accent path
  const pulseArray = new Float32Array(3);
  const pulseAttr = new BufferAttribute(pulseArray, 3);
  const pulseGeo = new BufferGeometry();
  pulseGeo.setAttribute('position', pulseAttr);
  pulseGeo.setDrawRange(0, 1);
  const pulseMat = new PointsMaterial({
    color: ROLE_HEX.accent,
    size: 5.5,
    sizeAttenuation: false,
  });
  const pulsePoint = new Points(pulseGeo, pulseMat);
  group.add(pulsePoint);

  // Pre-allocated path coordinates for idle pulse
  const pulsePath: Array<[number, number]> = [];
  let pulseProgress = 0;

  let currentPlateEl: HTMLElement | null = null;
  let currentWebglLayer: HTMLElement | null = null;
  let currentViewportEl: HTMLElement | null = null;

  let isVisible = true;
  let isTabActive = !document.hidden;
  let isContextLost = false;
  let destroyed = false;

  // Tilt state
  let targetRX = 0;
  let targetRY = 0;
  let tiltActive = false;

  // Swap animation state
  let swapPhase: 'idle' | 'cutting' | 'drawing' = 'idle';
  let swapStartMs = 0;
  let pendingSlug = initialSlug;
  let activeSlug = '';

  // Demand scheduler state
  let rafId = 0;
  let lastFrameMs = 0;
  let lastPulseDrawMs = 0;
  let resizeObserver: ResizeObserver | null = null;
  let intersectionObserver: IntersectionObserver | null = null;

  function loadSchematicIntoPools(slug: string): void {
    const schematic = getSchematic(slug);
    activeSlug = slug;
    pulsePath.length = 0;

    (['muted', 'ink', 'accent'] as StrokeRole[]).forEach((role) => {
      const pool = pools[role];
      pool.totalVertices = 0;
      pool.strokeBreaks = [];
    });

    for (const stroke of schematic.strokes) {
      const pool = pools[stroke.role];
      const pts = stroke.points;
      if (pts.length < 2) continue;

      if (stroke.role === 'accent' && pulsePath.length === 0) {
        for (const p of pts) pulsePath.push(p);
      }

      for (let i = 0; i < pts.length - 1; i++) {
        if (pool.totalVertices + 2 > MAX_VERTICES_PER_ROLE) break;
        const base = pool.totalVertices * 3;
        pool.array[base] = toWorldX(pts[i][0]);
        pool.array[base + 1] = toWorldY(pts[i][1]);
        pool.array[base + 2] = 0;
        pool.array[base + 3] = toWorldX(pts[i + 1][0]);
        pool.array[base + 4] = toWorldY(pts[i + 1][1]);
        pool.array[base + 5] = 0;
        pool.totalVertices += 2;
      }
      pool.strokeBreaks.push(pool.totalVertices);
    }

    // Fallback pulse path if schematic has no accent line
    if (pulsePath.length === 0 && schematic.strokes.length > 0) {
      for (const p of schematic.strokes[0].points) pulsePath.push(p);
    }

    (['muted', 'ink', 'accent'] as StrokeRole[]).forEach((role) => {
      const pool = pools[role];
      pool.attr.needsUpdate = true;
    });

    if (pulsePath.length > 0) {
      pulseArray[0] = toWorldX(pulsePath[0][0]);
      pulseArray[1] = toWorldY(pulsePath[0][1]);
      pulseArray[2] = 0.01;
      pulseAttr.needsUpdate = true;
      pulsePoint.visible = true;
    } else {
      pulsePoint.visible = false;
    }
  }

  function applyFullDrawRange(): void {
    (['muted', 'ink', 'accent'] as StrokeRole[]).forEach((role) => {
      pools[role].geometry.setDrawRange(0, pools[role].totalVertices);
    });
  }

  function resizeToHost(): void {
    if (!currentViewportEl || isContextLost) return;
    const width = currentViewportEl.clientWidth;
    const height = currentViewportEl.clientHeight;
    if (width <= 0 || height <= 0) return;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);

    const aspect = width / height;
    const halfH = 0.68;
    const halfW = halfH * aspect;
    camera.left = -halfW;
    camera.right = halfW;
    camera.top = halfH;
    camera.bottom = -halfH;
    camera.updateProjectionMatrix();
    renderFrame();
  }

  function renderFrame(): void {
    if (isContextLost || destroyed) return;
    renderer.render(scene, camera);
  }

  function updatePulse(dt: number): void {
    if (pulsePath.length < 2) return;
    pulseProgress = (pulseProgress + dt * 0.28) % 1;
    const totalSegments = pulsePath.length - 1;
    const scaled = pulseProgress * totalSegments;
    const segIdx = Math.min(Math.floor(scaled), totalSegments - 1);
    const localT = scaled - segIdx;
    const a = pulsePath[segIdx];
    const b = pulsePath[segIdx + 1];
    pulseArray[0] = toWorldX(a[0] + (b[0] - a[0]) * localT);
    pulseArray[1] = toWorldY(a[1] + (b[1] - a[1]) * localT);
    pulseArray[2] = 0.01;
    pulseAttr.needsUpdate = true;
  }

  function scheduleLoop(): void {
    if (rafId !== 0 || destroyed || isContextLost || !isVisible || !isTabActive) return;
    lastFrameMs = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function stopLoop(): void {
    if (rafId !== 0) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function tick(now: number): void {
    rafId = 0;
    if (destroyed || isContextLost || !isVisible || !isTabActive) return;

    const dt = Math.min((now - lastFrameMs) / 1000, 0.05);
    lastFrameMs = now;

    const reduced = prefersReducedMotion();
    let needsRender = false;
    let keepRunning = false;

    // 1) Schematic swap drawRange animation (cut <=100ms, draw <=260ms)
    if (swapPhase === 'cutting') {
      const elapsed = now - swapStartMs;
      const t = Math.min(elapsed / SWAP_CUT_MS, 1);
      const remainingFactor = 1 - easeSwift(t);
      (['muted', 'ink', 'accent'] as StrokeRole[]).forEach((role) => {
        const count = Math.floor(pools[role].totalVertices * remainingFactor);
        pools[role].geometry.setDrawRange(0, count - (count % 2));
      });
      needsRender = true;
      if (t >= 1) {
        loadSchematicIntoPools(pendingSlug);
        swapPhase = 'drawing';
        swapStartMs = now;
      }
      keepRunning = true;
    } else if (swapPhase === 'drawing') {
      const elapsed = now - swapStartMs;
      const t = Math.min(elapsed / SWAP_DRAW_MS, 1);
      const eased = easeSwift(t);
      (['muted', 'ink', 'accent'] as StrokeRole[]).forEach((role) => {
        const pool = pools[role];
        const count = Math.floor(pool.totalVertices * eased);
        pool.geometry.setDrawRange(0, count - (count % 2));
      });
      needsRender = true;
      if (t >= 1) {
        applyFullDrawRange();
        swapPhase = 'idle';
      } else {
        keepRunning = true;
      }
    }

    // 2) Critically damped pointer tilt (stops rAF after settle)
    if (!reduced && tiltActive) {
      group.rotation.x = stepDamp(group.rotation.x, targetRX, dt, DAMP);
      group.rotation.y = stepDamp(group.rotation.y, targetRY, dt, DAMP);
      needsRender = true;

      if (
        Math.abs(group.rotation.x - targetRX) < 0.0005 &&
        Math.abs(group.rotation.y - targetRY) < 0.0005
      ) {
        group.rotation.x = targetRX;
        group.rotation.y = targetRY;
        tiltActive = false;
      } else {
        keepRunning = true;
      }
    }

    // 3) Idle pulse capped at 30fps while visible + motion allowed
    if (!reduced && pulsePath.length >= 2) {
      const pulseInterval = 1000 / PULSE_FPS;
      if (now - lastPulseDrawMs >= pulseInterval) {
        const pulseDt = lastPulseDrawMs === 0 ? 1 / PULSE_FPS : (now - lastPulseDrawMs) / 1000;
        lastPulseDrawMs = now;
        updatePulse(Math.min(pulseDt, 0.1));
        needsRender = true;
      }
      keepRunning = true;
    }

    if (needsRender) {
      renderFrame();
    }

    if (keepRunning) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function onPointerMove(e: PointerEvent): void {
    if (!currentViewportEl || prefersReducedMotion()) return;
    const rect = currentViewportEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetRY = Math.max(-1, Math.min(1, nx)) * MAX_TILT_RAD;
    targetRX = Math.max(-1, Math.min(1, ny)) * MAX_TILT_RAD;
    tiltActive = true;
    scheduleLoop();
  }

  function onPointerLeave(): void {
    targetRX = 0;
    targetRY = 0;
    tiltActive = true;
    scheduleLoop();
  }

  function onVisibilityChange(): void {
    isTabActive = !document.hidden;
    if (!isTabActive) {
      stopLoop();
    } else if (isVisible) {
      scheduleLoop();
    }
  }

  function onContextLost(e: Event): void {
    e.preventDefault();
    isContextLost = true;
    stopLoop();
    if (currentPlateEl) {
      currentPlateEl.classList.remove('has-webgl');
    }
  }

  function onContextRestored(): void {
    isContextLost = false;
    if (currentPlateEl) {
      currentPlateEl.classList.add('has-webgl');
    }
    resizeToHost();
    scheduleLoop();
  }

  canvas.addEventListener('webglcontextlost', onContextLost, false);
  canvas.addEventListener('webglcontextrestored', onContextRestored, false);
  document.addEventListener('visibilitychange', onVisibilityChange);

  loadSchematicIntoPools(initialSlug);
  applyFullDrawRange();

  return {
    mountTo(plateEl: HTMLElement): void {
      if (destroyed || isContextLost) return;
      if (currentPlateEl === plateEl) return;

      // Detach previous listeners/observers cleanly
      if (currentPlateEl) {
        currentPlateEl.classList.remove('has-webgl');
      }
      if (currentViewportEl) {
        currentViewportEl.removeEventListener('pointermove', onPointerMove);
        currentViewportEl.removeEventListener('pointerleave', onPointerLeave);
      }
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();

      currentPlateEl = plateEl;
      currentWebglLayer = plateEl.querySelector<HTMLElement>('[data-plate-webgl-layer]');
      currentViewportEl = plateEl.querySelector<HTMLElement>('[data-plate-viewport]');

      if (!currentWebglLayer || !currentViewportEl) return;

      currentWebglLayer.appendChild(canvas);
      plateEl.classList.add('has-webgl');

      currentViewportEl.addEventListener('pointermove', onPointerMove, { passive: true });
      currentViewportEl.addEventListener('pointerleave', onPointerLeave, { passive: true });

      resizeObserver = new ResizeObserver(() => resizeToHost());
      resizeObserver.observe(currentViewportEl);

      if ('IntersectionObserver' in window) {
        intersectionObserver = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            isVisible = entry.isIntersecting;
            if (!isVisible) {
              stopLoop();
            } else if (isTabActive) {
              scheduleLoop();
            }
          },
          { threshold: 0.05 }
        );
        intersectionObserver.observe(plateEl);
      }

      resizeToHost();
      scheduleLoop();
    },

    setSchematic(slug: string, immediate = false): void {
      if (destroyed || isContextLost) return;
      if (slug === activeSlug && swapPhase === 'idle') return;
      pendingSlug = slug;

      if (immediate || prefersReducedMotion()) {
        swapPhase = 'idle';
        loadSchematicIntoPools(slug);
        applyFullDrawRange();
        renderFrame();
        return;
      }

      swapPhase = 'cutting';
      swapStartMs = performance.now();
      scheduleLoop();
    },

    destroy(): void {
      destroyed = true;
      stopLoop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      if (currentViewportEl) {
        currentViewportEl.removeEventListener('pointermove', onPointerMove);
        currentViewportEl.removeEventListener('pointerleave', onPointerLeave);
      }
      if (currentPlateEl) {
        currentPlateEl.classList.remove('has-webgl');
      }

      (['muted', 'ink', 'accent'] as StrokeRole[]).forEach((role) => {
        pools[role].geometry.dispose();
        pools[role].material.dispose();
      });
      pulseGeo.dispose();
      pulseMat.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
