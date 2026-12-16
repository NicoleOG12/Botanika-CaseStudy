/**
 * Módulo de Animações
 * Controla Revelação ao Rolar, Rotator do Hero, Citação Palavra-por-Palavra e Contadores Numéricos.
 */

export function initAnimations({ reduceMotion = false } = {}) {
  initScrollReveal(reduceMotion);
  initHeroRotator(reduceMotion);
  initQuoteReveal(reduceMotion);
  initCounters(reduceMotion);
}

function initScrollReveal(reduceMotion) {
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }
}

function initHeroRotator(reduceMotion) {
  const rotator = document.querySelector('#heroRotator');
  if (!rotator || reduceMotion) return;

  const words = Array.from(rotator.querySelectorAll('.rot-word'));
  if (words.length === 0) return;

  let wordIndex = 0;
  setInterval(() => {
    words[wordIndex].classList.remove('is-on');
    wordIndex = (wordIndex + 1) % words.length;
    words[wordIndex].classList.add('is-on');
  }, 2200);
}

function initQuoteReveal(reduceMotion) {
  const quoteParagraph = document.querySelector('#quoteReveal p');
  if (!quoteParagraph || reduceMotion || !('IntersectionObserver' in window)) return;

  const rawText = quoteParagraph.textContent;
  quoteParagraph.textContent = '';

  const words = rawText.split(' ').map((word, index, arr) => {
    const span = document.createElement('span');
    span.className = 'w';
    span.setAttribute('aria-hidden', 'true');
    span.textContent = word + (index < arr.length - 1 ? ' ' : '');
    quoteParagraph.appendChild(span);
    return span;
  });

  function updateQuoteProgress() {
    const rect = quoteParagraph.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    let progress = (viewportHeight * 0.85 - rect.top) / (viewportHeight * 0.55 + rect.height * 0.4);
    progress = Math.max(0, Math.min(1, progress));
    const activeCount = Math.round(progress * words.length);

    words.forEach((span, index) => {
      span.classList.toggle('on', index < activeCount);
    });
  }

  window.addEventListener('scroll', updateQuoteProgress, { passive: true });
  window.addEventListener('resize', updateQuoteProgress);
  updateQuoteProgress();
}

function initCounters(reduceMotion) {
  const counterElements = Array.from(document.querySelectorAll('[data-count]'));

  function animateCounter(el) {
    const targetValue = parseInt(el.dataset.count, 10);
    if (reduceMotion || isNaN(targetValue)) {
      el.textContent = targetValue;
      return;
    }

    let startTime = null;
    const duration = 1100;

    function step(timestamp) {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min(1, (timestamp - startTime) / duration);
      // Easing cúbico out
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(targetValue * easeProgress);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    el.textContent = '0';
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });

    counterElements.forEach(el => counterObserver.observe(el));
  } else {
    counterElements.forEach(el => {
      el.textContent = el.dataset.count;
    });
  }
}
