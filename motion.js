(()=>{
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const btn=document.querySelector('.motion'); let paused=reduced.matches;
const apply=()=>{document.body.classList.toggle('paused',paused);btn.setAttribute('aria-pressed',String(paused));btn.textContent=paused?btn.dataset.resume:btn.dataset.pause;};
btn.addEventListener('click',()=>{paused=!paused;apply();});reduced.addEventListener('change',()=>{paused=reduced.matches;apply();});apply();
if(!reduced.matches){document.body.classList.add('motion-ready');const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>io.observe(e));}
// Current slots are posters; accepted clips can be enabled through the media manifest.
const videos=[...document.querySelectorAll('video')];let active=null;
const stop=()=>{videos.forEach(v=>v.pause());active=null;};
const vi=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);if(visible.length&&!paused&&!reduced.matches&&!document.hidden){stop();active=visible[0].target;active.play().catch(()=>{});}else if(active&&entries.some(e=>e.target===active&&!e.isIntersecting)){stop();}},{threshold:.6});videos.forEach(v=>vi.observe(v));
btn.addEventListener('click',()=>{if(paused)stop();});document.addEventListener('visibilitychange',()=>{document.body.classList.toggle('tab-hidden',document.hidden);if(document.hidden)stop();});
})();