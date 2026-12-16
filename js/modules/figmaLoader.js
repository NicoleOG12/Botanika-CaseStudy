/**
 * Módulo de Carregamento do Figma
 * Carrega o iframe pesado do Figma sob demanda para otimizar a performance inicial da página.
 */

export function initFigmaLoader() {
  const figmaBtn = document.querySelector('#figmaLoad');
  const figmaStage = document.querySelector('#figmaStage');

  if (figmaBtn && figmaStage) {
    figmaBtn.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = figmaStage.dataset.src;
      iframe.title = 'Protótipo interativo do botâniKa no Figma';
      iframe.allowFullscreen = true;
      figmaStage.replaceChildren(iframe);
    });
  }
}
