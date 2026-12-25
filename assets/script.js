(() => {
  const revealItems = document.querySelectorAll('[data-reveal]');
  const stagger = [
    ['.category-card', 75],
    ['.step-card', 120],
    ['.trust-card', 110],
    ['.faq-item', 90]
  ];
  stagger.forEach(([selector, delay]) => {
    document.querySelectorAll(selector).forEach((el, index) => {
      if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', (index * delay) + 'ms');
    });
  });

  if (!('IntersectionObserver' in window)) {
    revealItems.forEach(el => el.classList.add('is-in'));
  } else {
    const observer = new IntersectionObserver((entries, io) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    revealItems.forEach(el => observer.observe(el));
  }


  // Bring each bright section to life as it enters the viewport.
  const animatedSections = document.querySelectorAll(
    '.categories-section,.how-section,.shops-section,.trust-section,.faq-section'
  );
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('white-canvas','is-active');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
    animatedSections.forEach(section => {
      section.classList.add('white-canvas');
      sectionObserver.observe(section);
    });
  } else {
    animatedSections.forEach(section => section.classList.add('white-canvas','is-active'));
  }

  const section = document.querySelector('.categories-section');
  const track = document.querySelector('.categories-track');
  const desktop = window.matchMedia('(min-width:801px)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!section || !track || !desktop.matches || reduced.matches) return;

  let frame = 0;
  const maxTravel = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
  const updateTrack = () => {
    const range = section.offsetHeight - window.innerHeight;
    const progress = range > 0
      ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / range))
      : 0;
    track.style.transform = 'translate3d(' + (-progress * maxTravel()) + 'px,0,0)';
    frame = 0;
  };
  const requestUpdate = () => {
    if (!frame) frame = requestAnimationFrame(updateTrack);
  };
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  updateTrack();
})();