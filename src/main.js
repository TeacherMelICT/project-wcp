const FRAMES = [
  {
    title: 'Architecture & Light',
    caption: 'Spatial composition & daylight study',
    image: './images/hero-gala.jpg',
    alt: 'Monochrome architectural conservatory scene bathed in natural light',
  },
  {
    title: 'Stage & Atmosphere',
    caption: 'Evening production & lighting direction',
    image: './images/stage-lighting.jpg',
    alt: 'Monochrome gala ballroom stage and dramatic overhead lighting beams',
  },
  {
    title: 'Quiet Horizon',
    caption: 'Intimate destination framing',
    image: './images/coastal-pavilion.jpg',
    alt: 'Monochrome twilight pavilion overlooking calm water',
  },
];

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* -------------------------------------------------------------------------- */
/* 1. Sticky Curtain Depth, Dynamic Header Contrast & Scroll Progress         */
/* -------------------------------------------------------------------------- */
function initLayeredScroll() {
  const layers = Array.from(document.querySelectorAll('.scroll-layer'));
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const rail = document.getElementById('layer-rail');
  const railBtns = Array.from(document.querySelectorAll('.layer-rail-btn'));

  if (!layers.length) return;

  // Ensure a sticky layer never clips content on very short screens
  const syncStickySafety = () => {
    const vh = window.innerHeight;
    layers.forEach((layer, idx) => {
      if (idx === layers.length - 1) {
        layer.classList.remove('is-sticky-layer');
        return;
      }
      const fitsViewport = layer.scrollHeight <= vh + 24;
      layer.classList.toggle('is-sticky-layer', fitsViewport);
    });
  };

  let ticking = false;

  const updateLayers = () => {
    const scrollY = window.scrollY;
    const vh = window.innerHeight || 1;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const scrollRatio = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (progressBar) {
      progressBar.style.transform = `scaleX(${scrollRatio})`;
    }

    // Determine which layer currently occupies the top bar (active foreground layer)
    let activeIndex = 0;
    layers.forEach((layer, idx) => {
      const rect = layer.getBoundingClientRect();
      if (rect.top <= 96) {
        activeIndex = idx;
      }
    });

    const activeLayer = layers[activeIndex];
    const theme = activeLayer?.dataset.theme || 'light';

    if (header) {
      header.classList.toggle('theme-dark', theme === 'dark');
      header.classList.toggle('theme-light', theme !== 'dark');
    }

    if (progressBar) {
      progressBar.classList.toggle('bg-pure-white', theme === 'dark');
      progressBar.classList.toggle('bg-pure-black', theme !== 'dark');
    }

    if (rail) {
      rail.classList.toggle('text-pure-white', theme === 'dark');
      rail.classList.toggle('text-pure-black', theme !== 'dark');
    }

    railBtns.forEach((btn, idx) => {
      btn.setAttribute('aria-current', String(idx === activeIndex));
    });

    // Subtle depth recession as the next curtain glides up over the current layer
    if (!prefersReducedMotion()) {
      layers.forEach((layer, idx) => {
        const content = layer.querySelector('.layer-content');
        const veil = layer.querySelector('.layer-veil');
        const nextLayer = layers[idx + 1];
        if (!content || !nextLayer) return;

        const nextTop = nextLayer.getBoundingClientRect().top;
        // 0 when next layer is at bottom of viewport, 1 when it fully covers this layer
        const coverProgress = Math.min(1, Math.max(0, 1 - nextTop / vh));

        if (coverProgress > 0 && layer.classList.contains('is-sticky-layer')) {
          const scale = 1 - coverProgress * 0.045;
          const opacity = 1 - coverProgress * 0.35;
          content.style.transform = `scale(${scale.toFixed(4)})`;
          content.style.opacity = opacity.toFixed(3);
          if (veil) veil.style.opacity = (coverProgress * 0.16).toFixed(3);
        } else {
          content.style.transform = '';
          content.style.opacity = '';
          if (veil) veil.style.opacity = '0';
        }
      });
    }

    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateLayers);
      ticking = true;
    }
  };

  // Clickable rail & smooth anchor jumps to sticky layers
  const scrollToLayer = (targetId) => {
    const targetIdx = layers.findIndex((el) => el.id === targetId);
    if (targetIdx === -1) return;

    // Because sticky layers share viewport coordinates, compute exact document top
    let topOffset = 0;
    for (let i = 0; i < targetIdx; i += 1) {
      topOffset += layers[i].offsetHeight;
    }
    window.scrollTo({
      top: topOffset,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  railBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.target) scrollToLayer(btn.dataset.target);
    });
  });

  // Intercept internal #layer-* anchor clicks so sticky layers scroll accurately
  document.querySelectorAll('a[href^="#layer-"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href')?.slice(1);
      if (targetId && layers.some((l) => l.id === targetId)) {
        event.preventDefault();
        scrollToLayer(targetId);
      }
    });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    syncStickySafety();
    updateLayers();
  }, { passive: true });

  syncStickySafety();
  updateLayers();
}

/* -------------------------------------------------------------------------- */
/* 2. Smooth Scroll Reveal Observer                                           */
/* -------------------------------------------------------------------------- */
function initScrollReveals() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  elements.forEach((el) => observer.observe(el));
}

/* -------------------------------------------------------------------------- */
/* 3. Mobile Navigation Drawer                                                */
/* -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  const links = document.querySelectorAll('.drawer-link');
  if (!toggleBtn || !closeBtn || !drawer) return;

  const setOpen = (isOpen) => {
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (isOpen) closeBtn.focus();
    else toggleBtn.focus();
  };

  toggleBtn.addEventListener('click', () => setOpen(true));
  closeBtn.addEventListener('click', () => setOpen(false));
  drawer.addEventListener('click', (event) => {
    if (event.target === drawer) setOpen(false);
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

/* -------------------------------------------------------------------------- */
/* 4. Minimalist Monochrome Lightbox                                          */
/* -------------------------------------------------------------------------- */
function initLightbox() {
  const triggers = document.querySelectorAll('.lightbox-trigger');
  const modal = document.getElementById('lightbox-modal');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const imgEl = document.getElementById('lightbox-image');
  const indexEl = document.getElementById('lightbox-index');
  const titleEl = document.getElementById('lightbox-title');
  const captionEl = document.getElementById('lightbox-caption');

  if (!modal || !closeBtn || !triggers.length) return;

  let current = 0;
  let lastFocused = null;

  const render = (idx) => {
    current = (idx + FRAMES.length) % FRAMES.length;
    const frame = FRAMES[current];
    imgEl.src = frame.image;
    imgEl.alt = frame.alt;
    titleEl.textContent = frame.title;
    captionEl.textContent = frame.caption;
    indexEl.textContent = `${String(current + 1).padStart(2, '0')} / ${String(FRAMES.length).padStart(2, '0')}`;
  };

  const open = (idx) => {
    lastFocused = document.activeElement;
    render(idx);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => open(Number(btn.dataset.index || 0)));
  });

  closeBtn.addEventListener('click', close);
  prevBtn?.addEventListener('click', () => render(current - 1));
  nextBtn?.addEventListener('click', () => render(current + 1));
  modal.addEventListener('click', (event) => {
    if (event.target === modal) close();
  });

  document.addEventListener('keydown', (event) => {
    if (!modal.classList.contains('is-open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') render(current - 1);
    if (event.key === 'ArrowRight') render(current + 1);
  });
}

/* -------------------------------------------------------------------------- */
/* 5. Minimal Contact Form                                                    */
/* -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const errorEl = document.getElementById('form-error');
  const confirmEl = document.getElementById('contact-confirmation');
  const nameEl = document.getElementById('confirm-name');
  const copyBtn = document.getElementById('copy-brief-btn');
  const resetBtn = document.getElementById('reset-contact-btn');

  if (!form || !confirmEl) return;

  let preparedBrief = '';

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !email || !email.includes('@') || !message) {
      if (errorEl) {
        errorEl.textContent = 'Please fill in your name, a valid email, and a short message.';
        errorEl.classList.remove('hidden');
      }
      return;
    }

    if (errorEl) errorEl.classList.add('hidden');
    preparedBrief = `White Celebration Productions Inquiry\nFrom: ${name} (${email})\n\n${message}`;
    if (nameEl) nameEl.textContent = name;

    form.classList.add('hidden');
    confirmEl.classList.remove('hidden');
  });

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(preparedBrief);
      copyBtn.textContent = 'Copied ✓';
      window.setTimeout(() => {
        copyBtn.textContent = 'Copy Note';
      }, 2200);
    } catch {
      copyBtn.textContent = 'Ready';
    }
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    confirmEl.classList.add('hidden');
    form.classList.remove('hidden');
  });
}

/* -------------------------------------------------------------------------- */
/* 6. Init                                                                    */
/* -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initLayeredScroll();
  initScrollReveals();
  initMobileDrawer();
  initLightbox();
  initContactForm();
});
