/**
 * Kinetic Neo-Brutalist Motion Engine (GSAP + ScrollTrigger),
 * Magnetic Pull CTAs, Crosshair Cursor, Header Telemetry,
 * Accessible Mobile Drawer, and 3-Mode Interactive Lab Canvas
 */

function initBrutalistMotion() {
  if (typeof window.gsap === 'undefined') return;

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 1. Monumental Hero Poster Choreography
    const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } });

    heroTl
      .from('[data-hero-title]', {
        yPercent: 108,
        duration: 0.72,
      })
      .from(
        '.brutal-stamp',
        {
          scale: 0.78,
          rotation: -11,
          opacity: 0,
          duration: 0.45,
          ease: 'back.out(1.7)',
          clearProps: 'transform,opacity',
        },
        '-=0.45'
      )
      .from(
        '[data-hero-anim]',
        {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.055,
          clearProps: 'transform,opacity',
        },
        '-=0.52'
      );

    // 2. Subtle Background Grid Parallax (decorative background layer only)
    if (ScrollTrigger) {
      gsap.to('.hero-bg-grid', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Section chrome strips & headers
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 16,
          opacity: 0,
          duration: 0.48,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Staggered architectural slabs inside grids
      gsap.utils.toArray('[data-stagger-grid]').forEach((grid) => {
        const items = Array.from(grid.children);
        if (!items.length) return;
        gsap.from(items, {
          y: 22,
          opacity: 0,
          duration: 0.52,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }

    // 3. Magnetic Pull Micro-Interaction (desktop fine pointer only, bounded <= 22% of pointer delta)
    if (window.matchMedia('(pointer: fine)').matches) {
      document.querySelectorAll('[data-magnetic]').forEach((btn) => {
        const xTo = gsap.quickTo(btn, 'x', { duration: 0.32, ease: 'power3.out' });
        const yTo = gsap.quickTo(btn, 'y', { duration: 0.32, ease: 'power3.out' });

        const onMove = (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
          const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
          xTo(Math.max(-14, Math.min(14, dx)));
          yTo(Math.max(-10, Math.min(10, dy)));
        };

        const onLeave = () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.42, ease: 'elastic.out(1, 0.45)' });
        };

        btn.addEventListener('pointermove', onMove, { passive: true });
        btn.addEventListener('pointerleave', onLeave);
      });
    }
  });
}

function animateFilterEntry(selector) {
  if (typeof window.gsap === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  window.gsap.from(selector, {
    y: 16,
    opacity: 0,
    duration: 0.36,
    stagger: 0.055,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
  });
}

function initCustomCursor() {
  const cursor = document.getElementById('lab-cursor');
  const tag = document.getElementById('lab-cursor-tag');
  if (!cursor) return;

  const isFine = window.matchMedia('(pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isFine || reduced) return;

  cursor.classList.add('is-ready');

  let tx = -100;
  let ty = -100;
  let cx = -100;
  let cy = -100;
  let rafId = null;

  const tick = () => {
    cx += (tx - cx) * 0.26;
    cy += (ty - cy) * 0.26;
    cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(tick);

      if (e.target.closest('.site-header')) {
        cursor.classList.remove('is-active', 'has-tag');
        cursor.style.opacity = '0';
        return;
      }
      cursor.style.opacity = '1';

      const hit = e.target.closest('[data-cursor]');
      if (hit) {
        cursor.classList.add('is-active');
        const label = hit.getAttribute('data-cursor');
        if (label && tag) {
          tag.textContent = label;
          cursor.classList.add('has-tag');
        } else {
          cursor.classList.remove('has-tag');
        }
      } else {
        cursor.classList.remove('is-active', 'has-tag');
      }
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-active', 'has-tag');
    tx = -100;
    ty = -100;
  });
}

function initHeaderAndScrollTelemetry() {
  const telemetry = document.getElementById('header-telemetry');
  const progressBar = document.getElementById('scroll-progress-bar');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = ['hero', 'projects', 'about', 'skills', 'milestones', 'learning', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const supportsScrollTimeline = CSS.supports(
    '(animation-timeline: scroll()) and (animation-range: 0% 100%)'
  );
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentSec = 'hero';

  const onScroll = () => {
    const sy = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, Math.round((sy / maxScroll) * 100)));

    if (telemetry) {
      telemetry.textContent = `SEC.${currentSec.toUpperCase()} · ${String(pct).padStart(2, '0')}%`;
    }
    if (progressBar && (!supportsScrollTimeline || reduced)) {
      progressBar.style.transform = `scaleX(${pct / 100})`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            currentSec = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.section === currentSec);
            });
            onScroll();
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
  }
}

function initMobileDrawer() {
  const toggleBtn = document.getElementById('menu-toggle');
  const closeBtn = document.getElementById('menu-close');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !closeBtn || !drawer) return;

  const getFocusable = () =>
    Array.from(drawer.querySelectorAll('a[href], button:not([disabled])'));

  const open = () => {
    drawer.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const close = () => {
    drawer.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    toggleBtn.focus();
  };

  toggleBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('keydown', (e) => {
    if (drawer.hidden) return;
    if (e.key === 'Escape') {
      close();
      return;
    }
    if (e.key === 'Tab') {
      const items = getFocusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* ==================== INTERACTIVE 3-MODE KINETIC LAB CANVAS ==================== */
function initJournalCollageCanvas() {
  const canvas = document.getElementById('journal-canvas');
  const toggleBtn = document.getElementById('collage-sim-toggle');
  const toggleLabel = document.getElementById('collage-sim-label');
  const toggleDot = document.getElementById('collage-sim-dot');
  const modeButtons = Array.from(document.querySelectorAll('.lab-mode-btn'));
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const LOGICAL_W = 540;
  const LOGICAL_H = 360;
  let activeMode = 'all';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused = reduced;
  let t = 0;
  let pointerX = 0.5;
  let pointerY = 0.5;
  let rafId = null;

  const applyCanvasDpr = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== LOGICAL_W * dpr || canvas.height !== LOGICAL_H * dpr) {
      canvas.width = LOGICAL_W * dpr;
      canvas.height = LOGICAL_H * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const syncControl = () => {
    if (toggleLabel) toggleLabel.textContent = paused ? 'RESUME' : 'PAUSE';
    if (toggleDot) toggleDot.style.background = paused ? '#A8A49B' : '#FF3B1D';
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        paused ? 'Resume technical diagram animation' : 'Pause technical diagram animation'
      );
    }
  };
  syncControl();

  const drawGrid = (w, h) => {
    ctx.fillStyle = '#121210';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(232, 255, 42, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(w, y + 0.5);
      ctx.stroke();
    }
  };

  const drawVisionModule = (ox, oy, scale = 1) => {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);

    ctx.strokeStyle = '#F4F1EA';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(0, 0, 162, 136);

    const driftX = (pointerX - 0.5) * 14;
    const driftY = (pointerY - 0.5) * 10;
    ctx.strokeStyle = '#FF3B1D';
    ctx.setLineDash([5, 3]);
    ctx.strokeRect(24 + driftX * 0.4, 24 + driftY * 0.4, 114, 92);
    ctx.setLineDash([]);

    ctx.fillStyle = '#E8FF2A';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('CV // ROI_HAND [36]', 8, 16);

    const base = [
      [81 + driftX, 102 + driftY],
      [56 + driftX * 0.7, 74 + driftY * 0.7],
      [69 + driftX * 0.8, 48 + driftY * 0.6],
      [85 + driftX * 0.8, 40 + driftY * 0.6],
      [101 + driftX * 0.8, 47 + driftY * 0.6],
      [113 + driftX * 0.7, 66 + driftY * 0.7],
    ];

    ctx.strokeStyle = '#4F83FF';
    ctx.lineWidth = 2;
    base.slice(1).forEach(([px, py]) => {
      ctx.beginPath();
      ctx.moveTo(base[0][0], base[0][1]);
      ctx.lineTo(px, py);
      ctx.stroke();
    });

    base.forEach(([px, py], i) => {
      ctx.fillStyle = i === 0 ? '#FF3B1D' : '#E8FF2A';
      ctx.beginPath();
      ctx.arc(px, py, 3.6, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  };

  const drawAutogradModule = (ox, oy, scale = 1) => {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);

    const wOffset = (pointerY - 0.5) * 14;
    const nodes = [
      { x: 24, y: 36, lbl: 'x_i' },
      { x: 24, y: 102 + wOffset * 0.4, lbl: 'w_i' },
      { x: 132, y: 69, lbl: 'tanh' },
      { x: 244, y: 69, lbl: 'L' },
    ];

    ctx.strokeStyle = '#4F83FF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(nodes[0].x, nodes[0].y);
    ctx.lineTo(nodes[2].x, nodes[2].y);
    ctx.moveTo(nodes[1].x, nodes[1].y);
    ctx.lineTo(nodes[2].x, nodes[2].y);
    ctx.lineTo(nodes[3].x, nodes[3].y);
    ctx.stroke();

    const bp = (t * 0.45) % 1;
    const gx = 244 - bp * 220;
    const gy = 69 + (gx < 132 ? ((132 - gx) / 108) * (nodes[1].y - 69) * 0.4 : 0);
    ctx.fillStyle = '#E8FF2A';
    ctx.beginPath();
    ctx.arc(gx, gy, 5, 0, Math.PI * 2);
    ctx.fill();

    nodes.forEach((n, idx) => {
      ctx.fillStyle = idx === 3 ? '#FF3B1D' : '#161614';
      ctx.strokeStyle = idx === 2 ? '#E8FF2A' : '#F4F1EA';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F4F1EA';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(n.lbl, n.x, n.y + 3.5);
    });

    ctx.textAlign = 'left';
    ctx.fillStyle = '#E8FF2A';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('AUTOGRAD // ∂L/∂w REVERSE DAG', 0, 8);
    ctx.restore();
  };

  const drawSignalsModule = (w, topY, amp) => {
    const offset = (pointerY - 0.5) * 18;
    ctx.strokeStyle = 'rgba(244, 241, 234, 0.25)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let x = 24; x <= w - 24; x += 4) {
      const y = topY + Math.cos(x * 0.032 + t * 0.7) * (amp * 0.7);
      if (x === 24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = '#E8FF2A';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let x = 24; x <= w - 24; x += 3) {
      const norm = (x - 24) / (w - 48);
      const y = topY + Math.sin(norm * Math.PI * 3.6 + t) * amp + offset * (norm - 0.5);
      if (x === 24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const cxPos = 24 + pointerX * (w - 48);
    ctx.strokeStyle = '#FF3B1D';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cxPos, topY - amp - 18);
    ctx.lineTo(cxPos, topY + amp + 18);
    ctx.stroke();

    ctx.fillStyle = '#A8A49B';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('ADC // SIGNAL & LOSS WAVEFORM', 24, topY + amp + 34);
  };

  const draw = () => {
    const w = LOGICAL_W;
    const h = LOGICAL_H;
    drawGrid(w, h);

    if (activeMode === 'all') {
      drawVisionModule(22, 22, 1);
      drawAutogradModule(236, 26, 1);
      drawSignalsModule(w, 256, 32);
    } else if (activeMode === 'autograd') {
      drawAutogradModule(66, 62, 1.45);
    } else if (activeMode === 'vision') {
      drawVisionModule(138, 48, 1.6);
    } else if (activeMode === 'signals') {
      drawSignalsModule(w, 178, 72);
    }
  };

  applyCanvasDpr();
  window.addEventListener(
    'resize',
    () => {
      applyCanvasDpr();
      if (paused) draw();
    },
    { passive: true }
  );

  const loop = () => {
    if (!paused) t += 0.032;
    draw();
    if (!paused) rafId = requestAnimationFrame(loop);
    else rafId = null;
  };

  draw();
  if (!paused) rafId = requestAnimationFrame(loop);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      paused = !paused;
      syncControl();
      if (!paused && !rafId) rafId = requestAnimationFrame(loop);
      else draw();
    });
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeMode = btn.dataset.labMode || 'all';
      modeButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      draw();
    });
  });

  canvas.addEventListener(
    'pointermove',
    (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      pointerY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      if (paused) draw();
    },
    { passive: true }
  );
}

window.PortfolioUI = {
  initBrutalistMotion,
  animateFilterEntry,
  initCustomCursor,
  initHeaderAndScrollTelemetry,
  initMobileDrawer,
  initJournalCollageCanvas,
};
