document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded',()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* intro: ketik sandi SAMMY, bola memantul, lalu layar menutup seperti lingkaran */
const intro=$('#intro'),pw=$('#pw'),st=$('#st'),pct=$('#pct'),bar=$('.meter i');
const WORD='SAMMY',CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';
let done=false,locked=0,t0=performance.now();const TOTAL=reduce?200:4000;
document.body.style.overflow='hidden';
const end=()=>{if(done)return;done=true;intro.classList.add('go');document.body.style.overflow='';setTimeout(()=>intro.remove(),1400);type();};
(function tick(now){
  const p=Math.min((now-t0)/TOTAL,1);
  bar.style.width=p*100+'%';pct.textContent=Math.round(p*100);
  locked=Math.min(5,Math.floor((p-.12)/.14));
  pw.textContent=[...WORD].map((c,i)=>i<locked?c:CH[Math.random()*CH.length|0]).join('');
  if(locked>=5&&!pw.classList.contains('ok')){pw.classList.add('ok');st.textContent='Akses diberikan. Selamat datang!';}
  if(p<1&&!done)requestAnimationFrame(tick);else end();
})(t0);
intro.addEventListener('click',end);
/* mengetik */
const text='Suka coding, bermain basket, dan teka-teki',tg=$('#typing');let ty=false;
function type(){if(ty)return;ty=true;if(reduce){tg.textContent=text;return;}let i=0;(function n(){if(i<text.length){tg.textContent+=text[i++];setTimeout(n,65);}})();}
/* menu */
const bg=$('.burger'),mn=$('#menu');
const setM=o=>{mn.classList.toggle('open',o);bg.classList.toggle('x',o);bg.setAttribute('aria-expanded',o);};
bg.onclick=()=>setM(!mn.classList.contains('open'));$$('a',mn).forEach(a=>a.onclick=()=>setM(false));
/* scroll: progres, navbar, tombol atas */
const nav=$('.nav'),pb=$('.bar'),up=$('.up');
const sc=()=>{const h=document.documentElement,m=h.scrollHeight-h.clientHeight;pb.style.width=(m>0?h.scrollTop/m*100:0)+'%';nav.classList.toggle('s',h.scrollTop>20);up.classList.toggle('show',h.scrollTop>600);};
addEventListener('scroll',sc,{passive:true});sc();
up.onclick=()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'});
const links=$$('#menu a');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id));}),{rootMargin:'-40% 0px -55% 0px'});
$$('section[id]').forEach(s=>spy.observe(s));
/* muncul, hitung angka, meter */
const ro=new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('vis');if(e.target.classList.contains('meters'))e.target.classList.add('in');o.unobserve(e.target);}),{threshold:.15});
$$('.rv').forEach(el=>ro.observe(el));
const co=new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);const n=+e.target.dataset.n;if(reduce){e.target.textContent=n;return;}let s=null;const f=t=>{s=s||t;const p=Math.min((t-s)/1200,1);e.target.textContent=Math.round(n*p);if(p<1)requestAnimationFrame(f);};requestAnimationFrame(f);}),{threshold:.6});
$$('[data-n]').forEach(el=>{el.textContent='0';co.observe(el);});
/* kartu nama: miring mengikuti kursor */
const bd=$('#badge');
if(!reduce&&matchMedia('(hover:hover)').matches){const l=bd.parentElement;
l.addEventListener('mousemove',e=>{const r=l.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;bd.style.transform=`rotateY(${x*18}deg) rotateX(${-y*14}deg)`;});
l.addEventListener('mouseleave',()=>bd.style.transform='');}
/* sandi Caesar */
const out=$('#out'),sh=$('#shift'),ENC='ZHOFRPH';
sh.oninput=()=>{const k=+sh.value;$('#sv').textContent=k;const r=[...ENC].map(c=>String.fromCharCode((c.charCodeAt(0)-65-k+26)%26+65)).join('');out.textContent=r;const ok=r==='WELCOME';out.classList.toggle('win',ok);$('#msg').textContent=ok?'Terbuka! Selamat datang di dunia Sammy.':'Belum terbuka.';$('#mys').hidden=!ok;};
/* lightbox */
const lb=$('#lb'),li=$('img',lb),lp=$('p',lb);
$$('img[data-zoom]').forEach(im=>im.onclick=()=>{li.src=im.currentSrc||im.src;li.alt=im.alt;lp.textContent=im.alt;lb.classList.add('open');});
lb.onclick=()=>lb.classList.remove('open');
addEventListener('keydown',e=>{if(e.key==='Escape'){lb.classList.remove('open');setM(false);openP(false);}});

/* playlist rahasia */
const pl=$('#pl'),pe=$('#pe'),au=new Audio();let cur=null;
const lis=$$('#pl li'),setP=(li,on)=>{li.classList.toggle('on',on);$('.pp',li).innerHTML=on?'&#10074;&#10074;':'&#9654;';};
const openP=o=>{pl.classList.toggle('open',o);pl.setAttribute('aria-hidden',!o);if(!o){au.pause();lis.forEach(l=>setP(l,false));}};
$('#mys').onclick=()=>openP(true);$('.pc').onclick=()=>openP(false);
pl.addEventListener('click',e=>{if(e.target===pl)openP(false);});
lis.forEach(li=>{
  $('.pp',li).onclick=()=>{
    pe.textContent='';
    if(cur===li){if(au.paused){au.play();setP(li,true);}else{au.pause();setP(li,false);}return;}
    lis.forEach(l=>setP(l,false));cur=li;au.src=li.dataset.src;
    au.play().then(()=>setP(li,true)).catch(()=>{setP(li,false);cur=null;pe.innerHTML='File lagu belum ditemukan di folder <b>musik</b>. <a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query='+encodeURIComponent(li.dataset.q)+'">Cari di YouTube</a>';});
  };
  $('.pr',li).onclick=e=>{if(cur===li&&au.duration){const r=e.currentTarget.getBoundingClientRect();au.currentTime=(e.clientX-r.left)/r.width*au.duration;}};
});
au.ontimeupdate=()=>{if(cur&&au.duration)$('u',cur).style.width=au.currentTime/au.duration*100+'%';};
au.onended=()=>{const i=lis.indexOf(cur),n=lis[(i+1)%lis.length];setP(cur,false);cur=null;$('.pp',n).click();};
/* komentar */
const DB='https://hello-e0420-default-rtdb.asia-southeast1.firebasedatabase.app';
const cf=$('#cf'),cl=$('#cl'),cn=$('#cn'),cm=$('#cm'),ctog=$('#ctog');let cdata=[],last=0;
const render=()=>{
  cl.textContent='';cn.textContent=cdata.length;
  if(!cdata.length){const p=document.createElement('p');p.className='ce';p.textContent='Belum ada komentar. Jadilah yang pertama!';cl.append(p);return;}
  cdata.forEach(c=>{const d=document.createElement('div'),b=document.createElement('b'),t=document.createElement('time'),p=document.createElement('p');
    d.className='ci';b.textContent=c.nama;t.textContent=new Date(c.waktu).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});p.textContent=c.pesan;
    d.append(b,t,p);cl.append(d);});
};
const loadC=async()=>{
  try{
    if(DB){const j=await(await fetch(DB+'/komentar.json?orderBy="$key"&limitToLast=50')).json()||{};cdata=Object.values(j).sort((a,b)=>b.waktu-a.waktu);}
    else cdata=JSON.parse(localStorage.getItem('kmt')||'[]');
  }catch(e){cdata=[];cm.textContent='Komentar gagal dimuat.';}
  render();
};
const showC=o=>{cl.hidden=!o;ctog.setAttribute('aria-expanded',o);ctog.firstChild.textContent=o?'Sembunyikan komentar (':'Lihat komentar (';};
ctog.onclick=()=>showC(cl.hidden);
cf.onsubmit=async e=>{
  e.preventDefault();
  if(cf.web.value)return;
  if(Date.now()-last<30000){cm.textContent='Tunggu sebentar sebelum mengirim lagi.';return;}
  const item={nama:cf.nama.value.trim().slice(0,30),pesan:cf.pesan.value.trim().slice(0,300),waktu:Date.now()};
  if(!item.nama||!item.pesan)return;
  cm.textContent='Mengirim...';
  try{
    if(DB){const r=await fetch(DB+'/komentar.json',{method:'POST',body:JSON.stringify(item)});if(!r.ok)throw 0;}
    else{const a=JSON.parse(localStorage.getItem('kmt')||'[]');a.unshift(item);localStorage.setItem('kmt',JSON.stringify(a));}
    last=Date.now();cf.reset();cm.textContent='Terima kasih, komentarmu terkirim!';await loadC();showC(true);
  }catch(e){cm.textContent='Gagal mengirim. Coba lagi nanti.';}
};
showC(false);loadC();
});
