/* 대시보드 기본 캐릭터: 파트너를 정하기 전에도 포켓몬이 표시됩니다. */
(function(){
  const artwork=id=>`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img"><image href="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png" x="4" y="4" width="112" height="112" preserveAspectRatio="xMidYMid meet"/></svg>`;
  const pikachu={name:'피카츄',draw:()=>artwork(25)};
  const eevee={name:'이브이',draw:()=>artwork(133)};
  window.MASCOTS={k1:pikachu,k2:eevee,draw:(k)=>((k==='k2')?eevee:pikachu).draw()};
})();
