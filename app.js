(() => {
 const $ = id => document.getElementById(id);
 const fmt = n => new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0}).format(Number.isFinite(n)?n:0);
 function calculate(){
  const calls=Math.max(0,Number($('calls').value)||0), genuine=Math.min(100,Math.max(0,Number($('genuine').value)||0))/100;
  const recovered=Math.min(100,Math.max(0,Number($('recovered').value)||0))/100;
  const conversion=Math.min(100,Math.max(0,Number($('conversion').value)||0))/100;
  const value=Math.max(0,Number($('jobvalue').value)||0);
  const enquiries=calls*genuine, lost=enquiries*(1-recovered), jobs=lost*conversion, weekly=jobs*value;
  $('monthly').textContent=fmt(weekly*52/12);$('weekly').textContent=fmt(weekly);$('yearly').textContent=fmt(weekly*52);
  $('unrecovered').textContent=lost.toFixed(1)+' / week';$('jobs').textContent=jobs.toFixed(1)+' / week';
 }
 ['calls','genuine','recovered','conversion','jobvalue'].forEach(id=>$(id).addEventListener('input',calculate));calculate();
 const cfg=window.APPSIAN_LANDING_CONFIG||{};
 document.querySelectorAll('[data-config-link]').forEach(a=>{const key=a.dataset.configLink;const url=cfg[key==='pricing'?'pricingUrl':key==='textback'?'textBackUrl':key==='review'?'reviewBoosterUrl':'demoUrl'];if(url){a.href=url;a.target='_blank';a.rel='noopener';}else{a.addEventListener('click',e=>{e.preventDefault();alert('This access link has not been added yet. Please contact Appsian AI.');});}});
 const workflowSteps=document.querySelectorAll('.workflow-reveal');
 if(workflowSteps.length && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.documentElement.classList.add('has-workflow-reveal');
  const workflowObserver=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){
     entry.target.classList.add('is-visible');
     workflowObserver.unobserve(entry.target);
    }
   });
  },{threshold:0.16,rootMargin:'0px 0px -35px 0px'});
  workflowSteps.forEach((step,index)=>{
   step.style.transitionDelay=Math.min(index*75,300)+'ms';
   workflowObserver.observe(step);
  });
 }

 const pricingRadios=document.querySelectorAll('input[name="pricing-plan"]');
 const pricingCta=document.querySelector('.pricing-primary-cta span');
 if(pricingRadios.length && pricingCta){
  const updatePricingCta=()=>{
   const selected=document.querySelector('input[name="pricing-plan"]:checked');
   pricingCta.textContent=selected && selected.value==='custom-plan'?'Discuss A Custom Plan':'Start £0-Setup Pilot';
  };
  pricingRadios.forEach(radio=>radio.addEventListener('change',updatePricingCta));
  updatePricingCta();
 }
})();