/* 대표 캐릭터: 루미(달빛 아기용), 코코(체리 고양이) — 포즈: idle, walkA, walkB, happy, sleep */
(function(){
const O='#26233a',L=`stroke="${O}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
let uid=0;
function star(cx,cy,r,f,extra=''){let p='';for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.45:r;p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return`<path d="${p}Z" fill="${f}" ${extra}/>`}
function eyes(pose,iris,x1,x2,y){
  if(pose==='happy')return[x1,x2].map(x=>`<path d="M${x-16} ${y+6}Q${x} ${y-16} ${x+16} ${y+6}" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`).join('');
  if(pose==='sleep')return[x1,x2].map(x=>`<path d="M${x-15} ${y}Q${x} ${y+12} ${x+15} ${y}" fill="none" stroke="${O}" stroke-width="6" stroke-linecap="round"/>`).join('');
  return[x1,x2].map(x=>`<g transform="translate(${x} ${y})"><ellipse rx="17" ry="21" fill="${O}"/><ellipse rx="13" ry="17" cy="1" fill="${iris}"/><ellipse rx="10" ry="12" cy="5" fill="#000" opacity=".35"/><ellipse cx="-5" cy="-8" rx="6.5" ry="7.5" fill="#fff"/><circle cx="6" cy="8" r="3" fill="#fff"/></g>`).join('');
}
const raised=(c,l,r)=>`<ellipse cx="${l[0]}" cy="${l[1]}" rx="16" ry="25" transform="rotate(-30 ${l[0]} ${l[1]})" fill="${c}" ${L}/><ellipse cx="${r[0]}" cy="${r[1]}" rx="16" ry="25" transform="rotate(30 ${r[0]} ${r[1]})" fill="${c}" ${L}/>`;
const blush=(x,y,c)=>`<ellipse cx="${x}" cy="${y}" rx="15" ry="8" fill="${c}" opacity=".55"/>`;
function feet(pose,c,xs){const off=pose==='walkA'?[-10,0]:pose==='walkB'?[0,-10]:[0,0];
  return xs.map((x,i)=>`<ellipse cx="${x}" cy="${350+off[i]}" rx="33" ry="19" fill="${c}" ${L}/>`).join('')}
function arms(pose,c,left,right){
  if(pose==='happy')return'';
  const sw=pose==='walkA'?12:pose==='walkB'?-12:0;
  return`<ellipse cx="${left[0]}" cy="${left[1]}" rx="17" ry="23" transform="rotate(${25+sw} ${left[0]} ${left[1]})" fill="${c}" ${L}/><ellipse cx="${right[0]}" cy="${right[1]}" rx="17" ry="23" transform="rotate(${-25+sw} ${right[0]} ${right[1]})" fill="${c}" ${L}/>`}
function extras(pose){
  if(pose==='happy')return star(50,70,16,'#ffe066',`stroke="${O}" stroke-width="3"`)+star(352,90,12,'#ffe066',`stroke="${O}" stroke-width="3"`)+star(330,40,8,'#fff3a8')+star(70,130,7,'#fff3a8');
  if(pose==='sleep')return`<g fill="#9fb4ff" font-family="Jua,sans-serif" font-weight="700"><text x="300" y="70" font-size="44">Z</text><text x="336" y="40" font-size="30">z</text><text x="360" y="18" font-size="20">z</text></g>`;
  return'';
}
function nightcap(cx,top,c){return`<path d="M${cx-70} ${top+28}Q${cx-20} ${top-60} ${cx+60} ${top-40}Q${cx+40} ${top-10} ${cx+70} ${top+28}Z" fill="${c}" ${L}/><path d="M${cx-74} ${top+26}Q${cx} ${top+8} ${cx+74} ${top+26}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="${cx+64}" cy="${top-44}" r="13" fill="#fff" ${L}/>`}
function lumi(pose){
  const id='lu'+(++uid);
  return`<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="루미"><defs><radialGradient id="${id}b" cx=".38" cy=".3" r=".9"><stop offset="0" stop-color="#bfe4ff"/><stop offset=".55" stop-color="#5aa8f5"/><stop offset="1" stop-color="#2f62c9"/></radialGradient><linearGradient id="${id}w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9c8ff"/><stop offset="1" stop-color="#8f7cf0"/></linearGradient><radialGradient id="${id}e" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#fff8dc"/><stop offset="1" stop-color="#ffd88a"/></radialGradient></defs>
<ellipse cx="200" cy="374" rx="110" ry="14" fill="#000" opacity=".12"/>
${extras(pose)}
<path d="M262 300C320 310 350 280 352 236C356 262 344 300 306 322C290 330 268 330 252 322Z" fill="url(#${id}b)" ${L}/>${star(352,230,18,'#ffe066',`stroke="${O}" stroke-width="4" stroke-linejoin="round"`)}
<path d="M120 196C70 150 44 160 36 196C58 186 64 206 52 222C74 212 84 232 76 248C100 236 118 232 128 236Z" fill="url(#${id}w)" ${L}/>
<path d="M280 196C330 150 356 160 364 196C342 186 336 206 348 222C326 212 316 232 324 248C300 236 282 232 272 236Z" fill="url(#${id}w)" ${L}/>
${star(70,200,5,'#fff')}${star(334,204,5,'#fff')}
${feet(pose,'#3f7ee0',[150,250])}
<path d="M200 190C262 190 292 240 292 290C292 338 252 362 200 362C148 362 108 338 108 290C108 240 138 190 200 190Z" fill="url(#${id}b)" ${L}/>
<path d="M200 236C236 236 254 262 254 296C254 330 230 350 200 350C170 350 146 330 146 296C146 262 164 236 200 236Z" fill="url(#${id}e)"/>
<path d="M160 270h80M154 296h92M160 322h80" stroke="#f2c46b" stroke-width="3" opacity=".7"/>
${arms(pose,'#4b8fe8',[124,284],[276,284])}
<path d="M134 118C120 78 128 52 150 40C142 66 156 86 166 98Z" fill="#fff4c2" ${L}/><path d="M266 118C280 78 272 52 250 40C258 66 244 86 234 98Z" fill="#fff4c2" ${L}/>
<path d="M200 70C284 70 322 118 322 168C322 222 270 246 200 246C130 246 78 222 78 168C78 118 116 70 200 70Z" fill="url(#${id}b)" ${L}/>
<path d="M112 112Q150 84 196 84" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".55"/>
${star(254,116,8,'#fff8c8')}${star(276,138,5,'#fff8c8')}${star(132,146,5,'#fff8c8')}
${pose==='sleep'?nightcap(200,70,'#7b6cf0'):''}
${eyes(pose,'#3a2a6b',158,242,170)}${blush(124,206,'#ff8fb5')}${blush(276,206,'#ff8fb5')}
${pose==='happy'?`<path d="M178 204Q200 236 222 204Z" fill="#c2405c" ${L}/>`:pose==='sleep'?`<ellipse cx="200" cy="212" rx="6" ry="7" fill="${O}"/>`:`<path d="M186 208Q193 218 200 208Q207 218 214 208" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M205 212L209 222L213 211" fill="#fff" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`}
${pose==='happy'?raised('#4b8fe8',[92,228],[308,228]):''}
</svg>`}
function coco(pose){
  const id='co'+(++uid);
  return`<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="코코"><defs><radialGradient id="${id}b" cx=".38" cy=".3" r=".9"><stop offset="0" stop-color="#ffe4ee"/><stop offset=".55" stop-color="#ff9cc0"/><stop offset="1" stop-color="#e3608f"/></radialGradient><radialGradient id="${id}c" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff9a9a"/><stop offset="1" stop-color="#d81f4a"/></radialGradient></defs>
<ellipse cx="200" cy="374" rx="104" ry="13" fill="#000" opacity=".12"/>
${extras(pose)}
<path d="M266 330C318 334 340 300 330 262C326 248 316 236 306 232" fill="none" stroke="${O}" stroke-width="22" stroke-linecap="round"/><path d="M266 330C318 334 340 300 330 262C326 248 316 236 306 232" fill="none" stroke="#ff9cc0" stroke-width="13" stroke-linecap="round"/>
<path d="M306 232Q300 210 318 196" fill="none" stroke="#3f8a3a" stroke-width="5" stroke-linecap="round"/><path d="M306 232Q326 212 336 220" fill="none" stroke="#3f8a3a" stroke-width="5" stroke-linecap="round"/>
<circle cx="318" cy="196" r="15" fill="url(#${id}c)" ${L}/><circle cx="338" cy="222" r="15" fill="url(#${id}c)" ${L}/><circle cx="313" cy="190" r="4" fill="#fff" opacity=".8"/><circle cx="333" cy="216" r="4" fill="#fff" opacity=".8"/>
<path d="M318 180Q332 168 346 176Q334 186 318 180Z" fill="#6fcf5a" ${L}/>
${feet(pose,'#f080a8',[156,244])}
<path d="M200 222C252 222 278 256 278 296C278 338 246 360 200 360C154 360 122 338 122 296C122 256 148 222 200 222Z" fill="url(#${id}b)" ${L}/>
<path d="M200 256C224 256 238 274 238 298C238 324 222 342 200 342C178 342 162 324 162 298C162 274 176 256 200 256Z" fill="#fff4f8"/>
<path d="M200 226l-16 16h32Z" fill="#ffd166" ${L}/><circle cx="200" cy="248" r="10" fill="#ffd166" ${L}/><circle cx="197" cy="245" r="3" fill="#fff"/>
${arms(pose,'#f590ba',[138,290],[262,290])}
<path d="M104 140L96 48L172 96Z" fill="url(#${id}b)" ${L}/><path d="M112 118L108 72L148 98Z" fill="#fff0f6"/>
<path d="M296 140L304 48L228 96Z" fill="url(#${id}b)" ${L}/><path d="M288 118L292 72L252 98Z" fill="#fff0f6"/>
<path d="M200 82C282 82 322 130 322 180C322 234 270 258 200 258C130 258 78 234 78 180C78 130 118 82 200 82Z" fill="url(#${id}b)" ${L}/>
<path d="M176 90l6 22M200 86v24M224 90l-6 22" stroke="#e3608f" stroke-width="5" stroke-linecap="round" opacity=".7"/>
<path d="M112 136Q146 104 186 100" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".55"/>
${pose==='sleep'?nightcap(200,82,'#ff7fb0'):''}
${eyes(pose,'#2f7a4a',152,248,180)}
<path d="M88 206l-30-4M90 218l-28 8M312 206l30-4M310 218l28 8" stroke="${O}" stroke-width="3.5" stroke-linecap="round"/>
${blush(118,214,'#ff6f9f')}${blush(282,214,'#ff6f9f')}
<path d="M194 202l6 6l6-6Z" fill="#c2405c" ${L}/>
${pose==='happy'?`<path d="M180 214Q200 240 220 214Z" fill="#c2405c" ${L}/>`:pose==='sleep'?`<ellipse cx="200" cy="222" rx="5" ry="6" fill="${O}"/>`:`<path d="M182 214Q191 224 200 214Q209 224 218 214" fill="none" stroke="${O}" stroke-width="4.5" stroke-linecap="round"/>`}
${pose==='happy'?raised('#f590ba',[96,240],[304,240]):''}
</svg>`}
window.MASCOTS={k1:{name:'루미',draw:lumi},k2:{name:'코코',draw:coco},draw:(k,pose='idle')=>(k==='k2'?coco:lumi)(pose)};
})();
