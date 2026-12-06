/**
 * Restraint-First Motion, Engineering Journal Cover Collage Canvas,
 * Sticky Header Telemetry, Scroll Reveal Fallback & Mobile Drawer
 */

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
    cx += (tx - cx) * 0.25;
    cy += (ty - cy) * 0.25;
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

      const hit = e.target.closest('a, button, [data-cursor]');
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
  const header = document.getElementById('site-header');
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

    if (header) header.classList.toggle('is-scrolled', sy > 36);
    if (telemetry) telemetry.textContent = `VOL.001 // ${currentSec.toUpperCase()} · ${String(pct).padStart(2, '0')}%`;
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

function initRevealFallback() {
  const nativeSupported = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  const allowMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (nativeSupported || !allowMotion) return;

  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length || !('IntersectionObserver' in window)) return;

  els.forEach((el) => el.classList.add('reveal-init'));
  const obs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  els.forEach((el) => obs.observe(el));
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

/* ==================== JOURNAL COVER ENGINEERING COLLAGE CANVAS ==================== */
function initJournalCollageCanvas() {
  const canvas = document.getElementById('journal-canvas');
  const toggleBtn = document.getElementById('collage-sim-toggle');
  const toggleLabel = document.getElementById('collage-sim-label');
  const toggleDot = document.getElementById('collage-sim-dot');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const LOGICAL_W = 540;
  const LOGICAL_H = 360;
  const applyCanvasDpr = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== LOGICAL_W * dpr || canvas.height !== LOGICAL_H * dpr) {
      canvas.width = LOGICAL_W * dpr;
      canvas.height = LOGICAL_H * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  applyCanvasDpr();
  window.addEventListener('resize', () => {
    applyCanvasDpr();
    if (paused) draw();
  }, { passive: true });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused = reduced;
  let t = 0;
  let pointerX = 0.5;
  let pointerY = 0.5;
  let rafId = null;

  const syncControl = () => {
    if (toggleLabel) toggleLabel.textContent = paused ? 'RESUME DIAGRAM' : 'PAUSE DIAGRAM';
    if (toggleDot) toggleDot.style.background = paused ? '#92908A' : '#D52B27';
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        paused ? 'Resume technical diagram animation' : 'Pause technical diagram animation'
      );
    }
  };
  syncControl();

  const draw = () => {
    const w = LOGICAL_W;
    const h = LOGICAL_H;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#191918';
    ctx.fillRect(0, 0, w, h);

    // Blueprint graph lines
    ctx.strokeStyle = 'rgba(36, 77, 134, 0.28)';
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

    // 1. Top-left: Hand detection reticle / vision frame
    ctx.strokeStyle = '#F2EFE8';
    ctx.lineWidth = 1.25;
    ctx.strokeRect(24, 24, 152, 128);
    ctx.strokeStyle = '#D52B27';
    ctx.setLineDash([4, 3]);
    ctx.strokeRect(46, 44, 108, 88);
    ctx.setLineDash([]);
    ctx.fillStyle = '#F2EFE8';
    ctx.font = '10px monospace';
    ctx.fillText('CV // ROI_HAND', 30, 38);

    // Subtle landmark points inside vision box
    const pts = [
      [100, 120],
      [78, 96],
      [90, 74],
      [104, 66],
      [118, 72],
      [130, 88],
    ];
    ctx.strokeStyle = '#244D86';
    ctx.lineWidth = 2;
    pts.slice(1).forEach(([px, py]) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(px, py);
      ctx.stroke();
    });
    pts.forEach(([px, py], i) => {
      ctx.fillStyle = i === 0 ? '#D52B27' : '#F2EFE8';
      ctx.beginPath();
      ctx.arc(px, py, 3.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // 2. Top-right: Computational Graph DAG (Micrograd / Autograd inspiration)
    const graphNodes = [
      { x: 245, y: 58, lbl: 'x_i' },
      { x: 245, y: 122, lbl: 'w_i' },
      { x: 345, y: 90, lbl: 'tanh' },
      { x: 455, y: 90, lbl: 'L' },
    ];
    ctx.strokeStyle = '#244D86';
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.moveTo(245, 58);
    ctx.lineTo(345, 90);
    ctx.moveTo(245, 122);
    ctx.lineTo(345, 90);
    ctx.lineTo(455, 90);
    ctx.stroke();

    // Animated backward gradient pulse
    const bp = (t * 0.45) % 1;
    const gx = 455 - bp * 210;
    const gy = 90 + (gx < 345 ? (345 - gx) * 0.16 : 0);
    ctx.fillStyle = '#D52B27';
    ctx.beginPath();
    ctx.arc(gx, gy, 4.5, 0, Math.PI * 2);
    ctx.fill();

    graphNodes.forEach((n, idx) => {
      ctx.fillStyle = idx === 3 ? '#D52B27' : '#222222';
      ctx.strokeStyle = '#F2EFE8';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F2EFE8';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(n.lbl, n.x, n.y + 3);
    });
    ctx.textAlign = 'left';
    ctx.fillStyle = '#92908A';
    ctx.fillText('AUTOGRAD // ∂L/∂w', 240, 28);

    // 3. Bottom: Continuous Signal / ADC & Loss Waveform
    const offset = (pointerY - 0.5) * 16;
    ctx.strokeStyle = 'rgba(242, 239, 232, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 24; x <= w - 24; x += 4) {
      const y = 244 + Math.cos(x * 0.03 + t * 0.6) * 20;
      if (x === 24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = '#244D86';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = 24; x <= w - 24; x += 3) {
      const norm = (x - 24) / (w - 48);
      const y = 244 + Math.sin(norm * Math.PI * 3.5 + t) * 28 + offset * (norm - 0.5);
      if (x === 24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Pointer crosshair line
    const cxPos = 24 + pointerX * (w - 48);
    ctx.strokeStyle = 'rgba(213, 43, 39, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cxPos, 175);
    ctx.lineTo(cxPos, 310);
    ctx.stroke();

    ctx.fillStyle = '#92908A';
    ctx.font = '10px monospace';
    ctx.fillText('SIGNALS · ADC · FEATURE SPACE', 24, 336);
  };

  const loop = () => {
    if (!paused) t += 0.03;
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
  initCustomCursor,
  initHeaderAndScrollTelemetry,
  initRevealFallback,
  initMobileDrawer,
  initJournalCollageCanvas,
};
