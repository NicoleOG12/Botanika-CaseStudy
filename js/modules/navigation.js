/**
 * Módulo de Navegação
 * Gerencia Scroll Spy, Barra de Progresso de Leitura, Header Fixo, Botão de Topo e Drawer Modal.
 */

export function initNavigation({ reduceMotion = false } = {}) {
  const progressFill = document.querySelector('#readingProgressFill');
  const header = document.querySelector('.site-header');
  const topBtn = document.querySelector('#scrollTopBtn');
  const chapters = Array.from(document.querySelectorAll('main section[id]'));
  const railLinks = Array.from(document.querySelectorAll('#chapterRail a'));
  const drawerLinks = Array.from(document.querySelectorAll('.drawer-nav-link'));
  const headerChapter = document.querySelector('#headerChapter');
  
  let currentChapter = null;
  let isTicking = false;

  function setActiveChapter(id, title) {
    railLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.target === id);
    });
    drawerLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
    if (headerChapter) {
      headerChapter.textContent = title || 'Estudo de caso';
    }
  }

  function updateChapter() {
    const triggerLine = window.innerHeight * 0.45;
    for (const chapter of chapters) {
      const rect = chapter.getBoundingClientRect();
      if (rect.top <= triggerLine && rect.bottom > triggerLine) {
        if (chapter.id !== currentChapter) {
          currentChapter = chapter.id;
          setActiveChapter(currentChapter, chapter.dataset.title);
        }
        return;
      }
    }
  }

  function handleScroll() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const progressPercent = maxScroll > 0 ? (doc.scrollTop / maxScroll) * 100 : 0;

    if (progressFill) {
      progressFill.style.width = `${progressPercent}%`;
    }
    if (header) {
      header.classList.toggle('scrolled', doc.scrollTop > 10);
    }
    if (topBtn) {
      topBtn.classList.toggle('visible', doc.scrollTop > 700);
    }

    isTicking = false;
  }

  window.addEventListener('scroll', () => {
    updateChapter();
    if (!isTicking) {
      isTicking = true;
      requestAnimationFrame(handleScroll);
    }
  }, { passive: true });

  window.addEventListener('resize', updateChapter);
  window.addEventListener('load', updateChapter);
  handleScroll();

  if (topBtn) {
    topBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? 'auto' : 'smooth'
      });
    });
  }

  // Drawer de Navegação
  initDrawer();
}

function initDrawer() {
  const drawer = document.querySelector('#drawerBackdrop');
  const openBtn = document.querySelector('#openIndexBtn');
  const closeBtn = document.querySelector('#closeDrawerBtn');
  let lastFocusedElement = null;

  function openDrawer() {
    lastFocusedElement = document.activeElement;
    drawer.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    document.body.style.overflow = '';
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  if (drawer && openBtn) {
    openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) closeDrawer();
    });
    
    drawer.querySelectorAll('.drawer-nav-link').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });
  }

  // Tecla Escape para fechar drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('active')) {
      closeDrawer();
    }
  });
}
