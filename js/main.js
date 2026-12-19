// ==========================================================
// Oak Insulation – scripts
// ==========================================================

// ---------- Always start at the top ----------
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

function goToTop() {
  if (location.hash) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  const main = document.querySelector('main');
  if (main) main.scrollTo({ top: 0, behavior: 'instant' });
  window.scrollTo(0, 0);
}

window.addEventListener('load', goToTop);
window.addEventListener('pageshow', (e) => {
  if (e.persisted) goToTop();   // when Safari restores the page from its back/forward cache
});

// ---------- Burger menu ----------
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.classList.toggle('menu-open', open);
}

if (burger && menu) {
  // Toggle on burger click
  burger.addEventListener('click', () => {
    setMenu(!menu.classList.contains('is-open'));
  });

  // Close when a menu link is chosen (the browser then scrolls to the section)
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  // Close with the Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(false);
      burger.focus();
    }
  });
}

// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll('[data-reveal]');

if (!('IntersectionObserver' in window)) {
  // Very old browsers: just show everything
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      // Stagger elements that arrive in the same moment
      let n = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.style.setProperty('--delay', `${0.15 + n * 0.12}s`);
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);   // animate once only
        n++;
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -8% 0px',
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}
