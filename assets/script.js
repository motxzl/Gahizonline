(() => {
  if (!window.gsap) document.documentElement.classList.add('no-motion');
  const boot=()=>{
    if(!window.gsap||!window.ScrollTrigger||document.documentElement.classList.contains('no-motion')){
      document.documentElement.classList.add('no-motion');
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const intro=gsap.timeline({defaults:{ease:'power3.out'}});
    intro.from('.welcome-logo',{y:18,scale:.9,opacity:0,duration:.6})
      .from('.eyebrow',{y:10,opacity:0,duration:.35},'-.3')
      .from('.welcome h1',{y:24,opacity:0,duration:.6},'-.18')
      .from('.welcome-copy',{y:16,opacity:0,duration:.5},'-.28')
      .from('.welcome .cta-row',{y:14,opacity:0,duration:.45},'-.25')
      .from('.welcome .support-line,.welcome .free-line',{y:8,opacity:0,stagger:.08,duration:.35},'-.18');

    const mobile=window.matchMedia('(max-width:800px)').matches;
    if(!mobile){
      const track=document.querySelector('.categories-track');
      const section=document.querySelector('.categories-section');
      const distance=()=>Math.max(0,track.scrollWidth-window.innerWidth+80);
      gsap.to(track,{x:()=>-distance(),ease:'none',scrollTrigger:{trigger:section,start:'top top',end:()=>'+='+distance(),pin:true,scrub:1,invalidateOnRefresh:true}});
    }
    gsap.from('.step-card',{y:30,opacity:0,stagger:.12,duration:.65,scrollTrigger:{trigger:'.steps-stack',start:'top 78%'}});
    gsap.from('.shops-panel',{y:25,opacity:0,duration:.65,scrollTrigger:{trigger:'.shops-section',start:'top 78%'}});
    gsap.from('.trust-card',{y:22,opacity:0,stagger:.1,duration:.6,scrollTrigger:{trigger:'.trust-grid',start:'top 82%'}});
    gsap.from('.faq-item',{y:16,opacity:0,stagger:.08,duration:.5,scrollTrigger:{trigger:'.faq-list',start:'top 82%'}});
    gsap.from('.final-content > *',{y:14,opacity:0,stagger:.08,duration:.5,scrollTrigger:{trigger:'.final-section',start:'top 80%'}});
    ScrollTrigger.refresh();
  };
  if(document.readyState==='complete')boot();
  else window.addEventListener('load',boot,{once:true});
})();