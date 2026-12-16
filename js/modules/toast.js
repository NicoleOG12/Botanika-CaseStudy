/**
 * Módulo de Notificações Toast
 * Exibe avisos temporários flutuantes com acessibilidade e controle de temporizador.
 */

const toastEl = document.querySelector('#toast');
let toastTimer = null;

export function showToast(message, duration = 1800) {
  if (!toastEl) return;
  
  toastEl.textContent = message;
  toastEl.classList.add('show');
  
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, duration);
}
