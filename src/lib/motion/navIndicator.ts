import { prefersReducedMotion } from './constants';

/**
 * Slides the 2px accent indicator bar beneath active/hovered header nav links.
 */
export function initNavIndicator(): void {
  const nav = document.querySelector<HTMLElement>('[data-nav-root]');
  const indicator = document.querySelector<HTMLElement>('[data-nav-indicator]');
  if (!nav || !indicator) return;

  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  if (links.length === 0) return;

  const positionTo = (el: HTMLElement | null): void => {
    if (!el) {
      indicator.classList.remove('is-visible');
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const linkRect = el.getBoundingClientRect();
    const x = linkRect.left - navRect.left;
    if (prefersReducedMotion()) {
      indicator.style.transitionDuration = '0.01ms';
    }
    indicator.style.width = `${linkRect.width}px`;
    indicator.style.transform = `translateX(${x}px)`;
    indicator.classList.add('is-visible');
  };

  let activeLink = links.find((l) => l.classList.contains('is-active')) ?? links[0];
  positionTo(activeLink);

  links.forEach((link) => {
    link.addEventListener('mouseenter', () => positionTo(link));
    link.addEventListener('focus', () => positionTo(link));
  });

  nav.addEventListener('mouseleave', () => positionTo(activeLink));
  nav.addEventListener('focusout', (e) => {
    const nextTarget = (e as FocusEvent).relatedTarget as Node | null;
    if (!nextTarget || !nav.contains(nextTarget)) {
      positionTo(activeLink);
    }
  });

  window.addEventListener(
    'resize',
    () => {
      activeLink = links.find((l) => l.classList.contains('is-active')) ?? activeLink;
      positionTo(activeLink);
    },
    { passive: true }
  );

  // Update active state on hash/scroll for home page sections
  const sectionLinks = links.filter((l) => {
    const href = l.getAttribute('href') ?? '';
    return href.includes('#');
  });

  if (sectionLinks.length > 0 && 'IntersectionObserver' in window) {
    const targetMap = new Map<Element, HTMLAnchorElement>();
    sectionLinks.forEach((link) => {
      const hash = (link.getAttribute('href') ?? '').split('#')[1];
      if (!hash) return;
      const section = document.getElementById(hash);
      if (section) targetMap.set(section, link);
    });

    if (targetMap.size > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length === 0) return;
          const nextLink = targetMap.get(visible[0].target);
          if (!nextLink) return;
          links.forEach((l) => l.classList.remove('is-active'));
          nextLink.classList.add('is-active');
          activeLink = nextLink;
          positionTo(activeLink);
        },
        { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25] }
      );
      targetMap.forEach((_link, section) => observer.observe(section));
    }
  }
}
