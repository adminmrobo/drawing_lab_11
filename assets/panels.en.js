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
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Test drawing: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','Test drawing: '+noteOf(h));h.appendChild(c);return c;}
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

var M={"MODELS": ["teacher", "haru", "sia", "moa", "doctor"], "NAME": {"teacher": "Drawing Teacher", "haru": "Haru", "sia": "Sia", "moa": "Moa", "doctor": "Doctor"}, "COSTUME": {"teacher": ["Painter wizard", "Big brush staff rising above the head", "top", ["Navy", "#2b3a7a"]], "haru": ["Starlight knight", "Large round shield", "big", ["Sky blue", "#6fb6e8"]], "sia": ["Night-sky wizard", "Sleek long cape down to the toes", "smooth", ["Black", "#22232b"]], "moa": ["Garden fairy", "Large butterfly-wing ribbon on the back", "spike", ["Yellow-green", "#9ccc5a"]], "doctor": ["Explorer", "Long fluttering scarf and a large backpack", "sway", ["Ochre", "#c08a3e"]]}, "METHOD": {"top": "Make only one spot stick out", "big": "Make only one part large", "spike": "Add bumps on the outside", "smooth": "Keep the opposite side smooth", "sway": "One swaying element"}, "STEPS6": [["brief", "Order sheet", 5], ["body", "Base body", 10], ["sil", "Silhouette", 20], ["shape", "Shape cleanup", 30], ["color", "Color", 20], ["turn", "Two-view drawing", 25]], "ORDERS": {"book": ["Book order", ["brief", "body", "sil", "shape", "color", "turn"]], "color_first": ["Color first", ["color", "brief", "body", "sil", "shape", "turn"]], "detail_first": ["Details first", ["shape", "color", "brief", "body", "sil", "turn"]], "turn_late": ["Back view first", ["brief", "body", "turn", "sil", "shape", "color"]]}, "BRIEF": [["one", "In a word", 8], ["persona", "Personality", 6], ["body", "Build", 4], ["outfit", "Outfit", 10], ["color", "Signature color", 12]], "TEACHER_BRIEF": ["one", "persona", "outfit"], "MIN_PER_PART": 3, "AREA": {"face": 10, "fnm": 3, "hair": 22, "body": 25, "outfit": 30, "prop": 10}, "AREAN": {"face": "Face", "fnm": "Eyes, nose, mouth", "hair": "Hair", "body": "Body", "outfit": "Outfit", "prop": "Props"}, "LAYERS": {"1": ["One sheet", [["face", "fnm", "hair", "body", "outfit", "prop"]]], "4": ["Four sheets (face, eyes/nose/mouth, hair, body)", [["face"], ["fnm"], ["hair"], ["body", "outfit", "prop"]]], "6": ["Six sheets (+outfit, props)", [["face"], ["fnm"], ["hair"], ["body"], ["outfit"], ["prop"]]]}, "SILF": ["Height", "Protrusion above the head", "Left mass", "Right mass", "Spread at the bottom", "Hair shape"], "SIL_PLAIN": {"teacher": [0.95, 0.1, 0.2, 0.2, 0.3, 0.3], "haru": [0.86, 0.3, 0.2, 0.2, 0.3, 0.5], "sia": [0.88, 0.0, 0.2, 0.2, 0.3, 0.62], "moa": [0.86, 0.15, 0.22, 0.22, 0.35, 0.55], "doctor": [1.0, 0.05, 0.25, 0.25, 0.25, 0.2]}, "SIL_COST": {"teacher": [0.95, 1.0, 0.2, 0.3, 0.4, 0.3], "haru": [0.86, 0.3, 0.2, 0.9, 0.4, 0.5], "sia": [0.88, 0.0, 0.3, 0.3, 0.9, 0.62], "moa": [0.86, 0.2, 0.75, 0.75, 0.4, 0.55], "doctor": [1.0, 0.1, 0.7, 0.2, 0.3, 0.2]}, "SIL_OK": 0.35, "P_GOOD": 0.3, "AGREE": {"gray": 9, "color": 6, "shade": 5}, "CRIT": ["Readable from afar", "Personality shows", "Easy to redraw"], "WEIGHT": [0.5, 0.3, 0.2], "OPTIONS": {"A": [8, 6, 5], "B": [6, 9, 7], "C": [9, 7, 3]}, "TRAIT": {"teacher": ["Calm and meticulous", "Straight lines and angular brush tip", "Straight lines and angular brush tip"], "haru": ["Bright and spirited", "Round shield and upward-rising decoration", "Round shield and upward-rising decoration"], "sia": ["Quiet and mysterious", "Several pointed decorations", "Smooth cape with no decoration"], "moa": ["Gentle, with lots of handwork", "Full of lace and frills", "One big ribbon + watering can"], "doctor": ["Curious and a bit clumsy", "Neat straight-cut jacket", "Crooked backpack, loose scarf"]}, "DENS_LO": 5, "DENS_HI": 9, "PLAN3": {"teacher": [["Gray", "#8a8f99"], ["Navy", "#2b3a7a"], ["Yellow", "#f2c230"]], "haru": [["White", "#f4f1ea"], ["Sky blue", "#6fb6e8"], ["Pink", "#e78aa8"]], "sia": [["Black", "#22232b"], ["Silver", "#c9ccd6"], ["Purple", "#8a5cc7"]], "moa": [["Cream", "#efe3c8"], ["Yellow-green", "#9ccc5a"], ["Orange", "#f08a3c"]], "doctor": [["Khaki", "#7a7a5a"], ["Ochre", "#c08a3e"], ["Red", "#d0413a"]]}, "LUM_GAP": 0.2, "FIX3": {"moa": [1, "Grass green", "#5e8c35"], "doctor": [0, "Dark khaki", "#4f4f3a"]}, "SIA_PARTS": [["hair", "Hair", 22, "black"], ["cape", "Cape", 38, "silver"], ["dress", "Dress", 20, "silver"], ["boots", "Rain boots", 8, "black"], ["skin", "Skin", 7, "silver"], ["gem", "Gem", 5, "violet"]], "HARU_FIXED_PINK": 20, "MIRROR_SHARE": 0.6, "HIDDEN": {"teacher": ["Bob length at the back of the head", "Paint splatter on the cape back", "Brush-staff strap on the back"], "haru": ["Back view of the two buns", "Star pattern on the cape back", "Shield back handle", "Waist ribbon knot"], "sia": ["Coverage of the long hair", "Cape hem length at the back"], "moa": ["Position of the butterfly ribbon knot", "Back of the frilled headband", "Back of the left ribbon"], "doctor": ["Backpack straps and back panel", "Side where the scarf end drops", "Whether there is a white streak at the back of the hair"]}, "POSE": {"stand": ["Attention stance", 3], "good": ["Pose doing what she’s good at", 8], "cant": ["Pose emphasizing what she’s bad at", 7]}, "GOOD_AT": {"teacher": "Drawing lines in the air with the brush", "haru": "Leading the way, shield raised", "sia": "Gathering the cape and quietly watching the stars", "moa": "Watering flowers with a watering can", "doctor": "Holding out a map and looking around"}, "FRONT_OK": 0.94, "KEEP": [["fixed", "Fixed appearance values", 0.4], ["sil", "Protagonist silhouette trait", 0.3], ["color", "Roles of three colors", 0.2], ["prop", "Signature prop", 0.1]], "CHANGE": [["line", "Line cleanup"], ["detail", "Small details"], ["legs", "Leg outfit"], ["pose", "Arm and hand pose"]], "KEEP_OK": 0.8, "V2_DETAILS": 8, "ECHO_LO": 2, "ECHO_HI": 4, "ECHO": {"teacher": ["Yellow buttons matching the brush tip", "Paint stain at the sleeve cuff"], "haru": ["Two star clasps on the cape (matching the two buns)", "Navy outline (navy streak in the bangs)", "Pink star in the center of the shield"], "sia": ["One silver star clasp on the cape"], "moa": ["Small white ribbon at the sleeve cuff", "White ribbon on the watering can handle", "Frill at the skirt hem (like the frilled headband)"], "doctor": ["Teal compass on the backpack strap (teal glasses)", "White stripe on the scarf end (white streak in the hair)"]}, "LEGS": {"teacher": "Dark trousers with paint splatter at the hem and low shoes", "haru": "White boots with a sky-blue star buckle", "sia": "Black tights and black boots below the knee", "moa": "Cream knee socks tied with a yellow-green ribbon", "doctor": "Hiking boots with red laces"}, "POSE2": {"teacher": "Brush over the shoulder, one hand on the waist", "haru": "Spirited hand with fist raised", "sia": "Arms folded with the cape gathered", "moa": "One hand near the cheek, watering can at the waist", "doctor": "Adjusting glasses with one hand, other hand on a backpack strap"}, "POSE3": {"stand": ["Attention stance", 0, 3], "arms": ["Body facing front, only arms and hands posed individually", 10, 7], "full": ["Pose with the whole body turned sharply", 45, 8]}, "DIAG": ["① Spell sheet — five lines and fixed appearance values written down?", "② Silhouette — recognizable even when filled black, with only one standout spot?", "③ Shape — decoration amount and fixed values kept in balance?", "④ Color — close to 70·25·5 and distinguishable in black and white?", "⑤ Two-view and pose — back matches front, angle and pose appropriate?"], "FAILAT": [0, 1, 1, 2, 2, 3, 3, 4], "RW": {"haru": {"name": "Haru", "role": "Shape", "cards": [["Decide the silhouette first; one feature should stand out.", "Exactly ONE dominant feature sticks out of the silhouette — her big round sky-blue shield on her right side; every other accessory stays small and inside the body outline.", "One standout spot", "Change “one stands out” to “only the shield stands out, the rest stays within the body outline”"], ["She should be recognizable as a silhouette.", "Filled solid black, the outline alone must still show who she is: the two round buns on top of the head and the round shield.", "Recognizable even when filled black", "Change “recognizable” to “the two buns and the shield still visible when filled black”"], ["Keep ornaments few and near the main feature.", "Use about 5–9 small ornaments in total, all gathered within one hand's width of the shield; the tunic, sleeves and boots stay plain.", "Decoration suitably placed beside the protagonist", "Change “few” to “5 to 9, within a hand’s span of the shield”"]], "fixed": ["Identity: Haru — adult in her twenties, pink hair, EXACTLY TWO round buns on top, EXACTLY ONE thick navy streak down the CENTER of the bangs, big blue eyes.", "Identity — keep exactly: adult in her twenties, pink hair, EXACTLY TWO round buns on top, EXACTLY ONE thick navy streak down the CENTER of the bangs, big blue eyes."]}, "sia": {"name": "Sia", "role": "Expression", "cards": [["Use three colors in a 70/25/5 balance.", "Exactly three color roles: black base about 70% of the figure (cape, dress, hair), silver secondary about 25% (lining and tiny stars), violet accent about 5% (only the eyes and one small gem at the collar).", "Three colors, 70·25·5", "Attach to “70·25·5” which color goes where"], ["Base and secondary colors should differ in brightness.", "Converted to grayscale, the black base and the silver secondary must stay clearly different: dark areas near black, silver areas clearly light gray.", "Distinguishable in black and white", "Change “must differ in brightness” to “still split into black and light gray when converted to black and white”"], ["Show her personality with a pose.", "Her torso faces the viewer, turned no more than 20 degrees, so the whole costume stays readable; only her arms and hands show her personality — arms crossed while holding the cape closed.", "Body front-facing, personality through arms and hands", "Change “through pose” to “torso turned 20° inward, cape gathered with folded arms”"]], "fixed": ["Identity: Sia — adult in her twenties, long jet-black straight hair, NO hair accessories, gray eyes, small silver earrings.", "Identity — keep exactly: adult in her twenties, long jet-black straight hair, NO hair accessories, gray eyes, small silver earrings."]}, "moa": {"name": "Moa", "role": "Finish", "cards": [["Keep her identity marks.", "Her identity marks stay unchanged and clearly visible in every view: ONE white frilled headband and ONE small white ribbon over her LEFT ear (viewer's right in the front view).", "Fixed appearance values unchanged", "Change “keep the fixed values” to “one frilled headband, one ribbon above the left ear”"], ["Design the back as well.", "Draw the back view next to the front at the same scale; the knot of the butterfly-wing ribbon and the back of the frilled headband must be visible and consistent with the front.", "Including the back view", "Change “the back too” to “back view at the same size, butterfly ribbon knot and back of the headband”"], ["Add small details that match her.", "Add 2–4 small details that echo her identity marks — small white ribbons on the cuffs and on the watering-can handle; no generic gold buttons or lace.", "Details echo the fixed values", "Change “matching details” to “2 to 4 white ribbons, no shared gold buttons or lace”"]], "fixed": ["Identity: Moa — adult in her twenties, long ash-beige hair, ONE white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes.", "Identity — keep exactly: adult in her twenties, long ash-beige hair, ONE white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes."]}}, "RW_BASE": ["Baseline: an adult in her twenties, modest outfit, no text in the image.", "Baseline — an adult woman in her twenties, about seven heads tall with adult proportions; the outfit exactly as described with nothing revealing; no text, letters, numbers or logos anywhere in the image."], "RW_LINES": ["1-line card", "2-line card", "3-line card", "Fixed appearance values", "Baseline (adult, no nudity, no text)"]};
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
  wtxt(s,340,88,'Drawing Teacher: “'+c[1]+' must be visible from a distance.”',24,18,{size:12.5,fill:'#22305c'});
  wtxt(s,340,130,'AbaBot: silhouette method = '+M.METHOD[c[2]]+', signature color = '+c[3][0],24,18,{size:12.5,fill:C.orange});
  var t=silTab(rv(h,'cos')?{teacher:1,haru:1,sia:1,moa:1,doctor:1}:{});var n=nearestO(t,who);
  ktxt(s,340,186,'Most similar silhouette: '+NM(n[0])+' (distance '+num(n[1],3)+')',{size:12.5,fill:C.ink});
  ktxt(s,340,210,n[1]>=M.SIL_OK?'→ confusing when filled black':'→ recognizable even when filled black',{size:12.5,fill:n[1]>=M.SIL_OK?C.green:C.red,weight:700});
  out(h).innerHTML='Try changing the figure, head count, or viewing method. With <b>black (silhouette)</b> and the costume toggled on and off, you can preview “can you tell who it is when filled black?” which you will learn in Part 2.';}
  allIn(h,up);up();};

/* 1-1 여섯 단계의 순서 */
P.p1_order=function(h){function up(){var k=rv(h,'ord'),seq=M.ORDERS[k][1],r=orderCost(seq);var s=svgOf(h,640,300);bg(s,640,300);
  var nm={};M.STEPS6.forEach(function(x){nm[x[0]]=x[1];});var rank={};M.STEPS6.forEach(function(x,i){rank[x[0]]=i;});
  seq.forEach(function(st,i){var x=20+i*102;var bad=seq.slice(0,i).some(function(d){return rank[d]>rank[st];});el('rect',{x:x,y:60,width:92,height:48,rx:10,fill:bad?'#fde8e6':'#e6f4f2',stroke:bad?C.red:C.teal,'stroke-width':2},s);
    ktxt(s,x+46,89,(i+1)+'. '+nm[st],{size:13,anchor:'middle',fill:C.ink,weight:700});if(i<5)arrow(s,x+92,84,x+102,84,{stroke:C.muted,w:1.6,head:6});});
  var all=[];Object.keys(M.ORDERS).forEach(function(q){all.push([M.ORDERS[q][0],orderCost(M.ORDERS[q][1])]);});
  all.forEach(function(a,i){var y=150+i*34,w=a[1][0]+a[1][1];ktxt(s,20,y+14,a[0],{size:12.5,fill:C.ink});el('rect',{x:130,y:y,width:a[1][0]*1.6,height:18,fill:C.teal,rx:4},s);if(a[1][1])el('rect',{x:130+a[1][0]*1.6,y:y,width:a[1][1]*1.6,height:18,fill:C.red,rx:4},s);ktxt(s,140+w*1.6,y+14,w+' min (redo '+a[1][1]+' min)',{size:12,fill:C.ink});});
  out(h).innerHTML='Order: <b>'+M.ORDERS[k][0]+'</b> — 110 min per pass, and going back to redo takes <b>'+r[1]+' min</b>. Red boxes mark steps done early that require an earlier step to be redone.';}
  allIn(h,up);up();};

/* 1-2 주문서 다섯 줄 */
P.p1_brief=function(h){function up(){var f=[];M.BRIEF.forEach(function(b){if(rv(h,'b_'+b[0]))f.push(b[0]);});var w=1;M.BRIEF.forEach(function(b){if(f.indexOf(b[0])<0)w*=b[2];});
  var s=svgOf(h,640,280);bg(s,640,280);M.BRIEF.forEach(function(b,i){var y=30+i*44,on=f.indexOf(b[0])>=0;el('rect',{x:20,y:y,width:290,height:36,rx:8,fill:on?'#e6f4f2':'#fff',stroke:on?C.teal:C.grid,'stroke-width':2},s);
    ktxt(s,34,y+23,b[1]+(on?' — set':' — empty (branches '+b[2]+')'),{size:13,fill:on?C.teal:C.muted,weight:on?700:'normal'});});
  ktxt(s,360,80,'Remaining branches',{size:14,fill:C.ink,weight:700});ktxt(s,360,130,w.toLocaleString('ko-KR'),{size:40,fill:w===1?C.green:C.orange,weight:700});
  var tw=1;M.BRIEF.forEach(function(b){if(M.TEACHER_BRIEF.indexOf(b[0])<0)tw*=b[2];});ktxt(s,360,175,'Drawing Teacher’s one-line spell sheet (“Bright and spirited starlight knight”): '+tw+'branches',{size:12,fill:'#22305c'});ktxt(s,360,198,'AbaBot’s five-line table: 1 branch',{size:12,fill:C.orange});
  out(h).innerHTML='Each empty line multiplies the number of choices. Fill all five lines and you get <b>1 branch</b>; leave all empty and it is 8 × 6 × 4 × 10 × 12 = <b>23,040 branches</b>. Right now there are '+w.toLocaleString('ko-KR')+' branches.';}
  allIn(h,up);up();};

/* 1-3 꼬마 시안부터 */
P.p1_heads=function(h){function up(){var n=+rv(h,'n'),parts=2+4*n;var s=svgOf(h,640,320);bg(s,640,320);
  figArt(s,120,300,260*n/7,{who:'haru',heads:n,costume:true,mode:'gray',deco:Math.round(parts/3)});ktxt(s,120,316,n+'heads',{size:12,anchor:'middle'});
  figArt(s,250,300,260,{who:'haru',heads:7,costume:true,mode:'gray'});ktxt(s,250,316,'7 heads',{size:12,anchor:'middle'});
  [2,2.5,3,5,7].forEach(function(q,i){var y=60+i*44,p=2+4*q;ktxt(s,350,y+14,q+'heads',{size:12.5,fill:C.ink});el('rect',{x:410,y:y,width:p*4.2,height:18,rx:4,fill:q===n?C.orange:C.teal},s);ktxt(s,418+p*4.2,y+14,p+'spots · '+(p*M.MIN_PER_PART)+'min',{size:12,fill:C.ink});});
  out(h).innerHTML=n+'With heads, the parts to decide are 2 + 4 × '+n+' = <b>'+parts+' spots</b>, and each spot takes '+M.MIN_PER_PART+' min, so '+(parts*M.MIN_PER_PART)+' min. Compared with 7 heads (30 spots, 90 min), it is '+Math.round(parts/30*100)+'%. The small-figure design is drawn as a festival goods (acrylic stand) design in this series.';}
  allIn(h,up);up();};

/* 1-4 회색 소체와 레이어 */
P.p1_layers=function(h){function up(){var L=rv(h,'L'),p=rv(h,'part'),g=M.LAYERS[L][1],red=0;g.forEach(function(gr){if(gr.indexOf(p)>=0)gr.forEach(function(x){red+=M.AREA[x];});});
  var s=svgOf(h,640,300);bg(s,640,300);var x=20;g.forEach(function(gr,i){var a=0;gr.forEach(function(q){a+=M.AREA[q];});var on=gr.indexOf(p)>=0;el('rect',{x:x,y:60,width:a*6,height:56,fill:on?'#fde8e6':'#eef2f6',stroke:on?C.red:'#c3c8cf','stroke-width':2},s);
    ktxt(s,x+a*3,92,gr.map(function(q){return M.AREAN[q];}).join('·'),{size:a>15?12:10,anchor:'middle',fill:C.ink});x+=a*6;});
  ktxt(s,20,40,'Layer '+M.LAYERS[L][0]+' — redraw the red spots',{size:13,fill:C.ink,weight:700});
  ['1','4','6'].forEach(function(q,i){var r=0;M.LAYERS[q][1].forEach(function(gr){if(gr.indexOf(p)>=0)gr.forEach(function(x){r+=M.AREA[x];});});var y=160+i*36;ktxt(s,20,y+14,M.LAYERS[q][0],{size:12.5,fill:C.ink});el('rect',{x:210,y:y,width:r*3.6,height:18,rx:4,fill:q===L?C.orange:C.teal},s);ktxt(s,218+r*3.6,y+14,r+'%',{size:12,fill:C.ink});});
  out(h).innerHTML=M.AREAN[p]+' changed: the area to redraw is <b>'+red+'%</b> of the picture. Splitting into layers redraws only the layer of the changed part.';}
  allIn(h,up);up();};

/* 2-1 검게 칠해도 누군지 보이는가 */
P.p2_who=function(h){function up(){var on={};var cos=rv(h,'cos');M.MODELS.forEach(function(k){on[k]=cos;});var t=silTab(on);var s=svgOf(h,640,320);bg(s,640,320);var ok=0;
  row5(s,640,250,200,function(k,cx){silArt(s,cx,250,200,t[k]);var n=nearestO(t,k),g=n[1]>=M.SIL_OK;if(g)ok++;ktxt(s,cx,272,NM(k),{size:12.5,anchor:'middle',fill:C.ink,weight:700});ktxt(s,cx,292,'Closer side '+NM(n[0])+' '+num(n[1],2),{size:11,anchor:'middle',fill:g?C.green:C.red});});
  out(h).innerHTML=(cos?'Festival costume':'Everyday clothes')+' — number recognized by silhouette alone <b>'+ok+'/5</b>. Standard: distance from the most similar other person '+M.SIL_OK+' or more. Distance is measured with six silhouette traits: height, head-top protrusion, left mass, right mass, lower spread, and hair shape.';}
  allIn(h,up);up();};

/* 2-2 튀는 곳은 하나 */
P.p2_one=function(h){function up(){var k=+rv(h,'k');var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,130,280,240,{who:'teacher',costume:true,mode:'black',parts:{top:k>=1,big:k>=2,spike:k>=3,sway:k>=4}});
  for(var i=1;i<=4;i++){var y=50+(i-1)*48,r=100/i;ktxt(s,300,y+16,'Standout spots '+i+'total',{size:12.5,fill:C.ink});el('rect',{x:390,y:y,width:r*2,height:22,rx:4,fill:i===k?C.orange:C.teal},s);ktxt(s,398+r*2,y+16,' — each gets '+num(r,0)+'%',{size:12,fill:C.ink});}
  out(h).innerHTML='If there are '+k+' standout spots, the first-glance share is 1 ÷ '+k+' = <b>'+num(100/k,0)+'%</b> each. AbaBot said “the more, the more different”, but people remember just one.';}
  allIn(h,up);up();};

/* 2-3 다섯 가지 방법 */
P.p2_methods=function(h){function up(){var on={};M.MODELS.forEach(function(k){on[k]=rv(h,'c_'+k);});var t=silTab(on);var s=svgOf(h,640,320);bg(s,640,320);var ok=0;
  row5(s,640,250,200,function(k,cx){silArt(s,cx,250,200,t[k],on[k]?'#15171c':'#6b7280');var n=nearestO(t,k),g=n[1]>=M.SIL_OK;if(g)ok++;ktxt(s,cx,272,NM(k),{size:12.5,anchor:'middle',fill:C.ink,weight:700});ktxt(s,cx,290,M.METHOD[M.COSTUME[k][2]],{size:10.5,anchor:'middle',fill:C.muted});ktxt(s,cx,308,num(n[1],2),{size:11.5,anchor:'middle',fill:g?C.green:C.red});});
  out(h).innerHTML='Mix people in costume (black) and in everyday clothes (gray). Right now the number recognized is <b>'+ok+'/5</b>. Even if only one person wears the costume, that person is recognized, but the rest still look alike.';}
  allIn(h,up);up();};

/* 2-4 세 안 이상 그리기 */
P.p2_many=function(h){function up(){var n=+rv(h,'n'),p=+rv(h,'p'),q=1-Math.pow(1-p,n);var s=svgOf(h,640,300);bg(s,640,300);var rr=rng(11);
  for(var i=0;i<Math.min(n,10);i++){var v=M.SIL_COST.haru.map(function(x,j){return clamp(x+(rr()-0.5)*0.5,0,1);});v[0]=0.86;silArt(s,40+i*58,130,90,v,rr()<p?'#15171c':'#9aa0a8');}
  for(var m=1;m<=10;m++){var x=40+(m-1)*58,y=270,hh=150*(1-Math.pow(1-p,m));el('rect',{x:x-18,y:y-hh,width:36,height:hh,fill:m===n?C.orange:C.teal,rx:3},s);ktxt(s,x,y+16,m+'Ahn',{size:11,anchor:'middle'});}
  out(h).innerHTML='If the chance that one design is good is '+num(p,2)+', then '+n+' designs are drawn, the chance that at least one is good is 1 − (1 − '+num(p,2)+')<sup>'+n+'</sup> = <b>'+num(q,3)+'</b>. The bars run from design 1 to design 10.';}
  allIn(h,up);up();};

/* 3-1 형태만 본다 */
P.p3_gray=function(h){function up(){var m=rv(h,'m');var s=svgOf(h,640,320);bg(s,640,320);var mode=m==='gray'?'gray':'color';
  figArt(s,150,300,270,{who:'moa',costume:true,mode:mode});if(m==='shade'){el('rect',{x:150,y:30,width:110,height:270,fill:'#2d3440',opacity:0.28},s);}
  var a=M.AGREE[m];for(var i=0;i<10;i++){el('circle',{cx:340+i*28,cy:120,r:10,fill:i<a?C.teal:'#e3e8ee'},s);}
  ktxt(s,340,90,'Number of the ten review panel members whose shape judgment matches',{size:12.5,fill:C.ink});ktxt(s,340,160,a+'/10',{size:26,fill:C.ink,weight:700});
  out(h).innerHTML=({gray:'gray only',color:'with color applied',shade:'with color and shadow included'})[m]+' view, the number whose shape judgment matches <b>'+a+'/10</b>. With color and shadow, people also judge things beyond shape, such as “the color is pretty” or “the shadow is dark.”';}
  allIn(h,up);up();};

/* 3-2 두세 안을 나란히 */
P.p3_compare=function(h){function up(){var w=[rv(h,'w0'),rv(h,'w1'),rv(h,'w2')];var sum=w[0]+w[1]+w[2]||1;w=w.map(function(x){return x/sum;});var s=svgOf(h,640,320);bg(s,640,320);var best=null,bv=-1;
  ['A','B','C'].forEach(function(k,i){var v=M.OPTIONS[k],sc=v[0]*w[0]+v[1]*w[1]+v[2]*w[2];if(sc>bv){bv=sc;best=k;}var cx=90+i*170;figArt(s,cx,230,190,{who:'moa',costume:true,mode:'gray',deco:[4,8,12][i],parts:{spike:i!==1,big:i===2}});
    ktxt(s,cx,252,k+'Ahn',{size:13,anchor:'middle',fill:C.ink,weight:700});ktxt(s,cx,272,v.join(' · '),{size:11.5,anchor:'middle'});ktxt(s,cx,294,'score '+num(sc,2),{size:12.5,anchor:'middle',fill:C.ink});});
  var n=+rv(h,'n');out(h).innerHTML='weights (readability '+num(w[0],2)+', personality '+num(w[1],2)+', drawability '+num(w[2],2)+') selected design: <b>'+best+' design</b>. With '+n+' designs, the number of pairwise comparisons is '+n+' × '+(n-1)+' ÷ 2 = <b>'+(n*(n-1)/2)+' times</b>.';}
  allIn(h,up);up();};

/* 3-3 성격에서 형태로 */
P.p3_trait=function(h){function up(){var k=whoSel(h),t=M.TRAIT[k],same=t[1]===t[2];var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,140,285,250,{who:k,costume:true,mode:'gray'});ktxt(s,290,60,NM(k)+' — personality: '+t[0],{size:14,fill:C.ink,weight:700});
  ktxt(s,290,100,'AbaBot’s table: '+t[1],{size:12.5,fill:C.orange});ktxt(s,290,130,'Drawing Teacher’s revised design: '+t[2],{size:12.5,fill:'#22305c'});
  var hit=0;M.MODELS.forEach(function(q){if(M.TRAIT[q][1]===M.TRAIT[q][2])hit++;});ktxt(s,290,180,'Matches between the table and the final design: '+hit+'/5',{size:13,fill:C.ink,weight:700});
  out(h).innerHTML=same?verdict(true,'This person’s shape matched the personality word exactly.'):verdict(false,'"'+t[0]+'” — translated word for word, it becomes '+t[1]+'. The Drawing Teacher revised it to the version that fits this person better ('+t[2]+').');}
  allIn(h,up);up();};

/* 3-4 허전하면 채우고 넘치면 덜기 */
P.p3_density=function(h){function up(){var d=+rv(h,'d');var s=svgOf(h,640,300);bg(s,640,300);figArt(s,150,285,250,{who:'moa',costume:true,mode:'color',deco:d});
  var st=d<M.DENS_LO?['feels empty',C.orange]:d>M.DENS_HI?['feels cluttered',C.red]:['feels just right',C.green];
  el('rect',{x:300,y:120,width:300,height:22,fill:'#eef2f6',rx:4},s);el('rect',{x:300+M.DENS_LO*15,y:120,width:(M.DENS_HI-M.DENS_LO)*15,height:22,fill:'#d7efe2',rx:4},s);el('circle',{cx:300+d*15,cy:131,r:9,fill:st[1]},s);
  ktxt(s,300,105,'Number of decorations (appropriate range '+M.DENS_LO+'~'+M.DENS_HI+' items, example)',{size:12.5,fill:C.ink});ktxt(s,300,180,st[0],{size:22,fill:st[1],weight:700});
  out(h).innerHTML='Decorations '+d+' items → <b>'+st[0]+'</b>. AbaBot sets the range in numbers, while the Drawing Teacher looks at “where they are concentrated.” Even with the same count, clustering in one spot feels cluttered.';}
  allIn(h,up);up();};

/* 4-1 70·25·5 */
P.p4_ratio=function(h){function up(){var b=+rv(h,'b'),a=+rv(h,'a'),c=Math.max(0,100-b-a),dv=dev3(b,a,c),k=whoSel(h),pl=M.PLAN3[k];var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,130,285,250,{who:k,costume:true,mode:'color',pal:[pl[0][1],pl[1][1],pl[2][1]]});
  var x=280;[[b,pl[0]],[a,pl[1]],[c,pl[2]]].forEach(function(q){el('rect',{x:x,y:80,width:q[0]*3.3,height:40,fill:q[1][1],stroke:'#fff'},s);if(q[0]>=8)ktxt(s,x+q[0]*1.65,105,q[0]+'%',{size:12,anchor:'middle',fill:lumOf(q[1][1])>0.5?C.ink:'#fff'});x+=q[0]*3.3;});
  ktxt(s,280,60,'Base '+pl[0][0]+' · secondary '+pl[1][0]+' · accent '+pl[2][0],{size:13,fill:C.ink,weight:700});ktxt(s,280,160,'Deviation = |'+b+' − 70| + |'+a+' − 25| + |'+c+' − 5| = '+dv,{size:12.5,fill:C.ink});
  ktxt(s,280,190,dv<=10?'Tidy (10 or less)':'Scattered (over 10)',{size:16,fill:dv<=10?C.green:C.red,weight:700});
  out(h).innerHTML='Accent is 100 − base − secondary = <b>'+c+'%</b>. The deviation from 70·25·5 is <b>'+dv+'</b> (10 or less is tidy, example standard).';}
  allIn(h,up);up();};

/* 4-2 주문서 색은 보조색으로 */
P.p4_role=function(h){function up(){var r=rv(h,'role');var sky='#6fb6e8';var pal=r==='base'?[sky,'#f4f1ea','#e78aa8']:r==='assort'?['#f4f1ea',sky,'#e78aa8']:['#f4f1ea','#e78aa8',sky];var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,140,285,250,{who:'haru',costume:true,mode:'color',pal:pal});var share={base:70,assort:25,accent:5}[r];
  ktxt(s,290,60,'Haru’s signature sky blue as '+({base:'base (70%)',assort:'secondary (25%)',accent:'accent (5%)'})[r]+' ',{size:13.5,fill:C.ink,weight:700});
  ktxt(s,290,100,'The fixed pink hair already covers '+M.HARU_FIXED_PINK+'%',{size:12.5,fill:C.ink});
  var note=r==='base'?'Sky blue 70% + pink 20% → the two colors compete for the lead':r==='assort'?'Sky blue stands out clearly on white, and the pink hair works too':'With sky blue at only 5%, it isn’t remembered as a “sky-blue knight”';
  wtxt(s,290,140,note,26,20,{size:13,fill:r==='assort'?C.green:C.red});
  out(h).innerHTML='The Drawing Teacher said by feel that “the signature color should be used as secondary to be tidy,” and AbaBot subtracted the fixed-value area ('+M.HARU_FIXED_PINK+'%). The two reached the same answer.';}
  allIn(h,up);up();};

/* 4-3 명암 배분 먼저 */
P.p4_lum=function(h){function up(){var k=whoSel(h),pl=M.PLAN3[k].map(function(x){return x.slice();}),fix=rv(h,'fix');if(fix&&M.FIX3[k]){var f=M.FIX3[k];pl[f[0]]=[f[1],f[2]];}
  var g=Math.abs(lumOf(pl[0][1])-lumOf(pl[1][1]));var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,110,285,240,{who:k,costume:true,mode:'color',pal:[pl[0][1],pl[1][1],pl[2][1]]});figArt(s,260,285,240,{who:k,costume:true,mode:'color',pal:[grayOf(pl[0][1]),grayOf(pl[1][1]),grayOf(pl[2][1])].map(function(x){var m=x.match(/\d+/g).map(Number);return '#'+m.map(function(v){return ('0'+v.toString(16)).slice(-2);}).join('');})});
  ktxt(s,110,298,'Color',{size:11,anchor:'middle'});ktxt(s,260,298,'Black and white',{size:11,anchor:'middle'});
  pl.forEach(function(q,i){var y=70+i*36;el('rect',{x:380,y:y,width:24,height:24,fill:q[1],stroke:'#999'},s);ktxt(s,412,y+17,['Base','Secondary','Accent'][i]+' '+q[0]+' brightness '+num(lumOf(q[1]),3),{size:12.5,fill:C.ink});});
  ktxt(s,380,200,'Base–secondary brightness difference '+num(g,3),{size:14,fill:g>=M.LUM_GAP?C.green:C.red,weight:700});
  out(h).innerHTML=(g>=M.LUM_GAP?verdict(true,'Even when converted to black and white, base and secondary are distinguishable.'):verdict(false,'In black and white, base and secondary merge into one mass, because even with different colors their brightness is similar.'))+' brightness = 0.2126 × red + 0.7152 × green + 0.0722 × blue (0–1, approximate).';}
  allIn(h,up);up();};

/* 4-4 면적을 다시 맞춘다 */
P.p4_area=function(h){function up(){var col={black:0,silver:0,violet:0};var parts=M.SIA_PARTS.map(function(p){var c=rv(h,'s_'+p[0])||p[3];col[c]+=p[2];return [p[1],p[2],c];});
  var b=col.black,a=col.silver,c=col.violet,dv=dev3(b,a,c);var hexOf={black:'#22232b',silver:'#c9ccd6',violet:'#8a5cc7'};var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,130,285,250,{who:'sia',costume:true,mode:'color',pal:[hexOf[parts[1][2]],hexOf[parts[2][2]],'#8a5cc7']});
  var x=280;[['Black',b,'#22232b'],['Silver',a,'#c9ccd6'],['Purple',c,'#8a5cc7']].forEach(function(q){el('rect',{x:x,y:90,width:q[1]*3.3,height:36,fill:q[2]},s);x+=q[1]*3.3;});
  ktxt(s,280,70,'Black '+b+'% · silver '+a+'% · purple '+c+'%',{size:13,fill:C.ink,weight:700});ktxt(s,280,160,'Target: black (signature color) 70 · silver 25 · purple 5 → deviation '+dv,{size:12.5,fill:C.ink});
  ktxt(s,280,190,dv<=10?'Matched':'Re-match',{size:16,fill:dv<=10?C.green:C.red,weight:700});
  out(h).innerHTML='The first plan had black only on the hair and boots, at 30%. Changing one large area (the cape, 38%) to black matches it in one step. The Drawing Teacher immediately pointed out “change the large areas first.”';}
  allIn(h,up);up();};

/* 5-1 뒷모습은 뒤집고 고친다 */
P.p5_turn=function(h){function up(){var k=whoSel(h),st=rv(h,'st');var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,110,285,240,{who:k,costume:true,mode:'color'});ktxt(s,110,298,'in front',{size:11,anchor:'middle'});
  var g=figArt(s,260,285,240,{who:k,costume:true,mode:'color',back:st!=='flip'});if(st==='flip')g.setAttribute('transform','translate(520,0) scale(-1,1)');ktxt(s,260,298,st==='flip'?'Fixed to back view':'Only flipped left-right',{size:11,anchor:'middle'});
  var hid=M.HIDDEN[k];ktxt(s,370,60,'To be decided from the back only — '+hid.length+' kinds',{size:13.5,fill:C.ink,weight:700});hid.forEach(function(q,i){ktxt(s,370,90+i*24,(st==='fix'?'✔ ':'□ ')+q,{size:12.5,fill:st==='fix'?C.green:C.muted});});
  out(h).innerHTML='Flipping left-right keeps the silhouette and large masses (about '+Math.round(M.MIRROR_SHARE*100)+'%, example) intact. The rest only shows from behind, so it must be set separately.';}
  allIn(h,up);up();};

/* 5-2 키우면 생기는 빈 곳 */
P.p5_scale=function(h){function up(){var n=+rv(h,'n'),d=+rv(h,'d'),how=rv(h,'how');var s=svgOf(h,640,320);bg(s,640,320);var L=n-1,gap=L/d;
  figArt(s,110,300,280*2.5/7,{who:'moa',costume:true,mode:'color',heads:2.5,deco:6});ktxt(s,110,314,'2.5-head design · 6 decorations',{size:11,anchor:'middle'});
  figArt(s,300,300,280*n/7,{who:'moa',costume:true,mode:'color',heads:n,deco:how==='fill'?d:6});ktxt(s,300,314,n+'heads · decorations '+(how==='fill'?d:6),{size:11,anchor:'middle'});
  ktxt(s,420,70,'Body length (head count): 2.5 heads, 1.5 → '+n+'heads '+num(L,1),{size:12.5,fill:C.ink});ktxt(s,420,96,'body length '+num(L/1.5,2)+'Stomach',{size:13,fill:C.ink,weight:700});
  var dd=how==='fill'?d:6;ktxt(s,420,130,'Spacing between decorations (head units): '+num(L/dd,2),{size:12.5,fill:C.ink});ktxt(s,420,156,L/dd<=0.4?'Keep dense':'Gaps appear',{size:15,fill:L/dd<=0.4?C.green:C.red,weight:700});
  out(h).innerHTML='If the decoration count stays the same, the spacing widens by the body length and feels empty. AbaBot kept the decorations as they were and tried to enlarge the body '+num(L/1.5,2)+' times, but the Drawing Teacher filled the gaps with <b>small details</b> such as stitching lines, buttons and patterns.';}
  allIn(h,up);up();};

/* 5-3 캐릭터다운 자세 */
P.p5_pose=function(h){function up(){var k=whoSel(h),p=rv(h,'p'),q=M.POSE[p];var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,140,285,250,{who:k,costume:true,mode:'color',pose:p});ktxt(s,290,60,NM(k)+' — '+q[0],{size:14,fill:C.ink,weight:700});
  ktxt(s,290,92,'Strength: '+M.GOOD_AT[k],{size:12.5,fill:C.ink});
  for(var i=0;i<10;i++)el('circle',{cx:300+i*28,cy:150,r:10,fill:i<q[1]?C.teal:'#e3e8ee'},s);ktxt(s,290,190,'review panel members who said the personality reads '+q[1]+'/10 (example)',{size:12.5,fill:C.ink});
  out(h).innerHTML='A standing-at-attention pose shows the design but not the personality well. Have her do what she is good at, or if nothing comes to mind, <b>emphasize what she is bad at</b> (Doctor: staggering under a heavy backpack).';}
  allIn(h,up);up();};

/* 5-4 디자인 그림은 덜 튼다 */
P.p5_angle=function(h){function up(){var t=+rv(h,'t'),f=Math.cos(rad(t));var s=svgOf(h,640,300);bg(s,640,300);
  figArt(s,140,285,250,{who:'haru',costume:true,mode:'color',turn:t});
  for(var a=0;a<=60;a+=15){var x=300+a*5,hh=140*Math.cos(rad(a));el('rect',{x:x-14,y:230-hh,width:28,height:hh,fill:a===t?C.orange:(Math.cos(rad(a))>=M.FRONT_OK?C.teal:'#c3c8cf'),rx:3},s);ktxt(s,x,248,a+'°',{size:11,anchor:'middle'});ktxt(s,x,222-hh,num(Math.cos(rad(a)),3),{size:10.5,anchor:'middle'});}
  out(h).innerHTML='Turning the body '+t+'° makes the front width cos '+t+'° = <b>'+num(f,3)+'</b> times smaller. '+(f>=M.FRONT_OK?verdict(true,'It reads as a design drawing (0.94 or more, about 20° or less).'):verdict(false,'Front decorations are flattened, so the design does not read well.'));}
  allIn(h,up);up();};

/* 9-1 런웨이 규칙 카드 보기 */
P.pr_card=function(h){function up(){var k=rv(h,'who')||'haru',st=+(rv(h,'st')||1),R=M.RW[k];var s=svgOf(h,640,330);bg(s,640,330);
  ktxt(s,20,30,R.name+' — '+R.role+' card · '+st+'set',{size:15,fill:C.ink,weight:700});
  var lines=R.cards.map(function(c){return [c[2],c[st-1],c[3]];});lines.push(['Fixed appearance values',R.fixed[st-1],'']);lines.push(['Baseline',M.RW_BASE[st-1],'']);
  lines.forEach(function(L,i){var y=50+i*54;el('rect',{x:20,y:y,width:600,height:48,rx:8,fill:i<3?'#e6f4f2':'#f4f1ea',stroke:i<3?C.teal:'#c9b98f'},s);
    ktxt(s,32,y+19,(i+1)+'. '+L[0],{size:12.5,fill:C.ink,weight:700});wtxt(s,32,y+37,L[1].length>92?L[1].slice(0,90)+'…':L[1],92,14,{size:11,fill:'#22305c'});});
  var d=R.cards.map(function(c,i){return '<li><b>'+(i+1)+'line</b> '+c[2]+(st===2?' — <i>What was changed: '+c[3]+'</i>':'')+'</li>';}).join('');
  out(h).innerHTML=(st===1?'Set 1 is the card that carries the learned wording as it is.':'Set 2 is the card that turned vague wording into numbers and visible results. The line count is the same.')+'<ul>'+d+'</ul>';}
  allIn(h,up);up();};

/* 9-3 다섯 줄 채점 — ○2 △1 ×0, 합계가 높은 세트(같으면 2세트) */
P.pr_score=function(h){function up(){var k=rv(h,'who')||'haru',t=[0,0];var s=svgOf(h,640,230);bg(s,640,230);
  [1,2].forEach(function(st,j){for(var i=0;i<5;i++){var v=+rv(h,'s'+st+'_'+i);t[j]+=v;var x=150+i*80,y=40+j*80;el('rect',{x:x,y:y,width:70,height:44,rx:8,fill:v===2?'#e6f4f2':(v===1?'#fff4e0':'#fde8e6'),stroke:v===2?C.teal:(v===1?C.orange:C.red)},s);
      ktxt(s,x+35,y+29,v===2?'○':(v===1?'△':'×'),{size:20,anchor:'middle',fill:C.ink,weight:700});if(j===0)ktxt(s,x+35,y-8,M.RW_LINES[i].split('(')[0],{size:10.5,anchor:'middle',fill:C.muted});}
    ktxt(s,20,72+j*80,st+'set',{size:14,fill:C.ink,weight:700});ktxt(s,560,72+j*80,t[j]+'/10',{size:18,fill:C.ink,weight:700});});
  var f=t[0]>t[1]?1:2;ktxt(s,20,215,M.RW[k].name+' final: '+f+'set',{size:15,fill:C.green,weight:700});
  out(h).innerHTML='Set 1 <b>'+t[0]+'</b> pts · Set 2 <b>'+t[1]+'</b> pts → <b>'+f+'set</b> is chosen as final'+(t[0]===t[1]?' (if totals tie, the reinforced Set 2).':'.')+' Lines marked × or △ are the sentences to fix next.';}
  allIn(h,up);up();};

/* 6-1 진단 순서 */
P.p6_diag=function(h){function up(){var i=+rv(h,'f'),at=M.FAILAT[i];var s=svgOf(h,640,300);bg(s,640,300);
  M.DIAG.forEach(function(d,k){var y=30+k*50;var st=k<at?'Yes':k===at?'No → stop here':'(not checked)';var col=k<at?C.green:k===at?C.red:'#c2c9d1';
    el('rect',{x:20,y:y,width:600,height:40,rx:8,fill:k===at?'#fdeceb':'#fbfcfd',stroke:col,'stroke-width':k===at?2:1},s);ktxt(s,34,y+25,d,{size:12.5,fill:k>at?'#9aa5b1':C.ink,weight:k===at?700:'normal'});ktxt(s,606,y+25,st,{size:12,anchor:'end',fill:col,weight:700});});
  out(h).innerHTML='This case first fails at <b>'+M.DIAG[at].split(' — ')[0]+'</b>. Check the picture and the sentence fragments to fix in the failure cards below.';}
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
  var who2=kept.fixed?k:'none';figV(s,250,300,260,who2,v2,Object.assign(o,{echo:v2?2:0}));ktxt(s,250,316,v2?'v2':'v1 as is',{size:12,anchor:'middle'});
  M.KEEP.forEach(function(q,i){var y=60+i*34;el('rect',{x:360,y:y,width:22,height:22,rx:4,fill:kept[q[0]]?C.teal:'#eef2f6'},s);ktxt(s,392,y+16,q[1]+' ('+q[2]+')',{size:12.5,fill:kept[q[0]]?C.ink:C.muted});});
  ktxt(s,360,230,'Same-character score '+num(sc,2),{size:16,fill:sc>=M.KEEP_OK?C.green:C.red,weight:700});ktxt(s,360,256,sc>=M.KEEP_OK?'→ next version of the same character':'→ reads as a different character',{size:13,fill:sc>=M.KEEP_OK?C.green:C.red});
  out(h).innerHTML='Adding the weight of what was kept gives <b>'+num(sc,2)+'</b> (0.8 or more means the same character, example standard). What was changed (lines, details, leg outfit, arms and hands) does not lower the score.';}
  allIn(h,up);up();};
P.p9_echo=function(h){function up(){var k=whoSel(h),e=+rv(h,'e');var s=svgOf(h,640,320);bg(s,640,320);figV(s,140,305,280,k,true,{echo:e,deco:M.V2_DETAILS-e});
  var st=e<M.ECHO_LO?['Look separate',C.orange]:e>M.ECHO_HI?['Look monotonous',C.red]:['Look like one person',C.green];
  el('rect',{x:300,y:110,width:320,height:22,fill:'#eef2f6',rx:4},s);el('rect',{x:300+M.ECHO_LO*40,y:110,width:(M.ECHO_HI-M.ECHO_LO)*40,height:22,fill:'#d7efe2',rx:4},s);el('circle',{cx:300+e*40,cy:121,r:9,fill:st[1]},s);
  ktxt(s,300,95,'Echoes among 8 new details '+e+' (appropriate range '+M.ECHO_LO+'~'+M.ECHO_HI+', example)',{size:12.5,fill:C.ink});ktxt(s,300,170,st[0],{size:20,fill:st[1],weight:700});
  ktxt(s,300,210,NM(k)+'’s v2 echoes '+M.ECHO[k].length+' items:',{size:12.5,fill:C.ink,weight:700});M.ECHO[k].forEach(function(q,i){ktxt(s,300,234+i*20,'· '+q,{size:12,fill:C.ink});});
  out(h).innerHTML='Triangle marks are echo details that repeat the fixed-value color. '+(k==='sia'?'Sia’s silhouette method is “keep the opposite smooth,” so she deliberately keeps just one.':'The echoes connect to the fixed values, so even with more details the figure looks like one person.');}
  allIn(h,up);up();};
P.p9_pose=function(h){function up(){var k=whoSel(h),p=rv(h,'p'),q=M.POSE3[p],f=Math.cos(rad(q[1]));var s=svgOf(h,640,320);bg(s,640,320);
  figV(s,140,305,280,k,true,{echo:2,pose:p==='stand'?'stand':'good',turn:q[1]});ktxt(s,290,60,NM(k)+' — '+q[0],{size:14,fill:C.ink,weight:700});
  if(p!=='stand')wtxt(s,290,88,'Arms and hands: '+M.POSE2[k],26,18,{size:12.5,fill:C.ink});
  for(var i=0;i<10;i++)el('circle',{cx:300+i*28,cy:150,r:10,fill:i<q[2]?C.teal:'#e3e8ee'},s);ktxt(s,290,188,'Personality reads '+q[2]+'/10 (example)',{size:12.5,fill:C.ink});
  ktxt(s,290,226,'front width cos '+q[1]+'° = '+num(f,3),{size:14,fill:f>=M.FRONT_OK?C.green:C.red,weight:700});
  out(h).innerHTML=(f>=M.FRONT_OK&&q[2]>=7?verdict(true,'The design shows, and the personality shows too.'):f<M.FRONT_OK?verdict(false,'Personality shows, but the front is flattened, so it is hard to use as a design drawing.'):verdict(false,'The design shows, but the personality does not come through well.'));}
  allIn(h,up);up();};
P.p9_diff=function(h){function up(){var k=whoSel(h),bad=rv(h,'bad'),n=0;M.CHANGE.forEach(function(c){if(rv(h,'c_'+c[0]))n++;});var s=svgOf(h,640,330);bg(s,640,330);
  ktxt(s,14,24,'v1',{size:12,fill:C.muted,weight:700});ktxt(s,14,184,'v2',{size:12,fill:C.ink,weight:700});
  M.MODELS.forEach(function(w,i){var cx=80+i*120;figV(s,cx,150,130,w,false);var o={echo:2};if(w===k){o.deco=n>=2?8:4;if(bad){var m=M.COSTUME[w][2];o.parts={};o.parts[m]=false;o.parts[m==='top'?'big':'top']=true;}}
    figV(s,cx,312,140,w,w!==k||n>0,o);ktxt(s,cx,326,NM(w),{size:11,anchor:'middle',fill:w===k?C.orange:C.muted,weight:w===k?700:'normal'});});
  var sc=bad?0.7:1.0;out(h).innerHTML='<b>'+NM(k)+'</b> — changed spots <b>'+n+'/4</b>, kept score <b>'+num(sc,1)+'</b>. '+(bad?verdict(false,'Even changing the protagonist silhouette trait makes it look like a different character alone in the two-line comparison.'):n===4?verdict(true,'It was refined by the same amount as the other four.'):'The other four each refined all four items. Check the rest too.');}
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
    board(S.querySelector('.board'),[['Filled lines '+f+'/5 · remaining branches '+w.toLocaleString('ko-KR'),ok?'1 branch':'Not yet',ok],['Signature color('+M.COSTUME[k][3][0]+') slot',role==='assort'?'Secondary color 25%':'Review again',role==='assort']]);
    var s=sv(S,'.g1',430,320,'Order sheet');var lines=[['In a word',M.COSTUME[k][0]],['Personality',M.TRAIT[k][0]],['Build','Adult, about 7 heads'],['Outfit',M.COSTUME[k][1]],['Signature color',M.COSTUME[k][3][0]]];
    lines.forEach(function(l,i){var on=qv(S,'f_'+M.BRIEF[i][0]);el('rect',{x:20,y:20+i*56,width:390,height:46,rx:8,fill:on?'#e6f4f2':'#fff',stroke:on?C.teal:C.grid,'stroke-width':2},s);ktxt(s,34,40+i*56,l[0],{size:12,fill:C.muted});ktxt(s,34,58+i*56,on?l[1]:'(empty)',{size:13.5,fill:on?C.ink:C.muted,weight:on?700:'normal'});});
    var s2=sv(S,'.g2',430,320,'design');figArt(s2,215,300,270,{who:k,costume:f>=4,mode:f>=5?'color':'gray'});
    say(S.querySelector('.talk'),[ok?['teacher','e01','Drawing Teacher',NM(k)+'’s spell sheet is full, all five lines. Now we move on to silhouettes.']:['jupanbot','e16','AbaBot','Some lines are still empty. Right now '+w.toLocaleString('ko-KR')+' branches, and it will be drawn differently each time.']]);
    missions(S.querySelector('.missions'),[Object.keys(hit).length>=1,roleOk,Object.keys(hit).length>=5],touched);}
  wire(S,upd);upd();}

/* 실루엣 판독대 */
function silDesk(){var S=document.getElementById('sil');if(!S)return;var touched=false,hit={},one=false;
  function upd(e){if(e&&!envChange(e))touched=true;var k=qv(S,'who');var t={};M.MODELS.forEach(function(o){t[o]=M.SIL_COST[o];});var v=M.SIL_PLAIN[k].slice();v[1]=qv(S,'top');v[2]=qv(S,'L');v[3]=qv(S,'R');v[4]=qv(S,'hem');t[k]=v;
    var n=nearestO(t,k),sym=v[2]>=0.6&&v[3]>=0.6&&Math.abs(v[2]-v[3])<=0.15,pro=(v[1]>=0.6?1:0)+(v[4]>=0.6?1:0)+(sym?1:(v[2]>=0.6?1:0)+(v[3]>=0.6?1:0));var a=n[1]>=M.SIL_OK,b=pro===1;if(a&&b&&touched)hit[k]=1;if(b&&touched)one=true;
    board(S.querySelector('.board'),[['Most similar person '+NM(n[0])+' distance '+num(n[1],3),a?'Recognized':M.SIL_OK+' or more',a],['standout spot (0.6 or more, left-right symmetry counts as one) '+pro+'total',b?'one':'only one',b]]);
    var s=sv(S,'.g1',430,320,'My silhouette');silArt(s,215,290,250,v);ktxt(s,215,312,NM(k)+'’s silhouette',{size:12,anchor:'middle'});
    var s2=sv(S,'.g2',430,320,'other people');var others=M.MODELS.filter(function(o){return o!==k;});others.forEach(function(o,i){silArt(s2,60+i*103,260,190,t[o],o===n[0]?'#c9302c':'#6b7280');ktxt(s2,60+i*103,284,NM(o),{size:11.5,anchor:'middle',fill:o===n[0]?C.red:C.muted});});
    say(S.querySelector('.talk'),[a&&b?['fruitfly','e09','Fruit Fly','Even when filled black, '+NM(k)+' is recognizable. Its standout is also just one, so it stays in memory.']:['teacher','e01','Drawing Teacher',pro>1?'There are many standout spots. Cut back to just one.':'Still '+NM(n[0])+' looks similar. Try enlarging one spot.']]);
    missions(S.querySelector('.missions'),[Object.keys(hit).length>=1,one,Object.keys(hit).length>=5],touched);}
  wire(S,upd);upd();}

/* 3색 저울 */
function colDesk(){var S=document.getElementById('col');if(!S)return;var touched=false,hit={},r1=false;
  function upd(e){if(e&&!envChange(e))touched=true;var k=qv(S,'who'),pl=M.PLAN3[k].map(function(x){return x.slice();});if(qv(S,'fix')&&M.FIX3[k]){var f=M.FIX3[k];pl[f[0]]=[f[1],f[2]];}
    var b=qv(S,'b'),a=qv(S,'a'),c=Math.max(0,100-b-a),dv=dev3(b,a,c),g=Math.abs(lumOf(pl[0][1])-lumOf(pl[1][1]));var o1=dv<=10&&b+a<=100,o2=g>=M.LUM_GAP;if(o1&&touched)r1=true;if(o1&&o2&&touched)hit[k]=1;
    board(S.querySelector('.board'),[['Ratio '+b+' · '+a+' · '+c+' → deviation '+dv,o1?'Tidy':'to 10 or less',o1],['Base–secondary brightness difference '+num(g,3),o2?'distinguishable in black and white':'to 0.2 or more',o2]]);
    var s=sv(S,'.g1',430,320,'Color');figArt(s,215,300,280,{who:k,costume:true,mode:'color',pal:[pl[0][1],pl[1][1],pl[2][1]]});
    var s2=sv(S,'.g2',430,320,'Black and white');var gh=function(x){var v=Math.round(lumOf(x)*255).toString(16);v=('0'+v).slice(-2);return '#'+v+v+v;};figArt(s2,215,300,280,{who:k,costume:true,mode:'color',pal:[gh(pl[0][1]),gh(pl[1][1]),gh(pl[2][1])]});
    say(S.querySelector('.talk'),[o1&&o2?['teacher','e01','Drawing Teacher','Even without color, the masses separate. We paint with this plan.']:['jupanbot','e16','AbaBot',!o2?'In black and white, base and secondary merge. Turn on “revised color.”':'Adjust the ratio to be close to 70 · 25 · 5.']]);
    missions(S.querySelector('.missions'),[r1,Object.keys(hit).length>=1,Object.keys(hit).length>=5],touched);}
  wire(S,upd);upd();}

/* 2면도 작업대 */
function turnDesk(){var S=document.getElementById('turn');if(!S)return;var touched=false,hit={},ang=false,last=null;
  function upd(e){if(e&&!envChange(e))touched=true;var k=qv(S,'who');if(k!==last){last=k;var hid=M.HIDDEN[k];for(var i=0;i<4;i++){var lb=S.querySelector('.hid'+i);lb.style.display=i<hid.length?'':'none';lb.querySelector('span').textContent=hid[i]||'';var cb=lb.querySelector('input');if(i>=hid.length)cb.checked=false;}}
    var t=qv(S,'t'),f=Math.cos(rad(t)),hid=M.HIDDEN[k],dn=0;for(var j=0;j<hid.length;j++)if(qv(S,'h'+j))dn++;var o1=f>=M.FRONT_OK,o2=dn===hid.length;if(o1&&touched)ang=true;if(o1&&o2&&touched)hit[k]=1;
    board(S.querySelector('.board'),[['front width cos '+t+'° = '+num(f,3),o1?'Readability':'to 0.94 or more',o1],['Decide from the back only '+dn+'/'+hid.length,o2?'All set':'Not yet',o2]]);
    var s=sv(S,'.g1',430,320,'Front view');figArt(s,215,300,280,{who:k,costume:true,mode:'color',turn:t});
    var s2=sv(S,'.g2',430,320,'Back view');figArt(s2,215,300,280,{who:k,costume:true,mode:o2?'color':'gray',back:true});
    say(S.querySelector('.talk'),[o1&&o2?['doctor','e08','Doctor','Front and back designs are all set. Now you won’t get stuck drawing from any angle.']:['teacher','e01','Drawing Teacher',!o1?'In design drawings, turn the body less: within 20°.':'Set the things visible only from behind, one at a time.']]);
    missions(S.querySelector('.missions'),[ang,Object.keys(hit).length>=1,Object.keys(hit).length>=5],touched);}
  wire(S,upd);upd();}
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='Find the concept (e.g., distance, mean, interpolation)';inp.setAttribute('aria-label','Search the knowledge index');
  var TY={Concept:'Concept',Method:'Method',Analogy:'Analogy',Application:'Use',OpenQuestion:'Open questions'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">Neighbors: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">See the explanation →</a></div>';}).join('');}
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

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='Could not load the experiment.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* ---------- 외국어판: 그림 안 글자가 상자·옆 글자·그림 밖으로 넘치면 글자 크기만 줄인다 ---------- */
(function(){
  var T=0;
  function bb(e){try{return e.getBBox();}catch(x){return null;}}
  function shrink(t,k){var b=+t.dataset.fs0||parseFloat(getComputedStyle(t).fontSize)||12;t.dataset.fs0=b;var c=parseFloat(t.style.fontSize)||b;t.style.fontSize=Math.max(b*0.55,c*k).toFixed(2)+'px';}
  function one(svg){
    var vb=svg.viewBox&&svg.viewBox.baseVal;if(!vb||!vb.width||!svg.getClientRects().length)return;
    var ts=[].slice.call(svg.querySelectorAll('text')).filter(function(t){return !t.closest('[transform],defs')&&t.textContent.trim().length>1;});if(!ts.length)return;
    var rs=[].slice.call(svg.querySelectorAll('rect')).filter(function(r){return !r.closest('[transform],defs');}).map(bb).filter(function(r){return r&&r.width>24&&r.height>12&&r.height<90&&r.width<vb.width*0.8;});
    ts.forEach(function(t){t.style.fontSize='';
      var b=bb(t);if(!b||!b.width)return;
      var L=vb.x+2,R=vb.x+vb.width-2,an=getComputedStyle(t).textAnchor,x=an==='middle'?b.x+b.width/2:an==='end'?b.x+b.width:b.x;
      var room=an==='middle'?2*Math.min(x-L,R-x):an==='end'?x-L:R-x;if(room>20&&b.width>room)shrink(t,room/b.width);
      b=bb(t);var cy=b.y+b.height/2;
      rs.forEach(function(r){if(cy<r.y||cy>r.y+r.height||x<r.x-1||x>r.x+r.width+1)return;if(an!=='middle'&&b.width>r.width*2.2)return;
        var w=an==='middle'?2*Math.min(x-r.x,r.x+r.width-x)-4:an==='end'?x-r.x-3:r.x+r.width-x-3;
        if(w>r.width*0.5&&b.width>w){shrink(t,w/b.width);b=bb(t);}});
    });
    for(var n=0;n<3;n++){var B=ts.map(bb),hit=false;
      for(var i=0;i<ts.length;i++)for(var j=i+1;j<ts.length;j++){var p=B[i],q=B[j];if(!p||!q)continue;
        var oy=Math.min(p.y+p.height,q.y+q.height)-Math.max(p.y,q.y),ox=Math.min(p.x+p.width,q.x+q.width)-Math.max(p.x,q.x);
        if(oy>Math.min(p.height,q.height)*0.5&&ox>-4&&ox<Math.min(p.width,q.width)*0.9){var k=Math.max(0.7,1-(ox+6)/(p.width+q.width));shrink(ts[i],k);shrink(ts[j],k);B[i]=bb(ts[i]);B[j]=bb(ts[j]);hit=true;}}
      if(!hit)break;}
  }
  function run(){T=0;document.querySelectorAll('svg[viewBox]').forEach(function(s){if(s.querySelector('text'))one(s);});}
  function ask(){if(!T)T=requestAnimationFrame(run);}
  ['input','change','click'].forEach(function(e){document.addEventListener(e,ask);});
  window.addEventListener('load',function(){ask();setTimeout(ask,400);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ask);
  if('IntersectionObserver' in window)document.addEventListener('DOMContentLoaded',function(){var o=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;}))ask();});document.querySelectorAll('.panel,.scene').forEach(function(p){o.observe(p);});});
})();
