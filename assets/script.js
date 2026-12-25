(() => {
  const staggerGroups = [
    ['.category-card', 65],
    ['.step-card', 110],
    ['.trust-card', 90],
    ['.faq-item', 85],
    ['.section-heading', 100],
    ['.shops-copy', 120]
  ];
  staggerGroups.forEach(([selector, gap]) => {
    document.querySelectorAll(selector).forEach((el, index) => {
      if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', (index * gap) + 'ms');
    });
  });

  const els = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    els.forEach(e => e.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -6% 0px' });
    els.forEach(e => io.observe(e));
  }

  const sec = document.querySelector('.categories-section');
  const track = document.querySelector('.categories-track');
  if (sec && track &&
      window.matchMedia('(min-width:801px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const max = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
    let ticking = false;
    const move = () => {
      const total = sec.offsetHeight - window.innerHeight;
      const p = total > 0
        ? Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / total))
        : 0;
      track.style.transform = 'translate3d(' + (-p * max()) + 'px,0,0)';
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(move);
      }
    }, { passive: true });
    window.addEventListener('resize', move);
    move();
  }
})();