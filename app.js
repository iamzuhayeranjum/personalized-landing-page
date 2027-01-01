(() => {
 const $ = id => document.getElementById(id);
 const fmt = n => new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0}).format(Number.isFinite(n)?n:0);
 function calculate(){
  const ids=['calls','genuine','recovered','conversion','jobvalue'];
  const raw=ids.map(id=>$(id).value.trim());
  if(!raw.every(value=>value!=='')){
   $('monthly').textContent='£—';
   $('weekly').textContent='£—';
   $('yearly').textContent='£—';
   $('genuineOut').textContent='— / week';
   $('unrecovered').textContent='— / week';
   $('jobs').textContent='— / week';
   $('calc-status').textContent='Complete the five fields to see your estimate.';
   return;
  }
  const read=(id,max)=>Math.min(max,Math.max(0,Number($(id).value)||0));
  const calls=read('calls',500);
  const genuineRate=read('genuine',100)/100;
  const recoveredRate=read('recovered',100)/100;
  const conversionRate=read('conversion',100)/100;
  const jobValue=read('jobvalue',100000);
  const genuineEnquiries=calls*genuineRate;
  const unrecoveredEnquiries=genuineEnquiries*(1-recoveredRate);
  const potentialJobs=unrecoveredEnquiries*conversionRate;
  const weeklyValue=potentialJobs*jobValue;
  const money=n=>new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0}).format(Number.isFinite(n)?n:0);
  $('monthly').textContent=money(weeklyValue*52/12);
  $('weekly').textContent=money(weeklyValue);
  $('yearly').textContent=money(weeklyValue*52);
  $('genuineOut').textContent=genuineEnquiries.toFixed(1)+' / week';
  $('unrecovered').textContent=unrecoveredEnquiries.toFixed(1)+' / week';
  $('jobs').textContent=potentialJobs.toFixed(1)+' / week';
  $('calc-status').textContent='Based on your figures. Change any input to compare a different scenario.';
 }
 ['calls','genuine','recovered','conversion','jobvalue'].forEach(id=>$(id).addEventListener('input',calculate));calculate();
 const cfg=window.APPSIAN_LANDING_CONFIG||{};
 document.querySelectorAll('[data-config-link]').forEach(a=>{const key=a.dataset.configLink;const url=cfg[key==='pricing'?'pricingUrl':key==='textback'?'textBackUrl':key==='review'?'reviewBoosterUrl':'demoUrl'];if(url){a.href=url;if(key==='demo'){a.removeAttribute('target');a.removeAttribute('rel');}else{a.target='_blank';a.rel='noopener';}}else{a.addEventListener('click',e=>{e.preventDefault();alert('This access link has not been added yet. Please contact Appsian AI.');});}});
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

 

 

 
 const voiceVimeoFrames=document.querySelectorAll('.voice-video-frame iframe');
 if(voiceVimeoFrames.length && window.Vimeo && window.Vimeo.Player){
  voiceVimeoFrames.forEach(frame=>{
   const frameShell=frame.closest('.voice-video-frame');
   try{
    const player=new window.Vimeo.Player(frame);
    player.on('play',()=>{
     frameShell.classList.add('has-started');
    });
    player.on('error',error=>{
     console.warn('Vimeo voice demo player error.',error);
    });
   }catch(error){
    console.warn('Vimeo voice demo could not be initialised.',error);
   }
  });
 }

})();