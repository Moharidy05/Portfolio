/**
 * Highlights the active section anchor in the case-study MarginRail.
 */
export function initTocSpy(): void {
  const rail = document.querySelector<HTMLElement>('[data-margin-rail]');
  if (!rail || !('IntersectionObserver' in window)) return;

  const links = Array.from(rail.querySelectorAll<HTMLAnchorElement>('[data-rail-link]'));
  if (links.length === 0) return;

  const sectionMap = new Map<Element, HTMLAnchorElement>();
  links.forEach((link) => {
    const id = (link.getAttribute('href') ?? '').replace(/^#/, '');
    const target = id ? document.getElementById(id) : null;
    if (target) sectionMap.set(target, link);
  });

  if (sectionMap.size === 0) return;

  const setActive = (activeLink: HTMLAnchorElement): void => {
    links.forEach((l) => l.classList.remove('is-active'));
    activeLink.classList.add('is-active');
  };

  setActive(links[0]);

  const observer = new IntersectionObserver(
    (entries) => {
      const intersecting = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (intersecting.length === 0) return;
      const link = sectionMap.get(intersecting[0].target);
      if (link) setActive(link);
    },
    { rootMargin: '-15% 0px -65% 0px', threshold: 0 }
  );

  sectionMap.forEach((_link, el) => observer.observe(el));
}
