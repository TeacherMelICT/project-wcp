const SERVICES = {
  direction: {
    kicker: 'Discipline 01 · End-to-End Leadership',
    leadtime: 'Lead time: 4–12 months',
    title: 'Celebration Direction',
    description:
      'From venue scouting and architectural layout drafting to live cue-to-cue showcalling, our directors orchestrate every vendor, timeline transition, and guest touchpoint with unhurried grace.',
    image: './images/studio-craft.jpg',
    alt: 'Architectural floorplans, ivory silk fabric swatches, white garden rose, and cinema lens on a studio table',
    deliverables: [
      'Scaled spatial & seating blueprints',
      'Dedicated senior showcaller on site',
      'Guest concierge & hospitality flow',
      'Full rehearsal & technical cue sheet',
    ],
  },
  florals: {
    kicker: 'Discipline 02 · Botanical Architecture',
    leadtime: 'Lead time: 3–9 months',
    title: 'Architectural Florals & Scenography',
    description:
      'Sculptural all-white and ivory botanical installations built to converse with historic stonework, glass conservatories, and coastal horizons—paired with bespoke linens and porcelain.',
    image: './images/ceremony-arch.jpg',
    alt: 'Sculptural all-white garden rose and delphinium floral ceremony archway inside a sunlit limestone courtyard',
    deliverables: [
      'Suspended & freestanding floral engineering',
      'Custom silk drapery & textile curation',
      'Bespoke ceramic, crystal & taper styling',
      'Full botanical elevation mockups',
    ],
  },
  stage: {
    kicker: 'Discipline 03 · Light & Acoustics',
    leadtime: 'Lead time: 2–8 months',
    title: 'Lighting, Sound & Stage Design',
    description:
      'Warm architectural beam direction, candlelit dimmer curves, and concert-grade audio engineering tailored for grand ballrooms, string quartets, speeches, and late-evening encores.',
    image: './images/stage-lighting.jpg',
    alt: 'Grand ballroom evening gala with suspended white floral clouds and warm golden architectural stage lighting',
    deliverables: [
      'Warm-spectrum architectural lighting plots',
      'Concert-grade acoustic tuning & staging',
      'Synchronized dinner-to-dancing transitions',
      'Silent power & concealed rigging design',
    ],
  },
  cinema: {
    kicker: 'Discipline 04 · Visual Storytelling',
    leadtime: 'Lead time: 2–10 months',
    title: 'Editorial Cinema & Still Direction',
    description:
      'Quiet, unobtrusive documentary cinematography and medium-format still photography crafted in natural light—preserving the atmosphere, texture, and candid emotion of the celebration.',
    image: './images/coastal-pavilion.jpg',
    alt: 'Twilight coastal celebration pavilion in white silk illuminated by glass hurricane candles overlooking calm sea',
    deliverables: [
      'Multi-camera 4K editorial feature film',
      'Medium-format digital & film stills',
      'Same-week preview gallery delivery',
      'Archival linen-bound print monograph',
    ],
  },
};

const PRODUCTIONS = [
  {
    title: 'The Limestone Cloister',
    category: 'Wedding · Ceremony',
    meta: '220 Guests · Morning Sunlight Ceremony',
    image: './images/ceremony-arch.jpg',
    alt: 'Sculptural white rose and delphinium floral ceremony archway inside a sunlit limestone courtyard',
    description:
      'An architectural ceremony installation woven from garden roses, white delphiniums, and soft foliage designed to echo the symmetry of historic limestone arches.',
    scope: 'Full Direction, Architectural Florals, Acoustic Sound, Ceremony Seating Design',
  },
  {
    title: 'The Ivory Cloud Gala',
    category: 'Gala · Evening Production',
    meta: '450 Guests · Grand Ballroom',
    image: './images/stage-lighting.jpg',
    alt: 'Evening gala ballroom featuring suspended white floral chandeliers and warm golden stage lighting',
    description:
      'Suspended botanical cloud installations floating above a reflective stage, paired with warm architectural uplighting and live grand piano orchestration.',
    scope: 'Stage Engineering, Suspended Floral Rigging, Concert Lighting & Audio Direction',
  },
  {
    title: 'Candlelight Supper',
    category: 'Intimate · Private Dining',
    meta: '48 Guests · Milestone Anniversary',
    image: './images/tablescape.jpg',
    alt: 'Intimate candlelit dinner tablescape with textured ivory linen, matte porcelain, brass flatware, and white ranunculus',
    description:
      'An intimate candlelit tasting dinner styled with hand-thrown matte porcelain, cut crystal coupes, slim brass flatware, and organic white ranunculus bowls.',
    scope: 'Tablescape Styling, Custom Linen & Ceramic Curation, Ambient Candlelight Direction',
  },
  {
    title: 'Glass Conservatory Banquet',
    category: 'Wedding · Reception',
    meta: '180 Guests · Heritage Glasshouse',
    image: './images/hero-gala.jpg',
    alt: 'Sunlit neoclassical glass conservatory banquet with phalaenopsis orchid pedestals and silk drapery',
    description:
      'Soaring translucent silk drapery and golden-hour phalaenopsis orchid colonnades welcoming guests into a luminous neoclassical conservatory.',
    scope: 'Full Celebration Direction, Drapery Architecture, Floral Colonnades, Lighting Plot',
  },
  {
    title: 'Blue Hour Coastal Pavilion',
    category: 'Intimate · Destination Soirée',
    meta: '75 Guests · Oceanfront Terrace',
    image: './images/coastal-pavilion.jpg',
    alt: 'Minimalist white silk-draped coastal pavilion overlooking calm sea at twilight lit by hurricane candles',
    description:
      'A custom timber and flowing white-silk terrace pavilion set overlooking calm twilight waters, framed with glass hurricane candles and ivory lounge seating.',
    scope: 'Custom Pavilion Fabrication, Coastal Lighting, Lounge Scenography, Sound Design',
  },
  {
    title: 'Architectural Pre-Production',
    category: 'Gala · Studio Blueprint',
    meta: 'Studio Craft · Technical Design',
    image: './images/studio-craft.jpg',
    alt: 'Architectural event floorplans, ivory silk swatches, white garden rose, brass ruler, and cinema lens',
    description:
      'Every White Celebration production begins on cotton paper—aligning floorplan sightlines, fabric swatches, floral silhouettes, and cinema camera blocking weeks ahead of load-in.',
    scope: 'CAD Floorplanning, Material & Linen Sourcing, Cinema Pre-Visualization',
  },
];

const TESTIMONIALS = [
  {
    quote:
      '“Walking into the conservatory took our breath away. Nothing felt overdone—every candle, orchid, and transition unfolded with effortless calm.”',
    author: 'Clara & Mateo Villanueva',
    event: 'Glass Conservatory Wedding Reception',
  },
  {
    quote:
      '“White Celebration Productions ran our 450-guest foundation gala like a symphony. The lighting shift from dinner to concert encore drew a standing ovation.”',
    author: 'Elena Reyes-Soriano',
    event: 'Annual Heritage Arts Gala Chair',
  },
  {
    quote:
      '“Our twilight coastal dinner felt intimate, warm, and deeply personal. Their team anticipated every detail before we even thought to ask.”',
    author: 'Daniel & Sofia Mendoza',
    event: 'Blue Hour Coastal Anniversary Soirée',
  },
];

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* -------------------------------------------------------------------------- */
/* 1. Sticky Header, Scroll Progress Hairline & Subtle Hero Parallax          */
/* -------------------------------------------------------------------------- */
function initScrollEffects() {
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const heroImage = document.getElementById('hero-parallax-image');
  let ticking = false;

  const update = () => {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    if (header) {
      header.classList.toggle('header-scrolled', scrollY > 24);
    }

    if (heroImage && !prefersReducedMotion() && window.innerWidth >= 1024 && scrollY < window.innerHeight * 1.3) {
      const offset = Math.min(36, scrollY * 0.06);
      heroImage.style.transform = `translate3d(0, ${offset}px, 0) scale(1.03)`;
    } else if (heroImage) {
      heroImage.style.transform = '';
    }

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true },
  );

  window.addEventListener('resize', update, { passive: true });
  update();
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
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );

  elements.forEach((el) => observer.observe(el));
}

/* -------------------------------------------------------------------------- */
/* 3. Mobile & Tablet Slide-Over Drawer                                       */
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
    if (isOpen) {
      closeBtn.focus();
    } else {
      toggleBtn.focus();
    }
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
/* 4. Reactive Services Discipline Showcase                                   */
/* -------------------------------------------------------------------------- */
function initServicesShowcase() {
  const tabs = document.querySelectorAll('.service-tab');
  const img = document.getElementById('service-preview-image');
  const kicker = document.getElementById('service-preview-kicker');
  const leadtime = document.getElementById('service-preview-leadtime');
  const title = document.getElementById('service-preview-title');
  const description = document.getElementById('service-preview-description');
  const deliverables = document.getElementById('service-preview-deliverables');

  if (!tabs.length || !img || !title) return;

  const activate = (key) => {
    const data = SERVICES[key];
    if (!data) return;

    tabs.forEach((tab) => {
      const isSelected = tab.dataset.service === key;
      tab.setAttribute('aria-selected', String(isSelected));
      const numberSpan = tab.querySelector('span:first-child');
      const headingSpan = tab.querySelector('span:nth-child(2)');
      const arrowSpan = tab.querySelector(':scope > span:last-child');

      if (numberSpan) {
        numberSpan.classList.toggle('text-champagne', isSelected);
        numberSpan.classList.toggle('text-muted', !isSelected);
      }
      if (headingSpan) {
        headingSpan.classList.toggle('text-ink', isSelected);
        headingSpan.classList.toggle('text-stone', !isSelected);
      }
      if (arrowSpan) {
        arrowSpan.classList.toggle('text-champagne', isSelected);
        arrowSpan.classList.toggle('text-muted', !isSelected);
        arrowSpan.classList.toggle('translate-x-1', isSelected);
      }
    });

    img.classList.add('is-swapping');
    window.setTimeout(
      () => {
        img.src = data.image;
        img.alt = data.alt;
        if (kicker) kicker.textContent = data.kicker;
        if (leadtime) leadtime.textContent = data.leadtime;
        title.textContent = data.title;
        if (description) description.textContent = data.description;
        if (deliverables) {
          deliverables.innerHTML = data.deliverables
            .map(
              (item) =>
                `<li class="flex items-center gap-2.5"><span class="h-1 w-1 rounded-full bg-champagne"></span>${item}</li>`,
            )
            .join('');
        }
        img.classList.remove('is-swapping');
      },
      prefersReducedMotion() ? 0 : 180,
    );
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activate(tab.dataset.service));
  });
}

/* -------------------------------------------------------------------------- */
/* 5. Reactive Portfolio Filter & Lightbox Modal                              */
/* -------------------------------------------------------------------------- */
function initPortfolioAndLightbox() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');
  const triggers = document.querySelectorAll('.portfolio-trigger');

  const modal = document.getElementById('lightbox-modal');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const modalImg = document.getElementById('lightbox-image');
  const modalCategory = document.getElementById('lightbox-category');
  const modalMeta = document.getElementById('lightbox-meta');
  const modalTitle = document.getElementById('lightbox-title');
  const modalDesc = document.getElementById('lightbox-description');
  const modalScope = document.getElementById('lightbox-scope');

  let currentIndex = 0;
  let lastFocusedElement = null;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', String(active));
        b.classList.toggle('bg-obsidian', active);
        b.classList.toggle('border-obsidian', active);
        b.classList.toggle('text-alabaster', active);
        b.classList.toggle('hover:text-alabaster', active);
        b.classList.toggle('bg-porcelain/70', !active);
        b.classList.toggle('border-ink/20', !active);
        b.classList.toggle('text-stone', !active);
        b.classList.toggle('hover:text-ink', !active);
      });

      cards.forEach((card) => {
        const matches = target === 'all' || card.dataset.category === target;
        if (matches) {
          card.classList.remove('hidden');
          window.requestAnimationFrame(() => {
            card.classList.remove('is-filtering-out');
          });
        } else {
          card.classList.add('is-filtering-out');
          window.setTimeout(
            () => {
              if (card.classList.contains('is-filtering-out')) {
                card.classList.add('hidden');
              }
            },
            prefersReducedMotion() ? 0 : 240,
          );
        }
      });
    });
  });

  if (!modal || !closeBtn) return;

  const renderLightbox = (index) => {
    currentIndex = (index + PRODUCTIONS.length) % PRODUCTIONS.length;
    const item = PRODUCTIONS[currentIndex];
    if (!item) return;

    modalImg.src = item.image;
    modalImg.alt = item.alt;
    modalCategory.textContent = item.category;
    modalMeta.textContent = item.meta;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.description;
    modalScope.textContent = item.scope;
  };

  const openLightbox = (index) => {
    lastFocusedElement = document.activeElement;
    renderLightbox(index);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeLightbox = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openLightbox(Number(trigger.dataset.index || 0));
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => renderLightbox(currentIndex - 1));
  nextBtn?.addEventListener('click', () => renderLightbox(currentIndex + 1));

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (!modal.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') renderLightbox(currentIndex - 1);
    if (event.key === 'ArrowRight') renderLightbox(currentIndex + 1);
  });
}

/* -------------------------------------------------------------------------- */
/* 6. Client Reflections Switcher                                             */
/* -------------------------------------------------------------------------- */
function initTestimonials() {
  const stage = document.getElementById('testimonial-stage');
  const quoteEl = document.getElementById('testimonial-quote');
  const authorEl = document.getElementById('testimonial-author');
  const eventEl = document.getElementById('testimonial-event');
  const counterEl = document.getElementById('testimonial-counter');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const section = document.getElementById('reflections');

  if (!stage || !quoteEl || !prevBtn || !nextBtn) return;

  let index = 0;
  let paused = false;

  const show = (nextIndex) => {
    index = (nextIndex + TESTIMONIALS.length) % TESTIMONIALS.length;
    const item = TESTIMONIALS[index];

    stage.classList.add('is-transitioning');
    window.setTimeout(
      () => {
        quoteEl.textContent = item.quote;
        authorEl.textContent = item.author;
        eventEl.textContent = item.event;
        if (counterEl) {
          counterEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(TESTIMONIALS.length).padStart(2, '0')}`;
        }
        stage.classList.remove('is-transitioning');
      },
      prefersReducedMotion() ? 0 : 200,
    );
  };

  prevBtn.addEventListener('click', () => show(index - 1));
  nextBtn.addEventListener('click', () => show(index + 1));

  if (section) {
    section.addEventListener('mouseenter', () => {
      paused = true;
    });
    section.addEventListener('mouseleave', () => {
      paused = false;
    });
    section.addEventListener('focusin', () => {
      paused = true;
    });
    section.addEventListener('focusout', () => {
      paused = false;
    });
  }

  if (!prefersReducedMotion()) {
    window.setInterval(() => {
      if (!paused) show(index + 1);
    }, 8000);
  }
}

/* -------------------------------------------------------------------------- */
/* 7. Reactive Inquiry Form                                                   */
/* -------------------------------------------------------------------------- */
function initInquiryForm() {
  const form = document.getElementById('inquiry-form');
  const errorEl = document.getElementById('form-error');
  const confirmBox = document.getElementById('inquiry-confirmation');
  const confirmName = document.getElementById('confirm-name');
  const confirmType = document.getElementById('confirm-type');
  const confirmSummary = document.getElementById('confirm-summary');
  const copyBtn = document.getElementById('copy-brief-btn');
  const resetBtn = document.getElementById('reset-inquiry-btn');

  if (!form || !confirmBox) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const eventType = String(formData.get('eventType') || '').trim();
    const eventDate = String(formData.get('eventDate') || '').trim() || 'To be determined';
    const vision = String(formData.get('vision') || '').trim();

    if (!name || !email || !email.includes('@') || !vision) {
      if (errorEl) {
        errorEl.textContent = 'Please provide your name, a valid email address, and a brief note about your vision.';
        errorEl.classList.remove('hidden');
      }
      return;
    }

    if (errorEl) errorEl.classList.add('hidden');

    const summary = [
      'WHITE CELEBRATION PRODUCTIONS — PRODUCTION BRIEF',
      `Client: ${name} (${email})`,
      `Celebration Type: ${eventType}`,
      `Target Date & Scale: ${eventDate}`,
      '',
      `Vision Notes:`,
      vision,
    ].join('\n');

    confirmName.textContent = name;
    confirmType.textContent = eventType;
    confirmSummary.textContent = summary;

    form.classList.add('hidden');
    confirmBox.classList.remove('hidden');
  });

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(confirmSummary.textContent || '');
      copyBtn.textContent = 'Brief Copied ✓';
      window.setTimeout(() => {
        copyBtn.textContent = 'Copy Brief';
      }, 2400);
    } catch {
      copyBtn.textContent = 'Select & Copy Above';
    }
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    confirmBox.classList.add('hidden');
    form.classList.remove('hidden');
  });
}

/* -------------------------------------------------------------------------- */
/* 8. Footer Year & Initialization                                            */
/* -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initScrollEffects();
  initScrollReveals();
  initMobileDrawer();
  initServicesShowcase();
  initPortfolioAndLightbox();
  initTestimonials();
  initInquiryForm();
});
