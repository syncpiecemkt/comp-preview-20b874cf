// 区切りの帯の動き（本番でも使う）
(function(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // A：言葉が下から入れ替わる。黒いピルの幅も言葉に合わせて変える
  document.querySelectorAll('.slot').forEach(slot=>{
    const words=slot.dataset.words.split(',');let i=0;
    const fit=()=>{slot.style.width=slot.firstElementChild.offsetWidth+'px';};
    fit();addEventListener('resize',fit);
    if(reduce)return;
    setInterval(()=>{
      if(!slot.offsetParent)return;
      i=(i+1)%words.length;
      const old=slot.firstElementChild;old.classList.add('out');
      const nw=document.createElement('span');nw.textContent=words[i];nw.className='in';slot.appendChild(nw);
      slot.style.width=nw.offsetWidth+'px';
      requestAnimationFrame(()=>requestAnimationFrame(()=>nw.classList.remove('in')));
      setTimeout(()=>old.remove(),700);
    },2200);
  });
  // B：画面に入ったら文字が1文字ずつ立ち上がる（入るたびにくり返す）
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{threshold:.4});
  document.querySelectorAll('.band-rise').forEach(el=>io.observe(el));
  // C：スクロールに合わせて2段が逆向きに動く
  const rows=[...document.querySelectorAll('.band-shift')];
  const move=()=>rows.forEach(el=>{if(!el.offsetParent)return;const r=el.getBoundingClientRect();const p=(innerHeight-r.top)/(innerHeight+r.height);
    el.querySelector('.r1').style.transform='translateX('+(-p*30)+'%)';el.querySelector('.r2').style.transform='translateX('+(-30+p*30)+'%)';});
  if(!reduce){addEventListener('scroll',move,{passive:true});addEventListener('resize',move);}
  move();
  document.addEventListener('bandchange',()=>{move();document.querySelectorAll('.slot').forEach(s=>s.style.width=s.firstElementChild.offsetWidth+'px');});
})();
