// nav-mobile.js — handles mobile nav toggle after nav is loaded
(function(){
  function init(){
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    if(!toggle || !links) return;
    // show toggle on small screens via CSS; attach handler
    toggle.addEventListener('click', ()=>{
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // close when a link is clicked (mobile)
    links.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{
      if(links.classList.contains('open')){
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded','false');
      }
    }));
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', ()=>{ init(); });
  } else { init(); }

  // listen in case nav-loader inserts nav after DOMContentLoaded
  window.addEventListener('nav-loaded', init);
})();
