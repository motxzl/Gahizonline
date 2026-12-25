(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => window.matchMedia('(max-width: 800px)').matches;
  const updateHeader = () => document.querySelector('.site-nav')?.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', updateHeader, {passive:true});
  window.addEventListener('load', updateHeader, {once:true});
  const revealStatic = () => {
    document.querySelectorAll('.hero-logo,.hero-eyebrow,.line-mask>span,.hero-subtitle,.text-link,.phone,.float-note,.dashboard,.wa-bubble,.faq-item,.cta-logo').forEach(el => {el.style.opacity = '1';el.style.transform = 'none';});
    document.querySelectorAll('.manifesto-line').forEach(el => {el.style.opacity='1';el.style.color='#f5f8f5';});
    document.querySelectorAll('.bar-chart i').forEach(el=>el.style.transform='scaleY(1)');
    document.querySelectorAll('.step-card').forEach(el=>{el.style.opacity='1';el.style.transform='none';});
    document.querySelectorAll('.steps-progress span,.category-progress span').forEach(el=>el.style.transform='scaleX(1)');
  };
  const init = () => {
    if (reduced || !window.gsap || !window.ScrollTrigger) { revealStatic(); return; }
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ease:'power3.out'});
    const hero = gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:()=>isMobile()?'+=65%':'+=105%',pin:true,scrub:1}});
    hero.to('.hero-logo',{opacity:1,scale:1,duration:.8},0)
      .to('.hero-eyebrow',{opacity:1,duration:.6},.12)
      .to('.line-mask>span',{y:'0%',duration:.85,stagger:.08},.18)
      .to('.hero-subtitle',{opacity:1,y:0,duration:.7},.55)
      .to('.text-link',{opacity:1,duration:.6},.65)
      .to('.phone',{opacity:1,rotation:0,y:0,duration:1},.12)
      .to('.note-top',{opacity:1,y:0,duration:.6},.45)
      .to('.note-bottom',{opacity:1,y:0,duration:.6},.58)
      .to('.orb-one',{x:35,y:-25,scale:1.12,duration:1},0);
    gsap.timeline({scrollTrigger:{trigger:'.manifesto',start:'top top',end:()=>isMobile()?'+=100%':'+=170%',pin:true,scrub:1}})
      .fromTo('.manifesto-line',{y:35,opacity:.12},{y:0,opacity:1,duration:.75,stagger:.35})
      .to('.manifesto-line:not(:last-child)',{opacity:.16,duration:.45,stagger:.25},'>-.1');
    if(!isMobile()){
      const cards=gsap.utils.toArray('.step-card');
      const stepTl=gsap.timeline({scrollTrigger:{trigger:'.how',start:'top top',end:'+=160%',pin:true,scrub:1}});
      cards.forEach((card,i)=>{if(i===0)stepTl.fromTo(card,{y:90,scale:.82,rotation:7,opacity:0},{y:0,scale:1,rotation:0,opacity:1,duration:1});else stepTl.fromTo(card,{y:130,scale:.78,rotation:i===1?-7:7,opacity:0},{y:i===1?14:28,scale:i===1?.94:.88,rotation:0,opacity:1,duration:1});const counter={value:0};const number=card.querySelector('.step-number');stepTl.to(counter,{value:Number(number.dataset.count),duration:.8,onUpdate:()=>{number.textContent=String(Math.round(counter.value)).padStart(2,'0');}},'<');});
      stepTl.to('.steps-progress span',{scaleX:1,duration:.6},0);
    } else {
      gsap.from('.step-card',{scrollTrigger:{trigger:'.steps-stage',start:'top 85%'},y:35,opacity:0,duration:.8,stagger:.12});
    }
    gsap.timeline({scrollTrigger:{trigger:'.shops',start:'top top',end:()=>isMobile()?'+=70%':'+=110%',pin:true,scrub:1}})
      .to('.dashboard',{x:0,opacity:1,duration:.9})
      .to('.bar-chart i',{scaleY:1,duration:.8,stagger:.08},.25)
      .to('.wa-bubble',{opacity:1,scale:1,duration:.55},.58);
    if(!isMobile()){
      const track=document.querySelector('.category-track');
      const distance=()=>Math.max(0,track.scrollWidth-window.innerWidth*.82);
      gsap.to(track,{x:()=>-distance(),ease:'none',scrollTrigger:{trigger:'.categories',start:'top top',end:()=>'+='+Math.max(650,distance()),pin:true,scrub:1,invalidateOnRefresh:true}});
      gsap.to('.category-progress span',{scaleX:1,ease:'none',scrollTrigger:{trigger:'.categories',start:'top top',end:()=>'+='+Math.max(650,distance()),scrub:1}});
    } else {
      gsap.from('.category-card',{scrollTrigger:{trigger:'.category-track',start:'top 85%'},y:25,opacity:0,duration:.65,stagger:.1});
    }
    gsap.timeline({scrollTrigger:{trigger:'.faq',start:'top top',end:()=>isMobile()?'+=55%':'+=85%',pin:true,scrub:1}})
      .fromTo('.faq-item',{y:28,opacity:0},{y:0,opacity:1,duration:.8,stagger:.16});
    gsap.timeline({scrollTrigger:{trigger:'.final-cta',start:'top top',end:()=>isMobile()?'+=45%':'+=65%',pin:true,scrub:1}})
      .to('.cta-logo',{opacity:1,scale:1,duration:.8})
      .fromTo('.big-whatsapp',{scale:.94,opacity:.7},{scale:1.035,opacity:1,duration:.8,yoyo:true,repeat:1},.2)
      .fromTo('.closing-line',{y:15,opacity:0},{y:0,opacity:1,duration:.7},.35);
    ScrollTrigger.refresh();
  };
  window.addEventListener('load',init,{once:true});
})();