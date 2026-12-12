/* عَبق — store logic */
const PRODUCTS=[
  {id:'noir', name:'عَبق نوار', note:'عود · مسك · بخور', price:1850, img:'assets/img/p1.jpg', size:'٥٠ مل'},
  {id:'rose', name:'عَبق روز',  note:'ورد طائفي · ليتشي', price:1650, img:'assets/img/p2.jpg', size:'٥٠ مل'},
  {id:'amber',name:'عَبق أمبر', note:'عنبر · لبان · فانيلا', price:1750, img:'assets/img/p3.jpg', size:'٥٠ مل'},
  {id:'musk', name:'عَبق مسك',  note:'مسك أبيض · زيت', price:950,  img:'assets/img/p4.jpg', size:'١٢ مل'}
];
const KEY='abq_cart_v1';
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>`${n.toLocaleString('en-US')} ج.م`;

let cart=[];
try{ cart=JSON.parse(localStorage.getItem(KEY))||[]; }catch(e){ cart=[]; }
const save=()=>localStorage.setItem(KEY,JSON.stringify(cart));
const count=()=>cart.reduce((s,i)=>s+i.q,0);
const total=()=>cart.reduce((s,i)=>s+i.q*i.price,0);

function addToCart(id,qty=1){
  const p=PRODUCTS.find(x=>x.id===id); if(!p) return;
  const line=cart.find(i=>i.id===id);
  if(line) line.q+=qty; else cart.push({id,q:qty,name:p.name,price:p.price,img:p.img,size:p.size});
  save(); paint(); openCart(); toast('اتضاف للسلة');
}
function paint(){
  $$('[data-cart-count]').forEach(el=>{ el.textContent=count(); if(el.classList.contains('cartbtn__n')) el.classList.toggle('on',count()>0); });
  const body=$('#drawerBody'); if(!body) return;
  if(!cart.length){ body.innerHTML='<p class="drawer__empty">السلة فاضية.<br><a href="shop.html" style="text-decoration:underline;color:var(--gold)">شوف المجموعة</a></p>'; }
  else body.innerHTML=cart.map((i,ix)=>`
    <div class="ci">
      <img class="ci__img" src="${i.img}" alt="">
      <div class="ci__main">
        <p class="ci__name">${i.name}</p>
        <p class="ci__meta">${i.size}</p>
        <div class="ci__row">
          <div class="qty"><button data-dec="${ix}" aria-label="تقليل">−</button><span>${i.q}</span><button data-inc="${ix}" aria-label="زيادة">+</button></div>
          <span class="ci__price">${money(i.q*i.price)}</span>
        </div>
        <button class="ci__rm" data-rm="${ix}">إزالة</button>
      </div>
    </div>`).join('');
  const t=$('#cartTotal'); if(t) t.textContent=money(total());
}
function openCart(){
  const d=$('#drawer'),o=$('#overlay'); if(!d) return;
  d.classList.add('open'); d.setAttribute('aria-hidden','false');
  if(o){ o.hidden=false; requestAnimationFrame(()=>o.classList.add('on')); }
  document.body.style.overflow='hidden';
}
function closeCart(){
  const d=$('#drawer'),o=$('#overlay'); if(!d) return;
  d.classList.remove('open'); d.setAttribute('aria-hidden','true');
  if(o){ o.classList.remove('on'); setTimeout(()=>o.hidden=true,500); }
  document.body.style.overflow='';
}
let tT;
function toast(m){ const t=$('#toast'); if(!t) return; t.textContent=m; t.classList.add('on'); clearTimeout(tT); tT=setTimeout(()=>t.classList.remove('on'),2200); }

function card(p){
  return `<article class="card reveal">
    <a class="card__media" href="product.html?p=${p.id}" aria-label="${p.name}">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
    </a>
    <div class="card__body">
      <a href="product.html?p=${p.id}"><h3 class="card__name">${p.name}</h3></a>
      <p class="card__note">${p.note} · ${p.size}</p>
      <p class="card__price">${money(p.price)}</p>
      <button class="card__add" data-add="${p.id}">أضف للسلة</button>
    </div>
  </article>`;
}
const grid=$('#productGrid'); if(grid) grid.innerHTML=PRODUCTS.map(card).join('');

document.addEventListener('click',e=>{
  const add=e.target.closest('[data-add]');
  if(add){ e.preventDefault(); addToCart(add.dataset.add); return; }
  if(e.target.closest('[data-cart-open]')){ e.preventDefault(); openCart(); return; }
  if(e.target.closest('[data-cart-close]')||e.target.id==='overlay'){ closeCart(); return; }
  const inc=e.target.closest('[data-inc]'),dec=e.target.closest('[data-dec]'),rm=e.target.closest('[data-rm]');
  if(inc){ cart[+inc.dataset.inc].q++; save(); paint(); }
  if(dec){ const i=+dec.dataset.dec; cart[i].q--; if(cart[i].q<1) cart.splice(i,1); save(); paint(); }
  if(rm){ cart.splice(+rm.dataset.rm,1); save(); paint(); }
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeCart(); });

const nav=$('#nav');
const onScroll=()=>{ if(nav) nav.classList.toggle('scrolled',window.scrollY>20); };
addEventListener('scroll',onScroll,{passive:true}); onScroll();

const burger=$('#burger'),menu=$('#menu');
if(burger&&menu){
  burger.addEventListener('click',()=>{
    const open=menu.classList.toggle('open');
    burger.setAttribute('aria-expanded',open); menu.setAttribute('aria-hidden',!open);
    document.body.style.overflow=open?'hidden':'';
  });
  $$('#menu a').forEach(a=>a.addEventListener('click',()=>{ menu.classList.remove('open'); burger.setAttribute('aria-expanded','false'); document.body.style.overflow=''; }));
}

const io=new IntersectionObserver(es=>{ es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } }); },{threshold:.1,rootMargin:'0px 0px -6% 0px'});
$$('.reveal').forEach((el,i)=>{ el.style.transitionDelay=`${Math.min(i%3,2)*120}ms`; io.observe(el); });

/* pyramid */
const PYR=[
  {t:'المقدمة', d:'أول ١٥ دقيقة. الحمضيات والتوابل اللي بتفتح الريحة، وده اللي حد بيشمه أول ما تدخل.', n:['برغموت','فلفل وردي','زعفران']},
  {t:'القلب', d:'من ١٥ دقيقة لـ ٣ ساعات. قلب العطر، وده اللي بيفضل معاك طول اليوم.', n:['عود','ورد','ياسمين']},
  {t:'القاعدة', d:'بعد ٣ ساعات. اللي بيفضل على الهدوم وآخر اليوم — أتقل وأدفأ.', n:['مسك','عنبر','بخور']}
];
const tabs=$$('.pyr__tab');
if(tabs.length){
  const up=i=>{
    tabs.forEach((t,ix)=>{ t.classList.toggle('on',ix===i); t.setAttribute('aria-selected',ix===i); });
    $('#pyrT').textContent=PYR[i].t;
    $('#pyrD').textContent=PYR[i].d;
    $('#pyrN').innerHTML=PYR[i].n.map(x=>`<span>${x}</span>`).join('');
  };
  tabs.forEach((t,i)=>t.addEventListener('click',()=>up(i)));
  up(0);
}

const co=$('#checkoutBtn');
if(co) co.addEventListener('click',()=>{
  if(!cart.length){ toast('السلة فاضية'); return; }
  const ref='AB-'+Math.floor(10000+Math.random()*89999);
  $('#drawerBody').innerHTML=`<div style="padding:34px 4px;text-align:center">
    <div style="width:52px;height:52px;border:1px solid var(--gold);border-radius:50%;color:var(--gold);display:grid;place-items:center;margin:0 auto 16px;font-size:20px">✓</div>
    <h4 style="font-family:'Amiri',serif;font-size:22px;margin:0 0 8px">تم استلام طلبك</h4>
    <p style="font-size:12.5px;color:var(--muted);line-height:2">رقم الطلب <span dir="ltr" style="color:var(--gold)">${ref}</span><br>هيتشحن خلال ٤٨ ساعة في علبة هدية.</p>
    <p style="font-size:10px;color:var(--muted);margin-top:16px;border-top:1px solid var(--line);padding-top:12px">نسخة تجريبية — مفيش دفع حقيقي ولا شحن.</p>
  </div>`;
  cart=[]; save(); paint(); toast('تم إنشاء الطلب (تجريبي)');
});
