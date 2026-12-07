// 区切りの帯の動き（本番でも使う）
// 画面に入ったら縁取り線の英字が1文字ずつ立ち上がる（入るたびにくり返す）。動きを減らす設定の端末では CSS 側で止める
(function(){
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{threshold:.4});
  document.querySelectorAll('.band-rise').forEach(el=>io.observe(el));
})();
