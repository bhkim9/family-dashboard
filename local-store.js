/* 아이패드 전용: 모든 데이터를 이 기기 안(localStorage·IndexedDB)에만 저장 */
(function(){
const KEY='fd:db',SKEY='fd:settings';
let store={};try{store=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){store={}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){alertBox('저장 공간이 부족해요. 오래된 항목을 지워주세요.')}};
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
const subs=new Set();
const notify=()=>setTimeout(()=>subs.forEach(f=>{try{f()}catch(e){console.error(e)}}),0);
const seg=p=>p.split('/').length;
const snapDoc=p=>{const v=store[p];return{id:p.split('/').pop(),exists:!!v,data:()=>v?JSON.parse(JSON.stringify(v)):undefined,metadata:{fromCache:false,hasPendingWrites:false}}};
function doc(p){return{id:p.split('/').pop(),path:p,
  async get(){return snapDoc(p)},
  async set(d){store[p]=JSON.parse(JSON.stringify(d));save();notify()},
  async update(d){store[p]={...(store[p]||{}),...JSON.parse(JSON.stringify(d))};save();notify()},
  async delete(){delete store[p];save();notify()},
  onSnapshot(n){const f=()=>n(snapDoc(p));subs.add(f);setTimeout(f,0);return()=>subs.delete(f)}}}
function col(path,order){const q={path,
  orderBy(f,dir){return col(path,{f,dir})},where(){return q},limit(){return q},
  _docs(){let ds=Object.keys(store).filter(k=>k.startsWith(path+'/')&&seg(k)===seg(path)+1).map(snapDoc);
    if(order)ds.sort((a,b)=>{const x=a.data()[order.f],y=b.data()[order.f];return(x>y?1:x<y?-1:0)*(order.dir==='desc'?-1:1)});return ds},
  async get(){const d=q._docs();return{docs:d,size:d.length,empty:!d.length,metadata:{fromCache:false}}},
  onSnapshot(n){const f=()=>{const d=q._docs();n({docs:d,size:d.length,empty:!d.length,docChanges:()=>[],metadata:{fromCache:false,hasPendingWrites:false}})};subs.add(f);setTimeout(f,0);return()=>subs.delete(f)},
  doc(id){return doc(path+'/'+(id||Date.now().toString(36)+Math.random().toString(36).slice(2,8)))},
  async add(d){const r=q.doc();await r.set(d);return r}};return q}
const db={doc,collection:col};

/* 사진: IndexedDB에 줄여서 저장 */
let idb=null;
function openIdb(){if(idb)return idb;idb=new Promise((ok,no)=>{const r=indexedDB.open('fd-photos',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});return idb}
async function idbDo(mode,fn){const d=await openIdb();return new Promise((ok,no)=>{const t=d.transaction('p',mode),s=t.objectStore('p');const r=fn(s);t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error)})}
function shrink(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const M=1600,k=Math.min(1,M/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?ok(b):no(new Error('사진을 읽지 못했어요')),'image/jpeg',.85)};im.onerror=()=>{URL.revokeObjectURL(u);no(new Error('사진을 읽지 못했어요'))};im.src=u})}
const urlCache={};
const assets={
  async upload(file){const b=await shrink(file),id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);await idbDo('readwrite',s=>s.put(b,id));return{id,url:await assets.url(id)}},
  async url(id){if(urlCache[id])return urlCache[id];const b=await idbDo('readonly',s=>s.get(id));if(!b)return'';return urlCache[id]=URL.createObjectURL(b)},
  async delete(id){await idbDo('readwrite',s=>s.delete(id));if(urlCache[id]){URL.revokeObjectURL(urlCache[id]);delete urlCache[id]}}
};
window.claude={use:async n=>n==='db'?db:n==='assets'?assets:null};

/* ---------- 설정(아이 이름 등)은 처음 열 때 이 기기에서 입력 ---------- */
let S=null;try{S=JSON.parse(localStorage.getItem(SKEY)||'null')}catch(e){}
function josa(name){const c=name.charCodeAt(name.length-1);const has=c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28>0;return has?{call:name+'아',sub:name+'이',also:name+'이'}:{call:name+'야',sub:name,also:name}}
const kidsFrom=s=>[{id:'k1',name:s.k1,color:'var(--tom)'},{id:'k2',name:s.k2,color:'var(--sky)'}];
window.FD={settings:S,kids:S?kidsFrom(S):[{id:'k1',name:'첫째',color:'var(--tom)'},{id:'k2',name:'둘째',color:'var(--sky)'}],josa};
window.FD.call=Object.fromEntries(window.FD.kids.map(k=>[k.id,josa(k.name)]));

function alertBox(msg){const d=document.getElementById('fdMsg');if(d){d.textContent=msg;d.hidden=false}}
function setupForm(edit){
  const s=S||{};const md=v=>v?('2000-'+v):'';
  const w=document.createElement('div');w.id='setupOv';
  w.innerHTML=`<style>#setupOv{position:fixed;inset:0;z-index:90;background:var(--bg,#f2f4f7);overflow:auto;padding:24px 16px}
  #setupOv .box{max-width:560px;margin:0 auto;background:var(--card,#fff);border-radius:24px;padding:22px;border:1px solid var(--line,#e3e7ec)}
  #setupOv h1{font:400 32px Jua,sans-serif;margin:0 0 6px}#setupOv h2{font:400 20px Jua,sans-serif;margin:18px 0 8px}
  #setupOv label{display:block;font-size:15px;margin:8px 0 4px}#setupOv .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  #setupOv .go{width:100%;margin-top:20px;background:#3d8bfd;color:#fff;font:400 22px Jua,sans-serif;min-height:54px}</style>
  <form class="box" id="setupForm"><h1>${edit?'가족 정보 고치기':'처음 설정'}</h1>
  <p class="muted">여기 입력한 내용은 이 아이패드 안에만 저장돼요.</p>
  <h2>아이들</h2><div class="two"><div><label>첫째 이름</label><input name="k1" required value="${esc(s.k1||'')}"></div><div><label>둘째 이름</label><input name="k2" required value="${esc(s.k2||'')}"></div></div>
  <h2>생일·기념일 (D-day에 들어가요, 비워도 돼요)</h2>
  <div class="two"><div><label>첫째 생일</label><input type="date" name="b1" value="${md(s.b1)}"></div><div><label>둘째 생일</label><input type="date" name="b2" value="${md(s.b2)}"></div>
  <div><label>아빠 생일</label><input type="date" name="bd" value="${md(s.bd)}"></div><div><label>엄마 생일</label><input type="date" name="bm" value="${md(s.bm)}"></div>
  <div><label>결혼기념일</label><input type="date" name="wa" value="${md(s.wa)}"></div></div>
  <p class="muted">연도는 아무거나 괜찮아요. 월·일만 써요.${edit?' 이미 있는 D-day는 그대로 두고, 바뀐 것만 D-day 관리에서 고쳐주세요.':''}</p>
  <h2>날씨 버튼 지역</h2><label>예: 오산 초평동</label><input name="wx" value="${esc(s.wx||'')}">
  <button class="go">${edit?'저장':'시작하기'}</button>${edit?'<button type="button" id="setupCancel" style="width:100%;margin-top:8px">취소</button>':''}</form>`;
  document.body.appendChild(w);
  w.querySelector('#setupCancel')?.addEventListener('click',()=>w.remove());
  w.querySelector('#setupForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),g=k=>String(f.get(k)||'').trim(),mdv=k=>{const v=g(k);return v?v.slice(5):''};
    const ns={k1:g('k1'),k2:g('k2'),b1:mdv('b1'),b2:mdv('b2'),bd:mdv('bd'),bm:mdv('bm'),wa:mdv('wa'),wx:g('wx')};
    if(!edit){const dd=[[ns.wa,'결혼기념일'],[ns.bd,'아빠 생일'],[ns.bm,'엄마 생일'],[ns.b1,ns.k1+' 생일'],[ns.b2,ns.k2+' 생일']];
      dd.forEach(([v,t],i)=>{if(v){const[m,d]=v.split('-').map(Number);store['ddays/s'+i]={title:t,kind:'solar',m,d}}});
      ['양치하기','장난감 정리','밥 잘 먹기','혼자 옷 입기','인사 잘하기'].forEach((n,i)=>store['tasks/t'+(i+1)]={name:n,ts:i+1});save()}
    localStorage.setItem(SKEY,JSON.stringify(ns));location.reload()});
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
window.FD.editSettings=()=>setupForm(true);

/* 백업: 사진을 뺀 모든 데이터를 코드로 */
window.FD.backup=()=>{const raw=JSON.stringify({v:1,settings:S,db:store});return btoa(unescape(encodeURIComponent(raw)))};
window.FD.restore=code=>{const o=JSON.parse(decodeURIComponent(escape(atob(code.trim()))));if(!o||!o.db)throw new Error('bad');store=o.db;save();if(o.settings)localStorage.setItem(SKEY,JSON.stringify(o.settings));location.reload()};

document.addEventListener('DOMContentLoaded',()=>{
  if(!S)setupForm(false);
  else{const p=document.querySelector('.top p');if(p)p.textContent=`${S.k1}·${S.k2}네 가족 게시판`;
    const wx=document.getElementById('wx');if(wx){if(S.wx){wx.href='https://search.naver.com/search.naver?query='+encodeURIComponent(S.wx+' 날씨');wx.textContent='☀ '+S.wx.split(' ').pop()+' 날씨 보기'}else wx.href='https://search.naver.com/search.naver?query='+encodeURIComponent('날씨')}
    const who=document.getElementById('evWho');if(who)who.innerHTML=['가족','아빠','엄마',S.k1,S.k2].map(x=>`<option>${esc(x)}</option>`).join('')}
});
})();
