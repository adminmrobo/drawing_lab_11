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
