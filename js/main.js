/**
 * ==========================================================================
 * BOTANIKA CASE STUDY - ENTRYPOINT PRINCIPAL
 * Arquitetura Modular ES6: Todas as funcionalidades desacopladas em módulos.
 * Acessível, com progressive enhancement e suporte a prefers-reduced-motion.
 * ==========================================================================
 */

import { initNavigation } from './modules/navigation.js';
import { initAnimations } from './modules/animations.js';
import { initTabs } from './modules/tabs.js';
import { initSteppers } from './modules/stepper.js';
import { initSwatches } from './modules/swatches.js';
import { initFigmaLoader } from './modules/figmaLoader.js';
import { initTourAndLightbox } from './modules/tourLightbox.js';
import { initGardenLevel } from './modules/gardenLevel.js';

document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Inicialização de todos os módulos da aplicação
  initNavigation({ reduceMotion });
  initAnimations({ reduceMotion });
  initTabs();
  initSteppers();
  initSwatches();
  initFigmaLoader();
  initTourAndLightbox();
  initGardenLevel();
});
