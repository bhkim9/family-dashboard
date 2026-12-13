/* 가족 대시보드 저장소: 글자 데이터는 파이어베이스(구글)에, 사진·노래는 이 기기 안(IndexedDB)에 */
(function(){
const FB_CONFIG={
  apiKey:"AIzaSyDrRhMUEuQVg-yufwGThTc2sof9wr84yzI",
  authDomain:"family-dashboard-6e279.firebaseapp.com",
  projectId:"family-dashboard-6e279",
  storageBucket:"family-dashboard-6e279.firebasestorage.app",
  messagingSenderId:"318048831227",
  appId:"1:318048831227:web:e2d57ba9fde7cf5d75d25e"
};
const ALLOWED=['ahgudwnns@gmail.com','hmcho030@gmail.com'];
const KEY='fd:db',SKEY='fd:settings',MAINK='fd:main';
/* 예전에 쓰던 컬렉션 이름(백업할 때 씀) */
const COLS=['kids','books','tasks','ddays','events','shop','meals','photos','songs','alarm','alarmprep','alarmpm','alarmcfg','missioncfg','mchk','ledger','ledgercfg','ledgerfx','ledgerfix','fridge','dashcfg','mystk','stkcfg','partner','evob','strikes','rules','offdays','commute','meta'];

let fb=null,auth=null,fs=null,fbErr='';
try{fb=firebase.initializeApp(FB_CONFIG);auth=firebase.auth();fs=firebase.firestore();
  try{fs.settings({ignoreUndefinedProperties:true,merge:true})}catch(e){}
  try{fs.enablePersistence({synchronizeTabs:true}).catch(()=>{})}catch(e){}
}catch(e){fbErr=String(e&&e.message||e)}

/* ---------- 사진·노래: IndexedDB에 줄여서 저장 (이 기기 안에만) ---------- */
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

/* ---------- 설정(아이 이름 등): 파이어베이스 meta/settings + 이 기기에 복사본 ---------- */
let S=null;try{S=JSON.parse(localStorage.getItem(SKEY)||'null')}catch(e){}
function josa(name){const c=name.charCodeAt(name.length-1);const has=c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28>0;return has?{call:name+'아',sub:name+'이',also:name+'이'}:{call:name+'야',sub:name,also:name}}
const kidsFrom=s=>[{id:'k1',name:s.k1,color:'var(--tom)'},{id:'k2',name:s.k2,color:'var(--sky)'}];
window.FD={settings:S,kids:S?kidsFrom(S):[{id:'k1',name:'첫째',color:'var(--tom)'},{id:'k2',name:'둘째',color:'var(--sky)'}],josa};
window.FD.call=Object.fromEntries(window.FD.kids.map(k=>[k.id,josa(k.name)]));
window.FD.isMain=()=>localStorage.getItem(MAINK)==='1';
window.FD.setMain=v=>{if(v)localStorage.setItem(MAINK,'1');else localStorage.removeItem(MAINK)};
window.FD.user=()=>auth&&auth.currentUser?auth.currentUser.email:'';
window.FD.signOut=async()=>{try{await auth.signOut()}catch(e){}location.reload()};
const sameS=(a,b)=>JSON.stringify(a||{})===JSON.stringify(b||{});

function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
/* ---------- 덮개 화면 (로그인·연결·처음 설정) ---------- */
function cover(html){let w=document.getElementById('authOv');if(!w){w=document.createElement('div');w.id='authOv';document.body.appendChild(w)}
  w.innerHTML=`<style>#authOv{position:fixed;inset:0;z-index:95;background:linear-gradient(#8fd0ff,#e6f5dc);overflow:auto;padding:24px 16px;display:flex;align-items:flex-start;justify-content:center}
  #authOv .box{max-width:520px;width:100%;margin-top:8vh;background:#fff;border-radius:24px;padding:26px 22px;border:3px solid #9fd0ff;box-shadow:0 4px 0 #9fd0ff;text-align:center;color:#1d2a4a}
  #authOv h1{font:400 30px Jua,sans-serif;margin:0 0 8px}#authOv p{margin:8px 0;line-height:1.5}
  #authOv .gbtn{display:inline-flex;align-items:center;gap:10px;margin-top:14px;background:#fff;border:2px solid #1d2a4a;box-shadow:0 3px 0 #1d2a4a;border-radius:99px;padding:10px 22px;font:400 20px Jua,sans-serif;min-height:52px;color:#1d2a4a}
  #authOv .err{color:#d33;font-size:14px}#authOv .muted{color:#667;font-size:14px}</style><div class="box">${html}</div>`;w.hidden=false;return w}
function uncover(){const w=document.getElementById('authOv');if(w)w.remove()}
const G_ICON='<svg width="22" height="22" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function showLogin(err){
  const w=cover(`<h1>🌈 우리 가족 대시보드</h1><p>엄마·아빠 구글 계정으로 로그인해 주세요.<br>로그인하면 아이패드와 폰에서 같은 내용을 볼 수 있어요.</p>
    <button class="gbtn" id="gLogin">${G_ICON} 구글로 로그인</button>${err?`<p class="err">${esc(err)}</p>`:''}
    <p class="muted">한 번 로그인하면 이 기기에서는 계속 로그인돼 있어요.</p>`);
  w.querySelector('#gLogin').onclick=signIn}
async function signIn(){
  const prov=new firebase.auth.GoogleAuthProvider();prov.setCustomParameters({prompt:'select_account'});
  try{await auth.signInWithPopup(prov)}
  catch(e){const c=e&&e.code||'';
    if(c==='auth/popup-blocked'||c==='auth/operation-not-supported-in-this-environment'||c==='auth/web-storage-unsupported'){try{await auth.signInWithRedirect(prov);return}catch(e2){showLogin('로그인 창을 열지 못했어요. ('+(e2.code||e2.message)+')');return}}
    if(c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request'){showLogin('');return}
    showLogin('로그인하지 못했어요. ('+(c||e.message)+')')}}
function showDenied(email){
  const w=cover(`<h1>🔒 허락되지 않은 계정이에요</h1><p><b>${esc(email)}</b><br>이 계정은 우리 가족 대시보드에 들어올 수 없어요.<br>엄마나 아빠 구글 계정으로 다시 로그인해 주세요.</p>
    <button class="gbtn" id="gOut">다른 계정으로 로그인</button>`);
  w.querySelector('#gOut').onclick=async()=>{await auth.signOut();showLogin('')}}

/* 처음 설정 (파이어베이스에 가족 정보가 아직 없을 때) */
function setupForm(edit){
  const s=S||{};const md=v=>v?('2000-'+v):'';
  const w=document.createElement('div');w.id='setupOv';
  w.innerHTML=`<style>#setupOv{position:fixed;inset:0;z-index:96;background:var(--bg,#f2f4f7);overflow:auto;padding:24px 16px}
  #setupOv .box{max-width:560px;margin:0 auto;background:var(--card,#fff);border-radius:24px;padding:22px;border:1px solid var(--line,#e3e7ec)}
  #setupOv h1{font:400 32px Jua,sans-serif;margin:0 0 6px}#setupOv h2{font:400 20px Jua,sans-serif;margin:18px 0 8px}
  #setupOv label{display:block;font-size:15px;margin:8px 0 4px}#setupOv .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  #setupOv .go{width:100%;margin-top:20px;background:#3d8bfd;color:#fff;font:400 22px Jua,sans-serif;min-height:54px}</style>
  <form class="box" id="setupForm"><h1>${edit?'가족 정보 고치기':'처음 설정'}</h1>
  <p class="muted">여기 입력한 내용은 우리 가족 파이어베이스에 저장돼서 아이패드와 폰에서 같이 보여요.</p>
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
  w.querySelector('#setupForm').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.target),g=k=>String(f.get(k)||'').trim(),mdv=k=>{const v=g(k);return v?v.slice(5):''};
    const ns={k1:g('k1'),k2:g('k2'),b1:mdv('b1'),b2:mdv('b2'),bd:mdv('bd'),bm:mdv('bm'),wa:mdv('wa'),wx:g('wx')};
    const btn=e.target.querySelector('.go');btn.disabled=true;btn.textContent='저장하는 중…';
    try{const batch=fs.batch();
      if(!edit){const dd=[[ns.wa,'결혼기념일'],[ns.bd,'아빠 생일'],[ns.bm,'엄마 생일'],[ns.b1,ns.k1+' 생일'],[ns.b2,ns.k2+' 생일']];
        dd.forEach(([v,t],i)=>{if(v){const[m,d]=v.split('-').map(Number);batch.set(fs.doc('ddays/s'+i),{title:t,kind:'solar',m,d})}});
        ['양치하기','장난감 정리','밥 잘 먹기','혼자 옷 입기','인사 잘하기'].forEach((n,i)=>batch.set(fs.doc('tasks/t'+(i+1)),{name:n,ts:i+1}))}
      batch.set(fs.doc('meta/settings'),ns);await batch.commit();
      localStorage.setItem(SKEY,JSON.stringify(ns));location.reload()}
    catch(err){btn.disabled=false;btn.textContent='다시 저장';alert('저장하지 못했어요: '+(err.code||err.message))}});
}
window.FD.editSettings=()=>setupForm(true);

/* ---------- 이 아이패드에 있던 예전 데이터 → 파이어베이스로 옮기기 ---------- */
function localStore(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return{}}}
async function writeAll(obj,progress){const keys=Object.keys(obj).filter(k=>k.split('/').length%2===0&&obj[k]&&typeof obj[k]==='object');
  for(let i=0;i<keys.length;i+=400){const b=fs.batch();for(const k of keys.slice(i,i+400))b.set(fs.doc(k),obj[k]);await b.commit();progress&&progress(Math.min(keys.length,i+400),keys.length)}
  return keys.length}
async function migrate(){
  const old=localStore();let n0=0;
  for(const k of Object.keys(old)){if(/^(tasks|rules)\//.test(k)&&old[k]&&old[k].ts==null)old[k].ts=++n0}const n=Object.keys(old).length;
  cover(`<h1>📦 데이터 옮기는 중</h1><p id="mgMsg">이 아이패드에 있던 내용을 가족 저장소로 옮기고 있어요…</p><p class="muted">창을 닫지 말고 잠시만 기다려 주세요.</p>`);
  const cnt=await writeAll(old,(a,b)=>{const m=document.getElementById('mgMsg');if(m)m.textContent=`옮기는 중… ${a} / ${b}`});
  await fs.doc('meta/settings').set(S);
  await fs.doc('meta/migrated').set({at:Date.now(),count:cnt,by:auth.currentUser.email});
  localStorage.setItem('fd:db-migrated',localStorage.getItem(KEY)||'{}');  // 혹시 몰라 예전 내용은 남겨둬요
  window.FD.setMain(true);
  return n}

/* ---------- 앱이 쓰는 db: 파이어스토어 (앱 코드와 같은 모양) ---------- */
let readyRes;const ready=new Promise(r=>readyRes=r);
window.claude={use:async n=>{if(n==='assets')return assets;if(n==='db'){const ok=await ready;return ok?fs:null}return null}};

async function afterLogin(user){
  const email=(user.email||'').toLowerCase();
  if(!ALLOWED.includes(email)){showDenied(user.email);return}
  cover(`<h1>🌈 연결하는 중…</h1><p>${esc(user.email)}</p>`);
  let snap;try{snap=await fs.doc('meta/settings').get({source:'server'})}
  catch(e){try{snap=await fs.doc('meta/settings').get()}catch(e2){
    if((e2.code||e.code)==='permission-denied'){showDenied(user.email);return}
    cover(`<h1>😢 연결하지 못했어요</h1><p>인터넷 연결을 확인하고 다시 열어주세요.</p><p class="err">${esc(e2.code||e2.message)}</p><button class="gbtn" onclick="location.reload()">다시 시도</button>`);return}}
  if(snap.exists){const rs=snap.data();
    if(!sameS(rs,S)){localStorage.setItem(SKEY,JSON.stringify(rs));location.reload();return}}
  else if(S){ /* 예전부터 쓰던 아이패드: 데이터를 옮겨요 */
    try{await migrate();location.reload();return}
    catch(e){cover(`<h1>😢 옮기지 못했어요</h1><p>예전 데이터는 이 아이패드에 그대로 있어요. 다시 시도해 주세요.</p><p class="err">${esc(e.code||e.message)}</p><button class="gbtn" onclick="location.reload()">다시 시도</button>`);return}}
  else{uncover();setupForm(false);return}
  uncover();readyRes(true)}

document.addEventListener('DOMContentLoaded',()=>{
  if(!fs){cover(`<h1>😢 시작하지 못했어요</h1><p>파이어베이스를 불러오지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.</p><p class="err">${esc(fbErr)}</p><button class="gbtn" onclick="location.reload()">새로고침</button>`);return}
  if(S){const p=document.querySelector('.top p');if(p)p.textContent=`${S.k1}·${S.k2}네 가족 게시판`;
    const wx=document.getElementById('wx');if(wx){if(S.wx){wx.href='https://search.naver.com/search.naver?query='+encodeURIComponent(S.wx+' 날씨');wx.textContent='☀ '+S.wx.split(' ').pop()+' 날씨 보기'}else wx.href='https://search.naver.com/search.naver?query='+encodeURIComponent('날씨')}
    const who=document.getElementById('evWho');if(who&&!who.options.length)who.innerHTML=['가족','아빠','엄마',S.k1,S.k2].map(x=>`<option>${esc(x)}</option>`).join('')}
  cover(`<h1>🌈 우리 가족 대시보드</h1><p>불러오는 중…</p>`);
  auth.getRedirectResult().catch(e=>{if(e&&e.code&&e.code!=='auth/no-auth-event')showLogin('로그인하지 못했어요. ('+e.code+')')});
  auth.onAuthStateChanged(u=>{if(u)afterLogin(u);else showLogin('')});
});

/* ---------- 백업 코드: 사진·노래를 뺀 모든 데이터 ---------- */
window.FD.backup=async()=>{const out={};for(const c of COLS){const s=await fs.collection(c).get();s.forEach(d=>{out[c+'/'+d.id]=d.data()})}
  return btoa(unescape(encodeURIComponent(JSON.stringify({v:1,settings:S,db:out}))))};
window.FD.restore=async code=>{const o=JSON.parse(decodeURIComponent(escape(atob(code.trim()))));if(!o||!o.db)throw new Error('bad');
  await writeAll(o.db);if(o.settings){await fs.doc('meta/settings').set(o.settings);localStorage.setItem(SKEY,JSON.stringify(o.settings))}location.reload()};
})();
