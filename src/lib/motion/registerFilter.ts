/**
 * Instant, non-bouncy chapter filter for the 15-project register.
 */
export function initRegisterFilter(): void {
  const root = document.querySelector<HTMLElement>('[data-register-root]');
  if (!root) return;

  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-chapter]'));
  const rows = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-register-row]'));
  const countEl = root.querySelector<HTMLElement>('[data-register-visible-count]');

  if (buttons.length === 0 || rows.length === 0) return;

  const applyFilter = (chapter: string): void => {
    let visibleCount = 0;
    let firstVisibleRow: HTMLAnchorElement | null = null;

    rows.forEach((row) => {
      const rowChapter = row.dataset.chapter ?? '';
      const matches = chapter === 'all' || rowChapter === chapter;
      row.hidden = !matches;
      if (matches) {
        visibleCount += 1;
        if (!firstVisibleRow) firstVisibleRow = row;
      }
    });

    buttons.forEach((btn) => {
      const isSelected = (btn.dataset.filterChapter ?? 'all') === chapter;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    if (countEl) {
      countEl.textContent = `${String(visibleCount).padStart(2, '0')} shown`;
    }

    // Notify docked Instrument Plate if active row was hidden
    if (firstVisibleRow) {
      const activeRow = rows.find((r) => !r.hidden && r.classList.contains('is-active'));
      if (!activeRow) {
        root.dispatchEvent(
          new CustomEvent('register:preview', {
            bubbles: true,
            detail: { slug: (firstVisibleRow as HTMLAnchorElement).dataset.slug },
          })
        );
      }
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filterChapter ?? 'all');
    });
  });
}
