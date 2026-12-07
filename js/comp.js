// カンプ用：打ち合わせ用パネル（本番では削除）
(function(){
  if(/export/.test(location.search))return; // 書き出し用：パネルを出さない
  const search=document.getElementById('search');
  if(!search||!document.getElementById('fv'))return; // トップだけ
  const row=(id,label,btns)=>'<div class="row"><span>'+label+'</span><div class="seg" id="'+id+'">'+btns.map((b,i)=>'<button'+(i?'':' class="on"')+' data-v="'+b[0]+'">'+b[1]+'</button>').join('')+'</div></div>';
  const p=document.createElement('div');
  p.className='comp-panel';
  p.innerHTML='<div class="ttl">打ち合わせ用パネル <button title="たたむ">－</button></div>'+row('segSearch','物件を探す',[['a','A 写真左'],['b','B 写真上'],['c','C 黒']])+row('segBand','区切りの帯',[['a','A 言葉'],['b','B 立ち上がる'],['c','C 左右']]);
  document.body.appendChild(p);
  const t=p.querySelector('.ttl button');
  const setMin=m=>{p.classList.toggle('min',m);t.textContent=m?'＋':'－';};
  t.addEventListener('click',()=>setMin(!p.classList.contains('min')));
  if(innerWidth<640)setMin(true);
  const bd=document.getElementById('segBand');
  bd.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;bd.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));document.documentElement.classList.remove('band-b','band-c');if(b.dataset.v!=='a')document.documentElement.classList.add('band-'+b.dataset.v);document.dispatchEvent(new Event('bandchange'));});
  const el=document.getElementById('segSearch');
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;el.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));search.classList.remove('s-a','s-b','s-c');search.classList.add('s-'+b.dataset.v);});
})();
