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

 
 const vimeoEmbed=document.querySelector('[data-vimeo-player]');
 if(vimeoEmbed && window.Vimeo && window.Vimeo.Player){
  const vimeoFrame=vimeoEmbed.querySelector('iframe');
  const vimeoStart=vimeoEmbed.querySelector('.voice-video-start');
  const vimeoToggle=vimeoEmbed.querySelector('.voice-video-toggle');
  const vimeoToggleText=vimeoToggle.querySelector('span');
  const vimeoProgress=vimeoEmbed.querySelector('.voice-video-progress');
  const vimeoProgressFill=vimeoProgress.querySelector('span');
  const vimeoCurrent=vimeoEmbed.querySelector('[data-vimeo-current]');
  const vimeoDuration=vimeoEmbed.querySelector('[data-vimeo-duration]');
  const formatVideoTime=seconds=>{
   const safe=Math.max(0,Math.floor(Number(seconds)||0));
   return Math.floor(safe/60)+':'+String(safe%60).padStart(2,'0');
  };
  try{
   const vimeoPlayer=new window.Vimeo.Player(vimeoFrame);
   let videoLength=0;
   const setVimeoPlaying=playing=>{
    vimeoToggle.classList.toggle('is-playing',playing);
    vimeoToggle.setAttribute('aria-label',playing?'Pause demonstration':'Play demonstration');
    vimeoToggleText.textContent=playing?'Pause':'Play';
    vimeoStart.hidden=playing;
   };
   vimeoPlayer.ready().then(()=>{
    vimeoToggle.disabled=false;
    return vimeoPlayer.getDuration();
   }).then(duration=>{
    videoLength=duration||0;
    vimeoDuration.textContent=formatVideoTime(videoLength);
   }).catch(error=>{
    console.warn('Vimeo player could not be initialised.',error);
   });
   vimeoToggle.addEventListener('click',()=>{
    vimeoPlayer.getPaused().then(paused=>paused?vimeoPlayer.play():vimeoPlayer.pause()).catch(error=>{
     console.warn('Vimeo playback control failed.',error);
    });
   });
   vimeoStart.addEventListener('click',()=>{
    vimeoPlayer.play().catch(error=>{
     console.warn('Vimeo playback could not start.',error);
    });
   });
   vimeoPlayer.on('play',()=>setVimeoPlaying(true));
   vimeoPlayer.on('pause',()=>setVimeoPlaying(false));
   vimeoPlayer.on('ended',()=>{
    setVimeoPlaying(false);
    vimeoCurrent.textContent=formatVideoTime(videoLength);
    vimeoProgressFill.style.width='100%';
    vimeoProgress.setAttribute('aria-valuenow','100');
    vimeoToggleText.textContent='Replay';
   });
   vimeoPlayer.on('timeupdate',data=>{
    const current=data.seconds||0;
    const duration=data.duration||videoLength;
    const percent=duration?Math.min(100,(current/duration)*100):0;
    vimeoCurrent.textContent=formatVideoTime(current);
    vimeoProgressFill.style.width=percent+'%';
    vimeoProgress.setAttribute('aria-valuenow',String(Math.round(percent)));
    if(vimeoToggleText.textContent==='Replay' && current<duration-1) vimeoToggleText.textContent='Pause';
   });
  }catch(error){
   console.warn('Vimeo player could not be created.',error);
  }
 }

})();