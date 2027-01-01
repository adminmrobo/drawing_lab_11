/* 구조 먼저 그리기 연구실 09 · 헤어 캐스팅 편 — 실험 패널 모음 (외부 라이브러리 없음) */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var C={teal:'#0f8f84',orange:'#e8731a',navy:'#1e2f6e',blue:'#2458d6',green:'#13733a',red:'#c9302c',purple:'#6b4fb0',grid:'#e3e8ee',muted:'#5b6874',ink:'#16212b'};
var KFONT='"IBM Plex Sans KR","Malgun Gothic","Noto Sans KR",sans-serif';
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var P={};

/* ---------- 공용 도구 ---------- */
function el(tag,a,parent){var e=document.createElementNS(NS,tag);for(var k in a){if(a[k]!=null)e.setAttribute(k,a[k]);}if(parent)parent.appendChild(e);return e;}
function ktxt(p,x,y,s,a){a=a||{};var t=el('text',{x:x,y:y,'font-size':a.size||13,fill:a.fill||C.muted,'font-family':KFONT,'text-anchor':a.anchor||'start','font-weight':a.weight||'normal'},p);t.textContent=s;return t;}
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'실험 그림: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','실험 그림: '+noteOf(h));h.appendChild(c);return c;}
function out(h){return h.parentNode.querySelector('.readout');}
function ctl(h){return h.parentNode.querySelector('.ctrl');}
function f2(v,d){d=d==null?2:d;if(d===0)return String(Math.round(v));var m=Math.pow(10,d);var s=(Math.round(v*m)/m).toFixed(d);s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s;}
function num(v,d){return v<0?'−'+f2(-v,d):f2(v,d);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function hex(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function rgb(a){return 'rgb('+a.map(function(v){return Math.round(clamp(v,0,255));}).join(',')+')';}
function mix(c1,c2,t){var a=hex(c1),b=hex(c2);return rgb([lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]);}
function shade(c,k){var a=hex(c);return rgb([a[0]*k,a[1]*k,a[2]*k]);}
function rad(d){return d*Math.PI/180;}
function seg(h,sel,cb){var bs=ctl(h).querySelectorAll(sel);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b);});});}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function onIn(inp,f){inp.addEventListener('input',f);}
function svgPt(s,e){var m=s.getScreenCTM().inverse();var q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m);}

var M={"MODELS": ["teacher", "haru", "sia", "moa", "doctor"], "NAME": {"teacher": "작화 선생님", "haru": "하루", "sia": "시아", "moa": "모아", "doctor": "박사"}, "COSTUME": {"teacher": ["화가 마법사", "머리 위로 솟는 커다란 붓 지팡이", "top", ["남색", "#2b3a7a"]], "haru": ["별빛 기사", "커다란 둥근 방패", "big", ["하늘색", "#6fb6e8"]], "sia": ["밤하늘 마법사", "발끝까지 매끈한 긴 망토", "smooth", ["검정", "#22232b"]], "moa": ["정원 요정", "등 뒤 나비 날개 모양 큰 리본", "spike", ["연두", "#9ccc5a"]], "doctor": ["탐험가", "펄럭이는 긴 스카프와 큰 배낭", "sway", ["황토", "#c08a3e"]]}, "METHOD": {"top": "한 곳만 튀어나오게", "big": "한 부분만 크게", "spike": "바깥에 돌기 달기", "smooth": "반대로 매끈하게", "sway": "흔들리는 것 하나"}, "STEPS6": [["brief", "주문서", 5], ["body", "소체", 10], ["sil", "실루엣", 20], ["shape", "조형 정리", 30], ["color", "색", 20], ["turn", "2면도", 25]], "ORDERS": {"book": ["책의 순서", ["brief", "body", "sil", "shape", "color", "turn"]], "color_first": ["색부터", ["color", "brief", "body", "sil", "shape", "turn"]], "detail_first": ["세부부터", ["shape", "color", "brief", "body", "sil", "turn"]], "turn_late": ["뒷모습을 먼저", ["brief", "body", "turn", "sil", "shape", "color"]]}, "BRIEF": [["one", "한마디로 하면", 8], ["persona", "성격", 6], ["body", "체형", 4], ["outfit", "의상", 10], ["color", "대표색", 12]], "TEACHER_BRIEF": ["one", "persona", "outfit"], "MIN_PER_PART": 3, "AREA": {"face": 10, "fnm": 3, "hair": 22, "body": 25, "outfit": 30, "prop": 10}, "AREAN": {"face": "얼굴", "fnm": "눈코입", "hair": "머리카락", "body": "몸", "outfit": "의상", "prop": "소품"}, "LAYERS": {"1": ["한 장", [["face", "fnm", "hair", "body", "outfit", "prop"]]], "4": ["네 장(얼굴·눈코입·머리·몸)", [["face"], ["fnm"], ["hair"], ["body", "outfit", "prop"]]], "6": ["여섯 장(+의상·소품)", [["face"], ["fnm"], ["hair"], ["body"], ["outfit"], ["prop"]]]}, "SILF": ["키", "머리 위 돌출", "왼쪽 덩어리", "오른쪽 덩어리", "아래 퍼짐", "머리 모양"], "SIL_PLAIN": {"teacher": [0.95, 0.1, 0.2, 0.2, 0.3, 0.3], "haru": [0.86, 0.3, 0.2, 0.2, 0.3, 0.5], "sia": [0.88, 0.0, 0.2, 0.2, 0.3, 0.62], "moa": [0.86, 0.15, 0.22, 0.22, 0.35, 0.55], "doctor": [1.0, 0.05, 0.25, 0.25, 0.25, 0.2]}, "SIL_COST": {"teacher": [0.95, 1.0, 0.2, 0.3, 0.4, 0.3], "haru": [0.86, 0.3, 0.2, 0.9, 0.4, 0.5], "sia": [0.88, 0.0, 0.3, 0.3, 0.9, 0.62], "moa": [0.86, 0.2, 0.75, 0.75, 0.4, 0.55], "doctor": [1.0, 0.1, 0.7, 0.2, 0.3, 0.2]}, "SIL_OK": 0.35, "P_GOOD": 0.3, "AGREE": {"gray": 9, "color": 6, "shade": 5}, "CRIT": ["멀리서 읽힘", "성격이 보임", "다시 그리기 쉬움"], "WEIGHT": [0.5, 0.3, 0.2], "OPTIONS": {"A": [8, 6, 5], "B": [6, 9, 7], "C": [9, 7, 3]}, "TRAIT": {"teacher": ["차분하고 꼼꼼함", "곧은 선·각진 붓 끝", "곧은 선·각진 붓 끝"], "haru": ["밝고 씩씩함", "둥근 방패·위로 솟은 장식", "둥근 방패·위로 솟은 장식"], "sia": ["조용하고 신비로움", "뾰족한 장식 여러 개", "장식 없는 매끈한 망토"], "moa": ["다정하고 손이 많이 감", "레이스·프릴 가득", "큰 리본 하나 + 물뿌리개"], "doctor": ["호기심 많고 덜렁댐", "단정한 직선 재킷", "삐뚤게 멘 배낭·풀어진 스카프"]}, "DENS_LO": 5, "DENS_HI": 9, "PLAN3": {"teacher": [["회색", "#8a8f99"], ["남색", "#2b3a7a"], ["노랑", "#f2c230"]], "haru": [["흰색", "#f4f1ea"], ["하늘색", "#6fb6e8"], ["분홍", "#e78aa8"]], "sia": [["검정", "#22232b"], ["은색", "#c9ccd6"], ["보라", "#8a5cc7"]], "moa": [["크림", "#efe3c8"], ["연두", "#9ccc5a"], ["주황", "#f08a3c"]], "doctor": [["카키", "#7a7a5a"], ["황토", "#c08a3e"], ["빨강", "#d0413a"]]}, "LUM_GAP": 0.2, "FIX3": {"moa": [1, "풀색", "#5e8c35"], "doctor": [0, "짙은 카키", "#4f4f3a"]}, "SIA_PARTS": [["hair", "머리카락", 22, "black"], ["cape", "망토", 38, "silver"], ["dress", "원피스", 20, "silver"], ["boots", "장화", 8, "black"], ["skin", "피부", 7, "silver"], ["gem", "보석", 5, "violet"]], "HARU_FIXED_PINK": 20, "MIRROR_SHARE": 0.6, "HIDDEN": {"teacher": ["단발 뒤통수 길이", "망토 등판 물감 얼룩", "붓 지팡이 등 고정끈"], "haru": ["번 두 개의 뒷모습", "망토 등판 별 무늬", "방패 뒷면 손잡이", "허리 리본 매듭"], "sia": ["긴 머리가 덮는 범위", "망토 뒷자락 길이"], "moa": ["나비 리본 매듭 자리", "프릴 머리띠 뒤쪽", "왼쪽 리본의 뒷모습"], "doctor": ["배낭 끈과 등판", "스카프 끝이 떨어지는 쪽", "뒷머리 흰 줄 유무"]}, "POSE": {"stand": ["차렷", 3], "good": ["잘하는 것을 하는 자세", 8], "cant": ["못하는 것을 강조한 자세", 7]}, "GOOD_AT": {"teacher": "붓으로 공중에 선 긋기", "haru": "방패를 들고 앞장서기", "sia": "망토를 여미고 조용히 별 보기", "moa": "물뿌리개로 꽃에 물 주기", "doctor": "지도를 펼쳐 들고 두리번거리기"}, "FRONT_OK": 0.94, "KEEP": [["fixed", "외형 고정값", 0.4], ["sil", "실루엣 주인공 특징", 0.3], ["color", "3색 역할", 0.2], ["prop", "대표 소품", 0.1]], "CHANGE": [["line", "선 정리"], ["detail", "작은 디테일"], ["legs", "다리 차림"], ["pose", "팔·손 자세"]], "KEEP_OK": 0.8, "V2_DETAILS": 8, "ECHO_LO": 2, "ECHO_HI": 4, "ECHO": {"teacher": ["붓 끝과 같은 노란 단추", "소매 끝 물감 얼룩"], "haru": ["망토 여밈의 별 두 개(번 두 개)", "남색 테두리선(앞머리 남색 줄)", "방패 가운데 분홍 별"], "sia": ["망토 여밈의 은색 별 하나"], "moa": ["소매 끝 작은 흰 리본", "물뿌리개 손잡이의 흰 리본", "치마 끝 프릴(프릴 머리띠)"], "doctor": ["배낭 끈의 청록 나침반(청록 안경)", "스카프 끝 흰 줄(머리의 흰 줄)"]}, "LEGS": {"teacher": "물감이 튄 짙은 바지 끝단과 낮은 구두", "haru": "하늘색 별 버클이 달린 흰 부츠", "sia": "검은 타이츠와 무릎 아래 검은 부츠", "moa": "연두 리본을 맨 크림색 무릎 양말", "doctor": "빨간 끈의 등산화"}, "POSE2": {"teacher": "붓을 어깨에 걸치고 한 손은 허리에", "haru": "주먹을 들어 올린 씩씩한 손", "sia": "망토를 여민 채 팔짱", "moa": "한 손을 볼 가까이, 물뿌리개는 허리춤에", "doctor": "한 손으로 안경을 고쳐 쓰고 다른 손은 배낭 끈에"}, "POSE3": {"stand": ["차렷", 0, 3], "arms": ["몸은 정면, 팔·손만 개인 자세", 10, 7], "full": ["몸 전체를 크게 튼 자세", 45, 8]}, "DIAG": ["① 주문서 — 다섯 줄과 외형 고정값이 적혀 있나", "② 실루엣 — 검게 칠해도 알아보고, 튀는 곳이 하나인가", "③ 조형 — 장식 양과 고정값이 알맞게 남았나", "④ 색 — 70·25·5에 가깝고 흑백에서도 갈리나", "⑤ 2면도·자세 — 뒷모습이 앞과 맞고, 각도·자세가 알맞나"], "FAILAT": [0, 1, 1, 2, 2, 3, 3, 4], "RW": {"haru": {"name": "하루", "role": "형태", "cards": [["Decide the silhouette first; one feature should stand out.", "Exactly ONE dominant feature sticks out of the silhouette — her big round sky-blue shield on her right side; every other accessory stays small and inside the body outline.", "튀는 곳은 하나", "'하나가 눈에 띄게'를 '방패 하나만 튀고 나머지는 몸 윤곽 안'으로"], ["She should be recognizable as a silhouette.", "Filled solid black, the outline alone must still show who she is: the two round buns on top of the head and the round shield.", "검게 칠해도 알아보게", "'알아보게'를 '검게 칠해도 번 두 개와 방패가 보이게'로"], ["Keep ornaments few and near the main feature.", "Use about 5–9 small ornaments in total, all gathered within one hand's width of the shield; the tunic, sleeves and boots stay plain.", "장식은 주인공 곁에 알맞게", "'적게'를 '5~9개, 방패에서 손 한 뼘 안'으로"]], "fixed": ["Identity: Haru — adult in her twenties, pink hair, EXACTLY TWO round buns on top, EXACTLY ONE thick navy streak down the CENTER of the bangs, big blue eyes.", "Identity — keep exactly: adult in her twenties, pink hair, EXACTLY TWO round buns on top, EXACTLY ONE thick navy streak down the CENTER of the bangs, big blue eyes."]}, "sia": {"name": "시아", "role": "표현", "cards": [["Use three colors in a 70/25/5 balance.", "Exactly three color roles: black base about 70% of the figure (cape, dress, hair), silver secondary about 25% (lining and tiny stars), violet accent about 5% (only the eyes and one small gem at the collar).", "색은 세 가지, 70·25·5", "'70·25·5'에 어느 색이 어디인지를 붙임"], ["Base and secondary colors should differ in brightness.", "Converted to grayscale, the black base and the silver secondary must stay clearly different: dark areas near black, silver areas clearly light gray.", "흑백에서도 갈리게", "'밝기가 달라야'를 '흑백으로 바꿔도 검정과 밝은 회색으로 갈리게'로"], ["Show her personality with a pose.", "Her torso faces the viewer, turned no more than 20 degrees, so the whole costume stays readable; only her arms and hands show her personality — arms crossed while holding the cape closed.", "몸은 정면, 팔·손으로 성격", "'자세로'를 '몸통 20° 안쪽, 팔짱으로 망토를 여밈'으로"]], "fixed": ["Identity: Sia — adult in her twenties, long jet-black straight hair, NO hair accessories, gray eyes, small silver earrings.", "Identity — keep exactly: adult in her twenties, long jet-black straight hair, NO hair accessories, gray eyes, small silver earrings."]}, "moa": {"name": "모아", "role": "마감", "cards": [["Keep her identity marks.", "Her identity marks stay unchanged and clearly visible in every view: ONE white frilled headband and ONE small white ribbon over her LEFT ear (viewer's right in the front view).", "외형 고정값은 그대로", "'고정값을 지켜'를 '프릴 머리띠 하나, 왼쪽 귀 위 리본 하나'로"], ["Design the back as well.", "Draw the back view next to the front at the same scale; the knot of the butterfly-wing ribbon and the back of the frilled headband must be visible and consistent with the front.", "뒷모습까지", "'뒤도'를 '같은 크기의 뒷모습, 나비 리본 매듭과 머리띠 뒤쪽'으로"], ["Add small details that match her.", "Add 2–4 small details that echo her identity marks — small white ribbons on the cuffs and on the watering-can handle; no generic gold buttons or lace.", "디테일은 고정값의 메아리로", "'어울리는 디테일'을 '흰 리본 2~4개, 공통 금단추·레이스 금지'로"]], "fixed": ["Identity: Moa — adult in her twenties, long ash-beige hair, ONE white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes.", "Identity — keep exactly: adult in her twenties, long ash-beige hair, ONE white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes."]}}, "RW_BASE": ["Baseline: an adult in her twenties, modest outfit, no text in the image.", "Baseline — an adult woman in her twenties, about seven heads tall with adult proportions; the outfit exactly as described with nothing revealing; no text, letters, numbers or logos anywhere in the image."], "RW_LINES": ["카드 1줄", "카드 2줄", "카드 3줄", "외형 고정값", "기준선(성인·노출 없음·글자 없음)"]};
function board(el_,items){el_.innerHTML=items.map(function(it){return '<div class="'+(it[2]?'good':'bad')+'"><span>'+it[0]+'</span><b>'+it[1]+'</b></div>';}).join('');}
function say(el_,lines){el_.innerHTML=lines.map(function(l){return '<div class="line"><img src="../assets/chars/'+l[0]+'_'+l[1]+'.webp" alt="" width="48" height="48"><div class="bub"><b>'+l[2]+'</b>'+l[3]+'</div></div>';}).join('');}
function missions(el_,state,touched){el_.querySelectorAll('li').forEach(function(li,i){if(touched&&state[i])li.classList.add('done');});}
var DONE={};
var PC={ink:'#3a3f47',soft:'#9aa5b1',guide:'#e0337f',paper:'#ffffff',hot:'#e8731a',fill:'#dfe6ee'};
function pth(s,d,a){a=a||{};return el('path',{d:d,fill:a.fill||'none',stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function ln(s,x1,y1,x2,y2,a){a=a||{};return el('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function P2(x,y){return x.toFixed(1)+','+y.toFixed(1);}
function wrapT(t,n){var out=[],cur='';t.split(' ').forEach(function(w){if((cur+' '+w).trim().length>n&&cur){out.push(cur);cur=w;}else cur=(cur?cur+' ':'')+w;});if(cur)out.push(cur);var o2=[];out.forEach(function(l){while(l.length>n+2){o2.push(l.slice(0,n));l=l.slice(n);}o2.push(l);});return o2;}
function wtxt(s,x,y,t,n,lh,a){wrapT(t,n).forEach(function(l,i){ktxt(s,x,y+i*lh,l,a);});}
function pick(h,sel){return ctl(h).querySelector(sel);}
function rv(h,name){var e=pick(h,'[name='+name+']');return e?(e.type==='checkbox'?e.checked:(e.tagName==='SELECT'?e.value:+e.value)):null;}
function allIn(h,f){ctl(h).querySelectorAll('input,select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function bg(s,W,H){el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);}
function seg2(h,cb){var bs=ctl(h).querySelectorAll('button[data-v]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b.dataset.v);});});}
function verdict(ok,txt){return '<span style="color:'+(ok?C.green:C.red)+';font-weight:700">'+(ok?'✔ ':'⚠ ')+txt+'</span>';}
function frame(s,x,y,w,h,a){a=a||{};return el('rect',{x:x,y:y,width:w,height:h,fill:a.fill||PC.paper,stroke:a.stroke||PC.ink,'stroke-width':a.w||1.6,rx:a.rx||0},s);}
var CLIPN=0;
function clipTo(s,x,y,w,h){var id='cl'+(++CLIPN)+'_'+Math.floor(Math.random()*1e6);var d=el('defs',{},s);var c=el('clipPath',{id:id},d);el('rect',{x:x,y:y,width:w,height:h},c);return el('g',{'clip-path':'url(#'+id+')'},s);}
function arrow(s,x1,y1,x2,y2,a){a=a||{};var col=a.stroke||PC.ink,w=a.w||2.4,ang=Math.atan2(y2-y1,x2-x1),L=a.head||10;
  if(a.hollow){var nx=-Math.sin(ang)*w*1.6,ny=Math.cos(ang)*w*1.6;var bx=x2-Math.cos(ang)*L,by=y2-Math.sin(ang)*L;
    el('path',{d:'M'+P2(x1+nx,y1+ny)+' L'+P2(bx+nx,by+ny)+' L'+P2(bx+nx*2.6,by+ny*2.6)+' L'+P2(x2,y2)+' L'+P2(bx-nx*2.6,by-ny*2.6)+' L'+P2(bx-nx,by-ny)+' L'+P2(x1-nx,y1-ny)+'Z',fill:'#fff',stroke:col,'stroke-width':1.8,'stroke-linejoin':'round'},s);return;}
  ln(s,x1,y1,x2-Math.cos(ang)*L*0.6,y2-Math.sin(ang)*L*0.6,{stroke:col,w:w,dash:a.dash});
  el('path',{d:'M'+P2(x2,y2)+' L'+P2(x2-Math.cos(ang-0.45)*L,y2-Math.sin(ang-0.45)*L)+' L'+P2(x2-Math.cos(ang+0.45)*L,y2-Math.sin(ang+0.45)*L)+'Z',fill:col},s);}
/* ===================== 전신 인형 그리기 (11 캐릭터 디자인편) =====================
 figArt(s, cx, by, H, o): cx = 가운데, by = 발끝 y, H = 키(px)
 o = {who, heads: 두신(2~8), costume: 코스튬 입힘, mode: 'gray'|'black'|'color'|'line', pal:[바탕,보조,강조],
      deco: 장식 개수, turn: 몸 튼 각도(도), back: 뒷모습, pose: 'stand'|'good'|'cant', parts: {top,big,spike,smooth,sway} 강제 }
 연구실 인물의 외형 고정값(번 두 개, 프릴 머리띠·왼쪽 리본, 흑발, 흰 줄과 안경, 단발과 연필)을 늘 남긴다. */
var HAIRC={teacher:'#22305c',haru:'#e78aa8',sia:'#22232b',moa:'#a8743f',doctor:'#2b2e38',none:'#9aa5b1'};
function figPal(who){var p=M.PLAN3[who]||M.PLAN3.haru;return [p[0][1],p[1][1],p[2][1]];}
function figArt(s,cx,by,H,o){o=o||{};var who=o.who||'none',n=o.heads||7,mode=o.mode||'color',cos=o.costume!==false;
  var pal=o.pal||figPal(who),g=el('g',{},s);var hd=H/n,R=hd*0.5,hy=by-H+R;var tw=Math.cos(rad(o.turn||0));
  var black=mode==='black',gray=mode==='gray',line=mode==='line';
  function F(c){return black?'#15171c':gray?'#c3c8cf':line?'#ffffff':c;}
  var ink=black?'#15171c':PC.ink,lw=Math.max(1,H/180);
  var skin=F('#f6d6be'),hair=F(HAIRC[who]||HAIRC.none);
  var sh=hy+R*1.05,body=H-hd;var w=hd*(n<4?1.15:0.95)*tw;var waist=sh+body*0.42,hip=sh+body*0.5;
  var meth=cos?(M.COSTUME[who]?M.COSTUME[who][2]:null):null;var P_=o.parts||{};
  function has(k){return P_[k]!=null?P_[k]:meth===k;}
  var flip=o.back?-1:1;
  /* 뒤에 오는 것: 망토·리본·배낭 */
  if(cos&&(who==='sia'||has('smooth'))){var hem=has('smooth')?w*2.1:w*1.3;el('path',{d:'M'+P2(cx-w*0.7,sh)+' Q'+P2(cx-hem*0.9,by-H*0.2)+' '+P2(cx-hem,by-2)+' L'+P2(cx+hem,by-2)+' Q'+P2(cx+hem*0.9,by-H*0.2)+' '+P2(cx+w*0.7,sh)+'Z',fill:F(pal[0]),stroke:ink,'stroke-width':lw},g);}
  if(cos&&who==='haru')el('path',{d:'M'+P2(cx-w*0.6,sh)+' L'+P2(cx-w*1.0,hip+body*0.1)+' L'+P2(cx+w*1.0,hip+body*0.1)+' L'+P2(cx+w*0.6,sh)+'Z',fill:F(pal[1]),stroke:ink,'stroke-width':lw},g);
  if(cos&&who==='teacher')el('path',{d:'M'+P2(cx-w*0.7,sh)+' L'+P2(cx-w*1.15,by-body*0.12)+' L'+P2(cx+w*1.15,by-body*0.12)+' L'+P2(cx+w*0.7,sh)+'Z',fill:F(pal[1]),stroke:ink,'stroke-width':lw},g);
  if(cos&&has('spike')){[-1,1].forEach(function(sd){var x0=cx+sd*w*0.3,y0=sh+body*0.12;el('path',{d:'M'+P2(x0,y0)+' Q'+P2(x0+sd*w*1.6,y0-hd*1.1)+' '+P2(x0+sd*w*1.9,y0-hd*0.1)+' Q'+P2(x0+sd*w*1.4,y0+hd*0.3)+' '+P2(x0+sd*w*1.8,y0+hd*0.9)+' Q'+P2(x0+sd*w*0.9,y0+hd*0.9)+' '+P2(x0,y0+hd*0.2)+'Z',fill:F(pal[1]),stroke:ink,'stroke-width':lw},g);});}
  if(cos&&who==='doctor'){var bx=cx-flip*w*(o.back?0.1:0.95);el('rect',{x:bx-w*0.55,y:sh+body*0.02,width:w*1.1,height:body*0.42,rx:w*0.2,fill:F(pal[0]),stroke:ink,'stroke-width':lw},g);}
  /* 뒷머리 */
  if(who==='sia')el('path',{d:'M'+P2(cx-R*1.05,hy)+' Q'+P2(cx-R*1.25,hy+hd*1.6)+' '+P2(cx-R*0.8,hy+hd*1.9)+' L'+P2(cx+R*0.8,hy+hd*1.9)+' Q'+P2(cx+R*1.25,hy+hd*1.6)+' '+P2(cx+R*1.05,hy)+'Z',fill:hair,stroke:ink,'stroke-width':lw},g);
  if(who==='moa')el('path',{d:'M'+P2(cx-R*1.05,hy)+' Q'+P2(cx-R*1.3,hy+hd*1.3)+' '+P2(cx-R*0.9,hy+hd*1.6)+' L'+P2(cx+R*0.9,hy+hd*1.6)+' Q'+P2(cx+R*1.3,hy+hd*1.3)+' '+P2(cx+R*1.05,hy)+'Z',fill:hair,stroke:ink,'stroke-width':lw},g);
  if(who==='haru')el('path',{d:'M'+P2(cx-R*1.02,hy)+' Q'+P2(cx-R*1.1,hy+hd*1.0)+' '+P2(cx-R*0.8,hy+hd*1.15)+' L'+P2(cx+R*0.8,hy+hd*1.15)+' Q'+P2(cx+R*1.1,hy+hd*1.0)+' '+P2(cx+R*1.02,hy)+'Z',fill:hair,stroke:ink,'stroke-width':lw},g);
  /* 다리 */
  var legW=w*0.28,lg=o.pose==='good'?hd*0.25:0;
  [-1,1].forEach(function(sd,i){var x=cx+sd*w*0.24+(i?lg:-lg);el('path',{d:'M'+P2(cx+sd*w*0.42,hip)+' L'+P2(x-legW,by-2)+' L'+P2(x+legW,by-2)+' L'+P2(cx+sd*w*0.02,hip)+'Z',fill:F(cos&&who!=='sia'?pal[2===i?0:0]:'#5a6070'),stroke:ink,'stroke-width':lw},g);
    el('rect',{x:x-legW*1.1,y:by-hd*0.35,width:legW*2.2,height:hd*0.33,rx:legW*0.4,fill:F(cos?(who==='sia'?pal[0]:pal[1]):'#3a3f47'),stroke:ink,'stroke-width':lw},g);});
  /* 몸통 */
  var top=F(cos?(who==='moa'?pal[0]:who==='doctor'?pal[1]:who==='haru'?pal[0]:pal[0]):(who==='doctor'?'#e9edf2':'#d8dde4'));
  el('path',{d:'M'+P2(cx-w*0.62,sh)+' L'+P2(cx-w*0.5,waist)+' L'+P2(cx-w*(cos&&who!=='doctor'?0.85:0.58),hip+body*(cos?0.12:0.02))+' L'+P2(cx+w*(cos&&who!=='doctor'?0.85:0.58),hip+body*(cos?0.12:0.02))+' L'+P2(cx+w*0.5,waist)+' L'+P2(cx+w*0.62,sh)+'Z',fill:top,stroke:ink,'stroke-width':lw},g);
  if(cos&&!black&&!o.back)el('rect',{x:cx-w*0.5,y:waist-hd*0.08,width:w,height:hd*0.12,fill:F(pal[1]),stroke:ink,'stroke-width':lw*0.7},g);
  /* 장식(조형 정리) */
  var dn=o.deco==null?(cos?6:0):o.deco,rr=rng(7);
  if(!black&&!o.back)for(var i=0;i<dn;i++){var dx=cx+(rr()-0.5)*w*1.2,dy=sh+body*(0.08+rr()*0.5);el('circle',{cx:dx,cy:dy,r:Math.max(1.5,hd*0.06),fill:F(pal[2]),stroke:ink,'stroke-width':lw*0.6},g);}
  /* 팔 */
  var armL=body*0.42,up=o.pose==='good'?-1:0;
  [-1,1].forEach(function(sd){var ax=cx+sd*w*0.62,raise=(sd===1&&o.pose==='good');var ex=ax+sd*w*(raise?0.5:0.22),ey=sh+(raise?-armL*0.55:armL);
    if(o.pose==='cant'&&sd===-1){ex=ax-w*0.1;ey=sh+armL*0.95;}
    el('path',{d:'M'+P2(ax,sh+hd*0.05)+' L'+P2(ex,ey)},g);ln(g,ax,sh+hd*0.05,ex,ey,{stroke:ink,w:Math.max(3,w*0.32)});ln(g,ax,sh+hd*0.05,ex,ey,{stroke:top,w:Math.max(1.5,w*0.32-lw*2)});
    el('circle',{cx:ex,cy:ey,r:Math.max(2,w*0.14),fill:skin,stroke:ink,'stroke-width':lw},g);
    if(sd===1)g._hand=[ex,ey];});
  /* 앞에 오는 것: 방패, 붓, 스카프 */
  var hx=g._hand[0],hyy=g._hand[1];
  if(cos&&(who==='haru'||has('big'))){var rs=has('big')?w*1.0:w*0.55;el('circle',{cx:cx+flip*w*1.15,cy:waist,r:rs,fill:F(pal[1]),stroke:ink,'stroke-width':lw*1.4},g);if(!black)el('circle',{cx:cx+flip*w*1.15,cy:waist,r:rs*0.35,fill:F(pal[2]),stroke:ink,'stroke-width':lw},g);}
  if(cos&&(who==='teacher'||has('top'))){var tall=has('top')?hd*1.6:hd*0.6;ln(g,hx,hyy+hd*0.9,hx,hy-R-tall,{stroke:black?'#15171c':'#6b4a2a',w:Math.max(2,w*0.12)});el('path',{d:'M'+P2(hx-w*0.18,hy-R-tall+hd*0.35)+' Q'+P2(hx,hy-R-tall-hd*0.45)+' '+P2(hx+w*0.18,hy-R-tall+hd*0.35)+'Z',fill:F(pal[2]),stroke:ink,'stroke-width':lw},g);}
  if(cos&&(who==='doctor'||has('sway'))){var sl=has('sway')?hd*1.9:hd*0.9;el('path',{d:'M'+P2(cx-w*0.3,sh+hd*0.05)+' Q'+P2(cx+w*0.6,sh+hd*0.25)+' '+P2(cx+w*0.9+sl*0.6,sh+hd*0.1)+' Q'+P2(cx+w*0.8+sl,sh+hd*0.45)+' '+P2(cx+w*0.6+sl*0.7,sh+hd*0.55)+' Q'+P2(cx+w*0.5,sh+hd*0.45)+' '+P2(cx-w*0.3,sh+hd*0.3)+'Z',fill:F(pal[2]),stroke:ink,'stroke-width':lw},g);}
  /* 목·머리 */
  el('rect',{x:cx-R*0.25,y:hy+R*0.8,width:R*0.5,height:R*0.45,fill:skin,stroke:ink,'stroke-width':lw},g);
  el('ellipse',{cx:cx,cy:hy,rx:R*0.92*Math.max(0.7,tw),ry:R,fill:o.back?hair:skin,stroke:ink,'stroke-width':lw},g);
  /* 앞머리·고정값 */
  if(!o.back){el('path',{d:'M'+P2(cx-R*0.95,hy+R*0.05)+' Q'+P2(cx-R*0.9,hy-R*1.15)+' '+P2(cx,hy-R*1.1)+' Q'+P2(cx+R*0.9,hy-R*1.15)+' '+P2(cx+R*0.95,hy+R*0.05)+' Q'+P2(cx+R*0.4,hy-R*0.45)+' '+P2(cx,hy-R*0.3)+' Q'+P2(cx-R*0.4,hy-R*0.45)+' '+P2(cx-R*0.95,hy+R*0.05)+'Z',fill:hair,stroke:ink,'stroke-width':lw},g);
    if(!black&&!gray){[-1,1].forEach(function(sd){el('ellipse',{cx:cx+sd*R*0.35,cy:hy+R*0.15,rx:R*0.11,ry:R*0.16,fill:'#2d3440'},g);});pth(g,'M'+P2(cx-R*0.18,hy+R*0.55)+' Q'+P2(cx,hy+R*0.66)+' '+P2(cx+R*0.18,hy+R*0.55),{w:lw});}}
  if(who==='haru'){[-1,1].forEach(function(sd){el('circle',{cx:cx+sd*R*0.55,cy:hy-R*1.0,r:R*0.38,fill:hair,stroke:ink,'stroke-width':lw},g);});if(!o.back&&!black&&!gray)el('path',{d:'M'+P2(cx-R*0.06,hy-R*1.05)+' L'+P2(cx-R*0.08,hy-R*0.3)+' L'+P2(cx+R*0.08,hy-R*0.3)+' L'+P2(cx+R*0.06,hy-R*1.05)+'Z',fill:'#22305c'},g);}
  if(who==='moa'){el('path',{d:'M'+P2(cx-R*0.95,hy-R*0.45)+' Q'+P2(cx,hy-R*1.35)+' '+P2(cx+R*0.95,hy-R*0.45),fill:'none',stroke:black?'#15171c':gray?'#eef0f3':'#ffffff','stroke-width':R*0.22},g);
    var rx_=cx+R*1.0*(o.back?-1:1);el('path',{d:'M'+P2(rx_,hy-R*0.2)+' l'+P2(R*0.42,-R*0.32)+' l0,'+(R*0.64).toFixed(1)+'Z M'+P2(rx_,hy-R*0.2)+' l'+P2(-R*0.2,-R*0.42)+' l'+P2(R*0.1,R*0.55)+'Z',fill:black?'#15171c':'#ffffff',stroke:ink,'stroke-width':lw*0.8},g);}
  if(who==='doctor'){el('path',{d:'M'+P2(cx-R*0.95,hy-R*0.3)+' L'+P2(cx-R*0.7,hy-R*1.35)+' L'+P2(cx-R*0.3,hy-R*1.05)+' L'+P2(cx,hy-R*1.45)+' L'+P2(cx+R*0.35,hy-R*1.05)+' L'+P2(cx+R*0.75,hy-R*1.3)+' L'+P2(cx+R*0.95,hy-R*0.3)+'Z',fill:hair,stroke:ink,'stroke-width':lw},g);
    if(!black&&!gray&&!o.back){el('path',{d:'M'+P2(cx-R*0.05,hy-R*1.4)+' L'+P2(cx+R*0.1,hy-R*0.55)},g);ln(g,cx-R*0.02,hy-R*1.38,cx+R*0.12,hy-R*0.6,{stroke:'#ffffff',w:R*0.12});[-1,1].forEach(function(sd){el('circle',{cx:cx+sd*R*0.35,cy:hy+R*0.15,r:R*0.24,fill:'none',stroke:'#1e2f6e','stroke-width':lw*1.2},g);});}}
  if(who==='teacher'){el('path',{d:'M'+P2(cx-R*1.05,hy-R*0.2)+' L'+P2(cx-R*1.08,hy+R*0.95)+' L'+P2(cx-R*0.7,hy+R*0.95)+' L'+P2(cx-R*0.75,hy)+'Z M'+P2(cx+R*1.05,hy-R*0.2)+' L'+P2(cx+R*1.08,hy+R*0.95)+' L'+P2(cx+R*0.7,hy+R*0.95)+' L'+P2(cx+R*0.75,hy)+'Z',fill:hair,stroke:ink,'stroke-width':lw},g);
    if(!black)ln(g,cx+R*0.85,hy-R*0.45,cx+R*1.3,hy+R*0.05,{stroke:gray?'#9aa0a8':'#f2c230',w:R*0.13});}
  return g;}
/* 실루엣 특징 벡터로 단순한 그림자 인형을 그린다(2부·연습장) — v = (키, 머리 위 돌출, 왼쪽, 오른쪽, 아래 퍼짐, 머리 모양) */
function silArt(s,cx,by,H,v,col){var g=el('g',{},s);col=col||'#15171c';var hd=H/7,R=hd*0.5,h=H*v[0],top=by-h,hy=top+R;var w=hd*0.95;
  var hem=w*(0.7+v[4]*1.6);el('path',{d:'M'+P2(cx-w*0.62,hy+R*1.1)+' L'+P2(cx-hem,by)+' L'+P2(cx+hem,by)+' L'+P2(cx+w*0.62,hy+R*1.1)+'Z',fill:col},g);
  el('ellipse',{cx:cx,cy:hy,rx:R*(0.95+v[5]*0.3),ry:R*1.02,fill:col},g);if(v[5]>0.45)el('rect',{x:cx-R*(0.95+v[5]*0.3),y:hy,width:R*2*(0.95+v[5]*0.3),height:hd*(v[5]*2),rx:R*0.4,fill:col},g);
  if(v[1]>0.05){var t=hd*2.2*v[1];el('rect',{x:cx-hd*0.12,y:hy-R-t,width:hd*0.24,height:t+R,fill:col},g);if(v[1]>0.5)el('ellipse',{cx:cx,cy:hy-R-t,rx:hd*0.3,ry:hd*0.4,fill:col},g);}
  if(v[1]>0.2&&v[1]<0.45){el('circle',{cx:cx-R*0.55,cy:hy-R,r:R*0.4,fill:col},g);el('circle',{cx:cx+R*0.55,cy:hy-R,r:R*0.4,fill:col},g);}
  [[-1,v[2]],[1,v[3]]].forEach(function(q){var m=q[1];if(m>0.28)el('ellipse',{cx:cx+q[0]*(w*0.6+hd*m*0.9),cy:hy+hd*2,rx:hd*m*1.05,ry:hd*m*1.2,fill:col},g);else el('rect',{x:cx+q[0]*w*0.62-(q[0]<0?w*0.3:0),y:hy+R*1.2,width:w*0.3,height:hd*2.6,rx:w*0.15,fill:col},g);});
  return g;}
/* ===================== 실험 패널 (11 캐릭터 디자인편) — M은 model.py에서 온 값 ===================== */
function NM(k){return M.NAME[k];}
function d6(a,b){var t=0;for(var i=0;i<a.length;i++)t+=(a[i]-b[i])*(a[i]-b[i]);return Math.sqrt(t);}
function nearestO(tab,k){var b=null,bd=1e9;M.MODELS.forEach(function(o){if(o===k)return;var d=d6(tab[k],tab[o]);if(d<bd){bd=d;b=o;}});return [b,bd];}
function silTab(on){var t={};M.MODELS.forEach(function(k){t[k]=on[k]?M.SIL_COST[k]:M.SIL_PLAIN[k];});return t;}
function orderCost(seq){var rank={},cost={};M.STEPS6.forEach(function(s,i){rank[s[0]]=i;cost[s[0]]=s[2];});var done=[],tot=0,redo=0;seq.forEach(function(k){tot+=cost[k];done.forEach(function(d){if(rank[d]>rank[k])redo+=cost[d];});done.push(k);});return [tot,redo];}
function lumOf(h){h=h.replace('#','');var r=parseInt(h.substr(0,2),16)/255,g=parseInt(h.substr(2,2),16)/255,b=parseInt(h.substr(4,2),16)/255;return 0.2126*r+0.7152*g+0.0722*b;}
function grayOf(h){var v=Math.round(lumOf(h)*255);return 'rgb('+v+','+v+','+v+')';}
function dev3(b,a,c){return Math.abs(b-70)+Math.abs(a-25)+Math.abs(c-5);}
function whoSel(h){return rv(h,'who')||'haru';}
function row5(s,W,y,H,fn){M.MODELS.forEach(function(k,i){var cx=W/10+i*W/5;fn(k,cx,y,H,i);});}

/* 목차: 디자인 조종판 */
P.p0_fig=function(h){function up(){var s=svgOf(h,640,330);bg(s,640,330);var who=rv(h,'who'),mode=rv(h,'mode');
  figArt(s,170,310,280*(+rv(h,'heads'))/7,{who:who,heads:+rv(h,'heads'),costume:rv(h,'cos'),mode:mode,turn:+rv(h,'turn'),back:rv(h,'back')});
  var c=M.COSTUME[who];ktxt(s,340,60,NM(who)+' — '+c[0],{size:15,fill:C.ink,weight:700});
  wtxt(s,340,88,'작화 선생님: "'+c[1]+'이(가) 멀리서도 보여야 해요."',24,18,{size:12.5,fill:'#22305c'});
  wtxt(s,340,130,'주판봇: 실루엣 방법 = '+M.METHOD[c[2]]+', 대표색 = '+c[3][0],24,18,{size:12.5,fill:C.orange});
  var t=silTab(rv(h,'cos')?{teacher:1,haru:1,sia:1,moa:1,doctor:1}:{});var n=nearestO(t,who);
  ktxt(s,340,186,'가장 닮은 실루엣: '+NM(n[0])+' (거리 '+num(n[1],3)+')',{size:12.5,fill:C.ink});
  ktxt(s,340,210,n[1]>=M.SIL_OK?'→ 검게 칠해도 알아봄':'→ 검게 칠하면 헷갈림',{size:12.5,fill:n[1]>=M.SIL_OK?C.green:C.red,weight:700});
  out(h).innerHTML='인물·두신·보기 방식을 바꿔 보세요. <b>검정(실루엣)</b>으로 두고 코스튬을 끄고 켜면, 2부에서 배울 "검게 칠해도 누군지 보이는가"를 미리 볼 수 있습니다.';}
  allIn(h,up);up();};

/* 1-1 여섯 단계의 순서 */
P.p1_order=function(h){function up(){var k=rv(h,'ord'),seq=M.ORDERS[k][1],r=orderCost(seq);var s=svgOf(h,640,300);bg(s,640,300);
  var nm={};M.STEPS6.forEach(function(x){nm[x[0]]=x[1];});var rank={};M.STEPS6.forEach(function(x,i){rank[x[0]]=i;});
  seq.forEach(function(st,i){var x=20+i*102;var bad=seq.slice(0,i).some(function(d){return rank[d]>rank[st];});el('rect',{x:x,y:60,width:92,height:48,rx:10,fill:bad?'#fde8e6':'#e6f4f2',stroke:bad?C.red:C.teal,'stroke-width':2},s);
    ktxt(s,x+46,89,(i+1)+'. '+nm[st],{size:13,anchor:'middle',fill:C.ink,weight:700});if(i<5)arrow(s,x+92,84,x+102,84,{stroke:C.muted,w:1.6,head:6});});
  var all=[];Object.keys(M.ORDERS).forEach(function(q){all.push([M.ORDERS[q][0],orderCost(M.ORDERS[q][1])]);});
  all.forEach(function(a,i){var y=150+i*34,w=a[1][0]+a[1][1];ktxt(s,20,y+14,a[0],{size:12.5,fill:C.ink});el('rect',{x:130,y:y,width:a[1][0]*1.6,height:18,fill:C.teal,rx:4},s);if(a[1][1])el('rect',{x:130+a[1][0]*1.6,y:y,width:a[1][1]*1.6,height:18,fill:C.red,rx:4},s);ktxt(s,140+w*1.6,y+14,w+'분 (다시 하기 '+a[1][1]+'분)',{size:12,fill:C.ink});});
  out(h).innerHTML='순서: <b>'+M.ORDERS[k][0]+'</b> — 한 번씩 하는 데 110분, 되돌아가 다시 하는 데 <b>'+r[1]+'분</b>. 빨간 상자는 앞 단계를 늦게 해서 이미 끝낸 뒤 단계를 다시 해야 하는 곳입니다.';}
  allIn(h,up);up();};

/* 1-2 주문서 다섯 줄 */
P.p1_brief=function(h){function up(){var f=[];M.BRIEF.forEach(function(b){if(rv(h,'b_'+b[0]))f.push(b[0]);});var w=1;M.BRIEF.forEach(function(b){if(f.indexOf(b[0])<0)w*=b[2];});
  var s=svgOf(h,640,280);bg(s,640,280);M.BRIEF.forEach(function(b,i){var y=30+i*44,on=f.indexOf(b[0])>=0;el('rect',{x:20,y:y,width:290,height:36,rx:8,fill:on?'#e6f4f2':'#fff',stroke:on?C.teal:C.grid,'stroke-width':2},s);
    ktxt(s,34,y+23,b[1]+(on?' — 정함':' — 비어 있음 (갈래 '+b[2]+')'),{size:13,fill:on?C.teal:C.muted,weight:on?700:'normal'});});
  ktxt(s,360,80,'남은 갈래 수',{size:14,fill:C.ink,weight:700});ktxt(s,360,130,w.toLocaleString('ko-KR'),{size:40,fill:w===1?C.green:C.orange,weight:700});
  var tw=1;M.BRIEF.forEach(function(b){if(M.TEACHER_BRIEF.indexOf(b[0])<0)tw*=b[2];});ktxt(s,360,175,'선생님의 한 줄 주문서("밝고 씩씩한 별빛 기사"): '+tw+'갈래',{size:12,fill:'#22305c'});ktxt(s,360,198,'주판봇의 다섯 줄 표: 1갈래',{size:12,fill:C.orange});
  out(h).innerHTML='빈 줄마다 고를 수 있는 갈래가 곱해집니다. 다섯 줄을 모두 채우면 <b>1갈래</b>, 모두 비우면 8 × 6 × 4 × 10 × 12 = <b>23,040갈래</b>입니다. 지금은 '+w.toLocaleString('ko-KR')+'갈래.';}
  allIn(h,up);up();};

/* 1-3 꼬마 시안부터 */
P.p1_heads=function(h){function up(){var n=+rv(h,'n'),parts=2+4*n;var s=svgOf(h,640,320);bg(s,640,320);
  figArt(s,120,300,260*n/7,{who:'haru',heads:n,costume:true,mode:'gray',deco:Math.round(parts/3)});ktxt(s,120,316,n+'두신',{size:12,anchor:'middle'});
  figArt(s,250,300,260,{who:'haru',heads:7,costume:true,mode:'gray'});ktxt(s,250,316,'7두신',{size:12,anchor:'middle'});
  [2,2.5,3,5,7].forEach(function(q,i){var y=60+i*44,p=2+4*q;ktxt(s,350,y+14,q+'두신',{size:12.5,fill:C.ink});el('rect',{x:410,y:y,width:p*4.2,height:18,rx:4,fill:q===n?C.orange:C.teal},s);ktxt(s,418+p*4.2,y+14,p+'곳 · '+(p*M.MIN_PER_PART)+'분',{size:12,fill:C.ink});});
  out(h).innerHTML=n+'두신이면 정할 부위가 2 + 4 × '+n+' = <b>'+parts+'곳</b>, 한 곳에 '+M.MIN_PER_PART+'분이면 '+(parts*M.MIN_PER_PART)+'분입니다. 7두신(30곳, 90분)의 '+Math.round(parts/30*100)+'%. 꼬마 시안은 이 시리즈에서 축제 굿즈(아크릴 스탠드) 시안으로 그립니다.';}
  allIn(h,up);up();};

/* 1-4 회색 소체와 레이어 */
P.p1_layers=function(h){function up(){var L=rv(h,'L'),p=rv(h,'part'),g=M.LAYERS[L][1],red=0;g.forEach(function(gr){if(gr.indexOf(p)>=0)gr.forEach(function(x){red+=M.AREA[x];});});
  var s=svgOf(h,640,300);bg(s,640,300);var x=20;g.forEach(function(gr,i){var a=0;gr.forEach(function(q){a+=M.AREA[q];});var on=gr.indexOf(p)>=0;el('rect',{x:x,y:60,width:a*6,height:56,fill:on?'#fde8e6':'#eef2f6',stroke:on?C.red:'#c3c8cf','stroke-width':2},s);
    ktxt(s,x+a*3,92,gr.map(function(q){return M.AREAN[q];}).join('·'),{size:a>15?12:10,anchor:'middle',fill:C.ink});x+=a*6;});
  ktxt(s,20,40,'레이어 '+M.LAYERS[L][0]+' — 빨간 곳을 다시 그린다',{size:13,fill:C.ink,weight:700});
  ['1','4','6'].forEach(function(q,i){var r=0;M.LAYERS[q][1].forEach(function(gr){if(gr.indexOf(p)>=0)gr.forEach(function(x){r+=M.AREA[x];});});var y=160+i*36;ktxt(s,20,y+14,M.LAYERS[q][0],{size:12.5,fill:C.ink});el('rect',{x:210,y:y,width:r*3.6,height:18,rx:4,fill:q===L?C.orange:C.teal},s);ktxt(s,218+r*3.6,y+14,r+'%',{size:12,fill:C.ink});});
  out(h).innerHTML=M.AREAN[p]+'을(를) 바꿀 때 다시 그릴 면적은 그림의 <b>'+red+'%</b>입니다. 레이어를 나누면 바꾼 부위의 레이어만 다시 그립니다.';}
  allIn(h,up);up();};

/* 2-1 검게 칠해도 누군지 보이는가 */
P.p2_who=function(h){function up(){var on={};var cos=rv(h,'cos');M.MODELS.forEach(function(k){on[k]=cos;});var t=silTab(on);var s=svgOf(h,640,320);bg(s,640,320);var ok=0;
  row5(s,640,250,200,function(k,cx){silArt(s,cx,250,200,t[k]);var n=nearestO(t,k),g=n[1]>=M.SIL_OK;if(g)ok++;ktxt(s,cx,272,NM(k),{size:12.5,anchor:'middle',fill:C.ink,weight:700});ktxt(s,cx,292,'닮은 쪽 '+NM(n[0])+' '+num(n[1],2),{size:11,anchor:'middle',fill:g?C.green:C.red});});
  out(h).innerHTML=(cos?'축제 코스튬':'평소 옷')+'일 때 실루엣만으로 알아보는 사람 <b>'+ok+'/5</b>. 기준: 가장 닮은 다른 사람과의 거리 '+M.SIL_OK+' 이상. 거리는 실루엣 특징 여섯 개(키·머리 위 돌출·왼쪽 덩어리·오른쪽 덩어리·아래 퍼짐·머리 모양)로 잽니다.';}
  allIn(h,up);up();};

/* 2-2 튀는 곳은 하나 */
P.p2_one=function(h){function up(){var k=+rv(h,'k');var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,130,280,240,{who:'teacher',costume:true,mode:'black',parts:{top:k>=1,big:k>=2,spike:k>=3,sway:k>=4}});
  for(var i=1;i<=4;i++){var y=50+(i-1)*48,r=100/i;ktxt(s,300,y+16,'튀는 곳 '+i+'개',{size:12.5,fill:C.ink});el('rect',{x:390,y:y,width:r*2,height:22,rx:4,fill:i===k?C.orange:C.teal},s);ktxt(s,398+r*2,y+16,'하나에 '+num(r,0)+'%',{size:12,fill:C.ink});}
  out(h).innerHTML='튀는 곳이 '+k+'개면 첫눈에 남는 몫이 하나에 1 ÷ '+k+' = <b>'+num(100/k,0)+'%</b>로 나뉩니다. 주판봇은 "많을수록 남과 달라진다"고 했지만, 사람은 하나만 기억합니다.';}
  allIn(h,up);up();};

/* 2-3 다섯 가지 방법 */
P.p2_methods=function(h){function up(){var on={};M.MODELS.forEach(function(k){on[k]=rv(h,'c_'+k);});var t=silTab(on);var s=svgOf(h,640,320);bg(s,640,320);var ok=0;
  row5(s,640,250,200,function(k,cx){silArt(s,cx,250,200,t[k],on[k]?'#15171c':'#6b7280');var n=nearestO(t,k),g=n[1]>=M.SIL_OK;if(g)ok++;ktxt(s,cx,272,NM(k),{size:12.5,anchor:'middle',fill:C.ink,weight:700});ktxt(s,cx,290,M.METHOD[M.COSTUME[k][2]],{size:10.5,anchor:'middle',fill:C.muted});ktxt(s,cx,308,num(n[1],2),{size:11.5,anchor:'middle',fill:g?C.green:C.red});});
  out(h).innerHTML='코스튬을 입은 사람(검정)과 평소 옷(회색)을 섞어 보세요. 지금 알아보는 사람 <b>'+ok+'/5</b>. 한 사람만 입혀도 그 사람은 알아보지만, 나머지는 여전히 서로 헷갈립니다.';}
  allIn(h,up);up();};

/* 2-4 세 안 이상 그리기 */
P.p2_many=function(h){function up(){var n=+rv(h,'n'),p=+rv(h,'p'),q=1-Math.pow(1-p,n);var s=svgOf(h,640,300);bg(s,640,300);var rr=rng(11);
  for(var i=0;i<Math.min(n,10);i++){var v=M.SIL_COST.haru.map(function(x,j){return clamp(x+(rr()-0.5)*0.5,0,1);});v[0]=0.86;silArt(s,40+i*58,130,90,v,rr()<p?'#15171c':'#9aa0a8');}
  for(var m=1;m<=10;m++){var x=40+(m-1)*58,y=270,hh=150*(1-Math.pow(1-p,m));el('rect',{x:x-18,y:y-hh,width:36,height:hh,fill:m===n?C.orange:C.teal,rx:3},s);ktxt(s,x,y+16,m+'안',{size:11,anchor:'middle'});}
  out(h).innerHTML='한 안이 좋은 안일 확률 '+num(p,2)+'이면, '+n+'안을 그렸을 때 하나라도 좋은 안이 나올 확률은 1 − (1 − '+num(p,2)+')<sup>'+n+'</sup> = <b>'+num(q,3)+'</b>. 막대는 1안부터 10안까지입니다.';}
  allIn(h,up);up();};

/* 3-1 형태만 본다 */
P.p3_gray=function(h){function up(){var m=rv(h,'m');var s=svgOf(h,640,320);bg(s,640,320);var mode=m==='gray'?'gray':'color';
  figArt(s,150,300,270,{who:'moa',costume:true,mode:mode});if(m==='shade'){el('rect',{x:150,y:30,width:110,height:270,fill:'#2d3440',opacity:0.28},s);}
  var a=M.AGREE[m];for(var i=0;i<10;i++){el('circle',{cx:340+i*28,cy:120,r:10,fill:i<a?C.teal:'#e3e8ee'},s);}
  ktxt(s,340,90,'평가단 열 명 가운데 형태 판단이 같은 사람',{size:12.5,fill:C.ink});ktxt(s,340,160,a+'/10',{size:26,fill:C.ink,weight:700});
  out(h).innerHTML=({gray:'회색 한 가지',color:'색을 입힌 채',shade:'색과 그림자까지 넣은 채'})[m]+'로 보면 형태 판단이 같은 사람 <b>'+a+'/10</b>. 색과 그림자가 있으면 "색이 예쁘다", "그림자가 어둡다"처럼 형태 밖의 것을 함께 평가하게 됩니다.';}
  allIn(h,up);up();};

/* 3-2 두세 안을 나란히 */
P.p3_compare=function(h){function up(){var w=[rv(h,'w0'),rv(h,'w1'),rv(h,'w2')];var sum=w[0]+w[1]+w[2]||1;w=w.map(function(x){return x/sum;});var s=svgOf(h,640,320);bg(s,640,320);var best=null,bv=-1;
  ['A','B','C'].forEach(function(k,i){var v=M.OPTIONS[k],sc=v[0]*w[0]+v[1]*w[1]+v[2]*w[2];if(sc>bv){bv=sc;best=k;}var cx=90+i*170;figArt(s,cx,230,190,{who:'moa',costume:true,mode:'gray',deco:[4,8,12][i],parts:{spike:i!==1,big:i===2}});
    ktxt(s,cx,252,k+'안',{size:13,anchor:'middle',fill:C.ink,weight:700});ktxt(s,cx,272,v.join(' · '),{size:11.5,anchor:'middle'});ktxt(s,cx,294,'점수 '+num(sc,2),{size:12.5,anchor:'middle',fill:C.ink});});
  var n=+rv(h,'n');out(h).innerHTML='가중치(읽힘 '+num(w[0],2)+', 성격 '+num(w[1],2)+', 그리기 '+num(w[2],2)+')로 고른 안: <b>'+best+'안</b>. 안이 '+n+'개면 둘씩 비교하는 횟수는 '+n+' × '+(n-1)+' ÷ 2 = <b>'+(n*(n-1)/2)+'번</b>입니다.';}
  allIn(h,up);up();};

/* 3-3 성격에서 형태로 */
P.p3_trait=function(h){function up(){var k=whoSel(h),t=M.TRAIT[k],same=t[1]===t[2];var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,140,285,250,{who:k,costume:true,mode:'gray'});ktxt(s,290,60,NM(k)+' — 성격: '+t[0],{size:14,fill:C.ink,weight:700});
  ktxt(s,290,100,'주판봇의 표: '+t[1],{size:12.5,fill:C.orange});ktxt(s,290,130,'선생님이 고친 디자인: '+t[2],{size:12.5,fill:'#22305c'});
  var hit=0;M.MODELS.forEach(function(q){if(M.TRAIT[q][1]===M.TRAIT[q][2])hit++;});ktxt(s,290,180,'표가 최종 디자인과 맞은 수: '+hit+'/5',{size:13,fill:C.ink,weight:700});
  out(h).innerHTML=same?verdict(true,'이 사람은 성격 낱말 그대로 형태가 맞았습니다.'):verdict(false,'"'+t[0]+'"을(를) 낱말 그대로 옮기면 '+t[1]+'이(가) 됩니다. 선생님은 이 사람다운 쪽('+t[2]+')으로 고쳤습니다.');}
  allIn(h,up);up();};

/* 3-4 허전하면 채우고 넘치면 덜기 */
P.p3_density=function(h){function up(){var d=+rv(h,'d');var s=svgOf(h,640,300);bg(s,640,300);figArt(s,150,285,250,{who:'moa',costume:true,mode:'color',deco:d});
  var st=d<M.DENS_LO?['허전하다',C.orange]:d>M.DENS_HI?['어지럽다',C.red]:['알맞다',C.green];
  el('rect',{x:300,y:120,width:300,height:22,fill:'#eef2f6',rx:4},s);el('rect',{x:300+M.DENS_LO*15,y:120,width:(M.DENS_HI-M.DENS_LO)*15,height:22,fill:'#d7efe2',rx:4},s);el('circle',{cx:300+d*15,cy:131,r:9,fill:st[1]},s);
  ktxt(s,300,105,'장식 개수 (알맞은 범위 '+M.DENS_LO+'~'+M.DENS_HI+'개, 예시)',{size:12.5,fill:C.ink});ktxt(s,300,180,st[0],{size:22,fill:st[1],weight:700});
  out(h).innerHTML='장식 '+d+'개 → <b>'+st[0]+'</b>. 주판봇은 범위를 숫자로 정하고, 선생님은 "어디에 몰렸나"를 봅니다. 같은 개수라도 한곳에 몰리면 어지럽습니다.';}
  allIn(h,up);up();};

/* 4-1 70·25·5 */
P.p4_ratio=function(h){function up(){var b=+rv(h,'b'),a=+rv(h,'a'),c=Math.max(0,100-b-a),dv=dev3(b,a,c),k=whoSel(h),pl=M.PLAN3[k];var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,130,285,250,{who:k,costume:true,mode:'color',pal:[pl[0][1],pl[1][1],pl[2][1]]});
  var x=280;[[b,pl[0]],[a,pl[1]],[c,pl[2]]].forEach(function(q){el('rect',{x:x,y:80,width:q[0]*3.3,height:40,fill:q[1][1],stroke:'#fff'},s);if(q[0]>=8)ktxt(s,x+q[0]*1.65,105,q[0]+'%',{size:12,anchor:'middle',fill:lumOf(q[1][1])>0.5?C.ink:'#fff'});x+=q[0]*3.3;});
  ktxt(s,280,60,'바탕 '+pl[0][0]+' · 보조 '+pl[1][0]+' · 강조 '+pl[2][0],{size:13,fill:C.ink,weight:700});ktxt(s,280,160,'벗어난 정도 = |'+b+' − 70| + |'+a+' − 25| + |'+c+' − 5| = '+dv,{size:12.5,fill:C.ink});
  ktxt(s,280,190,dv<=10?'정리됨 (10 이하)':'산만함 (10 넘음)',{size:16,fill:dv<=10?C.green:C.red,weight:700});
  out(h).innerHTML='강조색은 100 − 바탕 − 보조 = <b>'+c+'%</b>. 70·25·5에서 벗어난 정도가 <b>'+dv+'</b>입니다(10 이하면 정리됨, 예시 기준).';}
  allIn(h,up);up();};

/* 4-2 주문서 색은 보조색으로 */
P.p4_role=function(h){function up(){var r=rv(h,'role');var sky='#6fb6e8';var pal=r==='base'?[sky,'#f4f1ea','#e78aa8']:r==='assort'?['#f4f1ea',sky,'#e78aa8']:['#f4f1ea','#e78aa8',sky];var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,140,285,250,{who:'haru',costume:true,mode:'color',pal:pal});var share={base:70,assort:25,accent:5}[r];
  ktxt(s,290,60,'하루의 대표색 하늘색을 '+({base:'바탕(70%)',assort:'보조(25%)',accent:'강조(5%)'})[r]+'으로',{size:13.5,fill:C.ink,weight:700});
  ktxt(s,290,100,'고정값 분홍 머리가 이미 그림의 '+M.HARU_FIXED_PINK+'%',{size:12.5,fill:C.ink});
  var note=r==='base'?'하늘색 70% + 분홍 20% → 두 색이 서로 주인공을 다툰다':r==='assort'?'흰 바탕 위에 하늘색이 또렷하고, 분홍 머리도 산다':'하늘색이 5%뿐이라 "하늘색 기사"로 기억되지 않는다';
  wtxt(s,290,140,note,26,20,{size:13,fill:r==='assort'?C.green:C.red});
  out(h).innerHTML='선생님은 "대표색은 보조로 써야 정리된다"고 감으로 말하고, 주판봇은 고정값 면적('+M.HARU_FIXED_PINK+'%)을 빼고 계산했습니다. 둘이 같은 답에 닿았습니다.';}
  allIn(h,up);up();};

/* 4-3 명암 배분 먼저 */
P.p4_lum=function(h){function up(){var k=whoSel(h),pl=M.PLAN3[k].map(function(x){return x.slice();}),fix=rv(h,'fix');if(fix&&M.FIX3[k]){var f=M.FIX3[k];pl[f[0]]=[f[1],f[2]];}
  var g=Math.abs(lumOf(pl[0][1])-lumOf(pl[1][1]));var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,110,285,240,{who:k,costume:true,mode:'color',pal:[pl[0][1],pl[1][1],pl[2][1]]});figArt(s,260,285,240,{who:k,costume:true,mode:'color',pal:[grayOf(pl[0][1]),grayOf(pl[1][1]),grayOf(pl[2][1])].map(function(x){var m=x.match(/\d+/g).map(Number);return '#'+m.map(function(v){return ('0'+v.toString(16)).slice(-2);}).join('');})});
  ktxt(s,110,298,'색',{size:11,anchor:'middle'});ktxt(s,260,298,'흑백',{size:11,anchor:'middle'});
  pl.forEach(function(q,i){var y=70+i*36;el('rect',{x:380,y:y,width:24,height:24,fill:q[1],stroke:'#999'},s);ktxt(s,412,y+17,['바탕','보조','강조'][i]+' '+q[0]+' 밝기 '+num(lumOf(q[1]),3),{size:12.5,fill:C.ink});});
  ktxt(s,380,200,'바탕–보조 밝기 차이 '+num(g,3),{size:14,fill:g>=M.LUM_GAP?C.green:C.red,weight:700});
  out(h).innerHTML=(g>=M.LUM_GAP?verdict(true,'흑백으로 바꿔도 바탕과 보조가 갈립니다.'):verdict(false,'흑백으로 바꾸면 바탕과 보조가 한 덩어리가 됩니다. 색이 달라도 밝기가 비슷하기 때문입니다.'))+' 밝기 = 0.2126 × 빨강 + 0.7152 × 초록 + 0.0722 × 파랑(0~1, 근사).';}
  allIn(h,up);up();};

/* 4-4 면적을 다시 맞춘다 */
P.p4_area=function(h){function up(){var col={black:0,silver:0,violet:0};var parts=M.SIA_PARTS.map(function(p){var c=rv(h,'s_'+p[0])||p[3];col[c]+=p[2];return [p[1],p[2],c];});
  var b=col.black,a=col.silver,c=col.violet,dv=dev3(b,a,c);var hexOf={black:'#22232b',silver:'#c9ccd6',violet:'#8a5cc7'};var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,130,285,250,{who:'sia',costume:true,mode:'color',pal:[hexOf[parts[1][2]],hexOf[parts[2][2]],'#8a5cc7']});
  var x=280;[['검정',b,'#22232b'],['은색',a,'#c9ccd6'],['보라',c,'#8a5cc7']].forEach(function(q){el('rect',{x:x,y:90,width:q[1]*3.3,height:36,fill:q[2]},s);x+=q[1]*3.3;});
  ktxt(s,280,70,'검정 '+b+'% · 은색 '+a+'% · 보라 '+c+'%',{size:13,fill:C.ink,weight:700});ktxt(s,280,160,'목표: 검정(대표색) 70 · 은색 25 · 보라 5 → 벗어난 정도 '+dv,{size:12.5,fill:C.ink});
  ktxt(s,280,190,dv<=10?'맞춤':'다시 맞추기',{size:16,fill:dv<=10?C.green:C.red,weight:700});
  out(h).innerHTML='처음 계획은 검정이 머리카락·장화뿐이라 30%였습니다. 넓은 부위(망토 38%) 하나를 검정으로 바꾸면 한 번에 맞습니다. 선생님은 "넓은 곳부터 바꾼다"를 바로 짚었습니다.';}
  allIn(h,up);up();};

/* 5-1 뒷모습은 뒤집고 고친다 */
P.p5_turn=function(h){function up(){var k=whoSel(h),st=rv(h,'st');var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,110,285,240,{who:k,costume:true,mode:'color'});ktxt(s,110,298,'앞',{size:11,anchor:'middle'});
  var g=figArt(s,260,285,240,{who:k,costume:true,mode:'color',back:st!=='flip'});if(st==='flip')g.setAttribute('transform','translate(520,0) scale(-1,1)');ktxt(s,260,298,st==='flip'?'좌우만 뒤집음':'뒷모습으로 고침',{size:11,anchor:'middle'});
  var hid=M.HIDDEN[k];ktxt(s,370,60,'뒤에서만 정할 것 — '+hid.length+'가지',{size:13.5,fill:C.ink,weight:700});hid.forEach(function(q,i){ktxt(s,370,90+i*24,(st==='fix'?'✔ ':'□ ')+q,{size:12.5,fill:st==='fix'?C.green:C.muted});});
  out(h).innerHTML='좌우를 뒤집으면 실루엣과 큰 덩어리(약 '+Math.round(M.MIRROR_SHARE*100)+'%, 예시)는 그대로 얻습니다. 나머지는 뒤에서만 보이는 것이라 따로 정해야 합니다.';}
  allIn(h,up);up();};

/* 5-2 키우면 생기는 빈 곳 */
P.p5_scale=function(h){function up(){var n=+rv(h,'n'),d=+rv(h,'d'),how=rv(h,'how');var s=svgOf(h,640,320);bg(s,640,320);var L=n-1,gap=L/d;
  figArt(s,110,300,280*2.5/7,{who:'moa',costume:true,mode:'color',heads:2.5,deco:6});ktxt(s,110,314,'2.5두신 시안 · 장식 6',{size:11,anchor:'middle'});
  figArt(s,300,300,280*n/7,{who:'moa',costume:true,mode:'color',heads:n,deco:how==='fill'?d:6});ktxt(s,300,314,n+'두신 · 장식 '+(how==='fill'?d:6),{size:11,anchor:'middle'});
  ktxt(s,420,70,'몸 길이(머리 수): 2.5두신 1.5 → '+n+'두신 '+num(L,1),{size:12.5,fill:C.ink});ktxt(s,420,96,'몸 길이 '+num(L/1.5,2)+'배',{size:13,fill:C.ink,weight:700});
  var dd=how==='fill'?d:6;ktxt(s,420,130,'장식 사이 간격(머리 단위): '+num(L/dd,2),{size:12.5,fill:C.ink});ktxt(s,420,156,L/dd<=0.4?'촘촘함 유지':'빈 곳이 생김',{size:15,fill:L/dd<=0.4?C.green:C.red,weight:700});
  out(h).innerHTML='장식 수를 그대로 두면 간격이 몸 길이만큼 벌어져 허전해집니다. 주판봇은 장식을 그대로 '+num(L/1.5,2)+'배 크게 키우려 했지만, 선생님은 바느질선·단추·무늬처럼 <b>작은 디테일을 더해</b> 채웠습니다.';}
  allIn(h,up);up();};

/* 5-3 캐릭터다운 자세 */
P.p5_pose=function(h){function up(){var k=whoSel(h),p=rv(h,'p'),q=M.POSE[p];var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,140,285,250,{who:k,costume:true,mode:'color',pose:p});ktxt(s,290,60,NM(k)+' — '+q[0],{size:14,fill:C.ink,weight:700});
  ktxt(s,290,92,'잘하는 것: '+M.GOOD_AT[k],{size:12.5,fill:C.ink});
  for(var i=0;i<10;i++)el('circle',{cx:300+i*28,cy:150,r:10,fill:i<q[1]?C.teal:'#e3e8ee'},s);ktxt(s,290,190,'성격이 읽힌다고 답한 평가단 '+q[1]+'/10 (예시)',{size:12.5,fill:C.ink});
  out(h).innerHTML='차렷 자세는 디자인은 보여도 성격은 잘 안 보입니다. 잘하는 것을 하게 하거나, 잘하는 것이 없으면 <b>못하는 것을 강조</b>합니다(박사: 배낭이 무거워 휘청이기).';}
  allIn(h,up);up();};

/* 5-4 디자인 그림은 덜 튼다 */
P.p5_angle=function(h){function up(){var t=+rv(h,'t'),f=Math.cos(rad(t));var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,140,285,250,{who:'haru',costume:true,mode:'color',turn:t});
  for(var a=0;a<=60;a+=15){var x=300+a*5,hh=140*Math.cos(rad(a));el('rect',{x:x-14,y:230-hh,width:28,height:hh,fill:a===t?C.orange:(Math.cos(rad(a))>=M.FRONT_OK?C.teal:'#c3c8cf'),rx:3},s);ktxt(s,x,248,a+'°',{size:11,anchor:'middle'});ktxt(s,x,222-hh,num(Math.cos(rad(a)),3),{size:10.5,anchor:'middle'});}
  out(h).innerHTML='몸을 '+t+'° 틀면 앞면 너비가 cos '+t+'° = <b>'+num(f,3)+'</b>배로 줄어듭니다. '+(f>=M.FRONT_OK?verdict(true,'디자인 그림으로 읽힙니다(0.94 이상, 약 20° 이하).'):verdict(false,'앞면 장식이 눌려 디자인이 잘 안 읽힙니다.'));}
  allIn(h,up);up();};

/* 9-1 런웨이 규칙 카드 보기 */
P.pr_card=function(h){function up(){var k=rv(h,'who')||'haru',st=+(rv(h,'st')||1),R=M.RW[k];var s=svgOf(h,640,330);bg(s,640,330);
  ktxt(s,20,30,R.name+' — '+R.role+' 카드 · '+st+'세트',{size:15,fill:C.ink,weight:700});
  var lines=R.cards.map(function(c){return [c[2],c[st-1],c[3]];});lines.push(['외형 고정값',R.fixed[st-1],'']);lines.push(['기준선',M.RW_BASE[st-1],'']);
  lines.forEach(function(L,i){var y=50+i*54;el('rect',{x:20,y:y,width:600,height:48,rx:8,fill:i<3?'#e6f4f2':'#f4f1ea',stroke:i<3?C.teal:'#c9b98f'},s);
    ktxt(s,32,y+19,(i+1)+'. '+L[0],{size:12.5,fill:C.ink,weight:700});wtxt(s,32,y+37,L[1].length>92?L[1].slice(0,90)+'…':L[1],92,14,{size:11,fill:'#22305c'});});
  var d=R.cards.map(function(c,i){return '<li><b>'+(i+1)+'줄</b> '+c[2]+(st===2?' — <i>고친 점: '+c[3]+'</i>':'')+'</li>';}).join('');
  out(h).innerHTML=(st===1?'1세트는 배운 말을 그대로 옮긴 카드입니다.':'2세트는 흐릿한 말을 숫자와 보이는 결과로 고친 카드입니다. 줄 수는 같습니다.')+'<ul>'+d+'</ul>';}
  allIn(h,up);up();};

/* 9-3 다섯 줄 채점 — ○2 △1 ×0, 합계가 높은 세트(같으면 2세트) */
P.pr_score=function(h){function up(){var k=rv(h,'who')||'haru',t=[0,0];var s=svgOf(h,640,230);bg(s,640,230);
  [1,2].forEach(function(st,j){for(var i=0;i<5;i++){var v=+rv(h,'s'+st+'_'+i);t[j]+=v;var x=150+i*80,y=40+j*80;el('rect',{x:x,y:y,width:70,height:44,rx:8,fill:v===2?'#e6f4f2':(v===1?'#fff4e0':'#fde8e6'),stroke:v===2?C.teal:(v===1?C.orange:C.red)},s);
      ktxt(s,x+35,y+29,v===2?'○':(v===1?'△':'×'),{size:20,anchor:'middle',fill:C.ink,weight:700});if(j===0)ktxt(s,x+35,y-8,M.RW_LINES[i].split('(')[0],{size:10.5,anchor:'middle',fill:C.muted});}
    ktxt(s,20,72+j*80,st+'세트',{size:14,fill:C.ink,weight:700});ktxt(s,560,72+j*80,t[j]+'/10',{size:18,fill:C.ink,weight:700});});
  var f=t[0]>t[1]?1:2;ktxt(s,20,215,M.RW[k].name+'의 최종: '+f+'세트',{size:15,fill:C.green,weight:700});
  out(h).innerHTML='1세트 <b>'+t[0]+'</b>점 · 2세트 <b>'+t[1]+'</b>점 → <b>'+f+'세트</b>를 최종으로 고릅니다'+(t[0]===t[1]?'(합계가 같으면 보강한 2세트).':'.')+' ×나 △를 매긴 줄이 다음에 고칠 문장입니다.';}
  allIn(h,up);up();};

/* 6-1 진단 순서 */
P.p6_diag=function(h){function up(){var i=+rv(h,'f'),at=M.FAILAT[i];var s=svgOf(h,640,300);bg(s,640,300);
  M.DIAG.forEach(function(d,k){var y=30+k*50;var st=k<at?'예':k===at?'아니오 → 여기서 멈춤':'(확인 안 함)';var col=k<at?C.green:k===at?C.red:'#c2c9d1';
    el('rect',{x:20,y:y,width:600,height:40,rx:8,fill:k===at?'#fdeceb':'#fbfcfd',stroke:col,'stroke-width':k===at?2:1},s);ktxt(s,34,y+25,d,{size:12.5,fill:k>at?'#9aa5b1':C.ink,weight:k===at?700:'normal'});ktxt(s,606,y+25,st,{size:12,anchor:'end',fill:col,weight:700});});
  out(h).innerHTML='이 사례는 <b>'+M.DIAG[at].split(' — ')[0]+'</b>에서 처음 걸립니다. 아래 실패 카드에서 그림과 고치는 문장 조각을 확인하세요.';}
  allIn(h,up);up();};

/* 9부 다음 버전 — v1/v2 인형: v2는 선을 가늘게, 메아리 디테일을 고정값 색으로, 팔·손 자세 */
function figV(s,cx,by,H,who,v2,o){o=o||{};var q={who:who,costume:true,mode:'color'};if(v2){q.deco=o.deco==null?8:o.deco;q.pose=o.pose||'good';q.turn=o.turn==null?10:o.turn;}else{q.deco=4;}
  for(var k in o)if(k!=='deco'&&k!=='pose'&&k!=='turn')q[k]=o[k];var g=figArt(s,cx,by,H,q);
  if(v2&&o.echo){var hd=H/7,rr=rng(3);for(var i=0;i<o.echo;i++){var x=cx+(rr()-0.5)*hd*1.1,y=by-H+hd*(1.6+rr()*2.6);el('path',{d:'M'+P2(x,y-hd*0.12)+' L'+P2(x+hd*0.1,y+hd*0.1)+' L'+P2(x-hd*0.1,y+hd*0.1)+'Z',fill:HAIRC[who]||'#e78aa8',stroke:'#3a3f47','stroke-width':0.8},s);}}
  return g;}
function keepScore(kept){var t=0;M.KEEP.forEach(function(k){if(kept[k[0]])t+=k[2];});return Math.round(t*1000)/1000;}
P.p9_keep=function(h){function up(){var k=whoSel(h),kept={};M.KEEP.forEach(function(q){kept[q[0]]=rv(h,'k_'+q[0]);});var sc=keepScore(kept),v2=rv(h,'v2');var s=svgOf(h,640,320);bg(s,640,320);
  figV(s,100,300,260,k,false);ktxt(s,100,316,'v1',{size:12,anchor:'middle'});
  var meth=M.COSTUME[k][2],o={};if(!kept.fixed)o.who='none';if(!kept.sil){o.parts={};o.parts[meth]=false;o.parts[meth==='top'?'big':'top']=true;}if(!kept.color)o.pal=['#8a5cc7','#3b8f6a','#f2c230'];
  var who2=kept.fixed?k:'none';figV(s,250,300,260,who2,v2,Object.assign(o,{echo:v2?2:0}));ktxt(s,250,316,v2?'v2':'v1 그대로',{size:12,anchor:'middle'});
  M.KEEP.forEach(function(q,i){var y=60+i*34;el('rect',{x:360,y:y,width:22,height:22,rx:4,fill:kept[q[0]]?C.teal:'#eef2f6'},s);ktxt(s,392,y+16,q[1]+' ('+q[2]+')',{size:12.5,fill:kept[q[0]]?C.ink:C.muted});});
  ktxt(s,360,230,'같은 캐릭터 점수 '+num(sc,2),{size:16,fill:sc>=M.KEEP_OK?C.green:C.red,weight:700});ktxt(s,360,256,sc>=M.KEEP_OK?'→ 같은 캐릭터의 다음 버전':'→ 다른 캐릭터로 읽힘',{size:13,fill:sc>=M.KEEP_OK?C.green:C.red});
  out(h).innerHTML='지킨 것의 무게를 더하면 <b>'+num(sc,2)+'</b>입니다(0.8 이상이면 같은 캐릭터, 예시 기준). 바꿀 것(선·디테일·다리 차림·팔과 손)은 점수를 깎지 않습니다.';}
  allIn(h,up);up();};
P.p9_echo=function(h){function up(){var k=whoSel(h),e=+rv(h,'e');var s=svgOf(h,640,320);bg(s,640,320);figV(s,140,305,280,k,true,{echo:e,deco:M.V2_DETAILS-e});
  var st=e<M.ECHO_LO?['따로 논다',C.orange]:e>M.ECHO_HI?['단조롭다',C.red]:['한 사람으로 묶인다',C.green];
  el('rect',{x:300,y:110,width:320,height:22,fill:'#eef2f6',rx:4},s);el('rect',{x:300+M.ECHO_LO*40,y:110,width:(M.ECHO_HI-M.ECHO_LO)*40,height:22,fill:'#d7efe2',rx:4},s);el('circle',{cx:300+e*40,cy:121,r:9,fill:st[1]},s);
  ktxt(s,300,95,'새 디테일 8개 가운데 메아리 '+e+'개 (알맞은 범위 '+M.ECHO_LO+'~'+M.ECHO_HI+', 예시)',{size:12.5,fill:C.ink});ktxt(s,300,170,st[0],{size:20,fill:st[1],weight:700});
  ktxt(s,300,210,NM(k)+'의 v2 메아리 '+M.ECHO[k].length+'개:',{size:12.5,fill:C.ink,weight:700});M.ECHO[k].forEach(function(q,i){ktxt(s,300,234+i*20,'· '+q,{size:12,fill:C.ink});});
  out(h).innerHTML='세모 표시가 고정값의 색을 되풀이한 메아리 디테일입니다. '+(k==='sia'?'시아는 실루엣 방법이 "반대로 매끈하게"라 일부러 하나만 둡니다.':'메아리가 고정값과 이어져, 디테일이 늘어도 한 사람으로 묶여 보입니다.');}
  allIn(h,up);up();};
P.p9_pose=function(h){function up(){var k=whoSel(h),p=rv(h,'p'),q=M.POSE3[p],f=Math.cos(rad(q[1]));var s=svgOf(h,640,320);bg(s,640,320);
  figV(s,140,305,280,k,true,{echo:2,pose:p==='stand'?'stand':'good',turn:q[1]});ktxt(s,290,60,NM(k)+' — '+q[0],{size:14,fill:C.ink,weight:700});
  if(p!=='stand')wtxt(s,290,88,'팔·손: '+M.POSE2[k],26,18,{size:12.5,fill:C.ink});
  for(var i=0;i<10;i++)el('circle',{cx:300+i*28,cy:150,r:10,fill:i<q[2]?C.teal:'#e3e8ee'},s);ktxt(s,290,188,'성격 읽힘 '+q[2]+'/10 (예시)',{size:12.5,fill:C.ink});
  ktxt(s,290,226,'앞면 너비 cos '+q[1]+'° = '+num(f,3),{size:14,fill:f>=M.FRONT_OK?C.green:C.red,weight:700});
  out(h).innerHTML=(f>=M.FRONT_OK&&q[2]>=7?verdict(true,'디자인도 보이고 성격도 보입니다.'):f<M.FRONT_OK?verdict(false,'성격은 보이지만 앞면이 눌려 디자인 그림으로는 쓰기 어렵습니다.'):verdict(false,'디자인은 보이지만 성격이 잘 안 보입니다.'));}
  allIn(h,up);up();};
P.p9_diff=function(h){function up(){var k=whoSel(h),bad=rv(h,'bad'),n=0;M.CHANGE.forEach(function(c){if(rv(h,'c_'+c[0]))n++;});var s=svgOf(h,640,330);bg(s,640,330);
  ktxt(s,14,24,'v1',{size:12,fill:C.muted,weight:700});ktxt(s,14,184,'v2',{size:12,fill:C.ink,weight:700});
  M.MODELS.forEach(function(w,i){var cx=80+i*120;figV(s,cx,150,130,w,false);var o={echo:2};if(w===k){o.deco=n>=2?8:4;if(bad){var m=M.COSTUME[w][2];o.parts={};o.parts[m]=false;o.parts[m==='top'?'big':'top']=true;}}
    figV(s,cx,312,140,w,w!==k||n>0,o);ktxt(s,cx,326,NM(w),{size:11,anchor:'middle',fill:w===k?C.orange:C.muted,weight:w===k?700:'normal'});});
  var sc=bad?0.7:1.0;out(h).innerHTML='<b>'+NM(k)+'</b> — 바꾼 곳 <b>'+n+'/4</b>, 지킨 점수 <b>'+num(sc,1)+'</b>. '+(bad?verdict(false,'실루엣 주인공 특징까지 바꿔 두 줄 비교에서 혼자 다른 캐릭터처럼 보입니다.'):n===4?verdict(true,'다른 네 명과 같은 크기만큼 다듬어졌습니다.'):'다른 네 명은 네 가지를 모두 다듬었습니다. 나머지도 체크해 보세요.');}
  allIn(h,up);up();};
/* ===================== 실전 연습장 (11 캐릭터 디자인편) ===================== */
function practice(){var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'brief');
  briefDesk();silDesk();colDesk();turnDesk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function sv(S,cls,W,H,label){var s=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':label});var g=S.querySelector(cls);g.innerHTML='';g.appendChild(s);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);return s;}
function qv(S,n){var e=S.querySelector('[name='+n+']');return e.type==='checkbox'?e.checked:(e.tagName==='SELECT'?e.value:+e.value);}
function envChange(e){return e&&e.target&&e.target.closest&&e.target.closest('.ctl-env');}

/* 주문서 공방 */
function briefDesk(){var S=document.getElementById('brief');if(!S)return;var touched=false,hit={},roleOk=false;
  function upd(e){if(e&&!envChange(e))touched=true;var k=qv(S,'who'),w=1,f=0;M.BRIEF.forEach(function(b){if(qv(S,'f_'+b[0]))f++;else w*=b[2];});var role=qv(S,'role');
    var ok=w===1;if(ok&&touched)hit[k]=1;if(role==='assort'&&touched)roleOk=true;
    board(S.querySelector('.board'),[['채운 줄 '+f+'/5 · 남은 갈래 '+w.toLocaleString('ko-KR'),ok?'1갈래':'아직',ok],['대표색('+M.COSTUME[k][3][0]+')의 자리',role==='assort'?'보조색 25%':'다시 보기',role==='assort']]);
    var s=sv(S,'.g1',430,320,'주문서');var lines=[['한마디로 하면',M.COSTUME[k][0]],['성격',M.TRAIT[k][0]],['체형','성인 약 7두신'],['의상',M.COSTUME[k][1]],['대표색',M.COSTUME[k][3][0]]];
    lines.forEach(function(l,i){var on=qv(S,'f_'+M.BRIEF[i][0]);el('rect',{x:20,y:20+i*56,width:390,height:46,rx:8,fill:on?'#e6f4f2':'#fff',stroke:on?C.teal:C.grid,'stroke-width':2},s);ktxt(s,34,40+i*56,l[0],{size:12,fill:C.muted});ktxt(s,34,58+i*56,on?l[1]:'(비어 있음)',{size:13.5,fill:on?C.ink:C.muted,weight:on?700:'normal'});});
    var s2=sv(S,'.g2',430,320,'시안');figArt(s2,215,300,270,{who:k,costume:f>=4,mode:f>=5?'color':'gray'});
    say(S.querySelector('.talk'),[ok?['teacher','e01','작화 선생님',NM(k)+'의 주문서가 다섯 줄 다 찼어요. 이제 실루엣으로 넘어가요.']:['jupanbot','e16','주판봇','빈 줄이 남았어요. 지금 '+w.toLocaleString('ko-KR')+'갈래 가운데서 매번 다르게 그려질 거예요.']]);
    missions(S.querySelector('.missions'),[Object.keys(hit).length>=1,roleOk,Object.keys(hit).length>=5],touched);}
  wire(S,upd);upd();}

/* 실루엣 판독대 */
function silDesk(){var S=document.getElementById('sil');if(!S)return;var touched=false,hit={},one=false;
  function upd(e){if(e&&!envChange(e))touched=true;var k=qv(S,'who');var t={};M.MODELS.forEach(function(o){t[o]=M.SIL_COST[o];});var v=M.SIL_PLAIN[k].slice();v[1]=qv(S,'top');v[2]=qv(S,'L');v[3]=qv(S,'R');v[4]=qv(S,'hem');t[k]=v;
    var n=nearestO(t,k),sym=v[2]>=0.6&&v[3]>=0.6&&Math.abs(v[2]-v[3])<=0.15,pro=(v[1]>=0.6?1:0)+(v[4]>=0.6?1:0)+(sym?1:(v[2]>=0.6?1:0)+(v[3]>=0.6?1:0));var a=n[1]>=M.SIL_OK,b=pro===1;if(a&&b&&touched)hit[k]=1;if(b&&touched)one=true;
    board(S.querySelector('.board'),[['가장 닮은 사람 '+NM(n[0])+'과의 거리 '+num(n[1],3),a?'알아봄':M.SIL_OK+' 이상으로',a],['튀는 곳(0.6 이상, 좌우 대칭은 하나로) '+pro+'개',b?'하나':'하나만',b]]);
    var s=sv(S,'.g1',430,320,'내 실루엣');silArt(s,215,290,250,v);ktxt(s,215,312,NM(k)+'의 실루엣',{size:12,anchor:'middle'});
    var s2=sv(S,'.g2',430,320,'다른 사람들');var others=M.MODELS.filter(function(o){return o!==k;});others.forEach(function(o,i){silArt(s2,60+i*103,260,190,t[o],o===n[0]?'#c9302c':'#6b7280');ktxt(s2,60+i*103,284,NM(o),{size:11.5,anchor:'middle',fill:o===n[0]?C.red:C.muted});});
    say(S.querySelector('.talk'),[a&&b?['fruitfly','e09','초파리','검게 칠해도 '+NM(k)+'(이)야. 튀는 곳도 하나뿐이라 기억에 남아.']:['teacher','e01','작화 선생님',pro>1?'튀는 곳이 많아요. 하나만 남기고 줄여 보세요.':'아직 '+NM(n[0])+'과(와) 비슷해요. 한 곳을 크게 키워 보세요.']]);
    missions(S.querySelector('.missions'),[Object.keys(hit).length>=1,one,Object.keys(hit).length>=5],touched);}
  wire(S,upd);upd();}

/* 3색 저울 */
function colDesk(){var S=document.getElementById('col');if(!S)return;var touched=false,hit={},r1=false;
  function upd(e){if(e&&!envChange(e))touched=true;var k=qv(S,'who'),pl=M.PLAN3[k].map(function(x){return x.slice();});if(qv(S,'fix')&&M.FIX3[k]){var f=M.FIX3[k];pl[f[0]]=[f[1],f[2]];}
    var b=qv(S,'b'),a=qv(S,'a'),c=Math.max(0,100-b-a),dv=dev3(b,a,c),g=Math.abs(lumOf(pl[0][1])-lumOf(pl[1][1]));var o1=dv<=10&&b+a<=100,o2=g>=M.LUM_GAP;if(o1&&touched)r1=true;if(o1&&o2&&touched)hit[k]=1;
    board(S.querySelector('.board'),[['비율 '+b+' · '+a+' · '+c+' → 벗어난 정도 '+dv,o1?'정리됨':'10 이하로',o1],['바탕–보조 밝기 차이 '+num(g,3),o2?'흑백에서도 갈림':'0.2 이상으로',o2]]);
    var s=sv(S,'.g1',430,320,'색');figArt(s,215,300,280,{who:k,costume:true,mode:'color',pal:[pl[0][1],pl[1][1],pl[2][1]]});
    var s2=sv(S,'.g2',430,320,'흑백');var gh=function(x){var v=Math.round(lumOf(x)*255).toString(16);v=('0'+v).slice(-2);return '#'+v+v+v;};figArt(s2,215,300,280,{who:k,costume:true,mode:'color',pal:[gh(pl[0][1]),gh(pl[1][1]),gh(pl[2][1])]});
    say(S.querySelector('.talk'),[o1&&o2?['teacher','e01','작화 선생님','색을 빼도 덩어리가 갈려요. 이 계획으로 칠해요.']:['jupanbot','e16','주판봇',!o2?'흑백으로 보면 바탕과 보조가 붙어요. "고친 색"을 켜 보세요.':'비율을 70 · 25 · 5에 가깝게 맞춰 보세요.']]);
    missions(S.querySelector('.missions'),[r1,Object.keys(hit).length>=1,Object.keys(hit).length>=5],touched);}
  wire(S,upd);upd();}

/* 2면도 작업대 */
function turnDesk(){var S=document.getElementById('turn');if(!S)return;var touched=false,hit={},ang=false,last=null;
  function upd(e){if(e&&!envChange(e))touched=true;var k=qv(S,'who');if(k!==last){last=k;var hid=M.HIDDEN[k];for(var i=0;i<4;i++){var lb=S.querySelector('.hid'+i);lb.style.display=i<hid.length?'':'none';lb.querySelector('span').textContent=hid[i]||'';var cb=lb.querySelector('input');if(i>=hid.length)cb.checked=false;}}
    var t=qv(S,'t'),f=Math.cos(rad(t)),hid=M.HIDDEN[k],dn=0;for(var j=0;j<hid.length;j++)if(qv(S,'h'+j))dn++;var o1=f>=M.FRONT_OK,o2=dn===hid.length;if(o1&&touched)ang=true;if(o1&&o2&&touched)hit[k]=1;
    board(S.querySelector('.board'),[['앞면 너비 cos '+t+'° = '+num(f,3),o1?'읽힘':'0.94 이상으로',o1],['뒤에서만 정할 것 '+dn+'/'+hid.length,o2?'모두 정함':'아직',o2]]);
    var s=sv(S,'.g1',430,320,'앞모습');figArt(s,215,300,280,{who:k,costume:true,mode:'color',turn:t});
    var s2=sv(S,'.g2',430,320,'뒷모습');figArt(s2,215,300,280,{who:k,costume:true,mode:o2?'color':'gray',back:true});
    say(S.querySelector('.talk'),[o1&&o2?['doctor','e08','박사','앞뒤 디자인이 다 정해졌습니다. 이제 어떤 각도로 그려도 막히지 않겠어요.']:['teacher','e01','작화 선생님',!o1?'디자인 그림에서는 몸을 덜 틀어요. 20° 안쪽으로.':'뒤에서만 보이는 것을 하나씩 정해 보세요.']]);
    missions(S.querySelector('.missions'),[ang,Object.keys(hit).length>=1,Object.keys(hit).length>=5],touched);}
  wire(S,upd);upd();}
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='개념 찾기 (예: 거리, 평균, 보간)';inp.setAttribute('aria-label','지식 색인 검색');
  var TY={Concept:'개념',Method:'방법',Analogy:'비유',Application:'쓰임',OpenQuestion:'열린 질문'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">이웃: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">설명 보러 가기 →</a></div>';}).join('');}
  inp.addEventListener('input',render);render();var ex=document.getElementById('export-mount');if(!ex)return;
  ex.innerHTML='<div class="exp-btns"><button class="btn" data-x="json">kg.json</button><button class="btn" data-x="ld">JSON-LD</button><button class="btn" data-x="ttl">Turtle (Protégé)</button><button class="btn" data-x="csv">CSV (Neo4j·Gephi)</button><button class="btn" data-x="bib">BibTeX</button><button class="btn" data-x="ris">RIS</button></div>';
  function dl(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
  var base=K.page;var refs=JSON.parse((document.getElementById('refs-csl')||{textContent:'[]'}).textContent);
  ex.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var x=b.getAttribute('data-x');
    if(x==='json')dl(base+'.kg.json',JSON.stringify(K,null,2),'application/json');
    if(x==='ld')dl(base+'.jsonld',document.getElementById('kg-ld').textContent,'application/ld+json');
    if(x==='ttl'){var t='@prefix lab: <urn:lab:> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n\n';K.nodes.forEach(function(n){t+='<urn:'+n.id+'> a lab:'+n.type+' ;\n  skos:prefLabel "'+n.label.ko+'"@ko , "'+n.label.en+'"@en ;\n  rdfs:comment "'+n.definition.ko.replace(/"/g,'\\"')+'"@ko .\n\n';});K.edges.forEach(function(e){t+='<urn:'+e.s+'> lab:'+e.p+' <urn:'+e.o+'> .\n';});dl(base+'.ttl',t,'text/turtle');}
    if(x==='csv'){var c='id,type,label_ko,label_en,anchor\n'+K.nodes.map(function(n){return [n.id,n.type,n.label.ko,n.label.en,n.page+n.anchor].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');c+='\n\nsource,relation,target\n'+K.edges.map(function(e){return [e.s,e.p,e.o].join(',');}).join('\n');dl(base+'.csv',c,'text/csv');}
    if(x==='bib')dl(base+'.bib',refs.map(function(r){return '@misc{'+r.id+',\n  title = {'+r.title+'},\n  author = {'+r.author+'},\n  note = {'+(r.note||'')+'},\n  year = {'+r.year+'}\n}';}).join('\n\n'));
    if(x==='ris')dl(base+'.ris',refs.map(function(r){return 'TY  - GEN\nTI  - '+r.title+'\nAU  - '+r.author+'\nPY  - '+r.year+'\nN1  - '+(r.note||'')+'\nER  - ';}).join('\n'));});});}

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='실험을 불러오지 못했습니다.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
