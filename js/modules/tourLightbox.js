/**
 * Módulo de Tour e Lightbox
 * Gerencia a alternância de telas no mockup e o modal de ampliação (Lightbox) com acessibilidade.
 */

export function initTourAndLightbox() {
  const tour = document.querySelector('[data-tour]');
  const tourImgs = tour ? Array.from(tour.querySelectorAll('.phone-tour img')) : [];
  const tourTabs = tour ? Array.from(tour.querySelectorAll('[role="tab"]')) : [];

  function showScreen(screenKey) {
    tourImgs.forEach(img => {
      img.classList.toggle('on', img.dataset.for === screenKey);
    });
  }

  if (tour) {
    tour.addEventListener('tabchange', (e) => {
      showScreen(e.detail.dataset.screen);
    });
  }

  // Lightbox Modal
  const lightbox = document.querySelector('#lightbox');
  const lbImg = document.querySelector('#lbImg');
  const lbCap = document.querySelector('#lbCap');
  const lbCloseBtn = document.querySelector('#lbClose');
  const lbPrevBtn = document.querySelector('#lbPrev');
  const lbNextBtn = document.querySelector('#lbNext');
  const phoneBtn = document.querySelector('#tourPhone');

  let activeIndex = 0;
  let returnFocusElement = null;

  function showLightboxIndex(index) {
    if (tourImgs.length === 0) return;
    activeIndex = (index + tourImgs.length) % tourImgs.length;
    const currentImg = tourImgs[activeIndex];
    
    lbImg.src = currentImg.currentSrc || currentImg.src;
    lbImg.alt = currentImg.alt;
    lbCap.textContent = currentImg.alt;
  }

  function openLightbox() {
    if (!lightbox) return;
    const currentActiveIndex = tourImgs.findIndex(img => img.classList.contains('on'));
    returnFocusElement = document.activeElement;
    
    showLightboxIndex(currentActiveIndex < 0 ? 0 : currentActiveIndex);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lbCloseBtn) lbCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (returnFocusElement) returnFocusElement.focus();
  }

  function stepLightbox(direction) {
    showLightboxIndex(activeIndex + direction);
    if (tour && tour.selectTab && tourTabs[activeIndex]) {
      tour.selectTab(tourTabs[activeIndex], false);
    }
  }

  if (phoneBtn && lightbox) {
    phoneBtn.addEventListener('click', openLightbox);
    if (lbCloseBtn) lbCloseBtn.addEventListener('click', closeLightbox);
    if (lbPrevBtn) lbPrevBtn.addEventListener('click', () => stepLightbox(-1));
    if (lbNextBtn) lbNextBtn.addEventListener('click', () => stepLightbox(1));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Teclado global para o Lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      stepLightbox(-1);
    } else if (e.key === 'ArrowRight') {
      stepLightbox(1);
    }
  });
}
