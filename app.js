const EMB='emblem.jpg';
const ICO='icon.jpg';
const logoH=()=>imgSrc(S.settings?.logo)||ICO;
const logoE=()=>imgSrc(S.settings?.logo)||EMB;
/* ================= ICONS ================= */
const IC={
grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
cart:'<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
box:'<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
user:'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
gem:'<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
edit:'<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/>',
trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
eye:'<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
minus:'<path d="M5 12h14"/>',
x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
chart:'<path d="M3 3v18h18"/><path d="M8 17V9"/><path d="M13 17V5"/><path d="M18 17v-3"/>',
clip:'<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
trend:'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
back:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
cap:'<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
img:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
ruler:'<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2"/>'
};
const ic=(n,s)=>`<svg class="ico" viewBox="0 0 24 24"${s?` style="width:${s}px;height:${s}px"`:''}>${IC[n]}</svg>`;
const LOGO=(s=40)=>`<svg width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="ga" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7c6d8"/><stop offset="1" stop-color="#c2416f"/></linearGradient><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b0285a"/><stop offset="1" stop-color="#6d0f2f"/></linearGradient></defs><path d="M32 4 56 24 32 30 8 24Z" fill="url(#ga)"/><path d="M8 24 32 30 32 60Z" fill="url(#gb)"/><path d="M56 24 32 30 32 60Z" fill="#8e1a44"/><path d="M32 4 44 24 32 30 20 24Z" fill="#fde3ec" opacity=".55"/></svg>`;

/* ================= DATA (Supabase) ================= */
const SUPABASE_URL='https://fcxnwghspxqjoyvcnmli.supabase.co';
const SUPABASE_KEY='sb_publishable_BGPJJs9pJTxZBgC9W2Diyw_SrR0O3jn';
const STATUSES=['Pending','Confirmed','Preparing','Ready','Completed','Cancelled'];
const SCOL={Pending:['#fff1d6','#a5620b'],Confirmed:['#dfeafe','#2453b8'],Preparing:['#efe3fb','#7a33c4'],Ready:['#d9f5e6','#137a45'],Completed:['#f6e3e9','#7d1029'],Cancelled:['#eee','#666']};
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-3);
const now=()=>new Date().toISOString();
const DEFAULT_SETTINGS={signerName:'',signerTitle:'Authorized Officer',signature:'',name:'PSEM-BUSC Vault',ay:'AY 2026-2027',tagline:'Official merchandise · Mix & Match bundles',pickup:'Mining Engineering Department, BU campus',gcashName:'',gcashNumber:'',footer:'PSEM-BUSC · Philippine Society of Mining Engineers — Bicol University Student Chapter',about:'PSEM Vault is the official merch shop of the Philippine Society of Mining Engineers – Bicol University Student Chapter. Order online, pay by cash or GCash, and pick up your items on campus.',contact:''};
let sb=null,AUTH=null,storageOK=true,BUSY=false;
let S={settings:{...DEFAULT_SETTINGS},products:[],bundles:[],orders:[],users:[],messages:[],me:null,session:null,carts:{}};
try{S.carts=JSON.parse(localStorage.getItem('psemvault:carts')||'{}')||{}}catch(e){S.carts={}}
function save(){try{localStorage.setItem('psemvault:carts',JSON.stringify(S.carts))}catch(e){}}
const mapP=r=>({guide:r.guide||'',id:r.id,name:r.name,price:+r.price,category:r.category||'',stock:r.stock,sizes:r.sizes||[],desc:r.description||'',img:r.img||'',colors:Array.isArray(r.colors)?r.colors:[],fits:Array.isArray(r.fits)?r.fits:[],status:r.status,createdAt:r.created_at});
const mapB=r=>({id:r.id,name:r.name,price:+r.price,pick:r.pick,cats:r.cats||[],desc:r.description||'',active:r.active});
const mapO=r=>({id:r.id,userId:r.user_id,buyerName:r.buyer_name||'',email:r.email||'',course:r.course||'',year:r.year_level||'',block:r.block||'',phone:r.phone||'',items:r.items||[],total:+r.total,payment:r.payment||'',ref:r.ref||'',paid:!!r.paid,notes:r.notes||'',status:r.status,history:r.history||[],createdAt:r.created_at});
const mapM=r=>({id:r.id,userId:r.user_id,name:r.name||'',email:r.email||'',course:r.course||'',block:r.block||'',subject:r.subject||'',body:r.body||'',read:!!r.read,at:r.created_at});
const mapU=r=>({id:r.id,name:r.name||'',email:r.email||'',course:r.course||'',year:r.year_level||'',block:r.block||'',phone:r.phone||'',role:r.role,createdAt:r.created_at});
function chk(res){if(res.error)throw res.error;return res.data}
function errMsg(e){const m=e?.message||String(e);if(/'(colors|fits|guide|year_level)' column/i.test(m))return'Run the latest update SQL in Supabase first, then try again.';if(/relation .* does not exist|Could not find the table|schema cache/i.test(m))return'The database isn’t set up yet. Run setup.sql in Supabase → SQL Editor.';if(/Failed to fetch|NetworkError|Load failed/i.test(m))return'No internet connection. Please try again.';return m}
async function loadPublic(){const [p,b,s]=await Promise.all([sb.from('products').select('*').order('created_at'),sb.from('bundles').select('*').order('created_at'),sb.from('settings').select('data').eq('id',1).maybeSingle()]);S.products=chk(p).map(mapP);S.bundles=chk(b).map(mapB);S.settings={...DEFAULT_SETTINGS,...(chk(s)?.data||{})}}
async function loadProfile(){S.me=null;S.session=AUTH?.id||null;if(!AUTH)return;const r=chk(await sb.from('profiles').select('*').eq('id',AUTH.id).maybeSingle());S.me=r?mapU(r):null}
async function loadPrivate(){if(!S.me){S.orders=[];S.users=[];S.messages=[];return}S.orders=chk(await sb.from('orders').select('*').order('created_at',{ascending:false})).map(mapO);if(S.me.role==='admin'){const [u,m]=await Promise.all([sb.from('profiles').select('*').order('created_at'),sb.from('messages').select('*').order('created_at',{ascending:false})]);S.users=chk(u).map(mapU);S.messages=chk(m).map(mapM)}else{S.users=[S.me];S.messages=[]}}
async function refresh(){await loadPublic();await loadProfile();await loadPrivate()}
function busy(on){BUSY=on;document.body.classList.toggle('busy',on)}
async function run(fn,ok){if(BUSY)return;busy(true);try{await fn();if(ok)toast(ok)}catch(e){console.error(e);toast(errMsg(e))}finally{busy(false)}}
const HOME=()=>location.origin+location.pathname;

/* ================= HELPERS ================= */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'₱'+Number(n||0).toLocaleString('en-PH',{maximumFractionDigits:2});
const fdate=(d,t)=>new Date(d).toLocaleString('en-US',t?{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'}:{month:'short',day:'numeric',year:'numeric'});
const me=()=>S.me;
const isAdmin=()=>me()?.role==='admin';
const prod=id=>S.products.find(p=>p.id===id);
const cart=()=>(S.carts[S.session]||(S.carts[S.session]=[]));
const cartCount=()=>cart().reduce((a,l)=>a+l.qty,0);
const imgSrc=s=>(typeof s==='string'&&(s.startsWith('data:image/')||s.startsWith(SUPABASE_URL+'/storage/v1/object/public/merch/')))?s:'';
const hx=c=>/^#[0-9a-f]{6}$/i.test(c?.hex||'')?c.hex:'#cccccc';
const hasC=p=>(p?.colors?.length||0)>0;
const totalStock=p=>hasC(p)?p.colors.reduce((a,c)=>a+(+c.stock||0),0):(+p.stock||0);
const cStock=(p,cn)=>hasC(p)?(+p.colors.find(c=>c.name===cn)?.stock||0):(+p.stock||0);
const mainImg=p=>imgSrc(p?.img)?p.img:((p?.colors||[]).map(c=>c.img).find(imgSrc)||'');
const cImg=(p,cn)=>{const c=p?.colors?.find(x=>x.name===cn);return imgSrc(c?.img)?c.img:(imgSrc(p?.img)?p.img:'')};
const fitAdd=(p,fn)=>Math.max(0,+(p?.fits?.find(f=>f.name===fn)?.add)||0);
const unitPrice=(p,fn)=>p.price+fitAdd(p,fn);
const minPrice=p=>p.price+(p.fits?.length?Math.min(...p.fits.map(f=>Math.max(0,+f.add||0))):0);
const pfrom=p=>(p.fits?.length&&new Set(p.fits.map(f=>Math.max(0,+f.add||0))).size>1?'from ':'')+money(minPrice(p));
const YRS=['1st Year','2nd Year','3rd Year','4th Year','5th Year'];
const cls=x=>[x.course,x.year,x.block?'Block '+x.block:''].filter(Boolean).join(' · ');
const vari=x=>[x.color,x.fit,x.size].filter(Boolean).join(' · ');
const ym=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')};
const dots=p=>hasC(p)?`<div class="dots">${p.colors.slice(0,6).map(c=>`<i title="${esc(c.name)}" style="background:${hx(c)}"></i>`).join('')}${p.colors.length>6?`<small>+${p.colors.length-6}</small>`:''}</div>`:'';
const pImg=(p,cls='')=>{const s=mainImg(p);return s?`<img src="${s}" alt="" class="${cls}" style="object-fit:contain;background:#fff">`:`<div class="ph ${cls}">${ic('box',30)}</div>`};
const sqImg=(src,id='')=>src?`<img ${id?`id="${id}" `:''}src="${src}" alt="" style="width:100%;aspect-ratio:1;object-fit:contain;display:block;background:#fff">`:`<div class="ph" style="aspect-ratio:1">${ic('box',30)}</div>`;
const cats=()=>[...new Set(S.products.filter(p=>p.category).map(p=>p.category))].sort();
const eligible=b=>S.products.filter(p=>p.status==='available'&&(!b.cats?.length||b.cats.includes(p.category)));
const sBadge=st=>`<span class="badge" style="background:${SCOL[st][0]};color:${SCOL[st][1]}">${st}</span>`;
function stockBadge(p){const n=totalStock(p);if(p.status==='soon')return'<span class="badge b-soon">Coming soon</span>';if(n<=0)return'<span class="badge b-out">Out of stock</span>';if(n<=5)return`<span class="badge b-low">Only ${n} left</span>`;return'<span class="badge b-in">In Stock</span>'}
function code(){const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s;do{s='PSEM-';for(let i=0;i<8;i++)s+=c[Math.floor(Math.random()*c.length)]}while(S.orders.some(o=>o.id===s));return s}
let tt;function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2600)}
const M=document.getElementById('modal');
function openModal(h){M.innerHTML=`<div class="sheet" role="dialog">${h}</div>`;M.classList.add('open')}
function closeModal(){M.classList.remove('open');M.innerHTML='';ui.bundle=null;ui.formImg=undefined}
M.addEventListener('click',e=>{if(e.target===M)closeModal()});
function ask(msg,yes,label='Yes, continue'){ui.askYes=yes;openModal(`<h3>Are you sure?</h3><p class="mut" style="margin:10px 0 20px">${esc(msg)}</p><div class="row"><button class="btn ghost" data-act="closeModal" style="flex:1">Cancel</button><button class="btn" data-act="askYes" style="flex:1">${esc(label)}</button></div>`)}
const mh=t=>`<div class="row" style="margin-bottom:14px"><h3>${esc(t)}</h3><button class="ibtn x" data-act="closeModal" aria-label="Close">${ic('x')}</button></div>`;

const ui={q:'',cat:'All',atab:'orders',ofilter:'All',oq:'',bundle:null,formImg:undefined,sel:new Set(),selMode:false,rstk:true,rm:ym(new Date()),pf:{colors:[],fits:[]}};

/* ================= RENDER ================= */
const route=()=>(location.hash.slice(1)||'shop');
let lastKey=null;
let animT;function setAnim(app,key){if(key!==lastKey){app.classList.add('anim');clearTimeout(animT);animT=setTimeout(()=>app.classList.remove('anim'),1600)}lastKey=key}
function stagger(){document.querySelectorAll('#app .stats,#app .grid,#app .grid2,#app #olist').forEach(c=>{[...c.children].forEach((el,i)=>el.style.setProperty('--i',Math.min(i,12)))})}
function render(){
  const u=me(),app=document.getElementById('app'),H=document.getElementById('hdr'),B=document.getElementById('bnav');
  const fv=document.querySelector('link[rel=icon]');if(fv&&fv.getAttribute('href')!==logoH())fv.setAttribute('href',logoH());
  if(ui.booting){H.hidden=true;B.hidden=true;app.innerHTML=`<div style="min-height:90vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px"><img src="${logoH()}" alt="" style="width:84px;height:84px;border-radius:50%;object-fit:cover;animation:pulse 1.2s ease-in-out infinite alternate"><p style="color:#fff;text-shadow:0 1px 3px rgba(80,0,20,.5)">Opening the Vault…</p></div>`;return}
  if(!AUTH||!u&&ui.fatal){H.hidden=true;B.hidden=true;setAnim(app,'login');app.innerHTML=vLogin();window.scrollTo(0,0);return}
  if(!u){H.hidden=true;B.hidden=true;setAnim(app,'setup');app.innerHTML=vSetup();return}
  let r=route();if(r==='admin'&&!isAdmin())r='shop';
  const n=cartCount(),cb=n?`<span class="cnt">${n}</span>`:'';
  const items=[['shop','Shop','grid'],['cart','Cart','cart'],['orders','Orders','box'],['dashboard','Me','user']];
  if(isAdmin())items.push(['admin','Admin','shield']);
  H.hidden=false;B.hidden=false;
  H.innerHTML=`<div class="hdr-in"><a class="brand" data-act="go" data-to="shop"><img src="${logoH()}" alt=""><span><b>${esc(S.settings.name.replace(/ ?Vault$/i,''))}</b><small>VAULT · ${esc(S.settings.ay.toUpperCase())}</small></span></a>
   <nav class="tnav">${items.map(([k,l,i])=>`<a class="${r===k?'on':''}" data-act="go" data-to="${k}">${ic(i)}${k==='dashboard'?'Dashboard':l}${k==='cart'?cb:''}</a>`).join('')}<a data-act="logout" title="Sign out">${ic('out')}</a></nav><a class="bell" data-act="bell" aria-label="Notifications">${ic('bell',22)}<span class="cnt" id="bellcnt" ${unread()?'':'hidden'}>${unread()}</span></a></div>`;
  B.innerHTML=items.map(([k,l,i])=>`<a class="${r===k?'on':''}" data-act="go" data-to="${k}">${ic(i,22)}${l}${k==='cart'?cb:''}</a>`).join('');
  const V={shop:vShop,cart:vCart,orders:vOrders,dashboard:vDash,profile:vProfile,admin:vAdmin,about:vAbout,contact:vContact}[r]||vShop;
  setAnim(app,r+(r==='admin'?ui.atab:''));
  app.innerHTML=V();
  if(r==='shop')renderGrid();
  if(r==='admin'&&ui.atab==='orders')renderOList();
  stagger();
  if(r==='admin'&&ui.atab==='store')initSig();else ui.sigDirty=false;
}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});

/* ---------- LOGIN ---------- */
function vLogin(){
  return `<style>.lg{min-height:92vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px 0}.lg h1{font-size:40px;margin-top:10px}.lg>img{width:min(340px,82vw);-webkit-mask-image:radial-gradient(ellipse 68% 68% at 50% 50%,#000 55%,transparent 100%);mask-image:radial-gradient(ellipse 68% 68% at 50% 50%,#000 55%,transparent 100%)}.gbtn{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;padding:13px;border:1px solid #e3d8dd;border-radius:12px;background:#fff;font-weight:600;font-size:16px;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.06)}</style>
  <div class="lg"><img src="${logoE()}" alt="PSEM-BUSC logo"><h1 class="silver">${esc(S.settings.name.replace(/^PSEM-BUSC /,'PSEM '))}</h1>
  <p style="color:#fff;margin:10px 0 4px;font-size:17px;text-shadow:0 1px 3px rgba(80,0,20,.5)">Sign in to access the official merch shop</p>
  <p class="serif" style="color:#fff;opacity:.9;font-size:12px;letter-spacing:.2em;margin-bottom:26px">PSEM-BUSC · ${esc(S.settings.ay)}</p>
  <div class="card" style="width:100%;max-width:420px;padding:22px;text-align:left">
   ${ui.fatal?`<p style="color:#b4182d;background:#fde0e3;padding:10px 12px;border-radius:10px;font-size:14px;margin:0 0 14px">${esc(ui.fatal)}</p>`:''}
   <button class="gbtn" data-act="google"><svg width="20" height="20" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>Sign in with Google</button>
   <p class="mut" style="text-align:center;margin:14px 0 4px;font-size:14px">Use your Google account to continue. New members will set up their profile after signing in.</p>
   <details style="margin-top:12px"><summary class="mut" style="cursor:pointer;font-size:14px;text-align:center">Or sign in with an email link</summary>
    <form data-form="emailLink" style="margin-top:12px"><label class="field"><span>Email</span><input class="inp" name="email" type="email" required placeholder="you@gmail.com"></label><button class="btn block">Send sign-in link</button></form></details>
  </div></div>`;
}
function vSetup(){
  const md=AUTH?.user_metadata||{};
  return `<div style="min-height:88vh;display:flex;align-items:center;justify-content:center"><div class="card" style="padding:24px;width:100%;max-width:460px"><div style="text-align:center"><img src="${logoH()}" alt="" style="width:64px;height:64px;border-radius:50%;object-fit:cover"></div><h2 style="color:var(--m);font-size:24px;text-align:center;margin-top:10px">Welcome to the Vault!</h2><p class="mut" style="text-align:center;margin:6px 0 20px">Set up your student profile to start shopping.</p>
  <form data-form="setup"><label class="field"><span>Full name</span><input class="inp" name="name" required maxlength="60" value="${esc(md.full_name||md.name||'')}"></label>
  <label class="field"><span>Email</span><input class="inp" value="${esc(AUTH?.email||'')}" disabled></label>
  <div class="row"><label class="field" style="flex:1"><span>Course</span><input class="inp" name="course" required maxlength="40" placeholder="BSEM"></label><label class="field" style="flex:1"><span>Year level</span><select class="inp" name="year" required><option value="">Select…</option>${YRS.map(y=>`<option>${y}</option>`).join('')}</select></label></div><label class="field"><span>Block</span><input class="inp" name="block" required maxlength="10" placeholder="A"></label>
  <button class="btn block">${ic('cap')} Save &amp; continue</button></form>
  <button class="btn ghost block" style="margin-top:10px" data-act="logout">Use a different account</button></div></div>`;
}

/* ---------- SHOP ---------- */
function vShop(){
  const s=S.settings,bs=S.bundles.filter(b=>b.active),cs=cats();
  return `<style>.hero{position:relative;overflow:hidden;border-radius:22px;padding:26px 22px 24px;text-align:center;background:linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.35);box-shadow:0 10px 30px rgba(90,0,25,.25)}.hero img{width:100%;max-width:380px;display:block;margin:0 auto 14px;border-radius:16px;-webkit-mask-image:radial-gradient(ellipse 70% 70% at 50% 50%,#000 55%,transparent 100%);mask-image:radial-gradient(ellipse 70% 70% at 50% 50%,#000 55%,transparent 100%)}.hero h1{font-size:32px}.hero p{color:#fff;margin:10px 0 0;text-shadow:0 1px 3px rgba(80,0,20,.5)}
  .bc{overflow:hidden;cursor:pointer}.bc .top{height:170px;position:relative;display:flex;align-items:center;justify-content:center;color:#fff;background:radial-gradient(circle at 50% 50%,rgba(255,235,245,.7),transparent 42%),linear-gradient(150deg,#d4112f,#e2457a 50%,#1f8a5b)}.bc .tag{position:absolute;top:12px;left:12px;background:#fff;color:var(--m);font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px}.bc .bd{padding:16px 18px}.bc h3{color:var(--m);font-size:20px}.price-pill{background:linear-gradient(90deg,#c4123a,#e2457a);color:#fff;font-weight:700;padding:8px 16px;border-radius:999px;font-size:17px;box-shadow:0 4px 12px rgba(120,10,50,.3)}
  .pc{overflow:hidden;cursor:pointer;display:flex;flex-direction:column}.pc .im{aspect-ratio:1;width:100%}.pc .bd{padding:12px 14px 14px}.pc .nm{font-weight:500;line-height:1.3;margin-bottom:8px}.pc .pr{font-family:Cinzel,serif;color:var(--m);font-size:21px;margin-top:8px;font-weight:700}
  .sbar{display:flex;gap:10px;align-items:center;margin-top:26px;flex-wrap:wrap}.sbox{flex:1 1 240px;display:flex;align-items:center;gap:8px;background:#fff;border-radius:999px;padding:0 16px;color:var(--mut)}.sbox input{border:0;outline:0;padding:13px 0;width:100%;background:none;font-size:15.5px}</style>
  <section class="hero"><img src="${logoE()}" class="${imgSrc(S.settings.logo)?'cl':''}" alt="PSEM-BUSC logo"><h1 class="silver">${esc(s.name)}</h1><p>${esc(s.tagline)}</p><p class="pk">${ic('pin',17)} Pickup: ${esc(s.pickup)}</p></section>
  ${bs.length?`<div class="sec-h">${ic('gem')} Mix &amp; Match Bundles</div><div class="grid2">${bs.map(b=>`<div class="card bc" data-act="openBundle" data-id="${b.id}"><div class="top"><span class="tag">MIX &amp; MATCH</span>${ic('gem',64)}</div><div class="bd"><h3>${esc(b.name)}</h3><p class="mut" style="margin:8px 0">${esc(b.desc)}</p><p class="mut" style="margin:0 0 12px">Pick any <b style="color:var(--m)">${b.pick}</b> items</p><div class="row"><span class="price-pill">${money(b.price)}</span><span class="sp"></span><b style="color:var(--m)">Choose →</b></div></div></div>`).join('')}</div>`:''}
  <div class="sbar"><label class="sbox">${ic('search')}<input id="q" placeholder="Search merch..." value="${esc(ui.q)}" autocomplete="off"></label>
   <div class="chips">${['All',...cs].map(c=>`<button class="chip ${ui.cat===c?'on':''}" data-act="setCat" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>
  <div class="sec-h">${ic('box')} Products</div>
  <div id="pgrid"></div>
  <div class="footer"><div style="margin-bottom:8px"><a data-act="go" data-to="about">About</a><a data-act="go" data-to="contact">Contact</a><a data-act="go" data-to="shop">Shop</a></div>© ${new Date().getFullYear()} ${esc(s.footer)}</div>`;
}
function renderGrid(){
  const g=document.getElementById('pgrid');if(!g)return;
  const q=ui.q.trim().toLowerCase();
  const list=S.products.filter(p=>p.status!=='hidden'&&(ui.cat==='All'||p.category===ui.cat)&&(!q||(p.name+' '+p.category+' '+p.desc).toLowerCase().includes(q)));
  g.innerHTML=list.length?`<div class="grid">${list.map(p=>`<div class="card pc" data-act="openProduct" data-id="${p.id}">${pImg(p,'im')}<div class="bd"><div class="nm">${esc(p.name)}</div>${dots(p)}${stockBadge(p)}<div class="pr">${pfrom(p)}</div></div></div>`).join('')}</div>`:`<div class="empty">${ic('box')}<p>${S.products.length?'No merch matches your search.':'Merch is coming soon. Check back later!'}</p></div>`;
}

function openProduct(id){
  const p=prod(id);if(!p)return;ui.pvId=id;
  const can=p.status==='available'&&totalStock(p)>0;
  const c0=hasC(p)?(p.colors.find(c=>(+c.stock||0)>0)||p.colors[0]).name:'';
  openModal(`${mh(p.name)}<style>.szs{display:flex;gap:8px;flex-wrap:wrap}.szs input{display:none}.szs label span{display:inline-block;min-width:46px;text-align:center;padding:9px 12px;border:1px solid var(--line);border-radius:10px;font-weight:600;cursor:pointer}.szs input:checked+span{background:var(--m);color:#fff;border-color:var(--m)}.qty{display:inline-flex;align-items:center;border:1px solid var(--line);border-radius:12px;overflow:hidden}.qty button{border:0;background:#fff;width:42px;height:42px;cursor:pointer;display:flex;align-items:center;justify-content:center}.qty input{width:48px;text-align:center;border:0;outline:0;font-weight:600}</style>
   <div id="pvbox" style="border-radius:14px;overflow:hidden;margin-bottom:14px;background:#fff;border:1px solid var(--line)">${sqImg(cImg(p,c0),'pvimg')}</div>
   <div class="row"><span id="pvprice" style="font-family:Cinzel,serif;font-size:26px;color:var(--m);font-weight:700">${money(unitPrice(p,p.fits?.[0]?.name))}</span><span class="sp"></span><span id="pvstock">${stockBadge(p)}</span></div>
   ${p.category?`<p class="mut" style="margin:6px 0 0">${esc(p.category)}</p>`:''}
   ${p.desc?`<p style="line-height:1.55">${esc(p.desc)}</p>`:''}
   ${hasC(p)?`<p style="font-weight:600;margin:16px 0 8px">Color: <span id="pvcn" style="font-weight:400">${esc(c0)}</span></p><div class="sws" data-change="pvar">${p.colors.map(c=>`<label title="${esc(c.name)}"><input type="radio" name="pcolor" value="${esc(c.name)}" ${c.name===c0?'checked':''} ${(+c.stock||0)<=0?'disabled':''}><span class="sw" style="background:${hx(c)}"></span></label>`).join('')}</div>`:''}
   ${p.fits?.length?`<p style="font-weight:600;margin:16px 0 8px">Fit</p><div class="szs" data-change="pvar">${p.fits.map((f,i)=>`<label><input type="radio" name="pfit" value="${esc(f.name)}" ${i===0?'checked':''}><span>${esc(f.name)}${+f.add>0?` · +${money(f.add)}`:''}</span></label>`).join('')}</div>`:''}
   ${p.sizes?.length?`<p style="font-weight:600;margin:16px 0 8px">Size</p><div class="szs">${p.sizes.map((s,i)=>`<label><input type="radio" name="psize" value="${esc(s)}" ${i===0?'checked':''}><span>${esc(s)}</span></label>`).join('')}</div>`:''}
   ${(S.settings.guides||[]).some(g=>g.id===p.guide)?`<button type="button" class="btn ghost sm" style="margin-top:12px" data-act="guide" data-id="${esc(p.guide)}">${ic('ruler',16)} Size guide</button>`:''}
   ${can?`<div class="row" style="margin-top:18px"><div class="qty"><button data-act="pq" data-d="-1" aria-label="Less">${ic('minus')}</button><input id="pqty" value="1" inputmode="numeric"><button data-act="pq" data-d="1" aria-label="More">${ic('plus')}</button></div><button class="btn" id="pvadd" style="flex:1" data-act="addCart" data-id="${p.id}">${ic('cart')} Add to cart</button></div>`:`<button class="btn block" disabled style="margin-top:18px">${p.status==='soon'?'Coming soon':'Out of stock'}</button>`}`);
  pvUpdate();
}
function pvUpdate(){
  const p=prod(ui.pvId);if(!p||!document.getElementById('pvstock'))return;
  const col=document.querySelector('input[name=pcolor]:checked')?.value||'',fit=document.querySelector('input[name=pfit]:checked')?.value||'';
  const bx=document.getElementById('pvbox');if(bx&&hasC(p)){const u=cImg(p,col);if((document.getElementById('pvimg')?.getAttribute('src')||'')!==u)bx.innerHTML=sqImg(u,'pvimg')}
  document.getElementById('pvprice').textContent=money(unitPrice(p,fit));
  const n=cStock(p,col);document.getElementById('pvstock').innerHTML=p.status==='soon'?stockBadge(p):stockBadge({...p,colors:[],stock:n});
  const cn=document.getElementById('pvcn');if(cn)cn.textContent=col;
  const ab=document.getElementById('pvadd');if(ab)ab.disabled=!(p.status==='available'&&n>0);
}

/* ---------- BUNDLE PICKER ---------- */
function openBundle(id){ui.bundle={id,picks:[]};drawBundle()}
function drawBundle(){
  const b=S.bundles.find(x=>x.id===ui.bundle.id);if(!b)return closeModal();
  const el=eligible(b).filter(p=>totalStock(p)>0),pk=ui.bundle.picks,full=pk.length>=b.pick;
  openModal(`${mh(b.name)}<p class="mut" style="margin-top:-6px">${esc(b.desc)}</p>
   <div class="card" style="padding:14px;margin:12px 0;box-shadow:none;background:var(--pink)"><div class="row"><b>Your picks (${pk.length}/${b.pick})</b><span class="sp"></span><b style="color:var(--m)">${money(b.price)}</b></div>
   ${pk.length?pk.map((x,i)=>`<div class="row" style="margin-top:8px"><span class="sp">${esc(prod(x.pid)?.name||'Item')}${vari(x)?` · <b>${esc(vari(x))}</b>`:''}</span><button class="ibtn red" style="width:34px;height:32px" data-act="bRemove" data-i="${i}">${ic('x',16)}</button></div>`).join(''):'<p class="mut" style="margin:8px 0 0;font-size:14px">Tap “Add” on items below.</p>'}</div>
   ${el.length?el.map(p=>`<div class="row" style="padding:10px 0;border-bottom:1px solid var(--line)">${mainImg(p)?`<img class="thumb" src="${mainImg(p)}" alt="">`:`<div class="thumb">${ic('box')}</div>`}<div class="sp" style="min-width:0"><div style="font-weight:500">${esc(p.name)}</div><div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px">${hasC(p)?`<select class="inp" id="bc-${p.id}" style="padding:6px 8px;width:auto">${p.colors.filter(c=>+c.stock>0).map(c=>`<option>${esc(c.name)}</option>`).join('')}</select>`:''}${p.fits?.length?`<select class="inp" id="bf-${p.id}" style="padding:6px 8px;width:auto">${p.fits.map(f=>`<option>${esc(f.name)}</option>`).join('')}</select>`:''}${p.sizes?.length?`<select class="inp" id="bs-${p.id}" style="padding:6px 8px;width:auto">${p.sizes.map(s=>`<option>${esc(s)}</option>`).join('')}</select>`:''}</div></div><button class="btn sm" data-act="bAdd" data-id="${p.id}" ${full?'disabled':''}>${ic('plus',16)} Add</button></div>`).join(''):'<p class="mut">No items are available for this bundle yet.</p>'}
   <button class="btn block" style="margin-top:16px" data-act="bConfirm" ${pk.length===b.pick?'':'disabled'}>${ic('cart')} Add bundle to cart</button>`);
}

/* ---------- CART ---------- */
function lineInfo(l){
  if(l.type==='bundle'){const b=S.bundles.find(x=>x.id===l.bid);const okp=l.picks.every(x=>{const p=prod(x.pid);return p&&p.status==='available'&&cStock(p,x.color||'')>0});return{name:b?.name||'Bundle',price:b?.price||0,img:'',ok:!!b&&okp,sub:l.picks.map(x=>(prod(x.pid)?.name||'Item')+(vari(x)?` (${vari(x)})`:'')).join(', ')}}
  const p=prod(l.pid);const ok=!!p&&p.status==='available'&&(!hasC(p)||p.colors.some(c=>c.name===l.color))&&cStock(p,l.color||'')>0&&(!p.fits?.length||p.fits.some(f=>f.name===l.fit));
  return{name:p?.name||'Removed item',price:p?unitPrice(p,l.fit):0,img:p?cImg(p,l.color):'',ok,sub:vari(l)};
}
function cartTotal(){return cart().reduce((a,l)=>a+lineInfo(l).price*l.qty,0)}
function vCart(){
  const c=cart();
  if(!c.length)return `<div class="empty" style="padding-top:90px">${ic('bag')}<h2 style="color:#f6e3ea;margin:14px 0 8px;font-size:26px">Your cart is empty</h2><p>Browse the shop and add some merch!</p><button class="btn" data-act="go" data-to="shop" style="margin-top:8px">Shop Now</button></div>`;
  const s=S.settings;
  return `<h1 class="ptitle">My Cart</h1><p class="psub">${cartCount()} item(s)</p>
  <div class="card" style="padding:6px 16px">${c.map((l,i)=>{const f=lineInfo(l);return `<div class="row" style="padding:14px 0;border-bottom:1px solid var(--line);align-items:flex-start">${l.type==='bundle'?`<div class="thumb" style="background:linear-gradient(150deg,#d4112f,#1f8a5b);color:#fff">${ic('gem')}</div>`:imgSrc(f.img)?`<img class="thumb" src="${f.img}" alt="">`:`<div class="thumb">${ic('box')}</div>`}
   <div class="sp" style="min-width:0"><div style="font-weight:600">${esc(f.name)}</div><div class="mut" style="font-size:13.5px;margin-top:2px">${esc(f.sub)}</div>${!f.ok?'<div style="color:#b4182d;font-size:13px">No longer available — remove it</div>':''}
   <div class="row" style="margin-top:8px">${l.type==='bundle'?'<span class="mut" style="font-size:13px">Qty 1</span>':`<button class="ibtn" style="width:32px;height:32px" data-act="lq" data-i="${i}" data-d="-1">${ic('minus',15)}</button><b style="min-width:22px;text-align:center">${l.qty}</b><button class="ibtn" style="width:32px;height:32px" data-act="lq" data-i="${i}" data-d="1">${ic('plus',15)}</button>`}<span class="sp"></span><b style="color:var(--m)">${money(f.price*l.qty)}</b><button class="ibtn red" style="width:34px;height:32px" data-act="rmLine" data-i="${i}" aria-label="Remove">${ic('trash',16)}</button></div></div></div>`}).join('')}
   <div class="row" style="padding:16px 0"><b>Total</b><span class="sp"></span><b style="font-family:Cinzel,serif;font-size:24px;color:var(--m)">${money(cartTotal())}</b></div></div>
  <div class="card" style="padding:20px;margin-top:16px"><h3 style="color:var(--m);font-size:21px;margin-bottom:14px">Checkout</h3>
  <form data-form="checkout">
   <label class="field"><span>Contact number</span><input class="inp" name="phone" required inputmode="tel" maxlength="15" placeholder="09XXXXXXXXX" value="${esc(me().phone||'')}"></label>
   <div class="field"><span>Payment method</span>
    <label class="row" style="padding:10px 12px;border:1px solid var(--line);border-radius:11px;margin-bottom:8px;cursor:pointer"><input type="radio" name="pay" value="Cash" checked data-act="payToggle"> Cash on pickup</label>
    <label class="row" style="padding:10px 12px;border:1px solid var(--line);border-radius:11px;cursor:pointer"><input type="radio" name="pay" value="GCash" data-act="payToggle"> GCash</label></div>
   <div id="gc" hidden><div class="card" style="padding:12px 14px;box-shadow:none;background:var(--pink);margin-bottom:12px;font-size:14px">${s.gcashNumber?`Send <b>${money(cartTotal())}</b> to GCash <b>${esc(s.gcashNumber)}</b>${s.gcashName?` (${esc(s.gcashName)})`:''}, then enter the reference number below.`:'The GCash number hasn’t been set yet. Ask an officer where to send payment.'}</div>
    <label class="field"><span>GCash reference no.</span><input class="inp" name="ref" inputmode="numeric" maxlength="20" placeholder="13-digit reference"></label></div>
   <label class="field"><span>Notes (optional)</span><textarea class="inp" name="notes" maxlength="300" placeholder="Anything we should know?"></textarea></label>
   <p class="mut" style="font-size:13.5px;margin:0 0 14px">Pickup: ${esc(s.pickup)}</p>
   <button class="btn block">Place order · ${money(cartTotal())}</button></form></div>`;
}

/* ---------- ORDERS ---------- */
function orderCard(o,act='openOrder'){
  const ims=o.items.slice(0,4).map(it=>it.type==='bundle'?`<div class="thumb" style="background:linear-gradient(150deg,#d4112f,#1f8a5b);color:#fff;width:46px;height:46px">${ic('gem',18)}</div>`:(prod(it.pid)&&cImg(prod(it.pid),it.color))?`<img class="thumb" style="width:46px;height:46px" src="${cImg(prod(it.pid),it.color)}" alt="">`:`<div class="thumb" style="width:46px;height:46px">${ic('box',18)}</div>`).join('');
  return `<div class="card" style="padding:16px 18px;margin-bottom:12px;cursor:pointer" data-act="${act}" data-id="${o.id}"><div class="row"><span class="code">${o.id}</span><span class="sp"></span>${sBadge(o.status)}</div><div class="row" style="gap:6px;margin:12px 0">${ims}</div><div class="row"><span class="mut">${fdate(o.createdAt)}</span><span class="sp"></span><b style="color:var(--m);font-size:17px">${money(o.total)}</b>${ic('arrow',16)}</div>${o.status==='Pending'?`<button class="btn danger sm block" style="margin-top:12px" data-act="cancelOrder" data-id="${o.id}">${ic('x',16)} Cancel order</button>`:''}</div>`;
}
function vOrders(){
  const os=S.orders.filter(o=>o.userId===S.session).sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
  return `<h1 class="ptitle">My Orders</h1><p class="psub">Tap an order to see its status.</p>${os.length?os.map(o=>orderCard(o)).join(''):`<div class="empty">${ic('box')}<p>No orders yet.</p><button class="btn" data-act="go" data-to="shop">Shop Now</button></div>`}`;
}
function orderDetail(o,admin){
  const idx=STATUSES.indexOf(o.status),steps=STATUSES.slice(0,5);
  return `${mh('Order details')}<div class="row"><span class="code" style="font-size:17px">${o.id}</span><span class="sp"></span>${sBadge(o.status)}</div><p class="mut" style="margin:4px 0 14px">${fdate(o.createdAt,1)}</p>
  ${o.status!=='Cancelled'?`<div class="row" style="gap:4px;margin-bottom:18px">${steps.map((s,i)=>`<div style="flex:1;text-align:center"><div style="height:6px;border-radius:9px;background:${i<=idx?'linear-gradient(90deg,#c4123a,#e2457a)':'#f1e6ea'}"></div><small style="font-size:10.5px;color:${i<=idx?'var(--m)':'#aa95a0'};font-weight:600">${s}</small></div>`).join('')}</div>`:''}
  ${admin?`<div class="card" style="padding:12px 14px;box-shadow:none;background:var(--pink);margin-bottom:12px"><b>${esc(o.buyerName)}</b><div class="mut" style="font-size:14px">${esc(cls(o))} · ${esc(o.phone)}${o.email?`<br>${esc(o.email)}`:''}</div></div>`:''}
  ${o.items.map(it=>`<div class="row" style="padding:9px 0;border-bottom:1px solid var(--line);align-items:flex-start"><div class="sp"><b style="font-weight:600">${esc(it.name)}</b>${it.type==='bundle'?` <span class="badge b-soon" style="font-size:11px">Bundle</span><div class="mut" style="font-size:13.5px">${it.picks.map(x=>esc(x.name)+(vari(x)?` (${esc(vari(x))})`:'')).join(', ')}</div>`:`<div class="mut" style="font-size:13.5px">${vari(it)?esc(vari(it))+' · ':''}Qty ${it.qty}${it.qty>1?` × ${money(it.price)}`:''}</div>`}</div><b>${money(it.price*it.qty)}</b></div>`).join('')}
  <div class="row" style="padding:12px 0"><b>Total</b><span class="sp"></span><b style="font-size:19px;color:var(--m)">${money(o.total)}</b></div>
  <p style="margin:0 0 6px"><b>Payment:</b> ${esc(o.payment)}${o.ref?` · Ref ${esc(o.ref)}`:''} ${o.paid?'<span class="badge b-in">PAID</span>':'<span class="badge b-low">UNPAID</span>'}</p>
  <p style="margin:0 0 6px"><b>Pickup:</b> ${esc(S.settings.pickup)}</p>
  ${o.notes?`<p style="margin:0 0 6px"><b>Notes:</b> ${esc(o.notes)}</p>`:''}
  ${o.paid&&o.status!=='Cancelled'?`<button class="btn block" style="margin-top:14px" data-act="receipt" data-id="${o.id}">${ic('clip',17)} View receipt</button>`:(!admin&&o.status!=='Cancelled'?`<p class="mut" style="font-size:13.5px;margin:12px 0 0">Your receipt will appear here once your payment is confirmed.</p>`:'')}
  ${!admin&&o.status==='Pending'?`<button class="btn danger block" style="margin-top:14px" data-act="cancelOrder" data-id="${o.id}">Cancel order</button>`:''}
  ${!admin&&['Confirmed','Preparing','Ready'].includes(o.status)?`<p class="mut" style="font-size:13.5px;margin:14px 0 0">This order is already being processed. To cancel it, please message an officer through the Contact page.</p>`:''}
  ${admin?`<div class="row" style="margin-top:14px"><select class="inp" data-change="setStatus" data-id="${o.id}" style="flex:1">${STATUSES.map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}</select><button class="btn ${o.paid?'ghost':''} sm" data-act="togglePaid" data-id="${o.id}">${o.paid?'Mark unpaid':'Mark paid'}</button></div>`:''}`;
}

/* ---------- DASHBOARD / PROFILE ---------- */
function vDash(){
  const u=me(),os=S.orders.filter(o=>o.userId===u.id),spent=os.filter(o=>o.status!=='Cancelled').reduce((a,o)=>a+o.total,0);
  const box=(l,v,i)=>`<div style="background:var(--pink);border-radius:14px;padding:14px 16px"><small class="mut" style="letter-spacing:.08em">${l}</small><div style="font-size:18px;margin-top:6px;display:flex;align-items:center;gap:6px">${i?ic(i,17):''}${v}</div></div>`;
  return `<div class="card" style="padding:22px"><div class="row" style="align-items:flex-start"><div style="width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,#c4123a,#e2457a);color:#fff;display:flex;align-items:center;justify-content:center;font-family:Cinzel,serif;font-size:24px;flex:none;box-shadow:0 4px 12px rgba(120,10,50,.3)">${esc((u.name[0]||'?').toUpperCase())}</div>
   <div class="sp" style="min-width:0"><h2 style="color:var(--m);font-size:22px">${esc(u.name)}</h2>${u.email?`<div class="mut row" style="gap:6px;margin-top:4px">${ic('mail',16)}${esc(u.email)}</div>`:''}</div><a data-act="go" data-to="profile" style="color:var(--m);font-weight:600;text-decoration:underline;cursor:pointer;white-space:nowrap">Edit profile</a></div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px">${box('COURSE',esc(u.course),'cap')}${box('YEAR & BLOCK',esc((u.year?u.year+' · ':'')+u.block))}${box('ORDERS',os.length)}${box('TOTAL SPENT',money(spent))}</div></div>
  <div class="row" style="margin:28px 0 12px"><h2 class="silver" style="font-size:22px">My Orders</h2><span class="sp"></span><a data-act="go" data-to="orders" style="color:#f3dde5;text-decoration:underline;cursor:pointer">View all</a></div>
  ${os.length?os.sort((a,b)=>b.createdAt.localeCompare(a.createdAt)).slice(0,3).map(o=>orderCard(o)).join(''):`<div class="empty" style="padding:30px">No orders yet.</div>`}`;
}
function vProfile(){
  const u=me();
  return `<a data-act="go" data-to="dashboard" class="row" style="color:#f3dde5;gap:6px;cursor:pointer;margin-bottom:14px;width:fit-content">${ic('back',18)} Back</a>
  <div class="card" style="padding:24px;max-width:560px;margin:0 auto"><h2 style="color:var(--m);font-size:24px">My Profile</h2><p class="mut" style="margin:6px 0 20px">Update your student information.</p>
  <form data-form="profile"><label class="field"><span>Full name</span><input class="inp" name="name" required maxlength="60" value="${esc(u.name)}"></label>
  <label class="field"><span>Email</span><input class="inp" value="${esc(u.email)}" disabled></label>
  <label class="field"><span>Course</span><input class="inp" name="course" required maxlength="40" value="${esc(u.course)}"></label>
  <label class="field"><span>Year level</span><select class="inp" name="year" required><option value="">Select…</option>${YRS.map(y=>`<option ${u.year===y?'selected':''}>${y}</option>`).join('')}</select></label>
  <label class="field"><span>Block</span><input class="inp" name="block" required maxlength="10" value="${esc(u.block)}"></label>
  <label class="field"><span>Contact number</span><input class="inp" name="phone" maxlength="15" inputmode="tel" value="${esc(u.phone||'')}"></label>
  <button class="btn block">${ic('cap')} Save Changes</button></form>
  <hr style="border:0;border-top:1px solid var(--line);margin:20px 0"><button class="btn ghost block" data-act="logout">Sign Out</button></div>`;
}
function vAbout(){const s=S.settings;return `<div class="card" style="padding:26px;max-width:640px;margin:0 auto"><div style="text-align:center"><img src="${logoE()}" alt="PSEM-BUSC logo" style="width:min(300px,80%);border-radius:14px"></div><h2 style="color:var(--m);text-align:center;margin:10px 0 14px;font-size:26px">About ${esc(s.name)}</h2><p style="line-height:1.65;white-space:pre-line">${esc(s.about)}</p><p class="mut"><b>Pickup:</b> ${esc(s.pickup)}</p></div>`}
function vContact(){const s=S.settings;return `<div class="card" style="padding:26px;max-width:560px;margin:0 auto"><h2 style="color:var(--m);font-size:26px">Contact Us</h2><p class="mut" style="margin:6px 0 18px">Questions about merch or your order? Send the officers a message.${s.contact?`<br>Or reach us at: ${esc(s.contact)}`:''}</p>
  <form data-form="contact"><label class="field"><span>Subject</span><input class="inp" name="subject" required maxlength="80"></label><label class="field"><span>Message</span><textarea class="inp" name="body" required maxlength="1000"></textarea></label><button class="btn block">Send message</button></form></div>`}

/* ---------- ADMIN ---------- */
function vAdmin(){
  const tabs=[['orders','Orders','clip'],['inventory','Inventory','box'],['bundles','Bundles','gem'],['summary','Summary','chart'],['report','Reports','wallet'],['messages','Messages','inbox'],['users','Users','users'],['store','Store','sliders']];
  const unread=S.messages.filter(m=>!m.read).length;
  return `<style>.atabs{display:flex;gap:4px;overflow-x:auto;border-bottom:1px solid rgba(255,255,255,.2);margin-bottom:22px;scrollbar-width:none}.atabs a{display:flex;align-items:center;gap:7px;padding:12px 14px;color:#f0d3de;font-weight:600;white-space:nowrap;cursor:pointer;border-bottom:3px solid transparent}.atabs a.on{color:#fff;border-color:#f37db0}.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:18px}.stat{padding:16px 18px}.stat small{display:flex;align-items:center;gap:8px;color:#5a3443;font-size:14px}.stat b{display:block;font-family:Cinzel,serif;font-size:24px;margin-top:10px}.ah{display:flex;align-items:flex-start;gap:12px;margin-bottom:18px}.ah h1{font-size:28px;background:linear-gradient(180deg,#fff,#e9e9ee 45%,#a9adb8 55%,#f4f4f8);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 2px rgba(80,0,20,.45))}.ah p{color:#fff3f6;margin:6px 0 0}.bar{height:9px;border-radius:9px;background:#f6e9ee;overflow:hidden;margin:8px 0 14px}.bar i{display:block;height:100%;background:linear-gradient(90deg,#c4123a,#e2457a)}</style>
  <div class="atabs">${tabs.map(([k,l,i])=>`<a class="${ui.atab===k?'on':''}" data-act="atab" data-t="${k}">${ic(i,18)}${l}${k==='messages'&&unread?` <span class="cnt" style="background:#f37db0;color:#fff">${unread}</span>`:''}</a>`).join('')}</div>
  ${({orders:aOrders,inventory:aInv,bundles:aBundles,summary:aSummary,report:aReport,messages:aMsgs,users:aUsers,store:aStore})[ui.atab]()}`;
}
function stats(){const live=S.orders.filter(o=>o.status!=='Cancelled');return{total:S.orders.length,rev:live.reduce((a,o)=>a+o.total,0),pending:S.orders.filter(o=>o.status==='Pending').length,active:S.orders.filter(o=>!['Completed','Cancelled'].includes(o.status)).length,done:S.orders.filter(o=>o.status==='Completed').length}}
const stat=(l,v,i)=>`<div class="card stat"><small>${ic(i,18)}${l}</small><b>${v}</b></div>`;
function aOrders(){const s=stats();return `<div class="ah"><div class="sp"><h1>Orders Dashboard</h1><p>Manage incoming orders and update status.</p></div><button class="btn ghost sm" data-act="refresh">Refresh</button></div>
  <div class="stats">${stat('Total Orders',s.total,'box')}${stat('Total Revenue',money(s.rev),'wallet')}${stat('Pending',s.pending,'trend')}${stat('Completed',s.done,'check')}</div>
  <div class="card" style="padding:14px 16px;margin-bottom:14px"><form data-form="pickup"><label class="field" style="margin-bottom:10px"><span class="row" style="gap:6px">${ic('pin',17)} Pickup location / schedule</span><input class="inp" name="pickup" maxlength="160" value="${esc(S.settings.pickup)}" placeholder="e.g. Mining Dept. Room 204, weekdays 1–5 PM"></label><button class="btn sm">Update pickup location</button><small class="mut" style="display:block;margin-top:8px"></small></form></div>
  <div class="row" style="flex-wrap:wrap;margin-bottom:14px"><input class="inp" id="oq" placeholder="Search order no. or buyer..." value="${esc(ui.oq)}" style="flex:1 1 240px" autocomplete="off"><div class="chips" style="flex:1 1 100%">${['All',...STATUSES].map(c=>`<button class="chip ${ui.ofilter===c?'on':''}" data-act="ofilter" data-c="${c}">${c}</button>`).join('')}</div></div>
  <div class="row" style="margin-bottom:12px"><button class="btn ${ui.selMode?'':'ghost'} sm" data-act="selMode">${ic('trash',16)} ${ui.selMode?'Done selecting':'Select orders to delete'}</button></div><div id="olist"></div>`}
const shownOrders=()=>{const q=ui.oq.trim().toLowerCase();return S.orders.filter(o=>(ui.ofilter==='All'||o.status===ui.ofilter)&&(!q||(o.id+' '+o.buyerName+' '+o.phone).toLowerCase().includes(q))).sort((a,b)=>b.createdAt.localeCompare(a.createdAt))};
function renderOList(){
  const el=document.getElementById('olist');if(!el)return;
  const ids=new Set(S.orders.map(o=>o.id));[...ui.sel].forEach(i=>{if(!ids.has(i))ui.sel.delete(i)});
  const os=shownOrders();
  const bar=ui.selMode?`<div class="card" style="padding:14px 16px;margin-bottom:12px"><div class="row" style="flex-wrap:wrap"><b class="sp">${ui.sel.size} selected</b><button class="btn ghost sm" data-act="selAll">Select all shown (${os.length})</button><button class="btn ghost sm" data-act="selNone">Clear</button></div><label class="row" style="margin:12px 0;gap:8px;align-items:flex-start"><input type="checkbox" data-act="rstkTog" ${ui.rstk?'checked':''} style="margin-top:3px"><span style="font-size:14.5px">Return items to stock (tick this for test orders that were never real)</span></label><button class="btn danger block" data-act="delSel" ${ui.sel.size?'':'disabled'}>${ic('trash',16)} Delete selected</button></div>`:'';
  el.innerHTML=bar+(os.length?os.map(o=>`<div class="card" style="padding:16px 18px;margin-bottom:12px;${ui.sel.has(o.id)?'outline:2px solid var(--m)':''}"><div class="row" style="flex-wrap:wrap">${ui.selMode?`<input type="checkbox" data-act="selOne" data-id="${o.id}" ${ui.sel.has(o.id)?'checked':''} style="width:22px;height:22px">`:''}<span class="code">${o.id}</span>${sBadge(o.status)}${o.paid?'<span class="badge b-in">PAID</span>':''}<span class="sp"></span><small class="mut">${fdate(o.createdAt,1)}</small></div>
   <div class="row" style="margin-top:10px;flex-wrap:wrap"><div class="sp" style="min-width:180px"><div style="font-size:16px">${esc(o.buyerName)} · ${esc(o.phone)}</div><small class="mut">${o.items.reduce((a,i)=>a+i.qty,0)} item(s) · ${money(o.total)} · ${esc(o.payment)}${o.ref?' '+esc(o.ref):''}</small></div>
   <select class="inp" style="width:auto" data-change="setStatus" data-id="${o.id}">${STATUSES.map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}</select>
   <button class="ibtn" data-act="aOrder" data-id="${o.id}" title="View">${ic('eye')}</button></div></div>`).join(''):`<div class="empty" style="padding:40px">${ic('clip')}<p>No orders here yet.</p></div>`);
}

function aInv(){return `<div class="ah"><div class="sp"><h1>Inventory</h1><p>Manage your merch products.</p></div><button class="btn" data-act="pForm">${ic('plus')} Add Product</button></div>
  ${S.products.length?`<div class="grid">${S.products.map(p=>`<div class="card" style="overflow:hidden;position:relative">${sqImg(mainImg(p))}<span style="position:absolute;top:10px;right:10px">${p.status==='hidden'?'<span class="badge" style="background:#eee;color:#555">Hidden</span>':stockBadge(p)}</span>
   <div style="padding:12px 14px"><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:500">${esc(p.name)}</div><div style="color:var(--m);font-weight:700;font-size:19px;margin:4px 0">${money(p.price)}</div><small class="mut">Stock: ${totalStock(p)}${hasC(p)?` · ${p.colors.length} colors`:''}${p.fits?.length?` · ${p.fits.length} fits`:''}${p.category?' · '+esc(p.category):''}</small>
   <div class="row" style="margin-top:10px;gap:8px"><button class="ibtn" style="flex:1" data-act="pForm" data-id="${p.id}" aria-label="Edit">${ic('edit',17)}</button><button class="ibtn red" data-act="delProduct" data-id="${p.id}" aria-label="Delete">${ic('trash',17)}</button></div></div></div>`).join('')}</div>`:`<div class="empty">${ic('box')}<p>No products yet. Tap “Add Product” to create your first merch.</p></div>`}`}
function aBundles(){return `<div class="ah"><div class="sp"><h1>Mix &amp; Match Deals</h1><p>Create bundle deals where buyers pick items to fill slots.</p></div><button class="btn" data-act="bForm">${ic('plus')} New Bundle</button></div>
  ${S.bundles.length?`<div class="grid2">${S.bundles.map(b=>`<div class="card" style="padding:18px"><div class="row" style="align-items:flex-start;gap:14px"><div style="width:58px;height:58px;border-radius:14px;background:linear-gradient(150deg,#d4112f,#e2457a,#1f8a5b);color:#fff;display:flex;align-items:center;justify-content:center;flex:none">${ic('gem',26)}</div><div class="sp"><h3 style="color:var(--m);font-size:19px">${esc(b.name)}</h3><div style="color:var(--m);font-weight:700;font-size:18px;margin:4px 0">${money(b.price)}</div><small class="mut">Pick ${b.pick} items · ${eligible(b).length} eligible${b.cats?.length?' · '+b.cats.map(esc).join(', '):' · any item'}</small></div></div>
   <p class="mut" style="margin:12px 0">${esc(b.desc)}</p><div class="row">${b.active?'<span class="badge b-in">Active</span>':'<span class="badge" style="background:#eee;color:#555">Hidden</span>'}<span class="sp"></span><button class="btn ghost sm" data-act="toggleBundle" data-id="${b.id}">${b.active?'Hide':'Show'}</button><button class="ibtn" data-act="bForm" data-id="${b.id}">${ic('edit',17)}</button><button class="ibtn red" data-act="delBundle" data-id="${b.id}">${ic('trash',17)}</button></div></div>`).join('')}</div>`:`<div class="empty">${ic('gem')}<p>No bundles yet.</p></div>`}`}
function aSummary(){
  const s=stats(),live=S.orders.filter(o=>o.status!=='Cancelled'),max=Math.max(1,S.orders.length);
  let pr=0,br=0;live.forEach(o=>o.items.forEach(i=>i.type==='bundle'?br+=i.price*i.qty:pr+=i.price*i.qty));const tr=Math.max(1,pr+br);
  const low=S.products.filter(p=>totalStock(p)>0&&totalStock(p)<=5).length,out=S.products.filter(p=>totalStock(p)<=0).length,val=S.products.reduce((a,p)=>a+p.price*Math.max(0,totalStock(p)),0);
  const kv=(k,v,c)=>`<div class="row" style="padding:7px 0"><span class="mut sp">${k}</span><b style="${c?'color:'+c:''}">${v}</b></div>`;
  return `<div class="ah"><div><h1>Sales Summary</h1><p>Overview of orders, revenue, and inventory.</p></div></div>
  <div class="stats">${stat('Total Orders',s.total,'box')}${stat('Total Revenue',money(s.rev),'wallet')}${stat('Active Orders',s.active,'trend')}${stat('Completed',s.done,'check')}</div>
  <div class="card" style="padding:22px;margin-bottom:16px"><h3 style="color:var(--m);font-size:21px;margin-bottom:14px">Orders by Status</h3>${STATUSES.map(st=>{const n=S.orders.filter(o=>o.status===st).length;return `<div class="row"><span class="sp">${st}</span><span class="mut">${n}</span></div><div class="bar"><i style="width:${n/max*100}%"></i></div>`}).join('')}</div>
  <div class="grid2"><div class="card" style="padding:22px"><h3 style="color:var(--m);font-size:21px;margin-bottom:14px">Revenue Breakdown</h3><div class="row"><span class="sp row" style="gap:6px">${ic('box',17)}Regular Products</span><b style="color:var(--m)">${money(pr)}</b></div><div class="bar"><i style="width:${pr/tr*100}%"></i></div><small class="mut">${Math.round(pr/tr*100)}% of revenue</small>
   <div class="row" style="margin-top:16px"><span class="sp row" style="gap:6px">${ic('gem',17)}Bundle Deals</span><b style="color:var(--m)">${money(br)}</b></div><div class="bar"><i style="width:${br/tr*100}%"></i></div><small class="mut">${Math.round(br/tr*100)}% of revenue</small></div>
   <div class="card" style="padding:22px"><h3 style="color:var(--m);font-size:21px;margin-bottom:10px">Inventory Health</h3>${kv('Total Products',S.products.length)}${kv('Active Bundles',`${S.bundles.filter(b=>b.active).length} / ${S.bundles.length}`)}${kv('Low Stock Items',low,'#d08a12')}${kv('Out of Stock',out,'#c0263c')}<hr style="border:0;border-top:1px solid var(--line)">${kv('Inventory Value',money(val),'var(--m)')}</div></div>`}
function aMsgs(){const ms=[...S.messages].sort((a,b)=>b.at.localeCompare(a.at));return `<div class="ah"><div><h1>Messages</h1><p>Messages sent from the contact page.</p></div></div>${ms.length?ms.map(m=>`<div class="card" style="padding:16px 18px;margin-bottom:12px;${m.read?'':'border-left:4px solid #c2416f'}"><div class="row"><b class="sp">${esc(m.subject)}</b><small class="mut">${fdate(m.at,1)}</small></div><small class="mut">${esc(m.name)} · ${esc(m.course)} ${esc(m.block)}${m.email?' · '+esc(m.email):''}</small><p style="white-space:pre-line;line-height:1.5">${esc(m.body)}</p><div class="row">${m.read?'':`<button class="btn ghost sm" data-act="readMsg" data-id="${m.id}">${ic('check',16)} Mark read</button>`}<span class="sp"></span><button class="ibtn red" data-act="delMsg" data-id="${m.id}">${ic('trash',17)}</button></div></div>`).join(''):`<div class="empty">${ic('inbox')}<p>No messages yet.</p></div>`}`}
function aUsers(){return `<div class="ah"><div><h1>Users</h1><p>${S.users.length} members · ${S.users.filter(u=>u.role==='admin').length} admin</p></div></div>${S.users.map(u=>{const mine=u.id===S.session;return `<div class="card" style="padding:16px 18px;margin-bottom:12px"><div class="row" style="flex-wrap:wrap"><div style="width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#c4123a,#e2457a);color:#fff;display:flex;align-items:center;justify-content:center;font-family:Cinzel,serif;font-size:20px;flex:none">${esc((u.name[0]||'?').toUpperCase())}</div><div class="sp" style="min-width:160px"><b style="font-size:16px">${esc(u.name)}</b> ${mine?'<span class="badge" style="background:var(--pink);color:var(--m)">YOU</span>':''}<div class="mut" style="font-size:14px">${u.email?esc(u.email)+'<br>':''}${esc(cls(u))}</div></div>
  <div class="row" style="border:1px solid var(--line);border-radius:999px;overflow:hidden;gap:0">${['user','admin'].map(r=>`<button style="border:0;padding:8px 16px;cursor:pointer;font-weight:600;background:${u.role===r?'#e8b8c8':'#fff'};color:${u.role===r?'#fff':'var(--m)'}" ${mine?'disabled':''} data-act="setRole" data-id="${u.id}" data-r="${r}">${r==='user'?'User':'Admin'}</button>`).join('')}</div></div>${mine?'<small class="mut" style="display:block;margin-top:8px">You can’t change your own role.</small>':''}</div>`}).join('')}`}
function aStore(){const s=S.settings;const f=(k,l,ta,ph='')=>`<label class="field"><span>${l}</span>${ta?`<textarea class="inp" name="${k}" maxlength="1500">${esc(s[k])}</textarea>`:`<input class="inp" name="${k}" maxlength="160" value="${esc(s[k])}" placeholder="${ph}">`}</label>`;
  return `<div class="ah"><div><h1>Store Settings</h1><p>Change your shop’s text, pickup and payment details.</p></div></div>
  <div class="card" style="padding:22px;margin-bottom:16px"><form data-form="settings">${f('name','Store name')}${f('ay','Academic year')}${f('tagline','Tagline')}${f('pickup','Pickup location / schedule')}<div class="row"><div style="flex:1">${f('gcashNumber','GCash number','', '09XXXXXXXXX')}</div><div style="flex:1">${f('gcashName','GCash account name')}</div></div>${f('contact','Contact info (email / FB page)')}${f('about','About page text',1)}${f('footer','Footer text')}<button class="btn block">Save settings</button></form></div>
  <div class="card" style="padding:22px;margin-bottom:16px"><h3 style="color:var(--m);font-size:20px">Logo</h3><p class="mut" style="font-size:14px;margin:6px 0 14px">Shown in the header, home page, About page, browser icon and receipts. A square image (PNG with a transparent background looks best) works best.</p>
   <div class="row"><img src="${logoE()}" alt="" style="width:84px;height:84px;object-fit:contain;border-radius:14px;background:#fff;border:1px solid var(--line)"><div class="sp" style="display:flex;flex-direction:column;gap:8px"><label class="btn sm" style="cursor:pointer;justify-content:center">${ic('img',16)} Upload new logo<input type="file" accept="image/*" hidden data-logo></label>${imgSrc(s.logo)?`<button type="button" class="btn ghost sm" data-act="logoReset">Use the original logo</button>`:''}</div></div></div>
  <div class="card" style="padding:22px;margin-bottom:16px"><h3 style="color:var(--m);font-size:20px">Size guides</h3><p class="mut" style="font-size:14px;margin:6px 0 14px">Upload size chart images here, then pick one on each product. Buyers see a “Size guide” button.</p>
   ${(s.guides||[]).map(g=>`<div class="row" style="margin-bottom:10px"><img class="thumb" style="width:52px;height:52px;object-fit:cover" src="${esc(g.img)}" alt=""><b class="sp" style="font-weight:600">${esc(g.name)}</b><button type="button" class="ibtn red" data-act="guideDel" data-id="${esc(g.id)}" aria-label="Delete">${ic('trash',16)}</button></div>`).join('')||'<p class="mut" style="font-size:13.5px;margin:0 0 10px">No size guides yet.</p>'}
   <label class="field" style="margin-top:6px"><span>Name (e.g. Shirt size chart)</span><input class="inp" id="gname" maxlength="40"></label>
   <label class="btn sm block" style="cursor:pointer;justify-content:center">${ic('img',16)} Choose size guide image<input type="file" accept="image/*" hidden data-guideimg></label></div>
  <div class="card" style="padding:22px;margin-bottom:16px"><h3 style="color:var(--m);font-size:20px">Receipt signature</h3><p class="mut" style="font-size:14px;margin:6px 0 14px">Sign with your finger. It is printed on every receipt. Tip: use a simple signature made for the org, not the one on your bank or ID, because receipts are shared.</p>
   <form data-form="sig"><label class="field"><span>Name under the signature</span><input class="inp" name="signerName" maxlength="60" value="${esc(s.signerName)}" placeholder="e.g. Juan Dela Cruz"></label><label class="field"><span>Position</span><input class="inp" name="signerTitle" maxlength="60" value="${esc(s.signerTitle)}" placeholder="e.g. Treasurer"></label>
   <div style="border:1px dashed #c9a5b3;border-radius:12px;background:#fff"><canvas id="sigpad" width="480" height="170" style="width:100%;height:auto;display:block;touch-action:none"></canvas></div>
   <div class="row" style="margin-top:10px"><button type="button" class="btn ghost sm" data-act="sigClear">Clear</button><span class="sp"></span><button class="btn sm">Save signature</button></div></form></div>
  <div class="card" style="padding:22px"><h3 style="color:var(--m);font-size:20px">Backup</h3><p class="mut" style="font-size:14px">Copy a backup of all products, bundles, orders, users and messages. Paste it somewhere safe, like your notes or Google Drive.</p><button class="btn ghost sm" data-act="copyBackup">Copy backup</button></div>`}

/* ---------- SETTINGS HELPERS: logo + size guides ---------- */
const saveSet=(patch,msg)=>run(async()=>{chk(await sb.from('settings').update({data:{...S.settings,...patch}}).eq('id',1));await loadPublic();render()},msg);
async function upLogo(t){const f=t.files[0];if(!f)return;toast('Uploading logo…');try{const url=await uploadImg(f,{max:512,png:true,strict:true});await saveSet({logo:url},'Logo updated')}catch(e){console.error(e);toast('Upload failed. Check your internet, and that the first update SQL was run.')}}
async function upGuide(t){const f=t.files[0];if(!f)return;const nm=(document.getElementById('gname')?.value||'').trim()||'Size guide '+((S.settings.guides||[]).length+1);toast('Uploading…');try{const url=await uploadImg(f,{max:1400,q:.85,strict:true});await saveSet({guides:[...(S.settings.guides||[]),{id:uid(),name:nm,img:url}]},'Size guide added')}catch(e){console.error(e);toast('Upload failed. Check your internet, and that the first update SQL was run.')}}

/* ---------- NOTIFICATIONS (in-app + device alerts while the app is open) ---------- */
const NK=()=>'psem_n_'+S.session,SK=()=>'psem_s_'+S.session;
const getN=()=>{try{return JSON.parse(localStorage.getItem(NK())||'[]')}catch(e){return[]}};
const setN=a=>{try{localStorage.setItem(NK(),JSON.stringify(a.slice(0,40)))}catch(e){}};
const unread=()=>getN().filter(n=>!n.r).length;
function updBell(){const b=document.getElementById('bellcnt');if(b){const n=unread();b.textContent=n;b.hidden=!n}}
const regSW=async()=>{try{return await navigator.serviceWorker.register('sw.js')}catch(e){return null}};
async function osNotify(list){if(!('Notification' in window)||Notification.permission!=='granted')return;try{const reg=await navigator.serviceWorker?.getRegistration();for(const x of list){const o={body:x.t,icon:logoH(),tag:'psem-'+x.t.slice(0,40)};if(reg)reg.showNotification('PSEM Vault',o);else new Notification('PSEM Vault',o)}}catch(e){}}
function pushN(list){if(!list.length)return;const a=getN();list.forEach(x=>a.unshift({id:Date.now()+Math.random(),t:x.t,h:x.h||'',at:new Date().toISOString(),r:false}));setN(a);osNotify(list);updBell()}
function checkNotifs(){
  if(!S.me)return;let snap=null;try{snap=JSON.parse(localStorage.getItem(SK())||'null')}catch(e){}
  const cur={o:Object.fromEntries(S.orders.map(o=>[o.id,o.status+'|'+(o.paid?1:0)])),m:S.messages.filter(m=>!m.read).map(m=>m.id)};
  if(snap&&snap.o){const out=[];
    if(isAdmin()){S.orders.forEach(o=>{const old=snap.o[o.id];if(old===undefined)out.push({t:`New order ${o.id} from ${o.buyerName} · ${money(o.total)}`,h:'admin:orders'});else if(old.split('|')[0]!=='Cancelled'&&o.status==='Cancelled'&&o.userId!==S.session)out.push({t:`${o.buyerName} cancelled order ${o.id}`,h:'admin:orders'})});
      S.messages.filter(m=>!m.read&&!(snap.m||[]).includes(m.id)).forEach(m=>out.push({t:`New message from ${m.name}: ${m.subject}`,h:'admin:messages'}))}
    else S.orders.forEach(o=>{const old=snap.o[o.id];if(old===undefined)return;const[st,pd]=old.split('|');if(st!==o.status)out.push({t:`Order ${o.id} is now ${o.status}${o.status==='Ready'?'. Come pick it up!':''}`,h:'orders'});if(pd==='0'&&o.paid)out.push({t:`Payment confirmed for ${o.id}. Your receipt is ready.`,h:'orders'})});
    pushN(out)}
  try{localStorage.setItem(SK(),JSON.stringify(cur))}catch(e){}
}
function openNotifs(){
  const a=getN(),perm='Notification' in window?Notification.permission:'none';
  openModal(`${mh('Notifications')}${perm==='default'?`<button class="btn block" data-act="notifOn" style="margin-bottom:12px">${ic('bell',17)} Turn on alerts on this phone</button>`:perm==='granted'?`<p class="mut" style="font-size:13.5px;margin:0 0 12px">Alerts are on. You’ll get them while the app is open or in the background. They can’t arrive if the app is fully closed.</p>`:perm==='denied'?`<p class="mut" style="font-size:13.5px;margin:0 0 12px">Alerts are blocked for this site in your browser settings. You’ll still see updates here.</p>`:`<p class="mut" style="font-size:13.5px;margin:0 0 12px">This browser can’t show alerts. You’ll still see updates here.</p>`}
   ${a.length?a.map(n=>`<div class="card" style="padding:12px 14px;margin-bottom:8px;box-shadow:none;cursor:pointer;${n.r?'opacity:.65':'border-left:4px solid var(--m)'}" data-act="notifGo" data-h="${esc(n.h)}"><div style="font-size:14.5px">${esc(n.t)}</div><small class="mut">${fdate(n.at,1)}</small></div>`).join('')+`<button class="btn ghost block" style="margin-top:6px" data-act="notifClear">Clear all</button>`:`<div class="empty" style="padding:30px 0">${ic('bell',30)}<p>Nothing yet. Order updates will show up here.</p></div>`}`);
  setN(a.map(n=>({...n,r:true})));updBell();
}

/* ---------- REPORT ---------- */
const monthOrders=()=>S.orders.filter(o=>ym(o.createdAt)===ui.rm).sort((a,b)=>a.createdAt.localeCompare(b.createdAt));
const monthLabel=k=>{const[y,m]=k.split('-');return new Date(+y,+m-1,1).toLocaleString('en-US',{month:'long',year:'numeric'})};
const itemsText=o=>o.items.map(i=>`${i.qty}x ${i.name}${i.type==='bundle'?' ['+(i.picks||[]).map(x=>x.name+(vari(x)?' ('+vari(x)+')':'')).join(', ')+']':vari(i)?' ('+vari(i)+')':''}`).join('; ');
function reportData(){
  const os=monthOrders(),live=os.filter(o=>o.status!=='Cancelled'),sum=a=>a.reduce((t,o)=>t+o.total,0);
  const gross=sum(live),paid=sum(live.filter(o=>o.paid)),pay={},it={};
  live.forEach(o=>{const k=o.payment||'—';const r=pay[k]||(pay[k]={n:0,t:0,p:0});r.n++;r.t+=o.total;if(o.paid)r.p+=o.total;
    o.items.forEach(i=>{const add=(name,u,rev,x)=>{const r=it[name]||(it[name]={u:0,r:0,v:{}});r.u+=u;r.r+=rev;const k=x?vari(x):'';if(k)r.v[k]=(r.v[k]||0)+u};
      if(i.type==='bundle'){add('Bundle: '+i.name,i.qty,i.price*i.qty,null);(i.picks||[]).forEach(x=>add(x.name+' (in bundle)',i.qty,0,x))}else add(i.name,i.qty,i.price*i.qty,i)})});
  return{os,live,gross,paid,unpaid:gross-paid,canc:os.length-live.length,pay,it}
}
function aReport(){
  const d=reportData(),rows=Object.entries(d.it).sort((a,b)=>b[1].u-a[1].u);
  return `<div class="ah noprint"><div class="sp"><h1>Monthly Report</h1><p>All transactions for a month.</p></div></div>
  <div class="card noprint" style="padding:14px 16px;margin-bottom:14px"><label class="field" style="margin:0 0 12px"><span>Month</span><input class="inp" type="month" data-change="rmonth" value="${ui.rm}"></label>
   <div class="row" style="flex-wrap:wrap"><button class="btn sm" data-act="csv" ${d.os.length?'':'disabled'}>${ic('arrow',16)} Download CSV (Excel)</button><button class="btn ghost sm" data-act="printRpt" ${d.os.length?'':'disabled'}>Print / Save as PDF</button></div></div>
  <div class="card" style="padding:18px 18px 8px" id="rpt"><h2 style="color:var(--m);font-size:21px">${esc(S.settings.name)} — Transactions</h2><p class="mut" style="margin:4px 0 14px">${monthLabel(ui.rm)} · printed ${fdate(new Date())}</p>
   <div class="stats" style="margin-bottom:12px">${stat('Orders',d.live.length,'box')}${stat('Total sales',money(d.gross),'wallet')}${stat('Collected (paid)',money(d.paid),'check')}${stat('Not yet paid',money(d.unpaid),'trend')}</div>
   ${d.canc?`<p class="mut" style="margin:0 0 14px;font-size:13.5px">${d.canc} cancelled order(s) are listed below but not counted in the totals.</p>`:''}
   ${d.os.length?`<h3 style="color:var(--m);font-size:17px;margin:6px 0 8px">By payment method</h3><div style="overflow-x:auto"><table class="rt"><tr><th>Method</th><th class="r">Orders</th><th class="r">Sales</th><th class="r">Collected</th></tr>${Object.entries(d.pay).map(([k,r])=>`<tr><td>${esc(k)}</td><td class="r">${r.n}</td><td class="r">${money(r.t)}</td><td class="r">${money(r.p)}</td></tr>`).join('')}</table></div>
   <h3 style="color:var(--m);font-size:17px;margin:18px 0 8px">Items sold</h3><div style="overflow-x:auto"><table class="rt"><tr><th>Item</th><th class="r">Units</th><th class="r">Sales</th></tr>${rows.map(([n,r])=>`<tr><td><b style="font-weight:600">${esc(n)}</b>${Object.keys(r.v).length?`<div class="mut" style="font-size:12.5px">${Object.entries(r.v).map(([k,u])=>`${esc(k)} ×${u}`).join(' · ')}</div>`:''}</td><td class="r">${r.u}</td><td class="r">${r.r?money(r.r):'—'}</td></tr>`).join('')}</table></div>
   <h3 style="color:var(--m);font-size:17px;margin:18px 0 8px">All transactions (${d.os.length})</h3><div style="overflow-x:auto;margin-bottom:10px"><table class="rt"><tr><th>Date</th><th>Order</th><th>Buyer</th><th>Items</th><th>Payment</th><th>Status</th><th class="r">Total</th></tr>${d.os.map(o=>`<tr style="${o.status==='Cancelled'?'color:#999;text-decoration:line-through':''}"><td>${fdate(o.createdAt)}</td><td>${o.id}</td><td>${esc(o.buyerName)}<div class="mut" style="font-size:12px">${esc(cls(o))}</div></td><td style="min-width:160px">${esc(itemsText(o))}</td><td>${esc(o.payment)}${o.paid?' ✓':''}</td><td>${o.status}</td><td class="r">${money(o.total)}</td></tr>`).join('')}</table></div>`:`<div class="empty" style="padding:30px 0">${ic('clip')}<p>No orders in ${monthLabel(ui.rm)}.</p></div>`}</div>`;
}
function dl(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
const csvCell=v=>{v=String(v??'');return /[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
function csvMonth(){
  const rows=[['Date','Time','Order No.','Buyer','Course','Year level','Block','Phone','Items','Payment','GCash Ref','Paid','Status','Total (PHP)']];
  monthOrders().forEach(o=>{const d=new Date(o.createdAt);rows.push([d.toLocaleDateString('en-CA'),d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}),o.id,o.buyerName,o.course,o.year,o.block,o.phone,itemsText(o),o.payment,o.ref,o.paid?'Yes':'No',o.status,o.total])});
  return '﻿'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n');
}

/* ---------- SIGNATURE PAD ---------- */
function initSig(){
  const cv=document.getElementById('sigpad');if(!cv)return;
  const x=cv.getContext('2d');x.lineWidth=4;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#14233f';x.fillStyle='#14233f';
  if(imgSrc(S.settings.signature)){const im=new Image();im.onload=()=>x.drawImage(im,0,0,cv.width,cv.height);im.src=S.settings.signature}
  let d=false,lx=0,ly=0;const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  cv.addEventListener('pointerdown',e=>{d=true;[lx,ly]=pt(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}ui.sigDirty=true;x.beginPath();x.arc(lx,ly,2,0,7);x.fill();e.preventDefault()});
  cv.addEventListener('pointermove',e=>{if(!d)return;const[px,py]=pt(e);x.beginPath();x.moveTo(lx,ly);x.lineTo(px,py);x.stroke();lx=px;ly=py;e.preventDefault()});
  const up=()=>{d=false};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
}

/* ---------- RECEIPT ---------- */
async function makeReceipt(o){
  const s=S.settings,W=720,P=44,FS='Inter,Arial,sans-serif',FT='Cinzel,Georgia,serif';
  try{await Promise.all([document.fonts.load('700 30px Cinzel'),document.fonts.load('400 20px Inter'),document.fonts.load('600 20px Inter')])}catch(e){}
  const load=src=>new Promise(r=>{if(!src)return r(null);const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
  const [logo,sig]=await Promise.all([load(logoH()),load(imgSrc(s.signature))]);
  const c=document.createElement('canvas');c.width=W;c.height=3000;let x=c.getContext('2d');
  const wrap=(t,w,font)=>{x.font=font;const out=[];String(t).split('\n').forEach(par=>{let line='';par.split(' ').forEach(wd=>{const tt=line?line+' '+wd:wd;if(x.measureText(tt).width>w&&line){out.push(line);line=wd}else line=tt});out.push(line)});return out};
  const paint=dry=>{
    let y=0;
    const T=(t,px,py,font,col,al='left')=>{if(dry)return;x.font=font;x.fillStyle=col;x.textAlign=al;x.fillText(t,px,py)};
    const hr=(col='#eadde2',w=2)=>{if(!dry){x.fillStyle=col;x.fillRect(P,y,W-2*P,w)}y+=w+22};
    if(!dry){const g=x.createLinearGradient(0,0,W,180);g.addColorStop(0,'#b3122e');g.addColorStop(.55,'#d6336c');g.addColorStop(1,'#1f8a5b');x.fillStyle='#fff';x.fillRect(0,0,W,c.height);x.fillStyle=g;x.fillRect(0,0,W,180);
      if(logo){x.save();x.beginPath();x.arc(P+56,90,56,0,Math.PI*2);x.clip();x.drawImage(logo,P,34,112,112);x.restore()}}
    T(s.name,P+136,84,`700 32px ${FT}`,'#fff');T('PAYMENT RECEIPT',P+136,120,`600 19px ${FS}`,'#ffe3ec');T(s.ay,P+136,148,`400 16px ${FS}`,'#ffe3ec');
    y=230;
    T('RECEIPT / ORDER NO.',P,y-22,`600 13px ${FS}`,'#8a7580');T(o.id,P,y+10,`700 30px ${FS}`,'#7d1029');
    T('ORDER DATE',W-P,y-22,`600 13px ${FS}`,'#8a7580','right');T(fdate(o.createdAt,1),W-P,y+8,`500 17px ${FS}`,'#2a1a22','right');
    y+=36;hr();
    T('BILLED TO',P,y,`600 13px ${FS}`,'#8a7580');y+=28;
    T(o.buyerName||'—',P,y,`700 24px ${FS}`,'#2a1a22');y+=28;
    T(`${cls(o)}${o.phone?' · '+o.phone:''}`,P,y,`400 17px ${FS}`,'#6b5560');y+=14;
    if(o.email){y+=22;T(o.email,P,y,`400 16px ${FS}`,'#6b5560');y+=6}
    y+=18;hr();
    T('ITEMS',P,y,`600 13px ${FS}`,'#8a7580');y+=14;
    o.items.forEach(it=>{
      const nm=wrap(it.name+(it.type==='bundle'?'  (Bundle)':''),W-2*P-170,`700 20px ${FS}`);
      y+=26;nm.forEach((ln,i)=>{T(ln,P,y,`700 20px ${FS}`,'#2a1a22');if(i===0)T(money(it.price*it.qty),W-P,y,`700 20px ${FS}`,'#2a1a22','right');if(i<nm.length-1)y+=25});
      if(it.type==='bundle'){(it.picks||[]).forEach(p=>{wrap('• '+p.name+(vari(p)?' — '+vari(p):''),W-2*P-190,`400 16px ${FS}`).forEach(ln=>{y+=22;T(ln,P+8,y,`400 16px ${FS}`,'#6b5560')})});y+=22;T(`1 × ${money(it.price)}${it.qty>1?' × '+it.qty:''}`,P+8,y,`400 15px ${FS}`,'#8a7580')}
      else{const v=vari(it);if(v){y+=23;T(v,P,y,`400 16px ${FS}`,'#6b5560')}y+=22;T(`${it.qty} × ${money(it.price)}`,P,y,`400 15px ${FS}`,'#8a7580')}
      y+=14;if(!dry){x.fillStyle='#f3e9ed';x.fillRect(P,y,W-2*P,1)}y+=4});
    y+=16;if(!dry){x.fillStyle='#d6336c';x.fillRect(P,y,W-2*P,3)}y+=48;
    T('TOTAL',P,y,`700 22px ${FS}`,'#2a1a22');T(money(o.total),W-P,y+4,`700 40px ${FT}`,'#b3122e','right');
    y+=46;hr();
    T('PAYMENT',P,y,`600 13px ${FS}`,'#8a7580');y+=28;
    T(`${o.payment}${o.ref?' · Ref '+o.ref:''}`,P,y,`600 19px ${FS}`,'#2a1a22');y+=26;
    T(`Order status: ${o.status}`,P,y,`400 16px ${FS}`,'#6b5560');y+=24;
    wrap('Pickup: '+s.pickup,W-2*P-170,`400 16px ${FS}`).forEach(ln=>{T(ln,P,y,`400 16px ${FS}`,'#6b5560');y+=22});
    if(o.paid&&!dry){x.save();x.translate(W-P-80,y-62);x.rotate(-.18);x.strokeStyle='#137a45';x.fillStyle='#137a45';x.lineWidth=5;x.strokeRect(-72,-30,144,60);x.font=`700 38px ${FS}`;x.textAlign='center';x.fillText('PAID',0,13);x.restore()}
    y+=30;
    if(!dry&&sig){const k=Math.min(240/sig.width,90/sig.height);x.drawImage(sig,W-P-250+(250-sig.width*k)/2,y,sig.width*k,sig.height*k)}
    y+=96;if(!dry){x.fillStyle='#2a1a22';x.fillRect(W-P-250,y,250,2)}y+=26;
    T(s.signerName||'Authorized signatory',W-P-125,y,`700 18px ${FS}`,'#2a1a22','center');y+=22;
    T(s.signerTitle||'',W-P-125,y,`400 15px ${FS}`,'#6b5560','center');
    T(`Issued by ${s.name}`,P,y-22,`600 15px ${FS}`,'#6b5560');
    y+=46;hr();
    T('Thank you for supporting PSEM-BUSC!',W/2,y,`600 19px ${FS}`,'#7d1029','center');y+=26;
    wrap('This is a computer-generated acknowledgement receipt of payment for student-organization merchandise. It is not a BIR-registered official receipt.',W-2*P,`400 13px ${FS}`).forEach(ln=>{T(ln,W/2,y,`400 13px ${FS}`,'#8a7580','center');y+=18});
    y+=18;return y;
  };
  const H=paint(true);c.height=H;x=c.getContext('2d');paint(false);return c;
}

/* ---------- FORMS: product & bundle ---------- */
const PRE_C=[['Black','#111111'],['White','#ffffff'],['Maroon','#6b1021'],['Navy','#1b2a5c'],['Green','#1f4a30'],['Red','#b3122e'],['Gray','#808080'],['Cream','#f3ead7']];
const PRE_F=['Regular fit','Boxy fit','Oversized','Slim fit'];
const pfColors=()=>ui.pf.colors.map((c,i)=>`<div class="cr"><div class="row"><input type="color" value="${hx(c)}" data-pf="c" data-i="${i}" data-k="hex" style="width:44px;height:40px;border:0;padding:0;background:none;flex:none"><input class="inp" data-pf="c" data-i="${i}" data-k="name" placeholder="Color name" maxlength="24" value="${esc(c.name)}" style="flex:1;min-width:0"><button type="button" class="ibtn red" data-act="pfDelC" data-i="${i}" aria-label="Remove color">${ic('x',16)}</button></div>
  <div class="row" style="margin-top:8px"><label class="row" style="gap:6px;flex:1"><small class="mut">Stock</small><input class="inp" type="number" min="0" step="1" data-pf="c" data-i="${i}" data-k="stock" value="${esc(c.stock)}" style="width:84px"></label>${imgSrc(c.img)?`<img class="thumb" style="width:44px;height:44px;object-fit:contain;background:#fff" src="${c.img}" alt="">`:''}<label class="btn ghost sm" style="cursor:pointer">${ic('img',16)} ${imgSrc(c.img)?'Change':'Photo'}<input type="file" accept="image/*" hidden data-pfimg="${i}"></label></div></div>`).join('')||'<p class="mut" style="margin:0;font-size:13.5px">No colors yet. Tap a color above to add it.</p>';
const pfFits=()=>ui.pf.fits.map((f,i)=>`<div class="row" style="margin-bottom:8px"><input class="inp" data-pf="f" data-i="${i}" data-k="name" placeholder="e.g. Boxy fit" maxlength="24" value="${esc(f.name)}" style="flex:1;min-width:0"><label class="row" style="gap:4px"><small class="mut">+₱</small><input class="inp" type="number" min="0" step="1" data-pf="f" data-i="${i}" data-k="add" value="${esc(f.add)}" style="width:76px"></label><button type="button" class="ibtn red" data-act="pfDelF" data-i="${i}" aria-label="Remove fit">${ic('x',16)}</button></div>`).join('')||'<p class="mut" style="margin:0;font-size:13.5px">No fit options. Leave empty if there is only one kind.</p>';
function pfSync(){const f=document.getElementById('stockf');if(f)f.style.display=ui.pf.colors.length?'none':'';const n=document.getElementById('stockn');if(n)n.style.display=ui.pf.colors.length?'':'none'}
function pForm(id){
  const p=id?prod(id):{name:'',price:'',category:'',stock:0,sizes:[],desc:'',img:'',status:'available',colors:[],fits:[]};
  ui.formImg=p.img||'';ui.editId=id||null;
  ui.pf={colors:(p.colors||[]).map(c=>({name:c.name,hex:hx(c),stock:+c.stock||0,img:c.img||''})),fits:(p.fits||[]).map(f=>({name:f.name,add:+f.add||0}))};
  openModal(`${mh(id?'Edit Product':'Add Product')}<form data-form="product">
   <div class="field"><span>Main photo <small class="mut">(each color can have its own photo too)</small></span><div class="row"><div id="imgPrev">${prevImg()}</div><label class="btn ghost sm" style="cursor:pointer">${ic('img',17)} Choose photo<input type="file" accept="image/*" id="pimg" hidden></label><button type="button" class="btn danger sm" data-act="clearImg">Remove</button></div></div>
   <label class="field"><span>Product name</span><input class="inp" name="name" required maxlength="80" value="${esc(p.name)}"></label>
   <div class="row"><label class="field" style="flex:1"><span>Price (₱)</span><input class="inp" name="price" type="number" min="0" step="1" required value="${esc(p.price)}"></label><label class="field" style="flex:1" id="stockf"><span>Stock</span><input class="inp" name="stock" type="number" min="0" step="1" required value="${esc(p.stock)}"></label></div>
   <p class="mut" id="stockn" style="display:none;font-size:13.5px;margin:-6px 0 14px">Stock is set per color below. Use a big number like 999 if you don’t want to count.</p>
   <label class="field"><span>Category</span><input class="inp" name="category" list="catl" maxlength="30" placeholder="Shirt, Sticker, Accessory…" value="${esc(p.category)}"><datalist id="catl">${[...new Set([...cats(),'Shirt','Hoodie','Sticker','Accessory','Lanyard','Pin'])].map(c=>`<option value="${esc(c)}">`).join('')}</datalist></label>
   <div class="field"><span>Colors <small class="mut">(optional)</small></span><div class="pre">${PRE_C.map(([n,h])=>`<button type="button" class="chip" data-act="pfAddC" data-n="${n}" data-h="${h}">+ ${n}</button>`).join('')}<button type="button" class="chip" data-act="pfAddC" data-n="" data-h="#888888">+ Other</button></div><div id="pfc">${pfColors()}</div></div>
   <div class="field"><span>Fit / type <small class="mut">(optional — e.g. Regular, Boxy)</small></span><div class="pre">${PRE_F.map(n=>`<button type="button" class="chip" data-act="pfAddF" data-n="${n}">+ ${n}</button>`).join('')}<button type="button" class="chip" data-act="pfAddF" data-n="">+ Other</button></div><div id="pff">${pfFits()}</div><small class="mut">“+₱” is extra price added to the base price for that fit (0 = same price).</small></div>
   <label class="field"><span>Sizes (comma-separated, leave blank if none)</span><input class="inp" name="sizes" maxlength="120" placeholder="S, M, L, XL" value="${esc((p.sizes||[]).join(', '))}"></label>
   <label class="field"><span>Size guide <small class="mut">(optional — add guides in Admin → Store)</small></span><select class="inp" name="guide"><option value="">None</option>${(S.settings.guides||[]).map(g=>`<option value="${esc(g.id)}" ${p.guide===g.id?'selected':''}>${esc(g.name)}</option>`).join('')}</select></label>
   <label class="field"><span>Description</span><textarea class="inp" name="desc" maxlength="600">${esc(p.desc)}</textarea></label>
   <label class="field"><span>Visibility</span><select class="inp" name="status"><option value="available" ${p.status==='available'?'selected':''}>Available — students can order</option><option value="soon" ${p.status==='soon'?'selected':''}>Coming soon — shown, can’t order yet</option><option value="hidden" ${p.status==='hidden'?'selected':''}>Hidden — not shown in shop</option></select></label>
   <button class="btn block">${id?'Save changes':'Add product'}</button></form>`);
  pfSync();
  document.getElementById('pimg').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;toast('Uploading photo…');try{ui.formImg=await uploadImg(f);document.getElementById('imgPrev').innerHTML=prevImg()}catch(err){toast('Could not read that photo')}});
}
async function pfPhoto(t){const f=t.files[0],i=+t.dataset.pfimg;if(!f||!ui.pf.colors[i])return;toast('Uploading photo…');try{ui.pf.colors[i].img=await uploadImg(f);const el=document.getElementById('pfc');if(el)el.innerHTML=pfColors();toast('Photo added')}catch(e){toast('Could not read that photo')}}
async function uploadImg(file,o={}){
  try{const b=await toBlob(file,o.max||900,o.q||.8,o.png),path=uid()+uid()+(o.png?'.png':'.jpg');
   const {error}=await sb.storage.from('merch').upload(path,b,{contentType:o.png?'image/png':'image/jpeg',cacheControl:'31536000'});if(error)throw error;
   return sb.storage.from('merch').getPublicUrl(path).data.publicUrl}
  catch(e){if(o.strict)throw e;console.warn('Storage upload failed, saving inline',e);toast('Saved the photo inline. Run the update SQL for faster loading.');return await compress(file)}
}
function toBlob(file,max,q,png){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),w=Math.round(im.width*k),h=Math.round(im.height*k),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(!png){x.fillStyle='#fff';x.fillRect(0,0,w,h)}x.drawImage(im,0,0,w,h);c.toBlob(b=>b?res(b):rej(new Error('img')),png?'image/png':'image/jpeg',q)};im.onerror=rej;im.src=fr.result};fr.onerror=rej;fr.readAsDataURL(file)})}
const prevImg=()=>ui.formImg?`<img class="thumb" style="width:64px;height:64px" src="${ui.formImg}" alt="">`:`<div class="thumb" style="width:64px;height:64px">${ic('img')}</div>`;
function compress(file){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,640/Math.max(im.width,im.height)),w=Math.round(im.width*s),h=Math.round(im.height*s),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);res(c.toDataURL('image/jpeg',.78))};im.onerror=rej;im.src=fr.result};fr.onerror=rej;fr.readAsDataURL(file)})}
function bForm(id){
  const b=id?S.bundles.find(x=>x.id===id):{name:'',price:'',pick:2,cats:[],desc:'',active:true};ui.editId=id||null;const cs=cats();
  openModal(`${mh(id?'Edit Bundle':'New Bundle')}<form data-form="bundle">
   <label class="field"><span>Bundle name</span><input class="inp" name="name" required maxlength="60" value="${esc(b.name)}"></label>
   <div class="row"><label class="field" style="flex:1"><span>Bundle price (₱)</span><input class="inp" name="price" type="number" min="0" required value="${esc(b.price)}"></label><label class="field" style="flex:1"><span>Items to pick</span><input class="inp" name="pick" type="number" min="1" max="10" required value="${esc(b.pick)}"></label></div>
   <label class="field"><span>Description</span><textarea class="inp" name="desc" maxlength="300">${esc(b.desc)}</textarea></label>
   <div class="field"><span>Eligible categories (none checked = any item)</span>${[...new Set([...cs,...(b.cats||[])])].map(c=>`<label class="row" style="padding:6px 0"><input type="checkbox" name="cats" value="${esc(c)}" ${b.cats?.includes(c)?'checked':''}> ${esc(c)}${cs.includes(c)?'':' <small class="mut">(no products yet)</small>'}</label>`).join('')||'<p class="mut" style="margin:0">Add products with categories first.</p>'}</div>
   <label class="row" style="margin-bottom:16px"><input type="checkbox" name="active" ${b.active?'checked':''}> Show in shop</label>
   <button class="btn block">${id?'Save changes':'Create bundle'}</button></form>`);
}

/* ================= ACTIONS ================= */
const A={
 go:el=>{closeModal();location.hash=el.dataset.to},
 closeModal,
 askYes:()=>{const f=ui.askYes;closeModal();f&&f()},
 google:()=>run(async()=>{chk(await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:HOME()}}))}),
 logout:()=>ask('Sign out of PSEM Vault?',()=>run(async()=>{await sb.auth.signOut();AUTH=null;S.me=null;S.session=null;location.hash='';render()}),'Sign out'),
 refresh:()=>run(async()=>{await refresh();render()},'Updated'),
 retry:()=>location.reload(),
 setCat:el=>{ui.cat=el.dataset.c;document.querySelectorAll('[data-act=setCat]').forEach(b=>b.classList.toggle('on',b.dataset.c===ui.cat));renderGrid()},
 openProduct:el=>openProduct(el.dataset.id),
 pq:el=>{const i=document.getElementById('pqty');i.value=Math.max(1,Math.min(99,(parseInt(i.value)||1)+ +el.dataset.d))},
 addCart:el=>{const p=prod(el.dataset.id);if(!p)return;const ck=n=>document.querySelector(`input[name=${n}]:checked`)?.value||'';const color=ck('pcolor'),fit=ck('pfit'),size=ck('psize');
   if(hasC(p)&&!color)return toast('Choose a color');
   const q=Math.max(1,Math.min(99,parseInt(document.getElementById('pqty').value)||1));
   const c=cart(),ex=c.find(l=>l.type==='product'&&l.pid===p.id&&(l.color||'')===color&&(l.fit||'')===fit&&(l.size||'')===size);
   const used=c.filter(l=>l.type==='product'&&l.pid===p.id&&(l.color||'')===color).reduce((a,l)=>a+l.qty,0),lim=cStock(p,color);
   if(used+q>lim)return toast(`Only ${lim} left${color?' in '+color:''}`);
   ex?ex.qty+=q:c.push({type:'product',pid:p.id,color,fit,size,qty:q});save();closeModal();render();toast('Added to cart')},
 openBundle:el=>openBundle(el.dataset.id),
 bAdd:el=>{const b=S.bundles.find(x=>x.id===ui.bundle.id);if(ui.bundle.picks.length>=b.pick)return;const id=el.dataset.id,p=prod(id),g=k=>document.getElementById(k+id)?.value||'';const pick={pid:id,color:g('bc-'),fit:g('bf-'),size:g('bs-')};
   if(p&&ui.bundle.picks.filter(x=>x.pid===id&&x.color===pick.color).length+1>cStock(p,pick.color))return toast('No more stock in that color');
   ui.bundle.picks.push(pick);drawBundle()},
 bRemove:el=>{ui.bundle.picks.splice(+el.dataset.i,1);drawBundle()},
 bConfirm:()=>{const b=S.bundles.find(x=>x.id===ui.bundle.id);if(!b||ui.bundle.picks.length!==b.pick)return;cart().push({type:'bundle',bid:b.id,picks:ui.bundle.picks.slice(),qty:1});save();closeModal();render();toast('Bundle added to cart')},
 lq:el=>{const l=cart()[+el.dataset.i];if(!l||l.type==='bundle')return;const d=+el.dataset.d,n=l.qty+d;if(n<1)return;const p=prod(l.pid);if(p&&d>0){const used=cart().filter(x=>x.type==='product'&&x.pid===l.pid&&(x.color||'')===(l.color||'')).reduce((a,x)=>a+x.qty,0),lim=cStock(p,l.color||'');if(used+d>lim)return toast(`Only ${lim} left in stock`)}l.qty=n;save();render()},
 rmLine:el=>{cart().splice(+el.dataset.i,1);save();render()},
 payToggle:()=>setTimeout(()=>{const g=document.getElementById('gc');if(g)g.hidden=document.querySelector('input[name=pay]:checked')?.value!=='GCash'}),
 openOrder:el=>{const o=S.orders.find(x=>x.id===el.dataset.id);o&&openModal(orderDetail(o,false))},
 cancelOrder:el=>{const id=el.dataset.id;closeModal();ask('Cancel this order? The items go back to stock and this can’t be undone.',()=>run(async()=>{chk(await sb.rpc('cancel_my_order',{p_id:id}));await loadPublic();await loadPrivate();render()},'Order cancelled'),'Yes, cancel it')},
 atab:el=>{ui.atab=el.dataset.t;render()},
 ofilter:el=>{ui.ofilter=el.dataset.c;document.querySelectorAll('[data-act=ofilter]').forEach(b=>b.classList.toggle('on',b.dataset.c===ui.ofilter));renderOList()},
 aOrder:el=>{const o=S.orders.find(x=>x.id===el.dataset.id);o&&openModal(orderDetail(o,true))},
 togglePaid:el=>{const id=el.dataset.id,o=S.orders.find(x=>x.id===id);if(!o)return;run(async()=>{chk(await sb.from('orders').update({paid:!o.paid}).eq('id',id));await loadPrivate();render();const n=S.orders.find(x=>x.id===id);n&&openModal(orderDetail(n,true))})},
 guide:el=>{const g=(S.settings.guides||[]).find(x=>x.id===el.dataset.id);if(!g||!imgSrc(g.img))return;const back=ui.pvId;openModal(`${mh(g.name)}<img src="${g.img}" alt="" style="width:100%;border-radius:12px;border:1px solid var(--line);background:#fff"><div class="row" style="margin-top:12px"><a class="btn ghost sm" style="flex:1" href="${g.img}" target="_blank" rel="noopener">Open full size</a>${back?`<button class="btn sm" style="flex:1" data-act="openProduct" data-id="${back}">Back to product</button>`:''}</div>`)},
 guideDel:el=>{ask('Delete this size guide? Products using it will no longer show a size guide button.',()=>saveSet({guides:(S.settings.guides||[]).filter(g=>g.id!==el.dataset.id)},'Size guide deleted'),'Delete')},
 logoReset:()=>saveSet({logo:''},'Original logo restored'),
 bell:()=>openNotifs(),
 notifOn:()=>{Notification.requestPermission().then(async p=>{if(p==='granted'){await regSW();osNotify([{t:'Alerts are on. We’ll tell you when your orders change.'}])}openNotifs()})},
 notifGo:el=>{const[hh,tab]=(el.dataset.h||'').split(':');if(tab)ui.atab=tab;closeModal();if(hh){location.hash=hh}render()},
 notifClear:()=>{setN([]);updBell();openNotifs()},
 selMode:()=>{ui.selMode=!ui.selMode;ui.sel=new Set();render()},
 selOne:el=>{el.checked?ui.sel.add(el.dataset.id):ui.sel.delete(el.dataset.id);renderOList()},
 selAll:()=>{shownOrders().forEach(o=>ui.sel.add(o.id));renderOList()},
 selNone:()=>{ui.sel=new Set();renderOList()},
 rstkTog:el=>{ui.rstk=el.checked},
 delSel:()=>{const ids=[...ui.sel];if(!ids.length)return;const rs=ui.rstk;ask(`Delete ${ids.length} order(s) permanently? ${rs?'Items from these orders go back to stock.':'Stock will not change.'} This can’t be undone.`,()=>run(async()=>{chk(await sb.rpc('admin_delete_orders',{p_ids:ids,p_restock:rs}));ui.sel=new Set();ui.selMode=false;await loadPublic();await loadPrivate();render()},`${ids.length} order(s) deleted`),'Delete')},
 csv:()=>dl(new Blob([csvMonth()],{type:'text/csv;charset=utf-8'}),`PSEM-Vault-transactions-${ui.rm}.csv`),
 printRpt:()=>window.print(),
 pfAddC:el=>{const n=el.dataset.n;if(n&&ui.pf.colors.some(c=>c.name.toLowerCase()===n.toLowerCase()))return toast(`${n} is already added`);ui.pf.colors.push({name:n,hex:el.dataset.h,stock:10,img:''});document.getElementById('pfc').innerHTML=pfColors();pfSync()},
 pfDelC:el=>{ui.pf.colors.splice(+el.dataset.i,1);document.getElementById('pfc').innerHTML=pfColors();pfSync()},
 pfAddF:el=>{const n=el.dataset.n;if(n&&ui.pf.fits.some(f=>f.name.toLowerCase()===n.toLowerCase()))return toast(`${n} is already added`);ui.pf.fits.push({name:n,add:0});document.getElementById('pff').innerHTML=pfFits()},
 pfDelF:el=>{ui.pf.fits.splice(+el.dataset.i,1);document.getElementById('pff').innerHTML=pfFits()},
 sigClear:()=>{const cv=document.getElementById('sigpad');if(cv){cv.getContext('2d').clearRect(0,0,cv.width,cv.height);ui.sigDirty=true}},
 receipt:el=>{const o=S.orders.find(x=>x.id===el.dataset.id);if(!o)return;toast('Preparing receipt…');makeReceipt(o).then(cv=>{const url=cv.toDataURL('image/png');ui.rcpt={cv,id:o.id};
   const body=encodeURIComponent(`Hi ${o.buyerName},\n\nHere is your payment receipt for order ${o.id} (${money(o.total)}).\n\n${itemsText(o)}\n\nThank you for supporting PSEM-BUSC!`);
   openModal(`${mh('Receipt')}<img src="${url}" alt="Receipt" style="width:100%;border-radius:12px;border:1px solid var(--line)"><div class="row" style="margin-top:14px;flex-wrap:wrap"><a class="btn sm" style="flex:1" href="${url}" download="PSEM-Receipt-${o.id}.png">${ic('arrow',16)} Save image</a><button class="btn ghost sm" style="flex:1" data-act="shareReceipt">Share</button></div>${isAdmin()&&o.email?`<a class="btn ghost sm block" style="margin-top:10px" href="mailto:${esc(o.email)}?subject=${encodeURIComponent('Your PSEM Vault receipt '+o.id)}&body=${body}">Email buyer (attach the saved image)</a>`:''}`)}).catch(e=>{console.error(e);toast('Could not make the receipt')})},
 shareReceipt:()=>{const r=ui.rcpt;if(!r)return;r.cv.toBlob(async b=>{const f=new File([b],`PSEM-Receipt-${r.id}.png`,{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'PSEM Vault receipt'});else toast('Sharing isn’t supported here. Use Save image.')}catch(e){}},'image/png')},
 pForm:el=>pForm(el.dataset.id),
 clearImg:()=>{ui.formImg='';document.getElementById('imgPrev').innerHTML=prevImg()},
 delProduct:el=>{const id=el.dataset.id,p=prod(id);ask(`Delete “${p?.name}”? Past orders keep their record.`,()=>run(async()=>{chk(await sb.from('products').delete().eq('id',id));await loadPublic();render()},'Product deleted'),'Delete')},
 bForm:el=>bForm(el.dataset.id),
 toggleBundle:el=>{const b=S.bundles.find(x=>x.id===el.dataset.id);if(b)run(async()=>{chk(await sb.from('bundles').update({active:!b.active}).eq('id',b.id));await loadPublic();render()})},
 delBundle:el=>{const id=el.dataset.id;ask('Delete this bundle?',()=>run(async()=>{chk(await sb.from('bundles').delete().eq('id',id));await loadPublic();render()},'Bundle deleted'),'Delete')},
 setRole:el=>{const id=el.dataset.id,r=el.dataset.r;if(id===S.session)return;run(async()=>{chk(await sb.from('profiles').update({role:r}).eq('id',id));await loadPrivate();render()},'Role updated')},
 readMsg:el=>run(async()=>{chk(await sb.from('messages').update({read:true}).eq('id',el.dataset.id));await loadPrivate();render()}),
 delMsg:el=>{const id=el.dataset.id;ask('Delete this message?',()=>run(async()=>{chk(await sb.from('messages').delete().eq('id',id));await loadPrivate();render()}),'Delete')},
 copyBackup:async()=>{const j=JSON.stringify({exportedAt:now(),settings:S.settings,products:S.products,bundles:S.bundles,orders:S.orders,users:S.users,messages:S.messages});try{await navigator.clipboard.writeText(j);toast('Backup copied — paste it somewhere safe')}catch(e){openModal(`${mh('Backup')}<p class="mut">Select all and copy this text:</p><textarea class="inp" style="min-height:220px;font-size:12px" readonly>${esc(j)}</textarea>`)}}
};
const F={
 emailLink:fd=>run(async()=>{chk(await sb.auth.signInWithOtp({email:fd.get('email').trim(),options:{emailRedirectTo:HOME()}}))},'Check your email for the sign-in link'),
 setup:fd=>run(async()=>{chk(await sb.from('profiles').insert({id:AUTH.id,name:fd.get('name').trim(),email:AUTH.email||'',course:fd.get('course').trim(),year_level:fd.get('year')||'',block:fd.get('block').trim()}));await loadProfile();await loadPrivate();location.hash='shop';render();toast(S.me?.role==='admin'?'Welcome! You are the admin.':'Welcome to the Vault!')}),
 profile:fd=>run(async()=>{chk(await sb.from('profiles').update({name:fd.get('name').trim(),course:fd.get('course').trim(),year_level:fd.get('year')||'',block:fd.get('block').trim(),phone:fd.get('phone').trim()}).eq('id',S.session));await loadProfile();location.hash='dashboard';render()},'Profile saved'),
 checkout:fd=>{
  const c=cart();if(!c.length)return;
  if(!me().year){toast('Please add your year level in your profile first');location.hash='profile';return}
  if(c.some(l=>!lineInfo(l).ok))return toast('Remove unavailable items first');
  const pay=fd.get('pay'),ref=(fd.get('ref')||'').trim();if(pay==='GCash'&&!ref)return toast('Enter your GCash reference number');
  const items=c.map(l=>l.type==='bundle'?{type:'bundle',bid:l.bid,picks:l.picks,qty:1}:{type:'product',pid:l.pid,color:l.color||'',fit:l.fit||'',size:l.size||'',qty:l.qty});
  run(async()=>{const id=chk(await sb.rpc('place_order',{p_items:items,p_phone:fd.get('phone').trim(),p_payment:pay,p_ref:ref,p_notes:(fd.get('notes')||'').trim()}));
   S.carts[S.session]=[];save();await refresh();location.hash='orders';render();
   openModal(`<div style="text-align:center;padding:10px 0"><div style="width:64px;height:64px;border-radius:50%;background:#d9f5e6;color:#137a45;display:flex;align-items:center;justify-content:center;margin:0 auto 12px">${ic('check',32)}</div><h3>Order placed!</h3><p class="code" style="font-size:20px;margin:10px 0">${esc(id)}</p><p class="mut">We’ll update the status as your order is prepared. Pick up at: ${esc(S.settings.pickup)}</p><button class="btn block" data-act="closeModal">Done</button></div>`)})},
product:fd=>{
  const colors=[],cs=new Set(),fits=[],fs=new Set();
  for(const c of ui.pf.colors){const n=String(c.name||'').trim().slice(0,24);if(!n)continue;if(cs.has(n.toLowerCase()))return toast(`Color “${n}” is listed twice`);cs.add(n.toLowerCase());colors.push({name:n,hex:hx(c),stock:Math.max(0,Math.floor(+c.stock||0)),img:c.img||''})}
  for(const f of ui.pf.fits){const n=String(f.name||'').trim().slice(0,24);if(!n)continue;if(fs.has(n.toLowerCase()))return toast(`Fit “${n}” is listed twice`);fs.add(n.toLowerCase());fits.push({name:n,add:Math.max(0,Math.round(+f.add||0))})}
  const stock=colors.length?colors.reduce((a,c)=>a+c.stock,0):Math.max(0,Math.floor(+fd.get('stock')||0));
  const d={name:fd.get('name').trim(),price:Math.max(0,+fd.get('price')||0),stock,colors,fits,category:fd.get('category').trim(),sizes:fd.get('sizes').split(',').map(s=>s.trim()).filter(Boolean),description:fd.get('desc').trim(),status:fd.get('status'),guide:fd.get('guide')||'',img:ui.formImg||''};
  const id=ui.editId;run(async()=>{chk(id?await sb.from('products').update(d).eq('id',id):await sb.from('products').insert(d));await loadPublic();closeModal();render()},'Product saved')},
 sig:fd=>{const cv=document.getElementById('sigpad');let sig=S.settings.signature||'';if(cv){const px=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let any=false;for(let i=3;i<px.length;i+=4)if(px[i]>10){any=true;break}sig=any?cv.toDataURL('image/png'):''}
  const d={...S.settings,signerName:fd.get('signerName').trim(),signerTitle:fd.get('signerTitle').trim(),signature:sig};run(async()=>{chk(await sb.from('settings').update({data:d}).eq('id',1));ui.sigDirty=false;await loadPublic();render()},'Signature saved')},
 bundle:fd=>{const d={name:fd.get('name').trim(),price:Math.max(0,+fd.get('price')||0),pick:Math.max(1,Math.min(10,Math.floor(+fd.get('pick')||1))),description:fd.get('desc').trim(),cats:fd.getAll('cats'),active:!!fd.get('active')};
  const id=ui.editId;run(async()=>{chk(id?await sb.from('bundles').update(d).eq('id',id):await sb.from('bundles').insert(d));await loadPublic();closeModal();render()},'Bundle saved')},
 pickup:fd=>{const d={...S.settings,pickup:fd.get('pickup').trim()};run(async()=>{chk(await sb.from('settings').update({data:d}).eq('id',1));await loadPublic();render()},'Pickup location updated')},
 settings:fd=>{const d={...S.settings};for(const k in DEFAULT_SETTINGS)if(fd.has(k))d[k]=fd.get(k).trim();run(async()=>{chk(await sb.from('settings').update({data:d}).eq('id',1));await loadPublic();render()},'Settings saved')},
 contact:fd=>{const u=me();run(async()=>{chk(await sb.from('messages').insert({user_id:u.id,name:u.name,email:u.email,course:u.course,block:[u.year,u.block].filter(Boolean).join(' · '),subject:fd.get('subject').trim(),body:fd.get('body').trim()}));location.hash='shop'},'Message sent to the officers')}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el)return;const f=A[el.dataset.act];if(!f)return;if(el.tagName!=='INPUT')e.preventDefault();f(el,e)});
document.addEventListener('submit',e=>{const f=e.target.dataset.form;if(!f)return;e.preventDefault();if(BUSY)return;F[f](new FormData(e.target))});
document.addEventListener('change',e=>{const t=e.target;if(t.closest('[data-change=pvar]'))return pvUpdate();if(t.dataset.pfimg!==undefined)return pfPhoto(t);if(t.dataset.logo!==undefined)return upLogo(t);if(t.dataset.guideimg!==undefined)return upGuide(t);if(t.dataset.change==='rmonth'){ui.rm=t.value||ui.rm;return render()}const el=t.closest('[data-change=setStatus]');if(!el)return;const id=el.dataset.id,st=el.value,inModal=M.contains(el);run(async()=>{chk(await sb.rpc('set_order_status',{p_id:id,p_status:st}));await loadPublic();await loadPrivate();render();const o=S.orders.find(x=>x.id===id);if(inModal&&o)openModal(orderDetail(o,true))},`${id} → ${st}`).then(()=>{if(!BUSY)render()})});
document.addEventListener('input',e=>{const d=e.target.dataset;if(d.pf){const o=ui.pf[d.pf==='c'?'colors':'fits'][+d.i];if(o)o[d.k]=e.target.value;return}if(e.target.id==='q'){ui.q=e.target.value;renderGrid()}if(e.target.id==='oq'){ui.oq=e.target.value;renderOList()}});

/* ================= START ================= */
async function boot(){
  ui.booting=true;render();
  if(!window.supabase){ui.booting=false;ui.fatal='Could not load. Check your internet connection and refresh.';render();return}
  sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
  try{const {data}=await sb.auth.getSession();AUTH=data.session?.user||null;await refresh();ui.fatal=''}catch(e){console.error(e);ui.fatal=errMsg(e)}
  try{checkNotifs();if('Notification' in window&&Notification.permission==='granted')regSW()}catch(e){}
  ui.booting=false;if(/access_token|error_description/.test(location.hash))history.replaceState(null,'',HOME());render();
  sb.auth.onAuthStateChange((ev,sess)=>{const u=sess?.user||null;if((u?.id||null)===(AUTH?.id||null)){AUTH=u;return}AUTH=u;setTimeout(()=>run(async()=>{await refresh();checkNotifs();closeModal();if(!AUTH)location.hash='';render()}),0)});
  const quiet=()=>document.visibilityState==='visible'&&S.me&&!BUSY&&!ui.sigDirty&&!M.classList.contains('open')&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName);
  const tick=async()=>{if(document.visibilityState!=='visible'||!S.me||BUSY)return;try{await loadPublic();await loadPrivate();checkNotifs();if(quiet())render()}catch(e){}};
  setInterval(tick,30000);
  document.addEventListener('visibilitychange',tick);
}
boot();
