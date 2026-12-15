// 区切りの帯の動き（本番でも使う）
// 画面に入ったら縁取り線の英字が1文字ずつ立ち上がる（入るたびにくり返す）。動きを減らす設定の端末では CSS 側で止める
(function(){
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{threshold:.4});
  document.querySelectorAll('.band-rise').forEach(el=>io.observe(el));
})();
// 会社紹介（ABOUT US）の写真：画面に入ったら1回だけ現れて、写真の切り替えを始める
(function(){
  // 写真の枠は閉じた状態（clip-path）だと「見えていない」と判定されるので、外側の .about-grid を見張る
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const p=e.target.querySelector('.about-photo');if(p)p.classList.add('on');io.unobserve(e.target);}}),{threshold:.25});
  document.querySelectorAll('.about-grid').forEach(el=>io.observe(el));
})();
