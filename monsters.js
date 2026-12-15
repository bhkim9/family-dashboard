/* Pokémon sticker data — 100 popular evolution lines across multiple generations.
   Keeps the existing MONSTERS interface used by index.html.
   Artwork: PokeAPI sprites (official artwork). */
(function(){
"use strict";
const DATA=[[4,"파이리",5,"리자드",6,"리자몽","불꽃","n","꼬리의 불꽃은 기분에 따라 밝기가 달라져요."],[1,"이상해씨",2,"이상해풀",3,"이상해꽃","풀","n","등의 씨앗에서 커다란 꽃이 피어나요."],[7,"꼬부기",8,"어니부기",9,"거북왕","물","n","등껍질에서 강력한 물줄기를 뿜어요."],[25,"피카츄",26,"라이츄",null,null,"전기","r","볼의 전기로 친구들을 깜짝 놀라게 해요."],[133,"이브이",134,"샤미드",null,null,"물","r","진화의 가능성이 가득한 특별한 포켓몬이에요."],[129,"잉어킹",130,"갸라도스",null,null,"물","n","약해 보여도 진화하면 놀라운 힘을 발휘해요."],[131,"라프라스",null,null,null,null,"물","r","넓은 바다를 친구들과 함께 여행해요."],[143,"잠만보",null,null,null,null,"노말","r","먹고 자는 것이 특기지만 힘은 아주 세요."],[27,"모래두지",28,"고지",null,null,"땅","n","모래 속에 몸을 숨기고 재빠르게 움직여요."],[41,"주뱃",42,"골뱃",169,"크로뱃","독","n","어두운 동굴을 빠르게 날아다녀요."],[144,"프리져",null,null,null,null,"얼음","r","차가운 날개로 눈보라를 일으켜요."],[145,"썬더",null,null,null,null,"전기","r","번개를 타고 하늘을 누비는 전설이에요."],[16,"구구",17,"피죤",18,"피죤투","비행","n","하늘 높이 날아 멀리까지 살펴봐요."],[37,"식스테일",38,"나인테일",null,null,"불꽃","n","아홉 개의 꼬리에는 신비한 힘이 있어요."],[39,"푸린",40,"푸크린",null,null,"페어리","n","노래를 부르면 모두가 편안해져요."],[58,"가디",59,"윈디",null,null,"불꽃","n","용감하고 믿음직한 파트너예요."],[63,"캐이시",64,"윤겔라",65,"후딘","에스퍼","n","생각만으로 숟가락을 움직일 수 있어요."],[92,"고오스",93,"고우스트",94,"팬텀","고스트","n","그림자 속에서 장난치는 걸 좋아해요."],[147,"미뇽",148,"신뇽",149,"망나뇽","드래곤","r","하늘과 바다를 자유롭게 여행해요."],[150,"뮤츠",null,null,null,null,"에스퍼","r","강력한 초능력을 가진 전설의 포켓몬이에요."],[151,"뮤",null,null,null,null,"에스퍼","r","모든 포켓몬의 비밀을 간직하고 있어요."],[152,"치코리타",153,"베이리프",154,"메가니움","풀","n","향긋한 잎으로 주변을 치유해요."],[155,"브케인",156,"마그케인",157,"블레이범","불꽃","n","등에서 타오르는 불꽃으로 힘을 내요."],[158,"리아코",159,"엘리게이",160,"장크로다일","물","n","강한 턱과 꼬리로 물속을 누벼요."],[175,"토게피",176,"토게틱",468,"토게키스","페어리","n","행복한 마음을 주변에 전해줘요."],[179,"메리프",180,"보송송",181,"전룡","전기","n","꼬리 끝의 빛으로 길을 밝혀요."],[212,"핫삼",null,null,null,null,"벌레","n","강철 집게로 무엇이든 단단히 잡아요."],[220,"꾸꾸리",221,"메꾸리",473,"맘모꾸리","얼음","n","눈밭에서 맛있는 냄새를 찾아요."],[246,"애버라스",247,"데기라스",248,"마기라스","바위","r","산처럼 단단한 힘을 지녔어요."],[249,"루기아",null,null,null,null,"에스퍼","r","깊은 바다와 하늘을 지키는 수호자예요."],[250,"칠색조",null,null,null,null,"불꽃","r","무지개빛 날개로 하늘을 물들여요."],[252,"나무지기",253,"나무돌이",254,"나무킹","풀","n","나무 사이를 민첩하게 뛰어다녀요."],[255,"아차모",256,"영치코",257,"번치코","불꽃","n","뜨거운 열정으로 포기하지 않아요."],[258,"물짱이",259,"늪짱이",260,"대짱이","물","n","물과 땅 어디서든 씩씩해요."],[280,"랄토스",281,"킬리아",282,"가디안","에스퍼","n","친구를 지키려는 마음이 강해요."],[371,"아공이",372,"쉘곤",373,"보만다","드래곤","n","언젠가 하늘을 날겠다는 꿈을 이뤄요."],[355,"해골몽",356,"미라몽",477,"야느와르몽","고스트","n","밤의 조용한 길을 지켜봐요."],[359,"앱솔",null,null,null,null,"악","n","위험을 미리 알아채 친구들에게 알려줘요."],[374,"메탕",375,"메탕구",376,"메타그로스","강철","n","네 개의 다리로 빠르게 움직여요."],[377,"레지락",null,null,null,null,"바위","n","오래된 바위의 힘을 품고 있어요."],[378,"레지아이스",null,null,null,null,"얼음","n","차가운 얼음으로 몸을 감싸요."],[379,"레지스틸",null,null,null,null,"강철","n","아주 단단한 몸을 가진 수호자예요."],[380,"라티아스",null,null,null,null,"드래곤","n","마음을 나누는 다정한 전설의 포켓몬이에요."],[381,"라티오스",null,null,null,null,"드래곤","n","하늘을 빠르게 가로질러요."],[382,"가이오가",null,null,null,null,"물","r","바다를 넓히는 전설의 포켓몬이에요."],[383,"그란돈",null,null,null,null,"땅","r","대지를 지키는 거대한 힘을 지녔어요."],[384,"레쿠쟈",null,null,null,null,"드래곤","r","하늘 높은 곳에서 평화를 지켜요."],[387,"모부기",388,"수풀부기",389,"토대부기","풀","n","등 위에 작은 숲이 자라나요."],[390,"불꽃숭이",391,"파이숭이",392,"초염몽","불꽃","n","꼬리 불꽃을 밝히며 씩씩하게 달려요."],[393,"팽도리",394,"팽태자",395,"엠페르트","물","n","자신감 넘치는 멋진 황제 포켓몬이에요."],[403,"꼬링크",404,"럭시오",405,"렌트라","전기","n","빛나는 눈으로 멀리까지 볼 수 있어요."],[447,"리오르",448,"루카리오",null,null,"격투","r","파동으로 친구의 마음을 느껴요."],[443,"딥상어동",444,"한바이트",445,"한카리아스","드래곤","r","빠른 속도로 하늘과 땅을 누벼요."],[479,"로토무",null,null,null,null,"전기","n","전자제품 사이를 장난스럽게 돌아다녀요."],[487,"기라티나",null,null,null,null,"고스트","r","신비한 세계를 지키는 전설의 포켓몬이에요."],[494,"비크티니",null,null,null,null,"에스퍼","r","함께 있으면 승리의 기운이 솟아요."],[495,"주리비얀",496,"샤비",497,"샤로다","풀","n","우아한 움직임으로 숲을 다스려요."],[498,"뚜꾸리",499,"차오꿀",500,"염무왕","불꽃","n","뜨거운 마음으로 친구를 응원해요."],[501,"수댕이",502,"쌍검자비",503,"대검귀","물","n","조개 검으로 멋지게 기술을 펼쳐요."],[519,"콩둘기",520,"유토브",521,"켄호로우","비행","n","하늘을 날며 멋진 모습을 뽐내요."],[529,"두더류",530,"몰드류",null,null,"땅","n","땅속을 빠르게 파고들어요."],[546,"소미안",547,"엘풍",null,null,"풀","n","솜털처럼 가볍게 바람을 타요."],[570,"조로아",571,"조로아크",null,null,"악","n","환상으로 모습을 바꾸는 재주가 있어요."],[572,"치라미",573,"치라치노",null,null,"노말","n","깨끗한 것을 좋아하는 포근한 친구예요."],[607,"불켜미",608,"램프라",609,"샹델라","고스트","n","신비한 불빛으로 밤을 밝혀요."],[610,"터검니",611,"액슨도",612,"액스라이즈","드래곤","n","강한 턱으로 단단한 바위도 깨요."],[633,"모노두",634,"디헤드",635,"삼삼드래","악","n","세 개의 머리로 주변을 살펴요."],[636,"활화르바",637,"불카모스",null,null,"벌레","n","날갯짓으로 따뜻한 불꽃가루를 뿌려요."],[650,"도치마론",651,"도치보구",652,"브리가론","풀","n","튼튼한 갑옷으로 친구들을 지켜요."],[653,"푸호꼬",654,"테르나",655,"마폭시","불꽃","n","마법 같은 불꽃으로 길을 밝혀요."],[656,"개구마르",657,"개굴반장",658,"개굴닌자","물","n","닌자처럼 재빠르게 움직여요."],[661,"화살꼬빈",662,"불화살빈",663,"파이어로","비행","n","뜨거운 바람을 가르며 날아요."],[664,"분이벌레",665,"분떠도리",666,"비비용","벌레","n","아름다운 날개 무늬가 자랑이에요."],[677,"냐스퍼",678,"냐오닉스",null,null,"에스퍼","n","귀여운 눈빛에 초능력이 숨어 있어요."],[700,"님피아",null,null,null,null,"페어리","n","리본으로 친구와 마음을 나눠요."],[704,"미끄메라",705,"미끄네일",706,"미끄래곤","드래곤","n","끈적하지만 마음만은 아주 다정해요."],[716,"제르네아스",null,null,null,null,"페어리","r","생명의 힘으로 숲을 빛나게 해요."],[717,"이벨타르",null,null,null,null,"악","r","붉은 날개로 하늘을 가르는 전설이에요."],[722,"나몰빼미",723,"빼미스로우",724,"모크나이퍼","풀","n","조용히 날아올라 정확하게 겨냥해요."],[725,"냐오불",726,"냐오히트",727,"어흥염","불꽃","n","불꽃 같은 투지로 링 위에 올라요."],[728,"누리공",729,"키요공",730,"누리레느","물","n","아름다운 노래와 물거품을 만들어요."],[736,"턱지충이",737,"전지충이",738,"투구뿌논","벌레","n","작은 몸에 강력한 전기를 모아요."],[744,"암멍이",745,"루가루암",null,null,"바위","n","달빛 아래에서 용감하게 변해요."],[778,"따라큐",null,null,null,null,"고스트","r","친구가 되고 싶어 귀여운 모습을 흉내 내요."],[800,"네크로즈마",null,null,null,null,"에스퍼","r","빛을 흡수하는 신비한 포켓몬이에요."],[810,"흥나숭",811,"채키몽",812,"고릴타","풀","n","리듬에 맞춰 신나게 북을 두드려요."],[813,"염버니",814,"래비풋",815,"에이스번","불꽃","n","공처럼 빠르게 달리고 점프해요."],[816,"울머기",817,"누겔레온",818,"인텔리레온","물","n","물속과 그림자 속에서 재빠르게 움직여요."],[831,"우르",832,"배우르",null,null,"노말","n","복슬복슬한 털로 추위를 이겨내요."],[849,"일레즌",850,"스트린더",null,null,"전기","n","온몸으로 신나는 전기를 연주해요."],[858,"몸지브림",859,"손지브림",860,"브리무음","에스퍼","n","조용한 마음을 좋아하는 신비한 포켓몬이에요."],[884,"두랄루돈",1018,"브리두라스",null,null,"강철","n","강철처럼 단단한 몸으로 친구를 지켜요."],[906,"나오하",907,"나로테",908,"마스카나","풀","n","마술처럼 꽃잎을 흩날려요."],[909,"뜨아거",910,"악뜨거",911,"라우드본","불꽃","n","노래와 불꽃으로 모두를 즐겁게 해요."],[912,"꾸왁스",913,"아꾸왁",914,"웨이니발","물","n","리듬감 넘치는 춤으로 물보라를 일으켜요."],[921,"빠모",922,"빠모트",923,"빠르모트","전기","n","작은 앞발에서 따뜻한 전기가 나와요."],[926,"탐리스",927,"요씽리스",null,null,"노말","n","볼주머니에 도토리를 가득 모아요."],[957,"어리짱",958,"벼리짱",959,"두드리짱","페어리","n","망치로 씩씩하게 길을 열어요."],[935,"카르본",937,"파라블레이즈",null,null,"불꽃","r","푸른 불꽃을 두른 용감한 기사예요."],[1000,"타부자고",null,null,null,null,"고스트","r","반짝이는 동전으로 친구를 모아요."]];
const TYPE_COLOR={"노말":"#a8a878","불꽃":"#f08030","물":"#6890f0","풀":"#78c850","전기":"#f8d030","얼음":"#98d8d8","격투":"#c03028","독":"#a040a0","땅":"#e0c068","비행":"#a890f0","에스퍼":"#f85888","벌레":"#a8b820","바위":"#b8a038","고스트":"#705898","드래곤":"#7038f8","악":"#705848","강철":"#b8b8d0","페어리":"#ee99ac"};
const LIST=DATA.map((row,i)=>{
  const [pid,n,pid2,n2,pid3,n3,e,g,d]=row;
  const ids=[pid,pid2,pid3].filter(x=>x!=null);
  const names=[n,n2,n3].filter(x=>x!=null);
  const st=ids.length;
  return {
    i, pid, ids, n, n2:n2||"", n3:n3||"", names, st,
    e, ec:TYPE_COLOR[e]||"#888888",
    g, d, c:TYPE_COLOR[e]||"#888888",
    a:"#ffffff", b:"pokemon", h:"", y:"", m:"", p:"", k:""
  };
});
const DEX=[];
for(const m of LIST){
  if(m.st===1) DEX.push({m:m.i,s:1});
  else for(let s=0;s<m.st;s++) DEX.push({m:m.i,s});
}
function nameOf(i,stage){
  const m=(window.MONSTERS&&window.MONSTERS.list[i])||LIST[i];
  if(!m) return "";
  return m.st===1 ? (m.names[0]||m.n) : m.names[Math.max(0,Math.min(m.st-1,stage|0))];
}
function draw(i,opt={}){
  const m=(window.MONSTERS&&window.MONSTERS.list[i])||LIST[i];
  if(!m) return "";
  let stage=opt.stage==null?0:(opt.stage|0);
  if(m.st===1) stage=0;
  else stage=Math.max(0,Math.min(m.st-1,stage));
  const pid=m.ids[stage]||m.pid;
  const shiny=!!opt.shiny;
  const src=shiny
    ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${pid}.png`
    : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pid}.png`;
  const label=nameOf(i,stage).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const bg=m.ec;
  let sparkle="";
  if(shiny){
    sparkle=`<g fill="#fff7a8" stroke="#d69b00" stroke-width=".8">
      <path d="M17 18l2.5 6.5L26 27l-6.5 2.5L17 36l-2.5-6.5L8 27l6.5-2.5z"/>
      <path d="M82 63l1.8 4.8 4.8 1.8-4.8 1.8-1.8 4.8-1.8-4.8-4.8-1.8 4.8-1.8z"/>
    </g>`;
  }
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" role="img" aria-label="${label}">
    <defs><radialGradient id="pkbg${i}"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${bg}" stop-opacity=".22"/></radialGradient></defs>
    <circle cx="50" cy="50" r="47" fill="url(#pkbg${i})" stroke="${bg}" stroke-width="2.5"/>
    <image href="${src}" xlink:href="${src}" x="5" y="5" width="90" height="90" preserveAspectRatio="xMidYMid meet"/>
    ${sparkle}
  </svg>`;
}
function silhouette(i,stage=0){
  const item=MON.list[i];
  if(!item)return '';
  const safeStage=item.st===1?0:Math.max(0,Math.min(item.st-1,stage|0));
  const pid=item.ids[safeStage]||item.pid;
  const label=(item.names[safeStage]||item.n||'미수집 포켓몬').replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  return `<img class="pokemon-silhouette" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pid}.png" alt="${label} 실루엣" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;
}
const MON={
  list:LIST,
  count:LIST.length,
  dex:DEX,
  dexCount:DEX.length,
  nameOf,
  maxStage:i=>MON.list[i]?(MON.list[i].st===1?1:MON.list[i].st-1):0,
  draw,
  silhouette,
  normal:LIST.filter(x=>x.g!=="r").map(x=>x.i),
  rare:LIST.filter(x=>x.g==="r").map(x=>x.i),
  catalogReady:false,
  canonicalize:(i,stage=0)=>i
};
window.MONSTERS=MON;
/* 전국 도감: PokeAPI의 현재 species 목록을 받아 각 종을 독립 수집 항목으로 등록.
   기존 books 문서는 변경하지 않고, 예전 진화 계열 키를 새 개별 종 키로 읽어 호환한다. */
MON.catalogReadyPromise=(async()=>{
  try{
    const [listRes,csvRes]=await Promise.all([
      fetch('https://pokeapi.co/api/v2/pokemon-species?limit=2000'),
      fetch('https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv/pokemon_species_names.csv').catch(()=>null)
    ]);
    if(!listRes.ok)throw new Error('PokeAPI species list unavailable');
    const payload=await listRes.json();
    const korean={};
    if(csvRes&&csvRes.ok){
      const csv=await csvRes.text();
      for(const line of csv.split(/\r?\n/).slice(1)){
        const m=line.match(/^(\d+),3,"((?:[^"]|"")*)"/);
        if(m)korean[Number(m[1])]=m[2].replace(/""/g,'"');
      }
    }
    const oldDex=DEX.slice(),legacyMap={};
    const newDex=[],normal=[],rare=[];
    const legendaryIds=new Set([144,145,146,150,151,243,244,245,249,250,251,377,378,379,380,381,382,383,384,385,386,480,481,482,483,484,485,486,487,488,489,490,491,492,493,494]);
    const special=new Set([494,638,639,640,641,642,643,644,645,646,647,648,649,716,717,718,719,720,721,772,773,785,786,787,788,789,790,791,792,800,801,802,807,808,809,888,889,890,891,892,896,897,898,905,1001,1002,1003,1004,1007,1008,1014,1015,1016,1017,1024,1025]);
    for(const item of payload.results||[]){
      const id=Number(item.url.match(/\/(\d+)\/?$/)?.[1]);if(!id)continue;
      const idx=MON.list.length;
      const nm=korean[id]||item.name;
      const isRare=legendaryIds.has(id)||special.has(id);
      const entry={i:idx,pid:id,ids:[id],n:nm,n2:'',n3:'',names:[nm],st:1,e:'정보 조회',ec:'#8a91a3',g:isRare?'r':'n',d:'포켓몬 도감에서 생태와 특징을 확인해 보세요.',c:'#8a91a3',a:'#fff',b:'pokemon'};
      MON.list.push(entry);newDex.push({m:idx,s:0});
      (isRare?rare:normal).push(idx);
    }
    // 이전 100개 계열의 단계별 기록을 새 개별 포켓몬 인덱스로 연결한다.
    for(const m of LIST){for(let st=0;st<m.ids.length;st++){
      const id=m.ids[st],target=MON.list.findIndex((x,i)=>i>=LIST.length&&x.pid===id);
      if(target>=0)legacyMap[m.i+'_'+st]=target;
    }}
    MON.canonicalize=(i,stage=0)=>{
      const old=LIST[Number(i)];
      if(!old)return i;
      const normalized=old.st===1?0:Math.max(0,Math.min(old.st-1,Number(stage)||0));
      return legacyMap[i+'_'+normalized]??i;
    };
    MON.dex.splice(0,MON.dex.length,...newDex);
    MON.dexCount=newDex.length;MON.count=MON.list.length;
    MON.normal=normal;MON.rare=rare;MON.catalogReady=true;
    document.dispatchEvent(new CustomEvent('pokemon-catalog-ready',{detail:{count:newDex.length}}));
    return newDex.length;
  }catch(err){
    console.warn('National Pokédex could not load; using bundled starter catalog.',err);
    MON.catalogReady=false;return 0;
  }
})();
})();
