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

 // Interactive visual demo card. This is a UI preview only; it does not play or claim to be real call audio.
 const demo=document.querySelector('[data-call-demo]');
 if(demo){
  const playButton=demo.querySelector('[data-demo-play]');
  const timeLabel=demo.querySelector('[data-demo-time]');
  const scrubber=demo.querySelector('[data-demo-scrubber]');
  const speedButton=demo.querySelector('[data-demo-speed]');
  const transcriptButton=demo.querySelector('[data-transcript-toggle]');
  const visualPanel=demo.querySelector('[data-demo-visual]');
  const transcriptPanel=demo.querySelector('[data-transcript-panel]');
  const copyButton=demo.querySelector('[data-copy-page-link]');
  const duration=24;
  let elapsed=0;
  let speed=1;
  let timer=null;
  let playing=false;
  const formatTime=value=>'00:'+String(Math.floor(value)).padStart(2,'0');
  const updatePlayer=()=>{
   timeLabel.innerHTML=formatTime(elapsed)+' <i>/</i> '+formatTime(duration);
   scrubber.value=String(elapsed);
   scrubber.style.setProperty('--progress',(elapsed/duration*100)+'%');
  };
  const stopPlayer=()=>{
   playing=false;
   demo.classList.remove('is-playing');
   playButton.setAttribute('aria-pressed','false');
   playButton.setAttribute('aria-label','Play visual preview');
   clearInterval(timer);
   timer=null;
  };
  playButton.addEventListener('click',()=>{
   if(playing){stopPlayer();return;}
   if(elapsed>=duration)elapsed=0;
   playing=true;
   demo.classList.add('is-playing');
   playButton.setAttribute('aria-pressed','true');
   playButton.setAttribute('aria-label','Pause visual preview');
   timer=setInterval(()=>{
    elapsed=Math.min(duration,elapsed+speed);
    updatePlayer();
    if(elapsed>=duration)stopPlayer();
   },1000);
  });
  scrubber.addEventListener('input',()=>{
   elapsed=Number(scrubber.value)||0;
   updatePlayer();
   if(playing){clearInterval(timer);timer=setInterval(()=>{
    elapsed=Math.min(duration,elapsed+speed);updatePlayer();if(elapsed>=duration)stopPlayer();
   },1000);}
  });
  speedButton.addEventListener('click',()=>{
   speed=speed===1?1.25:1;
   speedButton.textContent=speed+'x';
   speedButton.setAttribute('aria-label','Visual preview speed '+speed+' times');
  });
  transcriptButton.addEventListener('click',()=>{
   const showTranscript=transcriptButton.getAttribute('aria-pressed')!=='true';
   transcriptButton.setAttribute('aria-pressed',String(showTranscript));
   transcriptButton.innerHTML=showTranscript?'Show waveform <span aria-hidden="true">↗</span>':'View transcript <span aria-hidden="true">↗</span>';
   visualPanel.hidden=showTranscript;
   transcriptPanel.hidden=!showTranscript;
   if(showTranscript)stopPlayer();
  });
  copyButton.addEventListener('click',async()=>{
   const original=copyButton.innerHTML;
   try{
    if(navigator.clipboard?.writeText){
     await navigator.clipboard.writeText(window.location.href);
     copyButton.setAttribute('aria-label','Page link copied');
     copyButton.title='Page link copied';
     copyButton.innerHTML='<span style="font-size:11px;font-weight:800">✓</span>';
     setTimeout(()=>{copyButton.innerHTML=original;copyButton.setAttribute('aria-label','Copy page link');copyButton.title='Copy page link';},1600);
    } else {
     copyButton.setAttribute('aria-label','Copy is unavailable in this browser');
    }
   }catch(e){
    copyButton.setAttribute('aria-label','Could not copy page link');
   }
  });
  updatePlayer();
 }

})();