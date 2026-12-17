import { prefersReducedMotion } from '@/lib/motion';
import { getSchematic, strokeToSvgPath } from './schematics';
import type { InstrumentSceneController } from './instrumentScene';

function updatePlateDom(plateEl: HTMLElement, slug: string): void {
  const schematic = getSchematic(slug);
  plateEl.dataset.activeSlug = slug;

  const codeEl = plateEl.querySelector<HTMLElement>('[data-plate-code]');
  const nameEl = plateEl.querySelector<HTMLElement>('[data-plate-name]');
  const captionEl = plateEl.querySelector<HTMLElement>('[data-plate-caption]');
  const svgEl = plateEl.querySelector<SVGSVGElement>('[data-schematic-svg]');

  if (codeEl) codeEl.textContent = schematic.code;
  if (nameEl) nameEl.textContent = schematic.label;
  if (captionEl) captionEl.textContent = schematic.caption;

  if (svgEl) {
    svgEl.setAttribute('aria-label', schematic.label);
    svgEl.replaceChildren(
      ...schematic.strokes.map((stroke) => {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', strokeToSvgPath(stroke.points));
        path.setAttribute('data-role', stroke.role);
        path.setAttribute('stroke-width', '1.35');
        path.setAttribute('stroke-linecap', 'square');
        path.setAttribute('stroke-linejoin', 'miter');
        path.setAttribute('vector-effect', 'non-scaling-stroke');
        return path;
      })
    );
  }

  plateEl.querySelectorAll<HTMLButtonElement>('[data-plate-tab]').forEach((tab) => {
    const active = tab.dataset.plateTab === slug;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function canUseWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  if (prefersReducedMotion()) return false;
  if (window.innerWidth < 768) return false;
  try {
    const testCanvas = document.createElement('canvas');
    return Boolean(testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export function initInstrumentPlates(): void {
  const heroPlate = document.querySelector<HTMLElement>('[data-instrument-plate="hero"]');
  const registerPlate = document.querySelector<HTMLElement>('[data-instrument-plate="register"]');
  const detailPlate = document.querySelector<HTMLElement>('[data-instrument-plate="detail"]');

  const primaryPlate = heroPlate ?? detailPlate ?? registerPlate;
  if (!primaryPlate) return;

  let scene: InstrumentSceneController | null = null;
  let activeSlot: HTMLElement = primaryPlate;

  const setModeBadges = (modeText: string): void => {
    document.querySelectorAll<HTMLElement>('[data-plate-mode]').forEach((el) => {
      el.textContent = modeText;
    });
  };

  const selectSchematicOnPlate = (plate: HTMLElement, slug: string, immediate = false): void => {
    updatePlateDom(plate, slug);
    if (scene) {
      if (activeSlot !== plate) {
        activeSlot = plate;
        scene.mountTo(plate);
      }
      scene.setSchematic(slug, immediate);
    }
  };

  // Wire Hero Flagship switcher tabs
  if (heroPlate) {
    heroPlate.querySelectorAll<HTMLButtonElement>('[data-plate-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const slug = tab.dataset.plateTab;
        if (slug) selectSchematicOnPlate(heroPlate, slug);
      });
    });
  }

  // Wire Project Register row hover / focus -> Register docked plate
  const registerRoot = document.querySelector<HTMLElement>('[data-register-root]');
  if (registerRoot && registerPlate) {
    const rows = Array.from(registerRoot.querySelectorAll<HTMLAnchorElement>('[data-register-row]'));

    const activateRow = (row: HTMLAnchorElement): void => {
      const slug = row.dataset.slug;
      if (!slug) return;
      rows.forEach((r) => r.classList.remove('is-active'));
      row.classList.add('is-active');
      selectSchematicOnPlate(registerPlate, slug);
    };

    rows.forEach((row) => {
      row.addEventListener('mouseenter', () => activateRow(row));
      row.addEventListener('focus', () => activateRow(row));
    });

    registerRoot.addEventListener('register:preview', (event: Event) => {
      const custom = event as CustomEvent<{ slug?: string }>;
      const slug = custom.detail?.slug;
      if (!slug) return;
      const targetRow = rows.find((r) => r.dataset.slug === slug);
      if (targetRow) activateRow(targetRow);
    });
  }

  // Dock the single WebGL context to whichever plate is primarily in view on Home
  if (heroPlate && registerPlate && 'IntersectionObserver' in window) {
    const dockObserver = new IntersectionObserver(
      (entries) => {
        if (!scene) return;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const plate = entry.target as HTMLElement;
          if (activeSlot !== plate) {
            activeSlot = plate;
            scene.mountTo(plate);
            scene.setSchematic(plate.dataset.activeSlug ?? 'gridsentry-ai', true);
          }
        }
      },
      { threshold: 0.35 }
    );
    dockObserver.observe(heroPlate);
    dockObserver.observe(registerPlate);
  }

  // Fallback immediately if reduced motion, mobile, or WebGL unavailable
  if (!canUseWebGL()) {
    setModeBadges('2D / SVG');
    return;
  }

  // Lazy-load Three.js asynchronously so it never blocks initial text paint
  const loadScene = (): void => {
    import('./instrumentScene')
      .then(({ createInstrumentScene }) => {
        const initialSlug = activeSlot.dataset.activeSlug ?? 'gridsentry-ai';
        scene = createInstrumentScene(initialSlug);
        if (!scene) {
          setModeBadges('2D / SVG');
          return;
        }
        setModeBadges('WEBGL / ORTHO');
        scene.mountTo(activeSlot);
      })
      .catch(() => {
        setModeBadges('2D / SVG');
      });
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(loadScene, { timeout: 600 });
  } else {
    setTimeout(loadScene, 120);
  }
}
