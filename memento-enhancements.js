(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const catalog=[
 {code:'01',key:'organization',title:'ORGANIZATION',ko:'조직과 사람',desc:'무대를 만드는 회사와 그 안에서 일하는 사람들의 기록입니다.',quote:'한 편의 공연은 수많은 역할이 모여 완성됩니다.',items:[
  {id:'company',title:'회사 소개',lead:'MEMENTO는 공연과 기록을 통해 설명되지 않는 장면을 다루는 극장형 창작 회사입니다.',body:'기획, 제작, 공연, 기록을 하나의 흐름으로 연결합니다. 회사는 이상현상을 단순한 볼거리로 소비하지 않고, 현상의 흔적과 목격자의 진술을 작품과 아카이브로 남깁니다.\n\n이곳의 공연은 현실과 허구의 경계에서 시작되며, 관객은 무대 위 장면을 각자의 방식으로 기억하게 됩니다.',cards:[['설립 목적','사라지는 장면과 목소리를 보존하고 새로운 공연 언어로 전달합니다.'],['운영 원칙','관찰과 기록, 창작과 안전을 구분하며 자료의 출처를 남깁니다.'],['주요 활동','공연 기획 및 제작 · 배우와 창작자 운영 · 기록물 보관'] ]},
  {id:'structure',title:'조직 구조',lead:'창작부터 현장 운영까지 네 개의 주요 부서가 협업합니다.',body:'각 부서는 독립적인 업무 체계를 가지며, 프로젝트 단위로 공동 제작팀을 구성합니다.',cards:[['기획·연출팀','작품 개발, 대본, 연출, 프로듀싱'],['무대·기술팀','무대 디자인, 조명, 음향, 무대 안전'],['배우·캐스팅팀','배우 관리, 오디션, 연습 일정'],['기록·운영팀','자료 보관, 홍보, 관객 응대'] ]},
  {id:'departments',title:'부서 안내',lead:'MEMENTO의 네 부서와 담당 업무를 소개합니다.',body:'프로젝트의 성격에 따라 부서 간 인력 이동과 협업이 이루어집니다.',cards:[['CREATIVE','기획·연출 / 작품의 방향과 제작 총괄'],['STAGE','무대·기술 / 공간과 기술 운영'],['ARTIST','배우·캐스팅 / 출연진 및 연습 관리'],['ARCHIVE','기록·운영 / 문서와 현장 운영'] ]},
  {id:'people',title:'직원 및 배우 소개',lead:'무대 앞과 뒤에서 MEMENTO를 움직이는 구성원입니다.',body:'아래 인물과 직책은 세계관 구성을 위한 예시 프로필입니다. 새로운 인물은 데이터 목록에 항목을 추가하는 방식으로 확장할 수 있습니다.',cards:[['서이안','주연 배우 · 상주 출연진'],['윤해원','배우 · 프로젝트 출연'],['문해원','예술감독 · 작품 총괄'],['이도겸','제작 PD · 일정 및 제작 관리'],['한유리','무대감독 · 공연 운영'],['서주원','기록팀장 · 자료 아카이브'] ]}
 ]},
 {code:'02',key:'archive',title:'ARCHIVE',ko:'세계관 기록실',desc:'공연으로 이어진 사건, 현상, 목격과 과거의 기록을 보관합니다.',quote:'기록은 사건의 끝이 아니라, 다음 질문의 시작입니다.',items:[
  {id:'world',title:'세계관 소개',lead:'커튼 뒤편에는 공연만으로 설명할 수 없는 또 하나의 세계가 존재합니다.',body:'MEMENTO는 이상현상을 관찰하고 기록하며, 그 과정에서 수집한 장면을 공연과 전시의 형식으로 재구성합니다.\n\n공식적으로 공개되는 기록은 관객이 이해할 수 있는 범위로 편집됩니다. 모든 기록이 완전한 것은 아니며, 일부 사건은 서로 다른 진술과 상충하는 자료를 남깁니다.',cards:[['현실과 무대','공연은 현실의 일부를 재현하지만 모든 사실을 설명하지는 않습니다.'],['기록의 원칙','관찰 기록, 목격자 진술, 창작 각색을 구분합니다.'],['열람 등급','공개 자료와 내부 참고 자료는 별도로 분류됩니다.'] ]},
  {id:'incidents',title:'사건 기록',lead:'공연과 기록으로 이어진 사건의 개요를 열람합니다.',body:'사건 기록은 접수, 관찰, 분석, 종결 또는 보류 상태로 분류됩니다. 아래 항목은 세계관용 샘플이며 실제 사건이나 기관을 의미하지 않습니다.',cards:[['CASE 001 · 빈 객석','공연 종료 후에도 특정 좌석에서 박수 소리가 반복적으로 관찰된 기록.'],['CASE 002 · 유리 온실','폐쇄된 온실 내부에서 외부 날씨와 다른 계절감이 보고된 기록.'],['CASE 003 · 분실된 대사','대본에 존재하지 않는 대사가 여러 배우의 기억에 남은 기록.'] ]},
  {id:'classification',title:'이상현상 분류',lead:'현상의 특성과 관찰 방식에 따라 자료를 분류합니다.',body:'분류 체계는 조사와 보관을 위한 내부 편의 기준이며, 현상의 위험성이나 원인을 단정하지 않습니다.',cards:[['TYPE A · 공간','장소, 거리, 출입 및 공간 인식에 영향을 주는 현상'],['TYPE B · 감각','시각, 청각, 촉각 및 시간 감각과 관련된 현상'],['TYPE C · 기록','문서, 사진, 음성 등 기록 매체에 나타나는 현상'],['TYPE D · 기타','기존 분류에 포함되지 않는 현상'] ]},
  {id:'timeline',title:'과거 기록 및 연표',lead:'MEMENTO와 공연 세계의 주요 변화를 연도별로 정리합니다.',timeline:[['초기','소규모 공연 제작 모임으로 출발'],['설립','공연 제작과 기록 보관을 함께하는 조직으로 확장'],['현재','공개 공연과 사건 아카이브를 병행 운영']] }
 ]},
 {code:'03',key:'facility',title:'FACILITY',ko:'시설 안내',desc:'관객에게 공개되는 공간과 구성원만 이용하는 업무 구역을 안내합니다.',quote:'모든 문이 관객을 위한 것은 아닙니다.',items:[
  {id:'venue',title:'공연장 안내',lead:'관객과 무대가 만나는 MEMENTO의 주요 공간입니다.',body:'공연장 내부는 객석, 무대, 로비, 대기 공간으로 구성됩니다. 공연별 연출에 따라 객석 배치와 관람 동선이 달라질 수 있습니다.',cards:[['MAIN STAGE','정기 공연과 주요 제작 작품이 열리는 주무대'],['STUDIO','소규모 낭독, 리허설, 실험 공연 공간'],['LOBBY','티켓 확인 및 관객 안내 공간']]},
  {id:'research',title:'기록 연구 구역',lead:'수집된 자료를 분류하고 보존하는 내부 업무 공간입니다.',body:'기록 연구 구역은 자료 등록과 보존을 위한 공간으로 설정되어 있습니다. 세부 접근 권한과 운영 절차는 내부 규정에 따릅니다.'},
  {id:'office',title:'사무실',lead:'기획, 제작, 운영 부서가 근무하는 업무 공간입니다.',body:'부서별 업무 공간과 회의실, 자료 열람 공간으로 구성됩니다.'},
  {id:'restricted',title:'출입 제한 구역',lead:'별도 승인 없이 접근할 수 없는 구역입니다.',body:'일부 구역은 보존 자료와 업무상 제한이 필요한 공간으로 분류됩니다. 본 안내는 세계관 설정이며 실제 출입 통제 기능을 제공하지 않습니다.'}
 ]},
 {code:'04',key:'information',title:'INFORMATION',ko:'안내 및 소식',desc:'공연 관람과 회사 이용에 필요한 안내 및 공지사항을 확인합니다.',quote:'관객에게 전달되는 모든 안내도 하나의 기록입니다.',items:[
  {id:'notice',title:'공지사항',lead:'MEMENTO의 공연과 운영 관련 소식을 전합니다.',cards:[['SEASON 2027','새로운 시즌 프로그램을 준비하고 있습니다.'],['AUDITION','프로젝트별 출연진 모집 공지는 별도 게시됩니다.'],['ARCHIVE UPDATE','세계관 기록실의 공개 자료가 순차적으로 추가됩니다.']]},
  {id:'guide',title:'이용 안내',lead:'공연 관람 전 확인해 주세요.',body:'공연별 관람 시간과 연령 안내는 각 공연 상세 페이지를 기준으로 합니다. 현재 사이트에 표시된 공연 일정은 창작 세계관용 예시이며 실제 예매 일정이 아닙니다.'},
  {id:'faq',title:'자주 묻는 질문',lead:'MEMENTO와 공연에 관해 자주 묻는 질문입니다.',cards:[['공연은 실제로 진행되나요?','현재 홈페이지는 가상 기업과 세계관을 위한 프로젝트입니다.'],['직원으로 지원할 수 있나요?','직원과 배우 프로필은 창작 설정이며 실제 채용 공고가 아닙니다.'],['예약이 가능한가요?','예약 화면은 UI 시안이며 실제 좌석 예약이나 결제는 처리하지 않습니다.']]}
 ]}
];
const staffItems=[
 ['DASHBOARD','내부 메인 대시보드'],['INCIDENTS','이상현상 사건 관리'],['REPORTS','사건 처리 보고서'],['ARCHIVE','사건 아카이브'],['COMMUNITY','직원 커뮤니티'],['ANONYMOUS','익명 게시판'],['NOTICES','공지사항'],['DIRECTORY','직원 명부'],['LIBRARY','내부 자료실'],['PROFILE','개인 프로필']
];
function addStyleLink(){let l=$('link[data-memento-enhancements]')||$('link[href*="memento-enhancements.css"]');if(!l){l=document.createElement('link');l.rel='stylesheet';document.head.append(l)}l.dataset.mementoEnhancements='1';l.href='memento-enhancements.css?v=15';}
function create(tag,cls,html){const n=document.createElement(tag);if(cls)n.className=cls;if(html!==undefined)n.innerHTML=html;return n}
function shouldShowEntry(){
 const navigation=performance.getEntriesByType('navigation')[0];
 if(navigation&&navigation.type==='reload')return true;
 if(navigation&&navigation.type==='back_forward')return false;
 if(document.referrer){
  try{return new URL(document.referrer).origin!==location.origin}catch(_){}
 }
 return true;
}
function mountEntry(){
 if(document.getElementById('mementoEntry'))return;
 if(!shouldShowEntry())return;
 const criticalStyle=document.getElementById('mx-entry-critical-style')||create('style');
 criticalStyle.id='mx-entry-critical-style';
 criticalStyle.textContent='.memento-entry{position:fixed!important;inset:0!important;z-index:2147483000!important;display:grid!important;grid-template-columns:1fr 1fr!important;background:#100d0c!important;overflow:hidden!important;touch-action:none!important}.mx-stage-light{position:absolute;inset:0;z-index:0;background:radial-gradient(ellipse at 50% 55%,rgba(228,185,112,.48),rgba(160,105,49,.13) 22%,transparent 58%),#100d0c;opacity:0;transition:opacity 1.4s ease}.mx-curtain{position:absolute;z-index:2;top:-2%;bottom:-2%;width:52%;background:repeating-linear-gradient(90deg,#260b11 0 2.5%,#4c121c 3.5%,#782631 5.5%,#4b121b 8%,#260b11 10.5%,#641d28 13%,#351018 16%);box-shadow:inset 24px 0 38px rgba(0,0,0,.68),inset -25px 0 45px rgba(0,0,0,.52),0 0 38px rgba(0,0,0,.6);transition:transform .08s linear}.mx-curtain.left{left:0;transform-origin:left center}.mx-curtain.right{right:0;transform-origin:right center}.mx-entry-brand{position:absolute;z-index:3;left:50%;top:43%;transform:translate(-50%,-50%);text-align:center;color:#d2b47e;white-space:nowrap;pointer-events:none}.mx-entry-brand strong{display:block;font:500 clamp(42px,7vw,86px)/.95 Georgia,serif;letter-spacing:.19em}.mx-entry-brand span{display:block;margin-top:18px;font:9px sans-serif;letter-spacing:.34em;color:#c2a77b}.mx-entry-instruction{position:absolute;z-index:4;left:50%;bottom:8%;transform:translateX(-50%);color:#ddc89f;text-align:center;font:10px sans-serif;letter-spacing:.18em;white-space:nowrap}.mx-entry-instruction small{display:block;margin-top:8px;color:rgba(230,212,180,.72);font-size:9px}.mx-entry-status{display:block;margin-top:9px;color:#c8a76f;font-size:9px}.mx-tie{position:absolute;z-index:6;right:12.5%;top:25%;width:42px;height:47%;min-height:190px;display:flex;align-items:flex-start;justify-content:center;touch-action:none;cursor:grab;background:transparent;border:0}.mx-tie:before{content:"";position:absolute;top:0;left:50%;width:3px;height:calc(100% - 33px);transform:translateX(-50%);background:linear-gradient(90deg,#6f4b22,#f2d99e 42%,#9d743b 70%,#e7c985)}.mx-tie:after{content:"";position:absolute;top:-3px;left:50%;width:11px;height:11px;transform:translateX(-50%);border:1px solid #d9bd7e;border-radius:50%;background:#4c2e1c}.mx-tassel{position:absolute;bottom:0;left:50%;width:31px;height:43px;transform:translateX(-50%);border-radius:48%;background:radial-gradient(ellipse at 35% 22%,#f5dfa7 0 8%,#c79e58 26%,#805421 70%,#d7b46e 100%);border:1px solid #e1c17c}.memento-entry.is-opening .mx-entry-brand,.memento-entry.is-opening .mx-entry-instruction{opacity:0}.memento-entry.is-opening .mx-stage-light{opacity:1}.memento-entry.is-open .mx-curtain.left{transform:translateX(-102%) skewY(-1deg)!important;transition:transform 1.75s cubic-bezier(.72,0,.2,1)}.memento-entry.is-open .mx-curtain.right{transform:translateX(102%) skewY(1deg)!important;transition:transform 1.75s cubic-bezier(.72,0,.2,1)}.memento-entry.is-open{opacity:0;transition:opacity .8s ease 1.35s}body.mx-entry-locked{overflow:hidden!important}';
 document.head.append(criticalStyle);
 const root=create('div','memento-entry');root.id='mementoEntry';root.setAttribute('role','dialog');root.setAttribute('aria-label','MEMENTO 극장 입장');
 root.innerHTML='<div class="mx-stage-light"></div><div class="mx-curtain left"></div><div class="mx-curtain right"></div><div class="mx-entry-brand"><strong>MEMENTO</strong><span>THEATRE COMPANY · EST. IN MEMORY</span></div><div class="mx-entry-instruction">THE SHOW IS READY · PULL THE GOLDEN CORD<small>금색 끈을 아래로 당겨 입장하세요 · 클릭 또는 Enter 키로도 입장할 수 있습니다.</small><span class="mx-entry-status" aria-live="polite">입장 준비 완료 · 끈을 당겨주세요</span></div><button class="mx-tie" type="button" aria-label="금색 끈을 아래로 당겨 입장하기"><span class="mx-tassel"></span></button>';
 document.body.append(root);document.body.classList.add('mx-entry-locked');
 const tie=$('.mx-tie',root),left=$('.mx-curtain.left',root),right=$('.mx-curtain.right',root);
 let drag=false,startY=0,progress=0,done=false;
 function setProgress(p){progress=Math.max(0,Math.min(1,p));const x=progress*49;left.style.transform='translateX(-'+x+'%)';right.style.transform='translateX('+x+'%)';$('.mx-stage-light',root).style.opacity=String(progress*.95)}
 function enter(){if(done)return;done=true;drag=false;tie.classList.remove('is-dragging');root.classList.add('is-opening');setProgress(1);requestAnimationFrame(()=>root.classList.add('is-open'));setTimeout(()=>{root.remove();document.body.classList.remove('mx-entry-locked')},2500)}
 function down(e){if(done||e.button>0)return;e.preventDefault();drag=true;startY=e.clientY;tie.classList.add('is-dragging');try{tie.setPointerCapture(e.pointerId)}catch(_){}}
 function move(e){if(!drag)return;e.preventDefault();const delta=Math.max(0,e.clientY-startY);setProgress(delta/95);tie.style.transform='translateY('+Math.min(36,delta*.12)+'px)'}
 function up(){if(!drag)return;drag=false;tie.classList.remove('is-dragging');tie.style.transform='';if(progress>=.58)enter();else setProgress(0)}
 tie.addEventListener('pointerdown',down);tie.addEventListener('pointermove',move);tie.addEventListener('pointerup',up);tie.addEventListener('pointercancel',up);
 tie.addEventListener('click',enter);
 tie.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();enter()}});
 document.addEventListener('keydown',e=>{if(root.isConnected&&!done&&(e.key==='Enter'||e.key===' ')){e.preventDefault();enter()}});
 tie.disabled=false;root.classList.add('is-ready');
}
function mountArchive(){
 const backdrop=create('div','mx-archive-backdrop');backdrop.id='mementoArchive';backdrop.innerHTML='<section class="mx-archive-panel" role="dialog" aria-modal="true" aria-label="MEMENTO Archive"><button class="mx-archive-close" aria-label="메뉴 닫기">×</button><aside class="mx-archive-intro"><div class="mx-archive-kicker">MEMENTO / DIRECTORY</div><h2>Behind<br>the Curtain.</h2><p>회사와 사람, 사건과 공간에 관한 기록을 열람합니다. 각 항목을 선택하면 독립된 소개 페이지가 열립니다.</p><div class="mx-archive-quote">“기억은 무대가 끝난 뒤에도 남습니다.”</div></aside><div class="mx-archive-content"></div></section>';
 document.body.append(backdrop);
 const content=$('.mx-archive-content',backdrop);
 function showIndex(){content.innerHTML='';catalog.forEach(group=>{const col=create('section','mx-archive-column');col.innerHTML='<div class="mx-col-kicker">COLUMN '+group.code+'</div><h3>'+group.title+'</h3>';group.items.forEach(item=>{const b=create('button','mx-archive-link',item.title);b.type='button';b.addEventListener('click',()=>showDetail(group,item));col.append(b)});content.append(col)});$('.mx-archive-intro',backdrop).hidden=false;$('.mx-archive-close',backdrop).hidden=false}
 function showDetail(group,item){$('.mx-archive-intro',backdrop).hidden=true;$('.mx-archive-close',backdrop).hidden=true;content.innerHTML='';const view=create('article','mx-detail-view');view.innerHTML='<button class="mx-detail-back" type="button">← DIRECTORY</button><div class="mx-detail-kicker">'+group.title+' / '+group.code+'</div><h2>'+item.title+'</h2><p class="mx-detail-lead">'+(item.lead||'MEMENTO의 관련 기록과 안내를 열람합니다.')+'</p><hr class="mx-detail-rule"><div class="mx-detail-body">'+(item.body||'')+'</div>';if(item.cards?.length){const cards=create('div','mx-detail-cards');item.cards.forEach(c=>{const card=create('article','mx-detail-card');card.innerHTML='<small>'+c[0]+'</small><strong>'+c[0]+'</strong><p>'+c[1]+'</p>';cards.append(card)});view.append(cards)}if(item.timeline){const tl=create('div','mx-timeline');item.timeline.forEach(t=>{const row=create('div','mx-timeline-item');row.innerHTML='<strong>'+t[0]+'</strong><div>'+t[1]+'</div>';tl.append(row)});view.append(tl)}content.append(view);$('.mx-detail-back',view).addEventListener('click',showIndex)}
 showIndex();
 function close(){backdrop.classList.remove('is-open');document.body.style.overflow=''}
 const open=()=>{backdrop.classList.add('is-open');document.body.style.overflow='hidden';showIndex();$('.mx-archive-close',backdrop).focus()};
 $$('.mx-archive-close',backdrop).forEach(b=>b.addEventListener('click',close));backdrop.addEventListener('click',e=>{if(e.target===backdrop)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&backdrop.classList.contains('is-open'))close()});
 return open;
}
function mountInternal(){
 const login=create('div','mx-login-backdrop');login.id='mementoLogin';login.innerHTML='<section class="mx-login-card" role="dialog" aria-modal="true" aria-label="직원 로그인"><button class="mx-archive-close" aria-label="닫기">×</button><div class="mx-archive-kicker">MEMENTO / INTERNAL ACCESS</div><h2>Staff Login</h2><p>직원 전용 포털 접속 화면입니다. 실제 계정 인증은 보안 서버 연결 후 활성화됩니다.</p><form id="mxLoginForm"><label for="mxStaffId">EMPLOYEE ID</label><input id="mxStaffId" autocomplete="username" placeholder="사원 번호 또는 ID" required><label for="mxStaffPassword">PASSWORD</label><input id="mxStaffPassword" type="password" autocomplete="current-password" placeholder="비밀번호" aria-describedby="mxAuthNote" required><button class="mx-login-submit" type="submit">SIGN IN</button></form><div class="mx-auth-note" id="mxAuthNote">DEMO ACCESS · 테스트용 화면입니다. 임의의 ID와 비밀번호를 입력하면 직원 포털 미리보기가 열립니다. 실제 계정 인증이나 보안 기능은 제공하지 않습니다.</div></section>';
 document.body.append(login);
  const staffPassword=$('#mxStaffPassword',login);if(staffPassword){staffPassword.disabled=false;staffPassword.readOnly=false;staffPassword.removeAttribute('disabled');staffPassword.style.pointerEvents='auto';staffPassword.style.position='relative';staffPassword.style.zIndex='3'}
 const portal=create('section','mx-internal');portal.id='mementoInternal';portal.innerHTML='<header class="mx-internal-top"><button class="mx-internal-menu-toggle" type="button" aria-label="내부 메뉴 열기" aria-expanded="false">☰</button><div class="mx-internal-brand">MEMENTO <small>INTERNAL · STAFF PORTAL / PREVIEW</small></div><button class="mx-internal-logout" type="button">공식 홈페이지로 돌아가기 ↗</button></header><div class="mx-internal-overlay" aria-hidden="true"></div><div class="mx-internal-layout"><aside class="mx-internal-side" aria-label="직원 내부 메뉴"><div class="mx-side-label">INTERNAL MENU</div><div class="mx-internal-menu"></div></aside><main class="mx-internal-main"><div class="mx-internal-kicker">MEMENTO / INTERNAL OFFICE</div><div class="mx-internal-view"></div><div class="mx-internal-notice">미리보기 모드입니다. 표시되는 사건과 직원 데이터는 예시이며 서버에 저장되지 않습니다. 실제 사내 포털로 사용하려면 서버 인증과 권한 검사가 필요합니다.</div></main></div>';
 document.body.append(portal);
 const menu=$('.mx-internal-menu',portal),view=$('.mx-internal-view',portal);
 const drawerToggle=$('.mx-internal-menu-toggle',portal),drawerOverlay=$('.mx-internal-overlay',portal);
 function closeInternalMenu(){portal.classList.remove('menu-open');drawerToggle.setAttribute('aria-expanded','false');drawerToggle.setAttribute('aria-label','내부 메뉴 열기');drawerToggle.textContent='☰'}
 function openInternalMenu(){portal.classList.add('menu-open');drawerToggle.setAttribute('aria-expanded','true');drawerToggle.setAttribute('aria-label','내부 메뉴 닫기');drawerToggle.textContent='×'}
 drawerToggle.addEventListener('click',()=>portal.classList.contains('menu-open')?closeInternalMenu():openInternalMenu());
 drawerOverlay.addEventListener('click',closeInternalMenu);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeInternalMenu()});
 function show(item,index){$$('.mx-internal-nav',portal).forEach((b,i)=>b.classList.toggle('active',i===index));if(index===0){view.innerHTML='<h1>좋은 하루입니다.</h1><p class="mx-internal-muted">오늘의 내부 업무 현황을 확인합니다.</p><div class="mx-internal-stats"><div class="mx-internal-stat"><strong>03</strong><span>진행 중인 사건</span></div><div class="mx-internal-stat"><strong>12</strong><span>최근 등록 기록</span></div><div class="mx-internal-stat"><strong>04</strong><span>공지 및 전달 사항</span></div></div><h2>최근 업무 기록</h2><table class="mx-internal-table"><thead><tr><th>REFERENCE</th><th>항목</th><th>상태</th></tr></thead><tbody><tr><td>CASE-027</td><td>빈 객석 관련 추가 진술</td><td>검토 중</td></tr><tr><td>ARCH-114</td><td>유리 온실 기록 정리</td><td>보관 완료</td></tr><tr><td>PROD-008</td><td>시즌 공연 제작 회의</td><td>예정</td></tr></tbody></table>'}else{view.innerHTML='<h1>'+item[1]+'</h1><p class="mx-internal-muted">'+item[0]+' / INTERNAL WORKSPACE</p><div class="mx-internal-notice">이 메뉴는 내부 포털 화면 구성 예시입니다. 실제 자료 등록, 검색, 수정 및 공유 기능은 데이터베이스와 권한별 API를 연결한 뒤 활성화할 수 있습니다.</div><table class="mx-internal-table"><thead><tr><th>REFERENCE</th><th>항목</th><th>상태</th></tr></thead><tbody><tr><td>MEM-001</td><td>'+item[1]+' 샘플 항목</td><td>미리보기</td></tr><tr><td>MEM-002</td><td>자료 구조 및 분류 체계</td><td>준비 중</td></tr></tbody></table>'}}
 staffItems.forEach((item,i)=>{const b=create('button','mx-internal-nav',item[1]);b.type='button';b.addEventListener('click',()=>{show(item,i);closeInternalMenu()});menu.append(b)});
 function closeLogin(){login.classList.remove('is-open')}
 function openLogin(){login.classList.add('is-open');$('#mxStaffId').focus()}
 $('.mx-archive-close',login).addEventListener('click',closeLogin);
 login.addEventListener('click',e=>{if(e.target===login)closeLogin()});
 $('#mxLoginForm',login).addEventListener('submit',e=>{e.preventDefault();const id=$('#mxStaffId',login).value.trim();const password=$('#mxStaffPassword',login).value;if(!id||!password){$('#mxAuthNote',login).textContent='EMPLOYEE ID와 PASSWORD를 모두 입력해 주세요.';return}closeLogin();portal.classList.add('is-active');document.body.classList.add('mx-internal-mode');show(staffItems[0],0)});
 $('.mx-internal-logout',portal).addEventListener('click',()=>{portal.classList.remove('is-active');document.body.classList.remove('mx-internal-mode')});
 return openLogin;
}
function init(){
 if('scrollRestoration' in history) history.scrollRestoration='manual';
 if(!location.hash||location.hash==='#top'){
  window.scrollTo(0,0);
  window.addEventListener('pageshow',()=>window.scrollTo(0,0),{once:true});
 }
 addStyleLink();
 const nav=$('#mainNav');
 if(nav){$$('.employee-only-trigger',nav).forEach(button=>button.addEventListener('click',()=>{window.location.href='staff.html'}))}
 mountEntry();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.addEventListener('pageshow',()=>{if(document.body&&!document.getElementById('mementoEntry'))mountEntry()});
})();