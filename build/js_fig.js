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
