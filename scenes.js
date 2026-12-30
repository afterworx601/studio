(() => {
  const panel = document.querySelector('.panorama');
  const scenes = [...panel.querySelectorAll('.scene')];
  const thumbs = [...panel.querySelectorAll('.thumb')];
  const [prev,next] = panel.querySelectorAll('.arrow');
  const controls = panel.querySelector('.controls');
  let at = 0, touch;
  function show(index) {
    at = (index + scenes.length) % scenes.length;
    scenes.forEach((scene,i) => {
      scene.setAttribute('aria-hidden',String(i!==at));
      thumbs[i].setAttribute('aria-pressed',String(i===at));
    });
    panel.querySelector('.meter strong').textContent = String(at+1).padStart(2,'0');
    controls.dataset.index = String(at);
    controls.querySelector('.sr').textContent = thumbs[at].getAttribute('aria-label');
  }
  thumbs.forEach((el,i) => el.addEventListener('click',()=>show(i)));
  prev.addEventListener('click',()=>show(at-1));
  next.addEventListener('click',()=>show(at+1));
  controls.addEventListener('keydown',event=>{
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key==='Home') show(0);
    else if (event.key==='End') show(scenes.length-1);
    else show(at+(event.key==='ArrowRight'?1:-1));
    thumbs[at].focus({preventScroll:true});
  });
  panel.addEventListener('touchstart',e=>{
    touch=e.touches.length===1?e.touches[0]:null;
  },{passive:true});
  panel.addEventListener('touchcancel',()=>{touch=null});
  panel.addEventListener('touchend',e=>{
    if (!touch) return;
    const dx=e.changedTouches[0].clientX-touch.clientX, dy=e.changedTouches[0].clientY-touch.clientY;
    if(Math.abs(dx)>58 && Math.abs(dy)<Math.abs(dx)*.55)show(at+(dx<0?1:-1));
    touch=null;
  },{passive:true});
  controls.hidden=false;
})();
