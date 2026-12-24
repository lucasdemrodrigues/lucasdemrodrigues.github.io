(()=>{
  const b=document.createElement('button');
  b.className='return-top';
  b.type='button';
  b.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7"/></svg>';
  function label(){
    b.title=({en:'Back to top',es:'Volver arriba'})[document.documentElement.lang.split('-')[0]]||'Voltar ao topo';
    b.setAttribute('aria-label',b.title);
  }
  new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  label();
  const update=()=>b.hidden=scrollY<Math.min(350,innerHeight*.45);
  update();
  addEventListener('scroll',update,{passive:true});
  b.onclick=()=>{
    const first=document.querySelector('header a[href]')||document.querySelector('a[href]');
    first?.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
  document.body.append(b);
})();