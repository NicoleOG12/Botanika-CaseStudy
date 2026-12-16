/**
 * Módulo de Swatches de Cores
 * Permite copiar o código HEX das cores do Design System para a área de transferência.
 */

import { showToast } from './toast.js';

export function initSwatches(rootElement = document) {
  const swatches = rootElement.querySelectorAll('.swatch');

  swatches.forEach(button => {
    button.addEventListener('click', () => {
      const hex = button.dataset.hex;
      if (!hex) return;

      const notifySuccess = () => showToast(`${hex} copiado`);

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hex).then(notifySuccess, () => showToast(hex));
      } else {
        showToast(hex);
      }
    });
  });
}
