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
