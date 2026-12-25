(() => {
  if (!window.gsap) {
    document.documentElement.classList.add('no-motion');
  }

  let introHasRun = false;
  window.setTimeout(() => {
    if (!introHasRun) document.documentElement.classList.add('no-motion');
  }, 2000);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => window.matchMedia('(max-width: 800px)').matches;
  const updateHeader = () => document.querySelector('.site-nav')?.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', updateHeader, {passive:true});
  window.addEventListener('load', updateHeader, {once:true});

  const init = () => {
    if (!window.gsap || !window.ScrollTrigger || reduced || document.documentElement.classList.contains('no-motion')) {
      document.documentElement.classList.add('no-motion');
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ease:'power3.out'});

    const intro = gsap.timeline({defaults:{ease:'power3.out'},onComplete:()=>{introHasRun=true;}});
    intro.from('.hero-logo',{scale:.9,opacity:0,duration:.28})
      .from('.hero-eyebrow',{opacity:0,duration:.18},'-=.12')
      .from('.hero-title',{y:24,opacity:0,duration:.34},'-=.08')
      .from('.hero-subtitle',{y:14,opacity:0,duration:.22},'-=.08')
      .from('.hero-actions',{y:12,opacity:0,duration:.2},'-=.08')
      .from('.hero-phone',{y:8,opacity:0,duration:.16},'-=.06');

    // Below-hero scenes use visible CSS resting states and animate FROM an entrance state.
    gsap.from('.manifesto-line',{y:28,opacity:.35,stagger:.12,duration:.7,scrollTrigger:{trigger:'.manifesto',start:'top 78%'}});
    gsap.from('.step-card',{y:30,opacity:0,stagger:.12,duration:.65,scrollTrigger:{trigger:'.steps-stage',start:'top 82%'}});
    gsap.from('.how-phone-visual .phone',{y:35,rotation:5,opacity:0,duration:.8,scrollTrigger:{trigger:'.how-phone-stage',start:'top 80%'}});
    gsap.from('.dashboard',{x:45,opacity:0,duration:.8,scrollTrigger:{trigger:'.shops',start:'top 75%'}});
    gsap.from('.bar-chart i',{scaleY:0,stagger:.07,duration:.65,transformOrigin:'bottom',scrollTrigger:{trigger:'.shops',start:'top 72%'}});
    gsap.from('.wa-bubble',{scale:.8,opacity:0,duration:.5,scrollTrigger:{trigger:'.shops',start:'top 68%'}});
    gsap.from('.category-card',{y:24,opacity:0,stagger:.1,duration:.6,scrollTrigger:{trigger:'.category-track',start:'top 82%'}});
    gsap.from('.faq-item',{y:24,opacity:0,stagger:.12,duration:.6,scrollTrigger:{trigger:'.faq-list',start:'top 82%'}});
    gsap.from('.cta-logo',{scale:.9,opacity:0,duration:.5,scrollTrigger:{trigger:'.final-cta',start:'top 78%'}});
    ScrollTrigger.refresh();
  };

  if (document.readyState === 'complete') init();
  else window.addEventListener('load',init,{once:true});
})();