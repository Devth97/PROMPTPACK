// Hero kit folders: the front folder moves to the back every few seconds. Links and layout work without JavaScript.
(()=>{
 const art=document.querySelector('[data-hero-folders]');if(!art)return;
 const folders=[...art.querySelectorAll('[data-hf-folder]')];
 const stack=art.querySelector('.hf-stack');
 const button=art.querySelector('.hf-motion');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const n=folders.length;
 let paused=false,hover=false,timer=0;
 const step=()=>{if(paused||hover||document.hidden)return;folders.forEach(f=>{const p=+f.dataset.pos;f.dataset.pos=String(p===0?n-1:p-1);});};
 const update=()=>{
  clearInterval(timer);
  button.hidden=reduced.matches;
  button.setAttribute('aria-pressed',String(paused));
  button.innerHTML=paused?'Play <span aria-hidden="true">▶</span>':'Pause <span aria-hidden="true">Ⅱ</span>';
  if(!reduced.matches&&!paused)timer=setInterval(step,3600);
 };
 stack.addEventListener('pointerenter',()=>{hover=true;});
 stack.addEventListener('pointerleave',()=>{hover=false;});
 stack.addEventListener('focusin',()=>{hover=true;});
 stack.addEventListener('focusout',()=>{hover=false;});
 // Once the entrance has played, drop the animation so position changes use the transition.
 setTimeout(()=>folders.forEach(f=>{f.style.animation='none';}),1500);
 button.addEventListener('click',()=>{paused=!paused;update();});
 reduced.addEventListener('change',update);update();
})();
