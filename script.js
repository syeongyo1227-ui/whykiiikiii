/* WhyKiiiKiii — 페이지 동작 */
const TRACKS=[
  {n:'01',t:'Ever2Late!',time:'04:00 – 08:00',when:'이른 아침',guide:'LEESOL',
   desc:'하이퍼팝 계열의 신스 사운드로 아침의 설렘을 깨우며 투어를 여는 첫 곡.'},
  {n:'02',t:'Hey Hi',time:'08:00 – 12:00',when:'오전',guide:'JIYU',
   desc:'공간감 있는 일렉트로닉 신스와 디스코풍 드럼이 어우러진, 산뜻한 에너지의 하우스 댄스팝.'},
  {n:'03',t:'Pop Off Pop Off',time:'12:00 – 16:00',when:'한낮',title:true,
   desc:'강한 신스와 자꾸 맴도는 후렴 위로, 더운 여름을 키키만의 장난기로 이겨내는 신스팝 서머송.'},
  {n:'04',t:'SWEET SOUR',time:'16:00 – 20:00',when:'오후',
   desc:'중독성 있는 벨 신스와 통통 튀는 비트 위에 달고 시큼한 감정을 풀어낸 일렉트로닉 팝.'},
  {n:'05',t:'Candy Pink Magic Hole Flip Phone',time:'20:00 – 24:00',when:'저녁',
   desc:'Y2K 감성의 레트로 사운드와 질주하는 비트가 어우러진 키치한 일렉트로닉 하이퍼팝.'},
  {n:'06',t:'Blue Hour',time:'24:00 – 04:00',when:'깊은 밤',guide:'HAUM',
   desc:'몽환적인 신스와 묵직한 베이스, 트랩 비트로 깊은 밤의 여운을 남기며 투어를 마무리하는 곡.'}
];
const MEMBERS={jiyu:'JIYU',leesol:'LEESOL',sui:'SUI',haum:'HAUM',kya:'KYA'};
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);

/* 팝업 창 */
const modal=$('#modal');
function openWin(name,html){$('#mName').textContent=name;$('#mBody').innerHTML=html;modal.classList.add('on');$('#mClose').focus()}
function closeWin(){modal.classList.remove('on')}
$('#mClose').addEventListener('click',closeWin);
modal.addEventListener('click',e=>{if(e.target===modal)closeWin()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeWin()});

/* 페이지 이동 효과 */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(!a||a.target||e.metaKey||e.ctrlKey)return;
  const href=a.getAttribute('href');
  if(!href||href.startsWith('#')||href.startsWith('http'))return;
  e.preventDefault();document.body.classList.add('leaving');
  setTimeout(()=>location.href=href,220);
});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));

/* Album Shop */
$$('[data-shop]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();
  openWin('album_shop.lnk','<div class="txt"><small>ALBUM SHOP ↗</small><h4>WhyKiiiKiii</h4>KiiiKiii 3rd Mini Album · 2026.08.10 RELEASE<br>공식 판매처로 연결되는 외부 링크 메뉴예요. (과제용 시연 화면)</div>')}));

/* Introduction: 멤버 개인 창 */
$$('[data-member]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.member,N=MEMBERS[k];
  openWin(k+'.exe',`<img src="assets/member_${k}.webp" alt="${N}"><div class="txt"><small>TOUR GUIDE</small><h4>${N}</h4><span style="color:#3BB55A">●</span> Online Now</div>`)}));

/* Tour Map: 노래 제목·핀을 누르면 정보 창 */
const info=$('#info');
function showTrack(i){
  const t=TRACKS[i];
  $('#iName').textContent=`track${t.n}.inf`;
  $('#iTitle').innerHTML=`<b>${t.n}</b>${t.t}${t.title?' <span class="pill">TITLE</span>':''}`;
  $('#iMeta').textContent=`${t.when} · ${t.time}${t.guide?' · Guide by '+t.guide:''}`;
  $('#iDesc').textContent=t.desc;
  $$('[data-track]').forEach(b=>b.classList.toggle('sel',+b.dataset.track===i));
  info.hidden=false;info.classList.remove('pop');void info.offsetWidth;info.classList.add('pop');
  history.replaceState(null,'','#t'+t.n);
}
function hideTrack(){info.hidden=true;$$('[data-track]').forEach(b=>b.classList.remove('sel'));history.replaceState(null,'',location.pathname)}
if(info){
  $$('[data-track]').forEach(b=>b.addEventListener('click',()=>{
    if(!info.hidden&&b.classList.contains('sel'))hideTrack();else showTrack(+b.dataset.track)}));
  $('#iClose').addEventListener('click',hideTrack);
  const m=location.hash.match(/^#t0([1-6])$/);
  if(m)showTrack(+m[1]-1);
}

/* HOME: 멤버를 누르면 오른쪽에 이름 */
$$('.mhit').forEach(b=>b.addEventListener('click',()=>{
  const on=!b.classList.contains('on');
  $$('.mhit').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-expanded','false')});
  if(on){b.classList.add('on');b.setAttribute('aria-expanded','true')}
}));

