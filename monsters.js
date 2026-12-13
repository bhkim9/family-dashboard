/* 우리집 몬스터 도감 v2 — 100마리 × (아기 + 진화) = 200장
   각 줄: 이름|진화 이름|속성|몸색|포인트색|몸모양|머리장식|눈|입|무늬|등·꼬리|등급(n일반/r레어)|소개 */
(function(){
const RAW=`불꽃냥|화염대장냥|불꽃|#ff8a5c|#ffd9b8|round|cat|big|cat|none|tail2|n|꼬리 끝이 따뜻해서 겨울에 인기 만점
퐁퐁토끼|퐁퐁파도토끼|물|#8ec5ff|#eaf4ff|chibi|bunny|big|smile|belly|fluff|n|깡총 뛸 때마다 물방울이 퐁퐁
별빛공주|은하수여왕|별|#c9a7ff|#fff3a8|dress|crown|lash|smile|stars|fairy|n|밤마다 별을 하나씩 닦아줘요
꼬마티라노|대장티라노|풀|#7fcf6a|#e6f7c9|pear|none|dot|fang|belly|tail+spikes|n|팔은 짧아도 포옹은 제일 잘해요
솜사탕곰|구름솜사탕곰|구름|#ffc2dc|#fff0f6|chibi|bear|happy|smile|belly|none|n|안아주면 달콤한 냄새가 나요
번개여우|천둥구미호|번개|#ffb238|#fff3cf|quad|fox|big|smile|none|fluff|n|달리면 꼬리에서 찌릿찌릿
물방울룡|폭포드래곤|물|#5fb0ff|#d8ecff|bean|horn|big|open|spots|tail+spikes|r|비 오는 날 제일 신나요
리본공주|리본여왕|꽃|#ff9ec9|#ffffff|dress|bow|lash|smile|hearts|none|n|리본을 묶으면 힘이 세져요
도토리쥐|도토리기사|땅|#c7926a|#f3dcc6|round|mouse|dot|o|belly|none|n|볼 주머니에 도토리 열 개
얼음펭귄|빙산황제펭귄|얼음|#6fc6e8|#ffffff|bean|none|big|o|belly|bird|n|미끄럼틀 타기 선수
새싹공룡|거목공룡|풀|#8fd46b|#fdf5c9|wide|leaf|happy|smile|spots|tail+spikes|n|햇볕을 쬐면 쑥쑥 자라요
하트요정|사랑의요정|꽃|#ff7fae|#ffe3ef|chibi|tiara|star|smile|hearts|fairy|n|하트를 날려 기분을 좋게 해줘요
화산사우루스|용암킹사우루스|불꽃|#ff6a4d|#ffd166|pear|flame|dot|fang|stripes|tail+spikes|r|화나면 머리에서 불꽃이 펑
구름양|천둥구름양|구름|#e3e9f2|#ffffff|wide|horn|sleepy|smile|spots|none|n|털이 폭신해서 낮잠 대장
달님토끼|보름달토끼|별|#b9a6ff|#fff7c2|chibi|bunny|happy|cat|stars|none|n|달에서 떡방아를 찧어요
보석공주|다이아여왕|얼음|#8fe0e8|#ffffff|dress|tiara|lash|o|stars|fairy|r|눈물이 보석이 되어요
바람다람쥐|회오리다람쥐|바람|#d9a066|#fff0d8|quad|bear|big|smile|stripes|fluff|n|꼬리로 바람을 타고 날아요
뿔뿔트리케|강철트리케|땅|#d9b36c|#fff3d6|quad|horn|dot|smile|spots|tail|n|뿔 세 개로 길을 뚫어요
꽃잎냥|벚꽃냥|꽃|#ffb3c7|#ffffff|chibi|cat|lash|cat|hearts|tail2|n|걸을 때마다 꽃잎이 날려요
천둥브라키|번개거인브라키|번개|#ffd23f|#ffffff|bean|ant|big|open|stripes|tail+spikes|r|목이 길어 번개를 먼저 봐요
무지개유니|무지개페가수스|별|#ffffff|#ffb3d9|quad|uni|lash|smile|stars|fairy|r|뿔로 무지개를 그려요
바다물개|바다왕물개|물|#7aa7d9|#e3eefb|wide|none|big|smile|belly|none|n|공 돌리기를 잘해요
딸기공주|산딸기여왕|꽃|#ff6b7d|#ffe0e5|dress|crown|big|smile|spots|none|n|딸기잼을 나눠줘요
꼬마스테고|방패스테고|풀|#6bbf8a|#ffd27a|quad|none|happy|smile|belly|spikes+tail|n|등의 판으로 햇볕을 모아요
눈송이여우|눈보라여우|얼음|#bfe9ff|#ffffff|quad|fox|lash|cat|stars|fluff|n|숨을 쉬면 눈송이가 나와요
모닥불곰|캠프파이어곰|불꽃|#e8794d|#ffd2a1|round|bear|dot|open|belly|none|n|마시멜로를 제일 잘 구워요
반짝반딧|별빛반딧|번개|#c4e86a|#fff7a6|flyer|ant|star|o|spots|fairy|n|밤길을 밝혀줘요
초코쥐|초코칩쥐|땅|#9c6b4e|#ffe0c2|chibi|mouse|happy|smile|belly|none|n|초콜릿 냄새를 잘 맡아요
진주공주|바다진주여왕|물|#a7d8ff|#ffffff|dress|tiara|lash|smile|spots|fairy|n|조개 속에서 태어났어요
솔방울룡|소나무드래곤|풀|#8b9e5a|#d8e6a6|pear|leaf|dot|fang|stripes|tail+spikes|n|솔방울을 던지며 놀아요
별똥냥|유성대장냥|별|#7b6cff|#ffe066|round|cat|star|cat|stars|tail2|r|소원을 들어주는 고양이
몽글강아지|구름멍멍이|구름|#f2d6b3|#ffffff|quad|bear|big|open|spots|fluff|n|꼬리를 흔들면 구름이 생겨요
선인장공룡|사막가시공룡|풀|#5fbf6a|#ff9ec9|bean|leaf|sleepy|smile|spots|tail+spikes|n|물 한 방울로 일주일 버텨요
장미공주|붉은장미여왕|꽃|#e8456b|#ffd1dc|dress|crown|lash|smile|hearts|none|n|가시는 있지만 마음은 따뜻해요
불씨박쥐|화염박쥐왕|불꽃|#7a4fd1|#ff9f5a|flyer|cat|big|fang|none|bat|r|동굴을 따뜻하게 밝혀요
빙하매머드|만년설매머드|얼음|#9cc7e0|#ffffff|quad|horn|dot|smile|stripes|none|n|추운 곳에서도 끄떡없어요
소나기개구리|장마개구리왕|물|#6fd18f|#e3ffd9|wide|none|big|smile|spots|none|n|비가 오면 노래를 불러요
번개병아리|천둥새|번개|#ffe066|#ff9f43|flyer|flame|happy|o|none|bird|n|삐약 소리가 찌릿찌릿
버섯공주|숲버섯여왕|땅|#e8a07a|#fff2e0|dress|bow|big|smile|spots|none|n|비 온 뒤에 쑥 나타나요
날개프테라|폭풍프테라|바람|#8fb8d9|#ffd9a8|flyer|horn|dot|fang|none|bird+tail|r|구름 위를 날아다녀요
코코아너구리|핫초코너구리|땅|#a88464|#3d332e|round|bear|big|smile|stripes|fluff|n|따뜻한 코코아를 좋아해요
나비요정|무지개나비요정|꽃|#ffd166|#9b7bff|flyer|ant|lash|smile|spots|fairy|n|꽃마다 인사하고 다녀요
용암안킬로|화산요새안킬로|불꽃|#d95f43|#ffcf5a|quad|none|sleepy|fang|spots|spikes+tail|r|꼬리 망치가 아주 뜨거워요
은하고양이|우주고양이|별|#3f4a8a|#bfaaff|pear|cat|star|cat|stars|tail2|r|털 속에 별이 반짝여요
솜털공주|구름성여왕|구름|#f4f0ff|#c9b8ff|dress|tiara|happy|smile|stars|fairy|n|구름 위 성에 살아요
파도돌고래|해일돌고래|물|#4fa3e0|#d6efff|bean|none|happy|open|belly|tail2|n|파도타기 챔피언
번쩍다이노|번개폭풍다이노|번개|#ffcd3c|#5a4bd1|pear|horn|big|open|stripes|tail+spikes|r|울음소리가 천둥 같아요
클로버토끼|네잎클로버토끼|풀|#9fe08f|#ffffff|chibi|bunny|dot|smile|hearts|fluff|n|만나면 행운이 와요
눈꽃공주|겨울왕국여왕|얼음|#d6f2ff|#7fc6ff|dress|crown|lash|o|stars|fairy|r|손끝에서 눈꽃이 피어요
꼬마외눈이|큰눈대장|별|#ff9ec9|#ffffff|chibi|ant|one|smile|spots|none|n|눈이 하나라 윙크를 못 해요
사과곰|황금사과곰|불꽃|#ff7a6b|#9fe08f|round|leaf|dot|smile|belly|none|n|사과 한 입에 기운이 펄펄
아기바다룡|심해용왕|물|#3fbfc4|#d9fff7|pear|uni|big|smile|belly|tail+spikes|r|바닷속 보물을 지켜요
튤립공주|튤립정원여왕|꽃|#ff8fb1|#8fd46b|dress|bow|lash|smile|none|none|n|봄이 오면 활짝 웃어요
모래낙타|사막왕낙타|땅|#e3b878|#fff1d6|quad|bear|sleepy|smile|belly|none|n|등의 혹에 간식을 숨겨요
번개고슴도치|전기가시왕|번개|#b08a5a|#ffd23f|round|none|big|o|stripes|spikes|n|가시에 정전기가 찌릿
얼음공룡|빙하티라노|얼음|#8fd8f0|#ffffff|wide|horn|lash|smile|stars|tail+spikes|r|숨결로 얼음을 만들어요
분홍돼지|꿀꿀대장|꽃|#ffb6c8|#ff8fb1|chibi|bear|happy|o|none|tail2|n|진흙 놀이를 제일 좋아해요
불사조병아리|불사조|불꽃|#ff8f3a|#ffd23f|flyer|flame|big|smile|none|bird|r|넘어져도 다시 일어나요
달빛공주|초승달여왕|별|#5b5fc7|#ffe8a3|dress|tiara|star|smile|stars|fairy|r|자장가를 불러줘요
나뭇잎코알라|숲지기코알라|풀|#9aa9b6|#ffffff|round|mouse|dot|smile|belly|none|n|하루에 스무 시간 자요
구름고래|하늘고래|구름|#cfe3ff|#ffffff|wide|none|happy|smile|spots|tail2|n|하늘을 헤엄쳐요
꼬마트리케|불꽃트리케|불꽃|#ff9466|#ffe6b8|quad|horn|big|smile|spots|tail|n|뿔치기 놀이를 좋아해요
레몬공주|레몬에이드여왕|번개|#ffe24a|#ffffff|dress|crown|lash|smile|spots|none|n|새콤한 기운을 나눠줘요
바람부엉이|폭풍부엉이|바람|#a88cc9|#f1e6ff|flyer|cat|big|o|stripes|bird|n|밤에 바람 소리를 들어요
물방울문어|파도문어왕|물|#ff9eb6|#ffe0ea|round|none|happy|open|spots|none|n|다리 여덟 개로 동시에 하이파이브
솜사탕유니|꿈나라유니콘|구름|#ffd6f0|#a8e6ff|quad|uni|lash|smile|hearts|fairy|r|꿈속으로 데려다줘요
초록거북|천년거북|풀|#6fbf73|#c9a46b|quad|none|sleepy|smile|spots|none|n|느리지만 끝까지 가요
고구마두더지|군고구마두더지|땅|#b47a5a|#ffcf9f|bean|none|sleepy|o|belly|none|n|땅속 길을 다 알아요
번개고래|천둥바다고래|번개|#4a5bd9|#ffd23f|wide|ant|big|smile|stripes|tail2|r|물을 뿜으면 번쩍해요
설탕공주|사탕궁전여왕|구름|#fff4fa|#ff9ec9|dress|bow|happy|smile|hearts|fairy|n|주머니에 늘 사탕이 있어요
아기스피노|강물스피노|물|#4fb3a8|#ffb38a|pear|none|dot|fang|belly|tail+spikes|r|등 지느러미가 돛 같아요
별사탕냥|별사탕마법냥|별|#ffcf5a|#ff7fae|quad|cat|star|cat|stars|tail2|n|입에서 별사탕이 톡톡
겨울여우|오로라여우|얼음|#f2f6fb|#7fbfff|quad|fox|lash|cat|none|fluff|n|눈밭에서 숨바꼭질 선수
꽃사슴|꽃숲사슴왕|꽃|#e0a878|#ffffff|quad|horn|lash|smile|spots|none|n|뿔에 꽃이 피어나요
화염드래곤|태양드래곤|불꽃|#e8453c|#ffcf5a|pear|horn|big|fang|belly|bat+tail|r|날갯짓으로 불바람을 일으켜요
안개요정|새벽안개요정|바람|#c9f0e1|#8fd1b8|flyer|ant|happy|o|none|fairy|n|아침 안개 속에 숨어 있어요
코끼리방울|물뿌리개코끼리|물|#a9b8d6|#ffd1dc|quad|mouse|dot|smile|none|none|n|코로 꽃에 물을 줘요
해바라기공주|태양꽃여왕|번개|#ffcf3f|#8a5a2b|dress|crown|big|smile|spots|none|n|늘 해를 바라봐요
뿌잉공룡|하트공룡|꽃|#ff9ec9|#ffe6f2|wide|none|lash|smile|hearts|tail+spikes|n|애교가 무기예요
밤톨고슴|군밤고슴|땅|#8a5a3c|#f1c79a|round|bear|happy|smile|none|spikes|n|가을이면 밤을 모아요
번개다람|전기다람쥐|번개|#f2a24a|#fff1c9|pear|bear|star|cat|stripes|fluff|n|도토리를 충전해요
아기펭공주|펭귄왕국여왕|얼음|#3f6fa8|#ffffff|dress|tiara|big|o|belly|none|n|뒤뚱뒤뚱 춤을 춰요
풀잎애벌레|숲나비|풀|#a8e06b|#ffe066|wide|ant|big|smile|spots|none|n|자고 나면 나비가 돼요
불꽃사자|태양사자왕|불꽃|#ffb347|#e8793c|quad|flame|big|smile|belly|tail2|n|갈기에서 불꽃이 일렁여요
수정용|크리스탈드래곤|얼음|#bfa8ff|#e6f7ff|pear|uni|lash|smile|stars|tail+spikes|r|몸이 빛을 받으면 무지개가 떠요
꼬마구름곰|먹구름곰|구름|#dfe6f0|#9fb4d9|chibi|bear|sleepy|smile|none|none|n|졸리면 이슬비가 내려요
체리공주|체리블라썸여왕|꽃|#d93a5a|#8fd46b|dress|bow|lash|smile|spots|fairy|n|체리 두 알이 단짝이에요
돌돌아르마|바위갑옷아르마|땅|#a8957a|#e8dcc6|quad|bear|dot|smile|stripes|tail|n|공처럼 돌돌 굴러요
바람갈매기|폭풍갈매기|바람|#ffffff|#ffcf3f|flyer|none|dot|o|none|bird|n|바다 냄새를 실어 와요
번개토끼|천둥토끼|번개|#ffe066|#4a5bd9|chibi|bunny|big|smile|stripes|fluff|n|제일 빨리 뛰는 토끼
별빛드래곤|은하드래곤|별|#4a3f9e|#ffcf5a|pear|horn|star|fang|stars|bat+tail|r|날개에 별자리가 있어요
연꽃개구리|연못왕개구리|꽃|#8fd46b|#ffb3d1|wide|leaf|happy|smile|none|none|n|연잎 위에서 낮잠 자요
불꽃공주|태양불꽃여왕|불꽃|#ff7a4d|#ffe066|dress|crown|lash|smile|stars|fairy|r|추운 친구를 데워줘요
아기물범|빙하물범|물|#d6e2ee|#9fb4c9|wide|none|big|o|spots|none|n|얼음 위에서 데굴데굴
나무늘보|숲속현자늘보|풀|#b39b7a|#f1e3c9|round|none|sleepy|smile|belly|none|n|천천히 해도 괜찮아요
얼음박쥐|눈보라박쥐|얼음|#7fb8ff|#e6f4ff|flyer|cat|big|fang|none|bat|n|여름에 시원한 바람을 줘요
무지개공룡|일곱빛공룡|별|#ff8fc8|#8fd1ff|pear|uni|big|smile|stripes|tail+spikes|r|비 갠 뒤에 나타나요
꿀벌공주|꿀벌여왕|번개|#ffd23f|#3d332e|dress|ant|lash|smile|stripes|fairy|n|꿀을 친구들과 나눠요
흙곰돌이|대지곰|땅|#9c7454|#e8c7a3|chibi|bear|big|open|belly|none|n|흙장난 대장
왕관고양이|황제고양이|별|#ffffff|#ffcf3f|round|crown|big|cat|none|tail2|r|모두에게 다정한 임금님`;

const EL={'불꽃':'#ff6a4d','물':'#3d8bfd','풀':'#3bb273','번개':'#f2b300','얼음':'#4fb8e0','별':'#8a6cff','꽃':'#ff6fae','바람':'#4fb89a','땅':'#b07d4f','구름':'#8a9bb5'};
const N3={"0": "불꽃황제냥", "1": "바다왕토끼", "3": "정글킹티라노", "4": "무지개솜사탕곰", "5": "번개신령구미호", "8": "도토리대장군", "9": "오로라황제펭귄", "10": "세계수공룡", "11": "하트여신", "12": "화산신사우루스", "13": "폭풍구름양", "14": "달궁전토끼", "16": "태풍다람쥐", "17": "다이아트리케", "18": "벚꽃여왕냥", "23": "요새스테고", "24": "설산구미호", "25": "화산곰대장", "29": "숲의왕드래곤", "31": "하늘수호견", "35": "빙하왕매머드", "36": "태풍개구리황제", "37": "번개불새", "40": "초콜릿대장너구리", "47": "행운의토끼신", "50": "사과나무곰왕", "51": "바다신룡", "54": "번개요새고슴도치", "59": "숲의현자코알라", "61": "태양트리케", "63": "밤하늘대왕부엉이", "72": "별빛오로라구미호", "73": "사계절사슴신", "74": "우주태양드래곤", "79": "밤송이대장", "83": "불꽃사자황제", "84": "다이아몬드드래곤", "88": "하늘왕갈매기", "89": "번개신토끼", "90": "우주은하드래곤"},ONE=new Set([6, 15, 19, 20, 30, 34, 39, 42, 43, 46, 48, 55, 57, 58, 65, 68, 70, 92, 96, 99]);
const LIST=RAW.trim().split('\n').map((l,i)=>{const[n,n2,e,c,a,b,h,y,m,p,k,g,d]=l.split('|');const st=ONE.has(i)?1:N3[i]?3:2;
  const names=st===1?[n2]:st===2?[n,n2]:[n,n2,N3[i]];return{i,n,n2,n3:N3[i]||'',st,names,e,c,a,b,h,y,m,p,k,g,d,ec:EL[e]||'#888'}});

/* ---------- 색 도구 ---------- */
const DK='#2b2433';
const hex2rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const rgb2hex=(r,g,b)=>'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
function shade(h,amt){const[r,g,b]=hex2rgb(h);const f=v=>amt<0?v*(1+amt):v+(255-v)*amt;return rgb2hex(f(r),f(g),f(b))}
function hue(h,deg){let[r,g,b]=hex2rgb(h).map(v=>v/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let H=0,S=0,L=(mx+mn)/2;
 if(mx!==mn){const d=mx-mn;S=L>.5?d/(2-mx-mn):d/(mx+mn);H=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;H/=6}
 if(S<.12){S=.55;L=Math.min(L,.78)}
 H=(H+deg/360)%1;const q=L<.5?L*(1+S):L+S-L*S,p=2*L-q;const t=x=>{x=(x+1)%1;return x<1/6?p+(q-p)*6*x:x<.5?q:x<2/3?p+(q-p)*(2/3-x)*6:p};
 return rgb2hex(t(H+1/3)*255,t(H)*255,t(H-1/3)*255)}

const star=(cx,cy,r,fill,extra='')=>{let p='';for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.45:r;p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return`<path d="${p}Z" fill="${fill}" ${extra}/>`};
const heart=(x,y,s,fill)=>`<path d="M${x} ${y+s*.9}C${x-s*1.4} ${y} ${x-s*.7} ${y-s*.9} ${x} ${y-s*.2}C${x+s*.7} ${y-s*.9} ${x+s*1.4} ${y} ${x} ${y+s*.9}Z" fill="${fill}"/>`;
const ell=(cx,cy,rx,ry)=>`M${cx-rx} ${cy}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0Z`;
const OL=`stroke="${DK}" stroke-width="2" stroke-linejoin="round"`;

/* ---------- 체형 ---------- */
const BODY={
 round:{d:'M50 32C70 32 80 46 80 62C80 80 67 90 50 90C33 90 20 80 20 62C20 46 30 32 50 32Z',hx:50,t:32,hw:30,fy:54,edx:10,arm:[[21,68],[79,68]],feet:[[40,90],[60,90]],tail:[72,74]},
 bean:{d:'M50 26C66 26 74 40 74 58C74 80 64 90 50 90C36 90 26 80 26 58C26 40 34 26 50 26Z',hx:50,t:26,hw:24,fy:48,edx:10,arm:[[26,66],[74,66]],feet:[[41,90],[59,90]],tail:[68,76]},
 wide:{d:'M50 38C74 38 86 50 86 66C86 82 70 90 50 90C30 90 14 82 14 66C14 50 26 38 50 38Z',hx:50,t:38,hw:36,fy:56,edx:12,arm:[[15,70],[85,70]],feet:[[38,90],[62,90]],tail:[80,74]},
 pear:{d:'M50 30C64 30 70 42 74 56C80 74 76 90 50 90C24 90 20 74 26 56C30 42 36 30 50 30Z',hx:50,t:30,hw:26,fy:52,edx:10,arm:[[25,68],[75,68]],feet:[[40,90],[60,90]],tail:[72,74]},
 dress:{d:'M50 30C64 30 70 42 74 56C80 74 76 90 50 90C24 90 20 74 26 56C30 42 36 30 50 30Z',hx:50,t:30,hw:26,fy:52,edx:10,arm:[[25,66],[75,66]],feet:[],tail:[72,74]},
 chibi:{d:ell(50,80,17,11),head:[50,47,27],hx:50,t:20,hw:27,fy:50,edx:11,arm:[[34,80],[66,80]],feet:[[43,92],[57,92]],tail:[64,82]},
 quad:{d:ell(60,66,27,15),head:[33,45,19],hx:33,t:26,hw:19,fy:45,edx:8,arm:[],feet:[],legs:[41,52,68,79],tail:[85,62]},
 flyer:{d:ell(50,58,24,22),hx:50,t:36,hw:24,fy:54,edx:9,arm:[[27,64],[73,64]],feet:[],tail:[70,68],fly:1}
};

/* ---------- 등·꼬리·날개 ---------- */
function back(m,B,c,a,big){
 const dk=shade(c,-.28),[tx,ty]=B.tail,s=big===2?1.3:big?1.25:1;let o='';
 const wingY=B.b==='quad'?50:B.t+24,L=B.b==='quad'?50:B.hx-B.hw+4,R=B.b==='quad'?68:B.hx+B.hw-4;
 for(const k of m.k.split('+')){
  if(k==='tail')o+=`<path d="M${tx} ${ty}Q${tx+26*s} ${ty+8} ${tx+27*s} ${ty-14*s}Q${tx+18} ${ty-2} ${tx-2} ${ty-8}Z" fill="${c}" ${OL}/>`;
  if(k==='tail2')o+=`<path d="M${tx} ${ty+6}Q${tx+22*s} ${ty+10} ${tx+18*s} ${ty-10*s}" fill="none" stroke="${DK}" stroke-width="9.5" stroke-linecap="round"/><path d="M${tx} ${ty+6}Q${tx+22*s} ${ty+10} ${tx+18*s} ${ty-10*s}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><circle cx="${tx+18*s}" cy="${ty-10*s}" r="${big?4.5:3}" fill="${a}" ${OL}/>`;
  if(k==='fluff')o+=`<circle cx="${tx+8}" cy="${ty+4}" r="${9*s}" fill="${a}" ${OL}/><circle cx="${tx+5}" cy="${ty+1}" r="${3.5*s}" fill="#fff" opacity=".5"/>`;
  if(k==='spikes'){const pts=B.b==='quad'?[[45,53],[56,51],[67,52],[77,56]]:[[B.hx-B.hw*.55,B.t+7],[B.hx,B.t-1],[B.hx+B.hw*.55,B.t+7],[B.hx+B.hw*.9,B.t+21]];
   for(const[x,y]of pts)o+=`<path d="M${x-6} ${y+8}L${x} ${y-7*s}L${x+6} ${y+8}Z" fill="${a}" ${OL}/>`}
  if(k==='bat'){for(const[x,sg]of[[L,-1],[R,1]])o+=`<path d="M${x} ${wingY-2}L${x+sg*24*s} ${wingY-18*s}L${x+sg*20*s} ${wingY-4}L${x+sg*27*s} ${wingY+4}L${x+sg*16*s} ${wingY+5}L${x+sg*19*s} ${wingY+14*s}L${x} ${wingY+10}Z" fill="${dk}" ${OL}/>`}
  if(k==='fairy'){const st=a==='#ffffff'?m.ec:a;for(const[x,sg]of[[L,-1],[R,1]])o+=`<ellipse cx="${x+sg*13*s}" cy="${wingY-6}" rx="${14*s}" ry="${9*s}" transform="rotate(${sg*28} ${x+sg*13*s} ${wingY-6})" fill="#fff" fill-opacity=".8" stroke="${st}" stroke-width="2"/><ellipse cx="${x+sg*10*s}" cy="${wingY+8}" rx="${9*s}" ry="${6*s}" transform="rotate(${sg*-20} ${x+sg*10*s} ${wingY+8})" fill="#fff" fill-opacity=".8" stroke="${st}" stroke-width="2"/>`}
  if(k==='bird'){for(const[x,sg]of[[L,-1],[R,1]])o+=`<path d="M${x} ${wingY-4}Q${x+sg*26*s} ${wingY-14*s} ${x+sg*28*s} ${wingY+4}Q${x+sg*20} ${wingY+2} ${x+sg*22*s} ${wingY+10}Q${x+sg*12} ${wingY+8} ${x} ${wingY+10}Z" fill="${a}" ${OL}/>`}
 }
 return o;
}

/* ---------- 머리 장식 ---------- */
function head(m,B,c,a,big){
 const t=B.t,x=B.hx,w=B.hw,g='#ffcf3f',s=big===2?1.5:big?1.3:1;let o='';
 switch(m.h){
  case'cat':for(const sg of[-1,1])o+=`<path d="M${x+sg*w*.82} ${t+12}L${x+sg*w*.7} ${t-12*s}L${x+sg*w*.2} ${t+3}Z" fill="${c}" ${OL}/><path d="M${x+sg*w*.68} ${t+7}L${x+sg*w*.64} ${t-5*s}L${x+sg*w*.38} ${t+3}Z" fill="${a}"/>`;break;
  case'fox':for(const sg of[-1,1])o+=`<path d="M${x+sg*w*.9} ${t+16}L${x+sg*w*.78} ${t-18*s}L${x+sg*w*.12} ${t+4}Z" fill="${c}" ${OL}/><path d="M${x+sg*w*.72} ${t+8}L${x+sg*w*.68} ${t-9*s}L${x+sg*w*.38} ${t+4}Z" fill="${a}"/>`;break;
  case'bunny':for(const sg of[-1,1])o+=`<ellipse cx="${x+sg*w*.38}" cy="${t-12*s}" rx="6.5" ry="${17*s}" transform="rotate(${sg*10} ${x+sg*w*.38} ${t-12*s})" fill="${c}" ${OL}/><ellipse cx="${x+sg*w*.38}" cy="${t-11*s}" rx="3" ry="${11*s}" transform="rotate(${sg*10} ${x+sg*w*.38} ${t-11*s})" fill="${a}"/>`;break;
  case'bear':for(const sg of[-1,1])o+=`<circle cx="${x+sg*w*.64}" cy="${t+5}" r="${8.5*s}" fill="${c}" ${OL}/><circle cx="${x+sg*w*.64}" cy="${t+5}" r="${4.5*s}" fill="${a}"/>`;break;
  case'mouse':for(const sg of[-1,1])o+=`<circle cx="${x+sg*w*.74}" cy="${t+3}" r="${12*s}" fill="${c}" ${OL}/><circle cx="${x+sg*w*.74}" cy="${t+3}" r="${7.5*s}" fill="${a}"/>`;break;
  case'horn':for(const sg of[-1,1])o+=`<path d="M${x+sg*w*.32} ${t+4}Q${x+sg*w*.45} ${t-6*s} ${x+sg*w*.68} ${t-13*s}Q${x+sg*w*.7} ${t-2} ${x+sg*w*.6} ${t+7}Z" fill="#fff6dc" ${OL}/>`;break;
  case'uni':o+=`<path d="M${x-5} ${t+3}L${x} ${t-20*s}L${x+5} ${t+3}Z" fill="${g}" ${OL}/><path d="M${x-3} ${t-6}L${x+3} ${t-9}M${x-4} ${t-1}L${x+4} ${t-4}" stroke="#fff" stroke-width="1.6"/>`;break;
  case'ant':for(const sg of[-1,1])o+=`<path d="M${x+sg*6} ${t+2}Q${x+sg*8} ${t-10*s} ${x+sg*15} ${t-14*s}" fill="none" stroke="${DK}" stroke-width="2"/><circle cx="${x+sg*15}" cy="${t-14*s}" r="${4.5*s}" fill="${a==='#ffffff'?m.ec:a}" stroke="${DK}" stroke-width="1.6"/>`;break;
  case'crown':{const k=s;o+=`<path d="M${x-13*k} ${t+5}L${x-13*k} ${t-9*k}L${x-6.5*k} ${t-1}L${x} ${t-14*k}L${x+6.5*k} ${t-1}L${x+13*k} ${t-9*k}L${x+13*k} ${t+5}Z" fill="${g}" ${OL}/><circle cx="${x}" cy="${t-1}" r="2.6" fill="#ff5c8a"/><circle cx="${x-9*k}" cy="${t+1}" r="1.8" fill="#4fb8e0"/><circle cx="${x+9*k}" cy="${t+1}" r="1.8" fill="#4fb8e0"/>`;break}
  case'tiara':o+=`<path d="M${x-12} ${t+6}Q${x} ${t-8*s} ${x+12} ${t+6}" fill="none" stroke="${g}" stroke-width="3.2" stroke-linecap="round"/><path d="M${x} ${t-12*s}L${x+4} ${t-5}L${x} ${t+1}L${x-4} ${t-5}Z" fill="#8fe0ff" ${OL}/>`;break;
  case'bow':{const bc=a==='#ffffff'?'#ff6fae':a;o+=`<path d="M${x+12} ${t+6}L${x+2} ${t-2*s}L${x+3} ${t+12}Z M${x+12} ${t+6}L${x+22} ${t-2*s}L${x+21} ${t+12}Z" fill="${bc}" ${OL}/><circle cx="${x+12}" cy="${t+6}" r="3.2" fill="${bc}" ${OL}/>`;break}
  case'leaf':o+=`<path d="M${x} ${t+2}L${x} ${t-8}" stroke="#3b8a4a" stroke-width="2.4"/><path d="M${x} ${t-8}Q${x-10*s} ${t-18*s} ${x-14*s} ${t-8}Q${x-6} ${t-4} ${x} ${t-8}Z M${x} ${t-8}Q${x+10*s} ${t-20*s} ${x+15*s} ${t-10}Q${x+6} ${t-4} ${x} ${t-8}Z" fill="#6fcf5a" ${OL}/>`;break;
  case'flame':o+=`<path d="M${x} ${t+4}C${x-10*s} ${t-2} ${x-6*s} ${t-12*s} ${x-3} ${t-18*s}C${x-2} ${t-10} ${x+2} ${t-10} ${x+3} ${t-16*s}C${x+8*s} ${t-8} ${x+10*s} ${t-2} ${x} ${t+4}Z" fill="#ffb238" ${OL}/><path d="M${x} ${t+1}C${x-4} ${t-3} ${x-2} ${t-8} ${x} ${t-10*s}C${x+2} ${t-6} ${x+4} ${t-3} ${x} ${t+1}Z" fill="#fff1a8"/>`;break;
 }
 return o;
}

/* ---------- 무늬 ---------- */
function pattern(m,B,c,a,cid,evo){
 let o='',p=m.p;if(evo&&p==='none')p='stripes';
 const cx=B.b==='quad'?60:50,cy=B.b==='quad'?66:B.b==='chibi'?80:64;
 switch(p){
  case'spots':for(const[x,y,r]of[[-16,-8,4],[12,-12,3],[18,6,5],[-20,10,4],[4,16,3]])o+=`<circle cx="${cx+x}" cy="${cy+y}" r="${r}" fill="${a}" opacity=".85"/>`;break;
  case'stripes':for(let y=cy-24;y<cy+30;y+=9)o+=`<path d="M${cx-40} ${y}Q${cx} ${y-5} ${cx+40} ${y}" stroke="${shade(c,-.2)}" stroke-width="3.2" fill="none" opacity=".5"/>`;break;
  case'stars':for(const[x,y]of[[-18,-6],[18,-10],[12,14],[-14,14]])o+=star(cx+x,cy+y,4.2,a==='#ffffff'?'#ffe066':a);break;
  case'hearts':for(const[x,y]of[[-18,-4],[18,-6],[12,16],[-14,16]])o+=heart(cx+x,cy+y,3.4,a==='#ffffff'?'#ff6fae':a);break;
  case'belly':o+=`<ellipse cx="${B.b==='quad'?56:50}" cy="${B.b==='quad'?72:B.b==='chibi'?82:76}" rx="${B.b==='chibi'?10:B.b==='quad'?16:B.hw*.55}" ry="${B.b==='chibi'?7:B.b==='quad'?7:13}" fill="${a}"/>`;break;
 }
 return o?`<g clip-path="url(#${cid})">${o}</g>`:'';
}

/* ---------- 얼굴 ---------- */
function face(m,B,evo){
 const y=B.fy,x0=B.hx,dx=B.edx,e=DK;let o='';
 const r=B.b==='quad'?.82:1;
 const eye=(x)=>{switch(m.y){
  case'dot':return`<circle cx="${x}" cy="${y}" r="${3.6*r}" fill="${e}"/><circle cx="${x+1.2}" cy="${y-1.2}" r="1.1" fill="#fff"/>`;
  case'big':return`<circle cx="${x}" cy="${y}" r="${6.5*r}" fill="#fff" stroke="${e}" stroke-width="1.5"/><circle cx="${x}" cy="${y+.6}" r="${4.2*r}" fill="${e}"/><circle cx="${x+1.6}" cy="${y-1.2}" r="1.6" fill="#fff"/>`;
  case'lash':return`<circle cx="${x}" cy="${y}" r="${5.4*r}" fill="${e}"/><circle cx="${x+1.6}" cy="${y-1.6}" r="1.8" fill="#fff"/><circle cx="${x-1.6}" cy="${y+1.8}" r=".9" fill="#fff"/><path d="M${x-5} ${y-4}L${x-8} ${y-7}M${x} ${y-5.6}L${x} ${y-9}M${x+5} ${y-4}L${x+8} ${y-7}" stroke="${e}" stroke-width="1.5" stroke-linecap="round"/>`;
  case'happy':return`<path d="M${x-5} ${y+1.5}Q${x} ${y-5} ${x+5} ${y+1.5}" fill="none" stroke="${e}" stroke-width="2.6" stroke-linecap="round"/>`;
  case'sleepy':return`<path d="M${x-5} ${y}Q${x} ${y+4} ${x+5} ${y}" fill="none" stroke="${e}" stroke-width="2.6" stroke-linecap="round"/>`;
  case'star':return star(x,y,6*r,e)+`<circle cx="${x+1}" cy="${y-1}" r="1.1" fill="#fff"/>`;
 }return''};
 if(m.y==='one')o+=`<circle cx="${x0}" cy="${y}" r="10" fill="#fff" stroke="${e}" stroke-width="1.6"/><circle cx="${x0}" cy="${y+1}" r="6.4" fill="${e}"/><circle cx="${x0+2.4}" cy="${y-1.6}" r="2.2" fill="#fff"/>`;
 else o+=eye(x0-dx)+eye(x0+dx);
 if(evo&&!/happy|sleepy/.test(m.y))o+=`<path d="M${x0-dx-5} ${y-9}L${x0-dx+4} ${y-7}M${x0+dx+5} ${y-9}L${x0+dx-4} ${y-7}" stroke="${e}" stroke-width="2.2" stroke-linecap="round"/>`;
 o+=`<ellipse cx="${x0-dx-6}" cy="${y+8}" rx="4" ry="2.5" fill="#ff7fa0" opacity=".5"/><ellipse cx="${x0+dx+6}" cy="${y+8}" rx="4" ry="2.5" fill="#ff7fa0" opacity=".5"/>`;
 const my=y+10,mx=x0;
 switch(m.m){
  case'smile':o+=`<path d="M${mx-5} ${my}Q${mx} ${my+5} ${mx+5} ${my}" fill="none" stroke="${e}" stroke-width="2.2" stroke-linecap="round"/>`;break;
  case'fang':o+=`<path d="M${mx-6} ${my}Q${mx} ${my+6} ${mx+6} ${my}" fill="none" stroke="${e}" stroke-width="2.2" stroke-linecap="round"/><path d="M${mx+2} ${my+2.4}L${mx+3.6} ${my+6}L${mx+5} ${my+1.6}Z" fill="#fff" stroke="${e}" stroke-width=".8"/>`;break;
  case'open':o+=`<path d="M${mx-5} ${my-1}Q${mx} ${my+9} ${mx+5} ${my-1}Z" fill="${e}"/><ellipse cx="${mx}" cy="${my+3.6}" rx="2.6" ry="1.6" fill="#ff7fa0"/>`;break;
  case'cat':o+=`<path d="M${mx-6} ${my}Q${mx-3} ${my+4} ${mx} ${my}Q${mx+3} ${my+4} ${mx+6} ${my}" fill="none" stroke="${e}" stroke-width="2.2" stroke-linecap="round"/>`;break;
  case'o':o+=`<ellipse cx="${mx}" cy="${my+1}" rx="2.4" ry="2.8" fill="${e}"/>`;break;
 }
 return o;
}

/* ---------- 진화하면 생기는 속성 장식 ---------- */
function evoBack(m,B){
 const ec=m.ec,x=B.hx,t=B.t;
 switch(m.e){
  case'별':return star(x,t-6,11,'#ffe066',`stroke="${DK}" stroke-width="1.6" opacity=".9"`);
  case'불꽃':return`<path d="M18 86C8 70 16 58 22 50C22 62 28 62 30 56C36 66 32 78 26 86Z M82 86C92 70 84 58 78 50C78 62 72 62 70 56C64 66 68 78 74 86Z" fill="#ffb238" ${OL} opacity=".9"/>`;
  case'물':return`<path d="M10 88Q20 78 30 88T50 88T70 88T90 88" fill="none" stroke="${ec}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
  case'번개':return`<path d="M12 30L20 30L14 44L22 44L8 64L12 48L6 48Z M88 30L80 30L86 44L78 44L92 64L88 48L94 48Z" fill="#ffd23f" ${OL}/>`;
  case'얼음':return`<path d="M10 70L16 50L22 70Z M80 72L86 48L92 72Z" fill="#dff6ff" ${OL}/>`;
  case'풀':return`<path d="M8 90Q12 70 22 64Q18 78 22 90Z M92 90Q88 70 78 64Q82 78 78 90Z" fill="#6fcf5a" ${OL}/>`;
  case'꽃':return[[12,30],[88,30],[10,72],[90,72]].map(([a,b])=>`<g transform="translate(${a} ${b})">${[0,72,144,216,288].map(r=>`<ellipse cx="0" cy="-4" rx="3" ry="4.5" fill="#ffb3d1" transform="rotate(${r})"/>`).join('')}<circle r="2.4" fill="#ffd23f"/></g>`).join('');
  case'바람':return`<path d="M6 40Q20 34 26 42Q30 50 20 48 M94 56Q80 50 74 58Q70 66 80 64 M8 76Q18 72 24 78" fill="none" stroke="${ec}" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>`;
  case'땅':return`<path d="M6 92L14 78L22 92Z M78 92L86 76L95 92Z" fill="#c9a46b" ${OL}/>`;
  case'구름':return`<path d="M6 36a6 6 0 0 1 10-4a7 7 0 0 1 12 4a5 5 0 0 1 0 8h-20a4 4 0 0 1-2-8Z M72 30a6 6 0 0 1 10-4a7 7 0 0 1 12 4a5 5 0 0 1 0 8h-20a4 4 0 0 1-2-8Z" fill="#fff" ${OL}/>`;
 }return'';
}

/* ---------- 그리기 ---------- */
/* 귀·뿔·날개가 틀 밖으로 나가는 몬스터는 틀을 넓혀서 잘리지 않게 */
const VB={"0_1":"0.0 -0.5 100.5 100.5","1_0":"-5.2 -10.5 110.5 110.5","1_1":"-9.6 -19.2 119.2 119.2","2_0":"-0.5 -1.0 101.0 101.0","2_1":"-7.3 -14.6 114.6 114.6","3_0":"0.0 -0.5 100.5 100.5","3_1":"0.0 -7.3 107.3 107.3","5_0":"0.0 -3.5 103.5 103.5","5_1":"0.0 -5.8 105.8 105.8","6_1":"0.0 -3.3 103.3 103.3","7_1":"-7.2 -10.0 110.0 110.0","9_1":"-6.5 -13.0 113.0 113.0","10_0":"0.0 -8.5 108.5 108.5","10_1":"0.0 -15.3 115.3 115.3","11_0":"-1.5 -2.9 103.0 103.0","11_1":"-8.3 -16.5 116.6 116.6","12_0":"0.0 -0.5 100.5 100.5","12_1":"0.0 -7.3 107.3 107.3","14_0":"-5.2 -10.5 110.5 110.5","14_1":"-9.6 -19.2 119.2 119.2","15_0":"-0.5 -1.0 101.0 101.0","15_1":"-7.3 -14.6 114.6 114.6","16_0":"0.0 -3.5 103.5 103.5","16_1":"0.0 -5.8 105.8 105.8","17_0":"0.0 -13.5 113.5 113.5","17_1":"0.0 -20.3 120.3 120.3","18_0":"-0.0 0.0 100.1 100.1","18_1":"-7.3 -10.0 110.1 110.1","19_1":"0.0 -3.3 103.3 103.3","20_1":"0.0 -3.3 103.3 103.3","22_1":"-7.2 -10.0 110.0 110.0","23_0":"0.0 -13.5 113.5 113.5","23_1":"0.0 -20.3 120.3 120.3","24_0":"0.0 -3.5 103.5 103.5","24_1":"0.0 -5.8 105.8 105.8","26_1":"-5.3 -10.6 110.6 110.6","28_0":"-0.5 -1.0 101.0 101.0","28_1":"-7.3 -14.6 114.6 114.6","29_0":"0.0 -0.5 100.5 100.5","29_1":"0.0 -7.3 107.3 107.3","30_1":"0.0 -0.5 100.5 100.5","31_0":"0.0 -3.5 103.5 103.5","31_1":"0.0 -5.8 105.8 105.8","32_1":"0.0 -3.3 103.3 103.3","33_1":"-7.2 -10.0 110.0 110.0","34_1":"-5.3 -10.6 110.6 110.6","35_0":"0.0 -1.5 101.5 101.5","35_1":"0.0 -1.5 101.5 101.5","37_1":"-6.5 -13.0 113.0 113.0","39_1":"-6.5 -13.0 113.0 113.0","41_1":"-5.3 -10.6 110.6 110.6","42_0":"0.0 -13.5 113.5 113.5","42_1":"0.0 -20.3 120.3 120.3","43_1":"0.0 -0.5 100.5 100.5","44_0":"-0.5 -1.0 101.0 101.0","44_1":"-7.3 -14.6 114.6 114.6","46_0":"0.0 -0.5 100.5 100.5","46_1":"0.0 -7.3 107.3 107.3","47_0":"-5.3 -10.5 110.6 110.6","47_1":"-9.6 -19.2 119.3 119.3","48_0":"-0.5 -1.0 101.0 101.0","48_1":"-7.3 -14.6 114.6 114.6","49_1":"-2.8 -5.6 105.6 105.6","51_0":"0.0 -0.5 100.5 100.5","51_1":"0.0 -7.3 107.3 107.3","52_1":"-7.2 -10.0 110.0 110.0","55_0":"0.0 -8.5 108.5 108.5","55_1":"0.0 -15.3 115.3 115.3","56_1":"-8.2 -10.0 112.0 112.0","57_1":"-6.5 -13.0 113.0 113.0","58_0":"-0.5 -1.0 101.0 101.0","58_1":"-7.3 -14.6 114.6 114.6","60_0":"0.0 -2.5 102.5 102.5","60_1":"0.0 -8.5 108.5 108.5","61_0":"0.0 -13.5 113.5 113.5","61_1":"0.0 -20.3 120.3 120.3","63_1":"-6.5 -13.0 113.0 113.0","65_1":"0.0 -3.3 103.3 103.3","68_0":"0.0 -2.5 102.5 102.5","68_1":"0.0 -8.5 108.5 108.5","69_0":"-0.5 -1.0 101.0 101.0","69_1":"-7.3 -14.6 114.6 114.6","70_0":"0.0 -0.5 100.5 100.5","70_1":"0.0 -7.3 107.3 107.3","71_0":"0.0 -7.5 107.5 107.5","71_1":"0.0 -13.5 113.5 113.5","72_0":"0.0 -3.5 103.5 103.5","72_1":"0.0 -5.8 105.8 105.8","73_1":"-7.2 -10.0 110.0 110.0","74_0":"-0.5 -1.0 101.0 101.0","74_1":"-7.3 -14.6 114.6 114.6","75_1":"-5.3 -10.6 110.6 110.6","76_1":"0.0 -1.5 101.5 101.5","78_0":"0.0 -8.5 108.5 108.5","78_1":"-4.5 -19.8 119.8 119.8","83_0":"0.0 -7.5 107.5 107.5","83_1":"0.0 -13.5 113.5 113.5","84_0":"0.0 -0.5 100.5 100.5","84_1":"0.0 -7.3 107.3 107.3","85_1":"-1.0 0.0 102.0 102.0","86_0":"-0.5 -1.0 101.0 101.0","86_1":"-7.3 -14.6 114.6 114.6","87_0":"0.0 -13.5 113.5 113.5","87_1":"0.0 -20.3 120.3 120.3","88_1":"-6.5 -13.0 113.0 113.0","89_0":"-6.2 -10.5 112.5 112.5","89_1":"-10.6 -19.2 121.2 121.2","90_0":"-0.5 -1.0 101.0 101.0","90_1":"-7.3 -14.6 114.6 114.6","91_1":"-7.2 -10.0 110.0 110.0","92_0":"-0.5 -1.0 101.0 101.0","92_1":"-7.3 -14.6 114.6 114.6","95_1":"-5.3 -10.6 110.6 110.6","96_0":"0.0 -0.5 100.5 100.5","96_1":"0.0 -7.3 107.3 107.3","97_0":"-0.5 -1.0 101.0 101.0","97_1":"-7.3 -14.6 114.6 114.6","99_1":"0.0 -0.5 100.5 100.5"};
Object.assign(VB,{"37_2": "-14.2 -17.8 128.5 128.5", "84_2": "-6.1 -11.8 122.5 122.5", "61_2": "-4.8 -23.2 134.0 134.0", "90_2": "-15.0 -19.2 130.0 130.0", "14_2": "-24.0 -37.2 148.0 148.0", "24_2": "-7.9 -12.8 123.5 123.5", "13_2": "-11.0 -11.2 122.0 122.0", "11_2": "-14.8 -18.8 129.5 129.5", "16_2": "-4.8 -6.5 117.2 117.2", "89_2": "-24.0 -37.2 148.0 148.0", "23_2": "-4.8 -23.2 134.0 134.0", "88_2": "-14.2 -17.8 128.5 128.5", "8_2": "-5.0 0.8 110.0 110.0", "74_2": "-15.0 -19.2 130.0 130.0", "50_2": "-5.0 0.8 110.0 110.0", "79_2": "-5.0 0.8 110.0 110.0", "73_2": "-7.6 -4.5 115.2 115.2", "83_2": "-4.8 -15.5 126.2 126.2", "3_2": "-4.8 -9.0 119.8 119.8", "29_2": "-4.8 -9.0 119.8 119.8", "35_2": "-7.6 -4.5 115.2 115.2", "17_2": "-4.8 -23.2 134.0 134.0", "18_2": "-10.1 -9.5 120.2 120.2", "31_2": "-4.8 -6.5 117.2 117.2", "4_2": "-4.9 1.0 109.8 109.8", "40_2": "-5.0 0.8 110.0 110.0", "72_2": "-7.9 -12.8 123.5 123.5", "0_2": "-5.0 -1.5 112.2 112.2", "47_2": "-24.0 -37.2 148.0 148.0", "12_2": "-4.8 -9.0 119.8 119.8", "25_2": "-5.0 0.8 110.0 110.0", "1_2": "-24.0 -37.2 148.0 148.0", "63_2": "-14.2 -17.8 128.5 128.5", "54_2": "-5.0 0.8 110.0 110.0", "5_2": "-7.9 -12.8 123.5 123.5", "9_2": "-14.2 -17.8 128.5 128.5", "10_2": "-11.0 -24.0 134.8 134.8", "36_2": "-11.0 -11.2 122.0 122.0", "59_2": "-5.0 0.8 110.0 110.0", "51_2": "-6.1 -11.8 122.5 122.5"});
let uid=0;
/* 3단계(최종) 장식: 큰 후광·금색 날개·가슴 보석 */
function megaBack(m,B,c){
 const x=B.hx,t=B.t,ec=m.ec;let o='';
 if(!/bat|fairy|bird/.test(m.k)){const wy=B.b==='quad'?46:B.t+22,L=B.b==='quad'?46:B.hx-B.hw+4,R=B.b==='quad'?70:B.hx+B.hw-4;
  for(const[x0,sg]of[[L,-1],[R,1]])o+=`<path d="M${x0} ${wy}Q${x0+sg*24} ${wy-22} ${x0+sg*27} ${wy-4}Q${x0+sg*20} ${wy-2} ${x0+sg*22} ${wy+7}Q${x0+sg*12} ${wy+5} ${x0} ${wy+11}Z" fill="#ffe27a" ${OL}/><path d="M${x0+sg*5} ${wy+2}Q${x0+sg*16} ${wy-10} ${x0+sg*22} ${wy-4}" fill="none" stroke="${ec}" stroke-width="2" opacity=".7"/>`}
 return o}
function megaFront(m,B){
 const cx=B.b==='quad'?60:50,cy=B.b==='quad'?64:B.b==='chibi'?78:66;let o=`<path d="M${cx} ${cy-7}L${cx+6} ${cy}L${cx} ${cy+7}L${cx-6} ${cy}Z" fill="${m.ec}" ${OL}/><path d="M${cx} ${cy-4}L${cx+2.5} ${cy}L${cx} ${cy}Z" fill="#fff" opacity=".8"/>`;
 for(const[x,y,r]of[[12,16,4.5],[88,20,3.5],[90,84,3],[10,78,3.5]])o+=star(x,y,r,'#ffe066',`stroke="#d99a00" stroke-width=".7"`);
 return o}
function draw(i,opt={}){
 const m=LIST[((i%LIST.length)+LIST.length)%LIST.length];if(!m)return'';
 let stg=opt.stage!=null?+opt.stage:(opt.evo?1:0);if(m.st===1)stg=1;else stg=Math.max(0,Math.min(m.st-1,stg));
 const evo=stg>=1,mega=stg===2,shiny=!!opt.shiny,B={...BODY[m.b]||BODY.round,b:m.b};
 let c=m.c,a=m.a;if(shiny){c=hue(c,150);a=hue(a,150)}
 if(evo)c=shade(c,mega?-.12:-.06);
 const id='m'+(++uid),cid=id+'c',gid=id+'g',hid=id+'h';
 const lite=shade(c,.38),dark=shade(c,-.28),legc=shade(c,-.18);
 let s=`<svg viewBox="${VB[m.i+"_"+stg]||(mega?"-10 -14 120 120":"0 0 100 100")}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${nameOf(m.i,stg)}">`;
 s+=`<defs><radialGradient id="${gid}" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${lite}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${dark}"/></radialGradient>`;
 s+=`<clipPath id="${cid}"><path d="${B.d}"/>${B.head?`<circle cx="${B.head[0]}" cy="${B.head[1]}" r="${B.head[2]}"/>`:''}</clipPath>`;
 if(evo)s+=`<radialGradient id="${hid}"><stop offset="0" stop-color="${m.ec}" stop-opacity=".45"/><stop offset="1" stop-color="${m.ec}" stop-opacity="0"/></radialGradient>`;
 s+=`</defs>`;
 if(evo)s+=`<circle cx="50" cy="56" r="${mega?58:50}" fill="url(#${hid})"/>`+(mega?megaBack(m,B,c):'')+evoBack(m,B);
 if(mega)s+=`<g transform="translate(50 95) scale(1.1) translate(-50 -95)">`;
 s+=`<ellipse cx="50" cy="95" rx="${B.fly?18:30}" ry="3.6" fill="#000" opacity="${B.fly?.08:.14}"/>`;
 if(B.fly)s+=`<g transform="translate(0 -3)">`;
 s+=back(m,B,c,a,mega?2:evo);
 if(B.legs)for(const[k,x]of B.legs.entries())s+=`<rect x="${x-5}" y="70" width="10" height="${k%2?19:21}" rx="5" fill="${k<1||k===2?shade(c,-.3):legc}" ${OL}/>`;
 for(const[k,[x,y]]of B.arm.entries())s+=`<ellipse cx="${x}" cy="${y}" rx="5" ry="7.5" transform="rotate(${k?25:-25} ${x} ${y})" fill="${legc}" ${OL}/>`;
 for(const[x,y]of B.feet)s+=`<ellipse cx="${x}" cy="${y}" rx="8" ry="4.5" fill="${legc}" ${OL}/>`;
 s+=`<path d="${B.d}" fill="url(#${gid})"/>`;
 if(B.head)s+=`<circle cx="${B.head[0]}" cy="${B.head[1]}" r="${B.head[2]}" fill="url(#${gid})"/>`;
 s+=pattern(m,B,c,a,cid,evo);
 if(m.b==='dress'){let h='';for(let x=27;x<74;x+=8)h+=`<circle cx="${x+4}" cy="84" r="4.6"/>`;s+=`<g clip-path="url(#${cid})" fill="${a}" stroke="${DK}" stroke-width="1.2">${h}<rect x="20" y="84" width="60" height="10"/></g>`}
 s+=`<path d="${B.d}" fill="none" stroke="${DK}" stroke-width="2.3" stroke-linejoin="round"/>`;
 if(B.head)s+=`<circle cx="${B.head[0]}" cy="${B.head[1]}" r="${B.head[2]}" fill="none" stroke="${DK}" stroke-width="2.3" stroke-linejoin="round"/>`;
 const hx=B.head?B.head[0]:B.hx,hy=B.head?B.head[1]-B.head[2]:B.t;
 s+=`<path d="M${hx-B.hw*.5} ${hy+10}Q${hx-B.hw*.3} ${hy+4} ${hx-2} ${hy+3}" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/>`;
 s+=(mega?megaFront(m,B):'')+head(m,B,c,a,mega?2:evo)+face(m,B,evo);
 if(B.fly)s+='</g>';
 if(mega)s+='</g>';
 if(shiny)for(const[x,y,r]of[[14,18,5],[86,24,4],[84,80,3.5],[12,64,3]])s+=star(x,y,r,'#fff7b0',`stroke="#e0a800" stroke-width=".8"`);
 return s+'</svg>';
}
function nameOf(i,stg){const m=LIST[i];if(!m)return'';return m.st===1?m.names[0]:m.names[Math.max(0,Math.min(m.st-1,stg|0))]}
/* 도감 칸: 몬스터 × 단계 = 220칸 */
const DEX=[];for(const m of LIST){if(m.st===1)DEX.push({m:m.i,s:1});else for(let k=0;k<m.st;k++)DEX.push({m:m.i,s:k})}
window.MONSTERS={list:LIST,count:LIST.length,dex:DEX,dexCount:DEX.length,nameOf,maxStage:i=>LIST[i]?(LIST[i].st===1?1:LIST[i].st-1):0,draw,
 normal:LIST.filter(x=>x.g!=='r').map(x=>x.i),rare:LIST.filter(x=>x.g==='r').map(x=>x.i)};
})();
