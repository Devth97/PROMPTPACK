// Hero kit folders: the front folder moves to the back every few seconds (paused while hovered or focused).
// Links and layout work without JavaScript.
(()=>{
 const art=document.querySelector('[data-hero-folders]');if(!art)return;
 const folders=[...art.querySelectorAll('[data-hf-folder]')];
 const stack=art.querySelector('.hf-stack');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const n=folders.length;
 let hover=false,timer=0;
 const step=()=>{if(hover||document.hidden)return;folders.forEach(f=>{const p=+f.dataset.pos;f.dataset.pos=String(p===0?n-1:p-1);});};
 const update=()=>{clearInterval(timer);if(!reduced.matches)timer=setInterval(step,3600);};
 stack.addEventListener('pointerenter',()=>{hover=true;});
 stack.addEventListener('pointerleave',()=>{hover=false;});
 stack.addEventListener('focusin',()=>{hover=true;});
 stack.addEventListener('focusout',()=>{hover=false;});
 // Once the entrance has played, drop the animation so position changes use the transition.
 setTimeout(()=>folders.forEach(f=>{f.style.animation='none';}),1500);
 reduced.addEventListener('change',update);update();
})();
