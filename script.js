// ===== Ilustrasi produk (SVG) — ganti dengan foto asli Anda =====
const O = 'stroke="#0e1020" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const L = 'fill="none" stroke="#0e1020" stroke-width="2.5" stroke-linecap="round" opacity=".55"';
const logo = (x,y,s,c) => `<text x="${x}" y="${y}" font-family="Unbounded,sans-serif" font-weight="800" font-size="${s}" text-anchor="middle" fill="${/^#(f|e)/i.test(c)?'#0e1020':'#fff'}">LOQOD</text>`;
const shapes = {
  tee: c => `<path fill="${c}" ${O} d="M70 30Q100 55 130 30L180 55L162 95L145 87V175H55V87L38 95L20 55Z"/>${logo(100,100,15,c)}`,
  hoodie: c => `<path fill="${c}" ${O} d="M68 45Q70 8 100 8T132 45L165 60L188 160L160 167L146 108V180H54V108L40 167L12 160L35 60Z"/><path ${L} d="M70 45Q100 78 130 45M90 66V94M110 66V94M70 160L82 130H118L130 160Z"/>${logo(100,115,14,c)}`,
  jacket: c => `<path fill="${c}" ${O} d="M65 30L100 18L135 30L170 50L188 162L162 168L147 100V178H53V100L38 168L12 162L30 50Z"/><path ${L} d="M100 40V178M65 30L100 50L135 30M65 135L80 120M135 135L120 120M53 165H147"/><path fill="#ff5a2b" d="M112 68h26v9h-26z"/>`,
  pants: c => `<path fill="${c}" ${O} d="M60 15H140L162 185H116L100 72L84 185H38Z"/><path ${L} d="M60 30H140M100 30V70M52 100h25v28H49M148 100h-25v28h28"/>`,
  shorts: c => `<path fill="${c}" ${O} d="M55 40H145L165 140L112 148L100 100L88 148L35 140Z"/><path ${L} d="M55 56H145M94 56l-6 22M106 56l6 22"/>`,
  sneaker: c => `<path fill="${c}" ${O} d="M22 128L30 76Q55 92 70 70L96 68L135 108Q182 115 186 140V150H22Z"/><path fill="#fff" ${O} d="M18 140H188Q190 166 168 166H36Q18 166 18 150Z"/><path ${L} d="M88 82l-14 15M102 94l-14 15M116 107l-13 14M25 118Q75 135 112 122"/><circle cx="52" cy="112" r="11" fill="#ff5a2b" ${O}/>`,
  cap: c => `<path fill="${c}" ${O} d="M35 125Q35 50 105 52T165 125Z"/><path fill="${c}" ${O} d="M100 122Q170 108 192 140Q150 148 100 122Z"/><path ${L} d="M105 52Q70 75 72 124M105 52Q135 75 135 115"/>${logo(100,108,12,c)}`,
  tote: c => `<path fill="none" ${O} d="M68 75V55Q70 25 100 25T132 55V75"/><path fill="${c}" ${O} d="M40 68H160L170 180H30Z"/>${logo(100,130,19,c)}`
};
const art = (t,c) => `<svg viewBox="0 0 200 200" aria-hidden="true">${shapes[t](c)}</svg>`;

// ===== Data contoh =====
const P = [
 [1,'Jaket Hujan Kota','jacket','Jaket','Pria',649000,['#2338e0','#0e1020','#ff5a2b'],'Baru'],
 [2,'Hoodie Santai Tebal','hoodie','Atasan','Wanita',459000,['#ff5a2b','#b9a7ff','#0e1020'],'Terlaris'],
 [3,'Kaos Boxy Loqod','tee','Atasan','Pria',199000,['#ffffff','#0e1020','#2338e0'],''],
 [4,'Celana Kargo Gerak','pants','Bawahan','Pria',429000,['#6b7356','#0e1020','#c9bfa8'],'Terlaris'],
 [5,'Sepatu Langkah 01','sneaker','Sepatu','Wanita',799000,['#2338e0','#eeeeee','#ff5a2b'],'Baru'],
 [6,'Celana Pendek Akhir Pekan','shorts','Bawahan','Wanita',249000,['#b9a7ff','#0e1020','#c9bfa8'],''],
 [7,'Topi Enam Panel','cap','Aksesori','Pria',149000,['#0e1020','#ff5a2b','#2338e0'],''],
 [8,'Tas Tote Harian','tote','Aksesori','Wanita',179000,['#c9bfa8','#2338e0','#0e1020'],''],
 [9,'Kaos Crop Pagi','tee','Atasan','Wanita',179000,['#ffd23f','#ffffff','#ff5a2b'],'Baru'],
 [10,'Sepatu Lintas Kota','sneaker','Sepatu','Pria',879000,['#0e1020','#6b7356','#eeeeee'],'']
].map(([id,name,type,cat,gender,price,colors,tag])=>({id,name,type,cat,gender,price,colors,tag,c:0}));

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const rp = n => 'Rp' + n.toLocaleString('id-ID');
const byId = id => P.find(p => p.id === +id);
const load = (k,d) => { try { return JSON.parse(localStorage.getItem(k)) || d } catch { return d } };
const save = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };
let cart = load('loqod-cart', []), wish = load('loqod-wish', []);
let state = {cat:'Semua', gender:'Semua', q:'', wishOnly:false, sort:'pop'};
function toast(msg){ $('#toast .toast-body').textContent=msg; bootstrap.Toast.getOrCreateInstance('#toast',{delay:2200}).show() }

// ===== Hero =====
const slides = [
 ['Pakai gayamu,<br>bukan gaya orang.','Streetwear lokal yang nyaman dipakai dari pagi sampai malam.','#2338e0','#fff','#4a5cf0','jacket','#ff5a2b'],
 ['Langkah baru,<br>warna berani.','Sepatu Langkah 01 hadir dalam tiga warna.','#cfd8ff','#0e1020','#fff','sneaker','#2338e0'],
 ['Santai itu<br>ada seninya.','Hoodie tebal, potongan longgar, adem dipakai di ruang ber-AC.','#ff5a2b','#0e1020','#ff8a66','hoodie','#b9a7ff']
];
$('#slides').innerHTML = slides.map(([h,p,bg,fg,halo,t,c],i)=>`<div class="carousel-item${i?'':' active'}" style="background:${bg};color:${fg};--halo:${halo}"><div class="container py-5"><div class="row align-items-center g-4 pb-4"><div class="col-lg-6"><h1 class="display-4 fw-bold">${h}</h1><p class="lead my-4">${p}</p><a class="btn btn-lg rounded-pill px-4" style="background:${fg};color:${bg}" href="#produk">Belanja sekarang →</a></div><div class="col-lg-6 art">${art(t,c)}</div></div></div></div>`).join('');
$('#dots').innerHTML = slides.map((_,i)=>`<button type="button" data-bs-target="#hero" data-bs-slide-to="${i}" aria-label="Slide ${i+1}"${i?'':' class="active"'}></button>`).join('');
new bootstrap.Carousel('#hero',{ride:matchMedia('(prefers-reduced-motion: reduce)').matches?false:'carousel',interval:5000});

// ===== Kategori & grid =====
$('#cats').innerHTML = [['Jaket','jacket','#2338e0'],['Atasan','hoodie','#ff5a2b'],['Bawahan','pants','#6b7356'],['Sepatu','sneaker','#b9a7ff']]
 .map(([n,t,c])=>`<div class="col-6 col-lg-3"><button class="cat btn btn-light w-100 h-100 text-start p-3 rounded-4 fw-bold" data-cat="${n}">${art(t,c)}${n} →</button></div>`).join('');
function render(){
  $('#chips').innerHTML = ['Semua','Jaket','Atasan','Bawahan','Sepatu','Aksesori'].map(c=>`<button class="btn btn-sm rounded-pill px-3 ${c===state.cat?'btn-dark':'btn-outline-dark'}" data-chip="${c}">${c}</button>`).join('')
    + (state.gender!=='Semua'?`<button class="btn btn-sm rounded-pill px-3 btn-primary" data-gender="Semua">${state.gender} ✕</button>`:'');
  let list = P.filter(p=>(state.cat==='Semua'||p.cat===state.cat)&&(state.gender==='Semua'||p.gender===state.gender)&&p.name.toLowerCase().includes(state.q)&&(!state.wishOnly||wish.includes(p.id)));
  if(state.sort==='low') list.sort((a,b)=>a.price-b.price);
  if(state.sort==='high') list.sort((a,b)=>b.price-a.price);
  $('#grid').innerHTML = list.map(p=>`<div class="col-6 col-md-4 col-xl-3"><div class="card h-100 border-0 product">
    <div class="position-relative">
      <button class="thumb ratio ratio-4x3 border-0 rounded-4" data-open="${p.id}" aria-label="Lihat ${p.name}">${art(p.type,p.colors[p.c])}</button>
      ${p.tag?`<span class="badge text-bg-primary rounded-pill position-absolute top-0 start-0 m-2">${p.tag}</span>`:''}
      <button class="btn btn-light rounded-circle position-absolute top-0 end-0 m-2 heart${wish.includes(p.id)?' on':''}" data-wish="${p.id}" aria-label="Favoritkan ${p.name}" aria-pressed="${wish.includes(p.id)}">${wish.includes(p.id)?'♥':'♡'}</button>
    </div>
    <div class="card-body px-0"><h3 class="card-title h6 fw-bold mb-1">${p.name}</h3><div class="small text-secondary">${p.cat} · ${p.gender}</div><div class="fw-bold">${rp(p.price)}</div>
    <div class="sw">${p.colors.map((c,i)=>`<button style="--c:${c}" class="${i===p.c?'on':''}" data-color="${p.id}:${i}" aria-label="Warna ${i+1}"></button>`).join('')}</div></div></div></div>`).join('')
    || '<div class="col-12"><div class="alert alert-secondary">Belum ada produk yang cocok. Ubah filter atau kata pencarian.</div></div>';
  $('#wishCount').textContent = wish.length;
}

// ===== Detail produk =====
const sizesFor = p => p.cat==='Sepatu'?['38','39','40','41','42','43']:p.cat==='Aksesori'?['All size']:['S','M','L','XL'];
function openProduct(id){
  const p=byId(id), m=$('#modal'), sizes=sizesFor(p); let size=sizes.length===1?sizes[0]:null;
  const draw=()=>{ m.querySelector('.modal-content').innerHTML=`<div class="modal-header"><h2 class="modal-title h5" id="modalTitle">${p.name}</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button></div>
    <div class="modal-body"><div class="row g-3"><div class="col-md-6"><div class="bg-light rounded-4 p-4">${art(p.type,p.colors[p.c])}</div></div>
    <div class="col-md-6"><p class="h4 fw-bold">${rp(p.price)}</p>
    <div class="sw mb-3">${p.colors.map((c,i)=>`<button style="--c:${c}" class="${i===p.c?'on':''}" data-mc="${i}" aria-label="Warna ${i+1}"></button>`).join('')}</div>
    <p class="fw-bold mb-2">Pilih ukuran</p><div class="d-flex flex-wrap gap-2 mb-3">${sizes.map(s=>`<button class="btn btn-sm ${s===size?'btn-dark':'btn-outline-dark'}" data-size="${s}">${s}</button>`).join('')}</div>
    <button class="btn btn-primary w-100 rounded-pill" data-buy>Masukkan ke tas</button><p class="small text-danger mt-2 mb-0 note" role="status"></p></div></div></div>` };
  draw();
  const box=bootstrap.Modal.getOrCreateInstance(m);
  m.onclick=e=>{ const t=e.target.closest('button'); if(!t) return;
    if(t.dataset.mc){p.c=+t.dataset.mc;draw();render()}
    if(t.dataset.size){size=t.dataset.size;draw()}
    if(t.hasAttribute('data-buy')){ if(!size) return m.querySelector('.note').textContent='Pilih ukuran dulu, ya.'; add(p.id,size,p.c); m.addEventListener('hidden.bs.modal',openCart,{once:true}); box.hide() } };
  box.show();
}

// ===== Tas belanja =====
function add(id,size,c){ const f=cart.find(i=>i.id===id&&i.size===size&&i.c===c); f?f.q++:cart.push({id,size,c,q:1}); renderCart(); toast(byId(id).name+' masuk ke tas') }
function renderCart(){
  cart = cart.filter(i=>i.q>0&&byId(i.id)); save('loqod-cart',cart);
  const sub=cart.reduce((s,i)=>s+byId(i.id).price*i.q,0), free=500000;
  $('#cartCount').textContent=cart.reduce((s,i)=>s+i.q,0); $('#subtotal').textContent=rp(sub);
  $('#shipText').textContent=sub>=free?'Kamu dapat gratis ongkir!':`Tambah ${rp(free-sub)} lagi untuk gratis ongkir`;
  const pct=Math.min(100,sub/free*100);
  $('#shipBar').style.width=pct+'%';
  $('#items').innerHTML=cart.map((i,n)=>{const p=byId(i.id);return `<li class="list-group-item px-0 d-flex gap-3"><div class="mini bg-light rounded-3">${art(p.type,p.colors[i.c])}</div><div class="flex-grow-1"><div class="fw-bold">${p.name}</div><div class="small text-secondary">Ukuran ${i.size}</div><div class="btn-group btn-group-sm mt-1"><button class="btn btn-outline-secondary" data-q="${n}:-1" aria-label="Kurangi">−</button><span class="btn btn-outline-secondary disabled">${i.q}</span><button class="btn btn-outline-secondary" data-q="${n}:1" aria-label="Tambah">+</button></div></div><div class="fw-bold small">${rp(p.price*i.q)}</div></li>`}).join('')||'<li class="list-group-item px-0">Tasmu masih kosong. Yuk pilih produk.</li>';
}
function openCart(){ bootstrap.Offcanvas.getOrCreateInstance('#drawer').show() }

// ===== Padu padan =====
const groups=[['Atasan',P.filter(p=>p.cat==='Atasan'||p.cat==='Jaket')],['Bawahan',P.filter(p=>p.cat==='Bawahan')],['Sepatu',P.filter(p=>p.cat==='Sepatu')]];
let pick=[0,0,0], tone=[0,0,0];
function renderMix(){
  const sel=groups.map(([,l],i)=>l[pick[i]]);
  $('#figure').innerHTML=sel.map((p,i)=>art(p.type,p.colors[tone[i]])).join('');
  $('#pickers').innerHTML=sel.map((p,i)=>`<div class="mb-3"><div class="small mb-1">${groups[i][0]}</div><div class="d-flex align-items-center justify-content-between bg-white bg-opacity-10 rounded-pill p-1"><button class="btn btn-light rounded-circle" data-mix="${i}:-1" aria-label="${groups[i][0]} sebelumnya">←</button><div class="text-center lh-sm"><div class="fw-semibold">${p.name}</div><small>${rp(p.price)}</small></div><button class="btn btn-light rounded-circle" data-mix="${i}:1" aria-label="${groups[i][0]} berikutnya">→</button></div><div class="sw">${p.colors.map((c,n)=>`<button style="--c:${c}" class="${n===tone[i]?'on':''}" data-tone="${i}:${n}" aria-label="Warna ${n+1}"></button>`).join('')}</div></div>`).join('');
  $('#mixTotal').textContent=rp(sel.reduce((s,p)=>s+p.price,0));
}
$('#mixRandom').onclick=()=>{ pick=groups.map(([,l])=>Math.random()*l.length|0); tone=[0,1,2].map(()=>Math.random()*3|0); renderMix() };
$('#mixAdd').onclick=()=>{ groups.forEach(([,l],i)=>{const p=l[pick[i]]; add(p.id,p.cat==='Sepatu'?'40':'M',tone[i])}); toast('Outfit masuk. Ukuran awal M dan 40.'); openCart() };

// ===== Event =====
document.addEventListener('click',e=>{
  const t=e.target.closest('button,a'); if(!t||t.closest('#modal')) return; const d=t.dataset;
  if(d.open) openProduct(d.open);
  if(d.wish){ const id=+d.wish; wish=wish.includes(id)?wish.filter(x=>x!==id):[...wish,id]; save('loqod-wish',wish); render() }
  if(d.color){ const [id,c]=d.color.split(':'); byId(id).c=+c; render() }
  if(d.chip){ state.cat=d.chip; render() }
  if(d.cat){ Object.assign(state,{cat:d.cat,gender:'Semua'}); render(); $('#produk').scrollIntoView() }
  if(d.gender){ Object.assign(state,{gender:d.gender,cat:'Semua'}); render() }
  if(d.q){ const [n,v]=d.q.split(':'); cart[n].q+=+v; renderCart() }
  if(d.mix){ const [i,v]=d.mix.split(':').map(Number), len=groups[i][1].length; pick[i]=(pick[i]+v+len)%len; tone[i]=0; renderMix() }
  if(d.tone){ const [i,n]=d.tone.split(':'); tone[i]=+n; renderMix() }
  if(t.closest('#nav .navbar-nav') && $('#nav').classList.contains('show')) bootstrap.Collapse.getOrCreateInstance('#nav').hide()
});
$('#wishBtn').onclick=()=>{ state.wishOnly=!state.wishOnly; $('#wishBtn').setAttribute('aria-pressed',state.wishOnly); render(); $('#produk').scrollIntoView() };
$('#search').oninput=e=>{ state.q=e.target.value.toLowerCase().trim(); render() };
$('#searchForm').onsubmit=e=>{ e.preventDefault(); $('#produk').scrollIntoView() };
$('#sort').onchange=e=>{ state.sort=e.target.value; render() };
$('#checkout').onclick=()=>$('#payMsg').textContent=cart.length?'Ini versi contoh. Sambungkan ke layanan pembayaran agar bisa menerima pesanan.':'Tas masih kosong.';
$('#news').onsubmit=e=>{ e.preventDefault(); $('#newsMsg').textContent='Ini versi contoh, jadi email belum disimpan atau dikirim.'; e.target.reset() };

// ===== Hitung mundur drop (ubah tanggalnya di sini) =====
const target=new Date('2027-01-15T19:00:00+07:00');
function tick(){ const s=Math.max(0,(target-Date.now())/1000|0);
  $('#count').innerHTML=[['Hari',s/86400],['Jam',s%86400/3600],['Menit',s%3600/60],['Detik',s%60]].map(([l,v])=>`<div class="text-bg-dark rounded-4 text-center p-2 box"><div class="h3 fw-bold mb-0">${String(v|0).padStart(2,'0')}</div><small>${l}</small></div>`).join('') }
tick(); setInterval(tick,1000);
$('#dropArt').innerHTML=art('jacket','#2338e0');
render(); renderCart(); renderMix();
