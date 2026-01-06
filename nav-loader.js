// Load shared navigation from nav.html into placeholder and mark active link
(function(){
  function setActive(container){
    try{
      const links = container.querySelectorAll('nav a');
      const p = window.location.pathname.split('/').pop() || 'index.html';
      links.forEach(a => {
        const href = a.getAttribute('href').split('/').pop();
        if(href === p) a.classList.add('active');
      });
    }catch(e){console.error(e)}
  }

  function load(){
    fetch('nav.html').then(r=>r.text()).then(html=>{
      const el = document.getElementById('nav-placeholder');
      if(!el) return;
      el.innerHTML = html;
      setActive(el);
      // notify other scripts that nav was loaded
      window.dispatchEvent(new Event('nav-loaded'));
    }).catch(err=>console.error('Failed to load nav:',err));
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load);
  else load();
})();
