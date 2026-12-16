/**
 * Módulo de Abas (WAI-ARIA Tabs)
 * Gerencia componentes de abas com acessibilidade total por teclado e eventos customizados.
 */

export function initTabs(rootElement = document) {
  const tabContainers = rootElement.querySelectorAll('[data-tabs]');

  tabContainers.forEach(container => {
    const tablist = container.querySelector('[role="tablist"]');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const isVertical = tablist.getAttribute('aria-orientation') === 'vertical';

    function select(tab, shouldFocus = false) {
      tabs.forEach(t => {
        const isSelected = t === tab;
        t.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        t.tabIndex = isSelected ? 0 : -1;

        const panelId = t.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);
        if (panel) {
          panel.hidden = !isSelected;
        }
      });

      if (shouldFocus) {
        tab.focus();
      }

      container.dispatchEvent(new CustomEvent('tabchange', { detail: tab }));
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(tab, false));

      tab.addEventListener('keydown', (e) => {
        let targetTab = null;
        const prevKey = isVertical ? 'ArrowUp' : 'ArrowLeft';
        const nextKey = isVertical ? 'ArrowDown' : 'ArrowRight';

        if (e.key === nextKey || (!isVertical && e.key === 'ArrowDown')) {
          targetTab = tabs[(index + 1) % tabs.length];
        } else if (e.key === prevKey || (!isVertical && e.key === 'ArrowUp')) {
          targetTab = tabs[(index - 1 + tabs.length) % tabs.length];
        } else if (e.key === 'Home') {
          targetTab = tabs[0];
        } else if (e.key === 'End') {
          targetTab = tabs[tabs.length - 1];
        }

        if (targetTab) {
          e.preventDefault();
          select(targetTab, true);
        }
      });
    });

    container.selectTab = select;
  });
}
