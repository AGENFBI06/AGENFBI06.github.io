// animations.js — scroll reveal and small interaction helpers
(function(){
  function onIntersect(entries, obs){
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }

  function initReveal(){
    const opts = {threshold: 0.08};
    const obs = new IntersectionObserver(onIntersect, opts);
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  }

  function initHeroFloat(){
    const hero = document.querySelector('.hero-graphic');
    if(!hero) return;
    hero.classList.add('hover-animate');
    // gently pause animation on pointer over
    hero.addEventListener('pointerenter', ()=> hero.style.animationPlayState = 'paused');
    hero.addEventListener('pointerleave', ()=> hero.style.animationPlayState = 'running');
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ()=>{initReveal(); initHeroFloat();});
  else {initReveal(); initHeroFloat();}
})();
