/* =============================================
   PORTFOLIO JS — Srivalli M.
   ============================================= */

// ── Navbar scroll effect ──────────────────────
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Smooth scroll for nav links ───────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      // close mobile menu
      const collapse = document.getElementById('navbarNav');
      if (collapse.classList.contains('show')) {
        bootstrap.Collapse.getInstance(collapse)?.hide();
      }
    }
  });
});

// ── Intersection Observer helper ──────────────
function onVisible(selector, cb, opts = {}) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        cb(entry.target);
        if (opts.once !== false) obs.unobserve(entry.target);
      }
    });
  }, { threshold: opts.threshold || 0.15 });
  document.querySelectorAll(selector).forEach(el => observer.observe(el));
}

// ── Stat cards animate in ─────────────────────
onVisible('.stat-card', el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  const delay = el.dataset.delay || 0;
  setTimeout(() => {
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  }, delay);
});

// ── Bar chart animation ───────────────────────
onVisible('#barChart', el => {
  const bars = el.querySelectorAll('.bar');
  bars.forEach((bar, i) => {
    const targetH = bar.dataset.h;
    bar.style.height = '4px';
    setTimeout(() => {
      bar.style.transition = 'height 0.8s cubic-bezier(.4,0,.2,1)';
      bar.style.height = targetH;
    }, i * 60);
  });
});

// ── Circular score animation ──────────────────
onVisible('.circle-score', el => {
  const fill = el.querySelector('.fill');
  const score = parseInt(el.dataset.score);
  const circumference = 126; // 2 * π * r (r=20, but we use 126 for our r≈20 circle)
  const offset = circumference - (score / 100) * circumference;
  setTimeout(() => {
    fill.style.strokeDashoffset = offset;
  }, 200);
});

// ── Domain cards slide in ─────────────────────
onVisible('.domain-card', el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  const delay = el.dataset.delay || 0;
  setTimeout(() => {
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  }, delay);
});

// ── Timeline items ────────────────────────────
onVisible('.timeline-item', el => {
  el.style.opacity = '0';
  el.style.transform = 'translateX(-20px)';
  setTimeout(() => {
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    el.style.opacity = '1';
    el.style.transform = 'translateX(0)';
  }, 100);
});

// ── Skill pills animate ───────────────────────
onVisible('.skills-col', el => {
  const pills = el.querySelectorAll('.skill-pill');
  pills.forEach((pill, i) => {
    pill.style.opacity = '0';
    pill.style.transform = 'scale(0.85)';
    setTimeout(() => {
      pill.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      pill.style.opacity = '1';
      pill.style.transform = 'scale(1)';
    }, i * 50);
  });
});

// ── Education / Cert items ────────────────────
onVisible('.edu-entry', el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  setTimeout(() => {
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  }, 100);
});

// ── Hero section animations ───────────────────
document.addEventListener('DOMContentLoaded', () => {
  const heroEls = document.querySelectorAll('.hero-animate');
  heroEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 200 + i * 150);
  });
});
