/**
 * Módulo de Steppers (Passo a Passo de Fluxos)
 * Gerencia a navegação entre etapas, estados ativos e botões de avanço/recuo.
 */

export function initSteppers(rootElement = document) {
  const steppers = rootElement.querySelectorAll('[data-stepper]');

  steppers.forEach(stepper => {
    const items = Array.from(stepper.querySelectorAll('.steps > li'));
    const countDisplay = stepper.querySelector('.step-count');
    const prevBtn = stepper.querySelector('[data-step="prev"]');
    const nextBtn = stepper.querySelector('[data-step="next"]');
    let currentIndex = 0;

    function goToStep(index) {
      currentIndex = Math.max(0, Math.min(items.length - 1, index));

      items.forEach((item, i) => {
        item.classList.toggle('active', i === currentIndex);
        item.classList.toggle('done', i < currentIndex);
        
        const btn = item.querySelector('.step-btn');
        if (btn) {
          btn.setAttribute('aria-expanded', i === currentIndex ? 'true' : 'false');
        }
      });

      if (countDisplay) {
        countDisplay.textContent = `Etapa ${currentIndex + 1} de ${items.length}`;
      }
      if (prevBtn) {
        prevBtn.disabled = currentIndex === 0;
      }
      if (nextBtn) {
        nextBtn.disabled = currentIndex === items.length - 1;
      }
    }

    items.forEach((item, i) => {
      const btn = item.querySelector('.step-btn');
      if (btn) {
        btn.addEventListener('click', () => goToStep(i));
      }
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => goToStep(currentIndex - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => goToStep(currentIndex + 1));
    }

    goToStep(0);
  });
}
