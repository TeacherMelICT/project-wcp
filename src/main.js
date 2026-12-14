const GALLERY_ITEMS = [
  {
    id: 'astro-1',
    title: 'Galactic Core',
    category: 'astrophotography',
    categoryLabel: 'Astrophotography',
    caption: 'Wide-field Milky Way rising over night silhouettes',
    image: './images/astro-milky-way.jpg',
    focal: 'object-center',
    featured: true,
    wide: true,
  },
  {
    id: 'creative-1',
    title: 'Horizon Within',
    category: 'creative',
    categoryLabel: 'Creative',
    caption: 'Golden-hour sunset mirrored inside a handheld coastal frame',
    image: './images/creative-sunset-frame.jpg',
    focal: 'object-center',
    featured: true,
  },
  {
    id: 'street-1',
    title: 'After Hours',
    category: 'street',
    categoryLabel: 'Street',
    caption: 'Long-exposure amber light trails along the city overpass',
    image: './images/street-light-trails.jpg',
    focal: 'object-center',
    featured: true,
  },
  {
    id: 'cosplay-1',
    title: 'In Character',
    category: 'cosplay',
    categoryLabel: 'Cosplay',
    caption: 'Expressive cosplay portrait framed inside a sculpted ring prop',
    image: './images/cosplay-ring-character.jpg',
    focal: 'object-top',
    featured: true,
  },
  {
    id: 'events-1',
    title: 'Crimson Procession',
    category: 'events',
    categoryLabel: 'Events',
    caption: 'Fiesta parade portrait framed through natural foreground depth',
    image: './images/events-crimson-parade.jpg',
    focal: 'object-[50%_20%]',
    featured: true,
  },
  {
    id: 'church-1',
    title: 'Spoken Word',
    category: 'church',
    categoryLabel: 'Church Events',
    caption: 'Natural-light candid of a guest speaker during service',
    image: './images/church-speaker.jpg',
    focal: 'object-[50%_20%]',
    featured: true,
  },
  {
    id: 'birthday-1',
    title: 'Seventy Years',
    category: 'birthday',
    categoryLabel: 'Birthday',
    caption: 'Atmospheric detail from Remy’s 70th milestone celebration',
    image: './images/birthday-remy-70.jpg',
    focal: 'object-center',
    featured: true,
  },
  // Secondary curated picks (revealed when selecting each category)
  {
    id: 'astro-2',
    title: 'Deep Sky Band',
    category: 'astrophotography',
    categoryLabel: 'Astrophotography',
    caption: 'Vertical Milky Way stretch captured under clear night skies',
    image: './images/astro-starlight.jpg',
    focal: 'object-center',
    featured: false,
  },
  {
    id: 'creative-2',
    title: 'Steel Aperture',
    category: 'creative',
    categoryLabel: 'Creative',
    caption: 'Frame-within-a-frame silhouette through industrial ironwork',
    image: './images/creative-industrial-frame.jpg',
    focal: 'object-center',
    featured: false,
  },
  {
    id: 'street-2',
    title: 'Shaft of Light',
    category: 'street',
    categoryLabel: 'Street',
    caption: 'Solitary stride across dramatic sunlit architectural shadows',
    image: './images/street-atrium-light.jpg',
    focal: 'object-center',
    featured: false,
  },
  {
    id: 'cosplay-2',
    title: 'Tactical Contrast',
    category: 'cosplay',
    categoryLabel: 'Cosplay',
    caption: 'Dark monochrome-toned skull mask portrait with crisp bokeh',
    image: './images/cosplay-tactical-ghost.jpg',
    focal: 'object-[50%_18%]',
    featured: false,
  },
  {
    id: 'events-2',
    title: 'Mid-Drive',
    category: 'events',
    categoryLabel: 'Events',
    caption: 'Fast-paced community basketball league action on court',
    image: './images/events-court-drive.jpg',
    focal: 'object-[50%_22%]',
    featured: false,
  },
  {
    id: 'church-2',
    title: 'Sunday Fellowship',
    category: 'church',
    categoryLabel: 'Church Events',
    caption: 'Warm community gathering portrait inside the sanctuary',
    image: './images/church-fellowship.jpg',
    focal: 'object-center',
    featured: false,
  },
  {
    id: 'birthday-2',
    title: 'Milestone Joy',
    category: 'birthday',
    categoryLabel: 'Birthday',
    caption: 'Warm portrait of the celebrant surrounded by family',
    image: './images/birthday-celebrant.jpg',
    focal: 'object-[50%_22%]',
    featured: false,
  },
];

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let syncStickySafetyGlobal = () => {};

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

  syncStickySafetyGlobal = syncStickySafety;

  let ticking = false;

  const updateLayers = () => {
    const scrollY = window.scrollY;
    const vh = window.innerHeight || 1;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const scrollRatio = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (progressBar) {
      progressBar.style.transform = `scaleX(${scrollRatio})`;
    }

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

    if (!prefersReducedMotion()) {
      layers.forEach((layer, idx) => {
        const content = layer.querySelector('.layer-content');
        const veil = layer.querySelector('.layer-veil');
        const nextLayer = layers[idx + 1];
        if (!content || !nextLayer) return;

        const nextTop = nextLayer.getBoundingClientRect().top;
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

  const scrollToLayer = (targetId) => {
    const targetIdx = layers.findIndex((el) => el.id === targetId);
    if (targetIdx === -1) return;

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
  window.addEventListener(
    'resize',
    () => {
      syncStickySafety();
      updateLayers();
    },
    { passive: true },
  );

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
/* 4. Reactive 7-Category Curated Gallery & Full-Aspect Lightbox              */
/* -------------------------------------------------------------------------- */
function initGalleryAndLightbox() {
  const grid = document.getElementById('gallery-grid');
  const statusEl = document.getElementById('gallery-status');
  const filterBtns = Array.from(document.querySelectorAll('.filter-pill'));

  const modal = document.getElementById('lightbox-modal');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const imgEl = document.getElementById('lightbox-image');
  const indexEl = document.getElementById('lightbox-index');
  const catEl = document.getElementById('lightbox-category');
  const titleEl = document.getElementById('lightbox-title');
  const captionEl = document.getElementById('lightbox-caption');

  if (!grid || !modal || !closeBtn) return;

  let activeItems = GALLERY_ITEMS.filter((item) => item.featured);
  let currentLightboxIdx = 0;
  let lastFocused = null;

  const renderLightbox = (idx) => {
    if (!activeItems.length) return;
    currentLightboxIdx = (idx + activeItems.length) % activeItems.length;
    const item = activeItems[currentLightboxIdx];

    imgEl.src = item.image;
    imgEl.alt = `${item.title} — ${item.caption}`;
    titleEl.textContent = item.title;
    captionEl.textContent = item.caption;
    if (catEl) catEl.textContent = item.categoryLabel;
    indexEl.textContent = `${String(currentLightboxIdx + 1).padStart(2, '0')} / ${String(activeItems.length).padStart(2, '0')}`;
  };

  const openLightbox = (idx) => {
    lastFocused = document.activeElement;
    renderLightbox(idx);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeLightbox = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  };

  const renderGrid = (category, animate = false) => {
    const isFeatured = category === 'featured';
    activeItems = isFeatured
      ? GALLERY_ITEMS.filter((item) => item.featured)
      : GALLERY_ITEMS.filter((item) => item.category === category);

    const buildCards = () => {
      // Zero-orphan grid switching: 4-col feature mosaic vs crisp 2-col category showcase
      grid.className = isFeatured
        ? 'mt-8 sm:mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 3xl:gap-6 transition-all duration-300'
        : 'mt-8 sm:mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 3xl:gap-8 transition-all duration-300';

      grid.innerHTML = activeItems
        .map((item, idx) => {
          const spanClass = isFeatured && item.wide ? 'sm:col-span-2' : '';
          const isRowOneCompanion = isFeatured && (idx === 1 || idx === 2);
          const aspectClass =
            isFeatured && item.wide
              ? 'aspect-[16/10] sm:aspect-[16/9]'
              : isRowOneCompanion
                ? 'aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-0'
                : isFeatured
                  ? 'aspect-[4/3]'
                  : 'aspect-[4/3] sm:aspect-[16/11]';

          return `
            <article class="gallery-frame group ${spanClass} flex flex-col">
              <button
                type="button"
                class="lightbox-trigger flex flex-1 flex-col w-full text-left"
                data-idx="${idx}"
                aria-label="Inspect ${item.title} (${item.categoryLabel})"
              >
                <div class="relative w-full ${aspectClass} overflow-hidden bg-off-white border border-hairline">
                  <img
                    src="${item.image}"
                    alt="${item.title} — ${item.caption}"
                    class="h-full w-full object-cover ${item.focal}"
                    decoding="async"
                  />
                </div>
                <div class="mt-2.5 flex items-baseline justify-between gap-2">
                  <h3 class="text-sm sm:text-base font-bold tracking-tight text-pure-black group-hover:opacity-70 transition-opacity">
                    ${item.title}
                  </h3>
                  <span class="shrink-0 text-[0.62rem] sm:text-[0.66rem] font-semibold tracking-[0.18em] uppercase text-ash">
                    ${item.categoryLabel}
                  </span>
                </div>
              </button>
            </article>
          `;
        })
        .join('');

      grid.querySelectorAll('.lightbox-trigger').forEach((btn) => {
        btn.addEventListener('click', () => openLightbox(Number(btn.dataset.idx || 0)));
      });

      if (statusEl) {
        statusEl.textContent = isFeatured
          ? '7 Categories · Click any photo to view full frame'
          : `${activeItems[0]?.categoryLabel || ''} · ${activeItems.length} curated shots — click to expand`;
      }

      window.requestAnimationFrame(() => {
        syncStickySafetyGlobal();
      });
    };

    if (animate && !prefersReducedMotion()) {
      grid.classList.add('gallery-grid-swapping');
      window.setTimeout(() => {
        buildCards();
        grid.classList.remove('gallery-grid-swapping');
      }, 150);
    } else {
      buildCards();
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.category || 'featured';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', String(active));
        b.classList.toggle('bg-pure-black', active);
        b.classList.toggle('border-pure-black', active);
        b.classList.toggle('text-pure-white', active);
        b.classList.toggle('font-bold', active);
        b.classList.toggle('hover:text-pure-white', active);
        b.classList.toggle('bg-pure-white', !active);
        b.classList.toggle('border-hairline', !active);
        b.classList.toggle('text-graphite', !active);
        b.classList.toggle('font-semibold', !active);
        b.classList.toggle('hover:text-pure-black', !active);
      });
      renderGrid(cat, true);
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => renderLightbox(currentLightboxIdx - 1));
  nextBtn?.addEventListener('click', () => renderLightbox(currentLightboxIdx + 1));
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (!modal.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') renderLightbox(currentLightboxIdx - 1);
    if (event.key === 'ArrowRight') renderLightbox(currentLightboxIdx + 1);
  });

  renderGrid('featured', false);
}

/* -------------------------------------------------------------------------- */
/* 5. Direct Email Contact Form (info.whitecelebration@gmail.com)             */
/* -------------------------------------------------------------------------- */
function initContactForm() {
  const TARGET_EMAIL = 'info.whitecelebration@gmail.com';
  const ENDPOINT = `https://formsubmit.co/ajax/${TARGET_EMAIL}`;

  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit');
  const submitLabel = document.getElementById('contact-submit-label');
  const errorEl = document.getElementById('form-error');
  const confirmEl = document.getElementById('contact-confirmation');
  const confirmKicker = document.getElementById('confirm-kicker');
  const nameEl = document.getElementById('confirm-name');
  const confirmCopy = document.getElementById('confirm-copy');
  const mailtoBtn = document.getElementById('mailto-fallback-btn');
  const resetBtn = document.getElementById('reset-contact-btn');

  if (!form || !confirmEl) return;

  const buildMailtoHref = (name, email, message) => {
    const subject = encodeURIComponent(`White Celebration Productions Inquiry — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    return `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const honey = String(data.get('_honey') || '').trim();

    if (honey) return;

    if (!name || !email || !email.includes('@') || !message) {
      if (errorEl) {
        errorEl.textContent = 'Please fill in your name, a valid email address, and your message.';
        errorEl.classList.remove('hidden');
      }
      return;
    }

    if (errorEl) errorEl.classList.add('hidden');
    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = 'Sending...';

    const mailtoHref = buildMailtoHref(name, email, message);
    if (mailtoBtn) mailtoBtn.setAttribute('href', mailtoHref);
    if (nameEl) nameEl.textContent = name;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `White Celebration Productions — Inquiry from ${name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      window.clearTimeout(timeoutId);

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || 'Email relay unavailable');
      }

      if (confirmKicker) confirmKicker.textContent = 'Message Sent';
      if (confirmCopy) {
        confirmCopy.textContent = `Your message has been sent directly to ${TARGET_EMAIL}. We’ll get back to you soon.`;
      }
      if (mailtoBtn) mailtoBtn.classList.add('hidden');
      form.classList.add('hidden');
      confirmEl.classList.remove('hidden');
    } catch {
      // Graceful fallback if offline or blocked: let visitor send immediately via their email app
      if (confirmKicker) confirmKicker.textContent = 'Ready to Send';
      if (confirmCopy) {
        confirmCopy.textContent = `Could not reach the web relay right now. Click below to send directly to ${TARGET_EMAIL} using your email app.`;
      }
      if (mailtoBtn) mailtoBtn.classList.remove('hidden');
      form.classList.add('hidden');
      confirmEl.classList.remove('hidden');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = 'Send Message';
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
  initGalleryAndLightbox();
  initContactForm();
});
