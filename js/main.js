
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
