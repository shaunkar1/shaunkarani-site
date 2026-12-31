/* The Karani Line: welcome animation, option G "Ride into map". Self-contained: builds its own overlay, needs only intro-g.css.
   window.KLIntro = {play, skip}. It never plays by itself, except for the test hook ?introAt=<ms> (render paused at that time).
   The picture: you are inside a subway car. The route map hanging on the wall draws itself as a tangle of real lines while tunnel
   lights streak past the windows; the train bursts above ground and the tangle fades to one star, home; then the map clears and
   his own two lines draw, their seven stations lighting like next-stop lamps, while the train slows into a station whose sign
   reads THE KARANI LINE, and the car parts like a pair of doors onto the page. */
(function(){
'use strict';
var D=document,R=D.documentElement,SVGNS='http://www.w3.org/2000/svg';
/* the timetable, in ms */
var T={say:150,lines:200,lineStep:90,b2:3700,star:3950,b3:7300,clear:7250,own:7750,ownDur:1050,lights:8550,lightStep:210,ttl:8900,ttlStep:30,
 ext:3350,stop:10100,sub:9500,hold:11000,reveal:11400,out:1000};
var V=290;                    /* tunnel speed, in window-heights/100 per second */
var EASE='cubic-bezier(.2,.75,.2,1)',RUN='cubic-bezier(.4,.1,.3,1)',ROLL='cubic-bezier(.6,0,.2,1)';
var EXT='cubic-bezier(.33,.42,.6,1)';/* cruising, then a long brake into the station */
/* true line colours */
var C={pur:'#b933ad',grn:'#00933c',org:'#ff6319',yel:'#fccc0a',blu:'#0039a6',red:'#ee352e',lime:'#6cbe45',brn:'#996633',gry:'#a7a9ac'};
/* the tangle: [colour, bullet, starting edge, position along it, heading]. Headings: 0 E, 1 SE, 2 S, 3 SW, 4 W, 5 NW, 6 N, 7 NE */
var TANGLE=[['pur','7','l',.2,0],['red','1','t',.14,2],['yel','N','r',.3,4],['brn','J','b',.27,6],['blu','E','l',.55,0],['grn','4','t',.43,2],
 ['org','F','r',.7,4],['lime','G','t',.73,2],['gry','L','l',.86,0],['org','D','b',.6,6],['blu','A','l',.03,1],['yel','R','b',.9,6]];
/* his own system, on a 100 x 96 sheet. [name, x, y, label anchor, label dx, label dy] */
var SCHOOLLINE={c:'org',b:'S',name:'School',pts:[[60,9],[60,14],[32,42],[32,62],[10,84]],st:[['Bronx Science',60,9,'start',4.6,1.2],['Princeton',10,84,'start',4.8,1.4]]};
var WORKLINE={c:'yel',b:'W',name:'Work',pts:[[80,26],[58,26],[42,42],[42,79]],st:[['Flushing Food Mart',80,26,'middle',0,-5.2],['Balyasny',42,43,'start',4.6,1.2],['NBCUniversal',42,52,'start',4.6,1.2],['LinkedIn',42,61,'start',4.6,1.2],['NYC DOT',42,79,'start',4.6,1.2]]};
var STAGE=[50,38],HOME=[84,51],HOMETR=[['F','org'],['M','org'],['R','yel'],['E','blu']];
var run=null;

function flag(re){try{return re.exec(location.search||'')}catch(e){return null}}
function still(){try{return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}}
function h(tag,cls,txt,par){var e=D.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e}
function s(tag,at,par){var e=D.createElementNS(SVGNS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}
function f1(n){return (+n).toFixed(1)}
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* time fraction at which an animation eased with RUN reaches a given progress */
function when(p){function c(t,a,b){var u=1-t;return 3*u*u*t*a+3*u*t*t*b+t*t*t}var lo=0,hi=1,m=.5;for(var i=0;i<22;i++){m=(lo+hi)/2;if(c(m,.1,1)<p)lo=m;else hi=m}return c(m,.4,.3)}
/* a polyline with rounded corners */
function pathD(p,r){var d='M'+p[0][0].toFixed(1)+','+p[0][1].toFixed(1);for(var i=1;i<p.length-1;i++){var a=p[i-1],b=p[i],c=p[i+1],la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]);
  if(!la||!lc)continue;var k=Math.min(r,la/2),m=Math.min(r,lc/2);
  d+='L'+(b[0]+(a[0]-b[0])/la*k).toFixed(1)+','+(b[1]+(a[1]-b[1])/la*k).toFixed(1)+'Q'+b[0].toFixed(1)+','+b[1].toFixed(1)+' '+(b[0]+(c[0]-b[0])/lc*m).toFixed(1)+','+(b[1]+(c[1]-b[1])/lc*m).toFixed(1)}
 var z=p[p.length-1];return d+'L'+z[0].toFixed(1)+','+z[1].toFixed(1)}
function bullet(par,r,ch,col,cls){var g=s('g',{class:cls||'klg-bul'},par);s('circle',{r:r,fill:C[col]},g);
 var t=s('text',{y:(r*.4).toFixed(2),'font-size':(r*1.22).toFixed(2),'text-anchor':'middle',fill:col=='yel'?'#000':'#fff'},g);t.textContent=ch;return g}

/* ================= the map panel ================= */
/* beat 1: the tangle of real lines, drawn on the car's route map */
function tangle(par,W,H,A){
 var svg=s('svg',{class:'klg-tangle',viewBox:'0 0 '+f1(W)+' '+f1(H),preserveAspectRatio:'xMidYMid slice','aria-hidden':'true',focusable:'false'},par);
 var rnd=rng(71),k=Math.max(.8,Math.min(1.5,W/375)),sw=5.4*k,m=16*k,br=8.6*k,DX=[1,1,0,-1,-1,-1,0,1],DY=[0,1,1,1,0,-1,-1,-1],gl=s('g',{},svg),gd=s('g',{},svg),gb=s('g',{},svg);
 function inside(x,y,q){return x>=q&&x<=W-q&&y>=q&&y<=H-q}
 TANGLE.forEach(function(ln,n){
  var e=ln[2],f=ln[3],d0=ln[4],x=e=='l'?-24:e=='r'?W+24:f*W,y=e=='t'?-24:e=='b'?H+24:f*H,horiz=d0==0||d0==4,base=d0%2?Math.max(W,H):horiz?W:H,sm=Math.min(W,H);
  var hd=d0,pts=[[x,y]],entered=false,done=false,guard=0,side=rnd()<.5?1:-1,first=true;
  while(!done&&guard++<40){
   var len=hd==d0?(first?.1+rnd()*.14:.12+rnd()*.2)*base:(.07+rnd()*.13)*sm,ux=DX[hd],uy=DY[hd],kk=hd%2?Math.SQRT1_2:1,st=3;first=false;
   for(var g=0;g<len;g+=st){x+=ux*kk*st;y+=uy*kk*st;if(inside(x,y,m))entered=true;else if(entered){done=true;break}else if(g>len*3)break;if(!entered&&g+st>=len)len+=st}
   pts.push([x,y]);
   if(hd==d0){side=rnd()<.62?-side:side;hd=(d0+side+8)%8}else hd=d0}
  if(pts.length<2)return;
  var d=pathD(pts,11*k),cs=s('path',{class:'klg-case',d:d,'stroke-width':f1(sw+3.4*k)},gl),p=s('path',{class:'klg-ln',d:d,stroke:C[ln[0]],'stroke-width':f1(sw)},gl),L=p.getTotalLength(),da=(L+2).toFixed(1);
  p.setAttribute('stroke-dasharray',da);cs.setAttribute('stroke-dasharray',da);
  var t0=T.lines+T.lineStep*n,dur=Math.max(1050,Math.min(1750,L*1.6)),b=bullet(gb,br,ln[1],ln[0]);
  A(cs,[{strokeDashoffset:da},{strokeDashoffset:0}],t0,dur,RUN);
  A(p,[{strokeDashoffset:da},{strokeDashoffset:0}],t0,dur,RUN);
  /* the bullet rides the head of its line */
  var kf=[],N=Math.max(12,Math.min(40,Math.round(L/18)));
  for(var i=0;i<=N;i++){var q=p.getPointAtLength(L*i/N);kf.push({offset:i/N,opacity:i?1:0,transform:'translate('+q.x.toFixed(2)+'px,'+q.y.toFixed(2)+'px)'})}
  if(N>3)kf[1].opacity=1;
  A(b,kf,t0,dur,RUN);
  /* stations along the way */
  for(var at=44*k+rnd()*34*k;at<L-40*k;at+=46*k+rnd()*38*k){var q2=p.getPointAtLength(at);if(!inside(q2.x,q2.y,6))continue;
   var c=s('circle',{class:'klg-dot',cx:q2.x.toFixed(1),cy:q2.y.toFixed(1),r:f1(3.5*k),'stroke-width':f1(1.7*k)},gd);
   A(c,[{transform:'scale(0)'},{transform:'scale(1.5)',offset:.55},{transform:'scale(1)'}],t0+dur*when(at/L)+30,380,'ease-out')}});
 /* beat 2: it fades back to almost nothing; beat 3: the panel clears */
 var tot=T.clear+380-T.b2;
 A(svg,[{opacity:1,offset:0},{opacity:.14,offset:650/tot},{opacity:.14,offset:(T.clear-T.b2)/tot},{opacity:0,offset:1}],T.b2,tot,'linear');
 return svg}

/* beats 2 and 3: home, then his own two lines with their next-stop lamps */
function ownMap(par,A){
 var svg=s('svg',{class:'klg-map',viewBox:'0 0 100 96',preserveAspectRatio:'xMidYMid meet','aria-hidden':'true',focusable:'false'},par);
 var gl=s('g',{},svg),gt=s('g',{},svg),gs=s('g',{},svg),n=0;
 [[SCHOOLLINE,T.own],[WORKLINE,T.own+150]].forEach(function(o){var ln=o[0],t0=o[1],d=pathD(ln.pts,3.2);
  var cs=s('path',{class:'klg-ocase',d:d},gl),p=s('path',{class:'klg-own klg-'+ln.b,d:d},gl),L=p.getTotalLength(),da=(L+1).toFixed(2);
  p.setAttribute('stroke-dasharray',da);cs.setAttribute('stroke-dasharray',da);
  A(p,[{strokeDashoffset:da},{strokeDashoffset:0}],t0,T.ownDur,RUN);A(cs,[{strokeDashoffset:da},{strokeDashoffset:0}],t0,T.ownDur,RUN);
  ln.st.forEach(function(st){var best=0,bd=1e9;for(var i=0;i<=200;i++){var q=p.getPointAtLength(L*i/200),dd=Math.hypot(q.x-st[1],q.y-st[2]);if(dd<bd){bd=dd;best=i/200}}
   /* the socket appears as the line reaches it; the lamp comes on in its turn */
   var tDot=t0+T.ownDur*when(best),tLit=Math.max(T.lights+T.lightStep*n++,tDot+120),g=s('g',{transform:'translate('+st[1]+','+st[2]+')'},gs);
   var halo=s('circle',{class:'klg-halo klg-'+ln.b,r:2.4},g),c=s('circle',{class:'klg-odot',r:2.3},g),lamp=s('circle',{class:'klg-lamp',r:1.25},g);
   A(c,[{transform:'scale(0)'},{transform:'scale(1.4)',offset:.55},{transform:'scale(1)'}],tDot,400,'ease-out');
   A(lamp,[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1.5)',offset:.5},{opacity:1,transform:'scale(1)'}],tLit,320,'ease-out');
   A(halo,[{opacity:0,transform:'scale(.7)'},{opacity:.95,transform:'scale(1.2)',offset:.18},{opacity:0,transform:'scale(3.4)'}],tLit,760,'cubic-bezier(.2,.6,.3,1)');
   var tx=s('text',{class:'klg-olab',x:st[1]+st[4],y:st[2]+st[5],'text-anchor':st[3]},gt);tx.textContent=st[0];
   A(tx,[{opacity:0,transform:st[3]=='middle'?'translate(0,1.6px)':'translate(-2px,0)'},{opacity:1,transform:'translate(0,0)'}],tLit+40,360,EASE)})});
 /* the key: which line is which */
 var key=s('g',{class:'klg-key'},svg);
 [WORKLINE,SCHOOLLINE].forEach(function(ln,i){var y=75+i*8.4;bullet(s('g',{transform:'translate(66,'+y+')'},key),2.9,ln.b,ln.c);
  var t=s('text',{class:'klg-klab',x:71.2,y:y+1.35},key);t.textContent=ln.name});
 A(key,[{opacity:0,transform:'translate(0,2px)'},{opacity:1,transform:'translate(0,0)'}],T.own+T.ownDur-150,460,EASE);
 /* home: centre stage for beat 2, then it steps aside to where home sits on his own map */
 var hg=s('g',{transform:'translate('+STAGE[0]+','+STAGE[1]+')'},svg),stage=s('g',{},hg);
 A(stage,[{transform:'translate(0px,0px) scale(1.6)'},{transform:'translate('+(HOME[0]-STAGE[0])+'px,'+(HOME[1]-STAGE[1])+'px) scale(.6)'}],T.clear,620,ROLL);
 [0,1].forEach(function(i){var rp=s('circle',{class:'klg-rip',r:4.6},stage);A(rp,[{transform:'scale(.6)',opacity:0},{transform:'scale(1)',opacity:.9,offset:.12},{transform:'scale('+(3.6+i)+')',opacity:0}],T.star+330+i*260,1150,'cubic-bezier(.2,.6,.3,1)')});
 var pts='';for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,r=i%2?2.15:5.2;pts+=(Math.cos(a)*r).toFixed(2)+','+(Math.sin(a)*r).toFixed(2)+' '}
 var star=s('polygon',{class:'klg-star',points:pts},stage);
 A(star,[{opacity:0,transform:'scale(3.4) rotate(-70deg)'},{opacity:1,transform:'scale(.86) rotate(4deg)',offset:.62},{opacity:1,transform:'scale(1) rotate(0deg)'}],T.star,520,'cubic-bezier(.3,.6,.3,1)');
 var tag=s('g',{},stage);A(tag,[{opacity:1},{opacity:0}],T.clear-60,260,'ease-in');
 var lab=s('text',{class:'klg-hlab',x:0,y:10.6,'text-anchor':'middle'},tag);lab.textContent='Forest Hills-71 Av';
 A(lab,[{opacity:0,transform:'translate(0,1.6px)'},{opacity:1,transform:'translate(0,0)'}],T.star+380,420,EASE);
 HOMETR.forEach(function(t,i){var b=bullet(s('g',{transform:'translate('+((i-1.5)*4.6).toFixed(2)+',15.6)'},tag),1.9,t[0],t[1],'klg-bul klg-pop');
  A(b,[{transform:'scale(0)'},{transform:'scale(1.3)',offset:.6},{transform:'scale(1)'}],T.star+560+i*70,360,'ease-out')});
 return svg}

function panel(par,A){
 var pn=h('div','klg-panel',null,par);pn.setAttribute('aria-hidden','true');
 var ph=h('div','klg-ph',null,pn),row=h('div','klg-row',null,ph),seen={};
 TANGLE.forEach(function(l){if(seen[l[1]])return;seen[l[1]]=1;var b=h('b',l[0]=='yel'?'klg-k':'',l[1],row);b.style.background=C[l[0]]});
 A(row,[{transform:'translateY(0)',opacity:1},{transform:'translateY(-170%)',opacity:0}],T.ttl-260,420,ROLL);
 var name=h('p','klg-name',null,ph);
 'The Karani Line'.split('').forEach(function(ch,i){var sp=h('span',ch==' '?'klg-sp':'',ch==' '?'':ch,name);
  if(ch!=' ')A(sp,[{transform:'translateY(125%)'},{transform:'translateY(0)'}],T.ttl+T.ttlStep*i,540,'cubic-bezier(.16,.9,.2,1)')});
 var pm=h('div','klg-pm',null,pn),b=pm.getBoundingClientRect();
 tangle(pm,Math.max(160,b.width||360),Math.max(140,b.height||320),A);
 ownMap(pm,A);
 return pn}

/* ================= what is outside the windows ================= */
function rect(x,y,w,ht,cls,extra){return '<rect x="'+f1(x)+'" y="'+f1(y)+'" width="'+f1(w)+'" height="'+f1(ht)+'" class="'+cls+'"'+(extra||'')+'/>'}
function layer(par,len,body,cls){var svg=D.createElementNS(SVGNS,'svg');svg.setAttribute('viewBox','0 0 '+f1(len)+' 100');svg.setAttribute('class','klg-ly '+cls);
 svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.setAttribute('preserveAspectRatio','xMinYMin meet');svg.style.aspectRatio=f1(len)+' / 100';svg.innerHTML=body;par.appendChild(svg);return svg}

function underground(VW){
 var xp=V*T.b2/1000+VW/2,len=xp+250,o='',x,i,r=rng(11);
 o+=rect(0,0,xp,100,'klg-dark')+rect(0,84,xp,16,'klg-navy');
 o+='<path class="klg-cab" d="M0,26H'+f1(xp)+'M0,30.5H'+f1(xp)+'"/><path class="klg-cab2" d="M0,36H'+f1(xp)+'"/>';
 for(i=0;i<70;i++){x=r()*xp;o+=rect(x,38+r()*42,18+r()*60,.7,'klg-streak')}
 for(x=30;x<xp;x+=80){o+='<circle cx="'+f1(x+3)+'" cy="15.2" r="8.5" class="klg-glow"/>'+rect(x-6,14.4,18,1.6,'klg-must')}
 for(x=62;x<xp;x+=160)o+='<circle cx="'+f1(x)+'" cy="58" r="1.5" class="klg-sig"/>';
 /* tunnel columns, close to the glass */
 for(x=12;x<xp-10;x+=40)o+=rect(x,0,6,100,'klg-col');
 /* the portal, and the retaining wall falling away as the line climbs out */
 o+='<polygon class="klg-navy" points="'+f1(xp-.5)+',0 '+f1(xp+16)+',0 '+f1(xp+250)+',100 '+f1(xp-.5)+',100"/><path class="klg-cope" d="M'+f1(xp+16)+',0L'+f1(xp+250)+',100"/>'+rect(xp-9,0,9,100,'klg-paper2')+rect(xp-9,0,1.4,100,'klg-navy');
 return {len:len,svg:o}}

function skyline(len,seed,cls,wmin,wmax,hmin,hmax,gap,fancy,holes){
 var r=rng(seed),o='',x=-4,w,ht,y,k;
 while(x<len+10){w=wmin+r()*(wmax-wmin);ht=hmin+r()*(hmax-hmin);y=100-ht;
  var skip=false;(holes||[]).forEach(function(q){if(x+w>q[0]&&x<q[1])skip=true});
  if(!skip){o+=rect(x,y,w,ht+1,cls);k=r();
   if(fancy==1){if(k<.3)o+=rect(x+w*.2,y-6,w*.6,7,cls)+rect(x+w*.38,y-11,w*.24,6,cls)+rect(x+w*.48,y-20,w*.05+.5,10,cls);
    else if(k<.5)o+='<polygon class="'+cls+'" points="'+f1(x)+','+f1(y+.5)+' '+f1(x+w/2)+','+f1(y-9)+' '+f1(x+w)+','+f1(y+.5)+'"/>'+rect(x+w/2-.4,y-16,.8,8,cls);
    else if(k<.65)o+=rect(x+w*.3,y-4,w*.4,5,cls)}
   if(fancy==2){var wx,wy;for(wx=x+2.6;wx<x+w-3.4;wx+=4.6)for(wy=y+4;wy<84;wy+=5.6)if(r()<.46)o+=rect(wx,wy,1.9,2.7,'klg-must');
    if(k<.38){var tx=x+w*(.2+r()*.4);o+=rect(tx,y-9.5,7,6.5,cls)+'<polygon class="'+cls+'" points="'+f1(tx-.6)+','+f1(y-9.3)+' '+f1(tx+3.5)+','+f1(y-13)+' '+f1(tx+7.6)+','+f1(y-9.3)+'"/>'+rect(tx+.6,y-3.2,.8,4,cls)+rect(tx+5.6,y-3.2,.8,4,cls)}
    else if(k<.6)o+=rect(x+w*.55,y-4.5,w*.3,5,cls)+rect(x+w*.2,y-8,.7,8.5,cls)}}
  x+=w+(r()<gap?1.5+r()*5:-.4)}
 return o}

function bridge(x){var o='',t1=x,t2=x+120,dk=68,i,cx;
 o+=rect(x-90,dk,300,3,'klg-teal')+rect(x-90,dk+3,300,1,'klg-teal');
 [t1,t2].forEach(function(t){o+=rect(t-3.6,18,7.2,84,'klg-teal')+rect(t-5,16,10,3,'klg-teal')+'<path class="klg-arch" d="M'+f1(t-1.6)+',40V30a1.6,3 0 0 1 3.2,0V40Z"/>'});
 o+='<path class="klg-cb" d="M'+f1(x-90)+','+dk+'L'+f1(t1)+',19Q'+f1(x+60)+','+(dk+34)+' '+f1(t2)+',19L'+f1(x+210)+','+dk+'"/>';
 for(i=1;i<15;i++){cx=t1+i*8;var u=i/15;o+='<path class="klg-su" d="M'+f1(cx)+','+f1(19+(dk+34-19)*2*u*(1-u))+'V'+dk+'"/>'}
 for(i=1;i<8;i++){o+='<path class="klg-su" d="M'+f1(t1-i*11)+','+f1(19+(dk-19)*i*11/90)+'V'+dk+'"/><path class="klg-su" d="M'+f1(t2+i*11)+','+f1(19+(dk-19)*i*11/90)+'V'+dk+'"/>'}
 o+=rect(x-96,88,312,13,'klg-teal');
 return o}

/* wins: the windows, as [centre, width] in window-heights/100 from the left edge of the view */
function foreground(VW,Dfg,wins){
 var len=Dfg+VW+30,o='',x,st=Dfg-70;
 /* the el's own railing, and line-side poles */
 o+=rect(0,88,st,2,'klg-navy')+rect(0,94,st,1.2,'klg-navy');for(x=4;x<st;x+=13)o+=rect(x,88,1.3,12,'klg-navy');
 for(x=VW+120;x<st-150;x+=235)o+=rect(x,8,2.6,92,'klg-navy')+rect(x-9,13,20,1.8,'klg-navy')+rect(x-9,13,1.6,7,'klg-navy')+rect(x+9.4,13,1.6,7,'klg-navy');
 /* a truss bridge the train rattles across */
 var b0=640+VW*.5,bl=230,p='';o+=rect(b0,3,bl,3.4,'klg-navy')+rect(b0,84,bl,4,'klg-navy');
 for(x=b0;x<b0+bl-1;x+=46)p+='M'+f1(x)+',86L'+f1(x+23)+',4.5L'+f1(x+46)+',86';
 o+='<path class="klg-truss" d="'+p+'"/>';for(x=b0;x<=b0+bl+1;x+=46)o+=rect(x-1.6,3,3.2,85,'klg-navy');
 /* the station: canopy on columns, open to the skyline, and a name sign framed in each window */
 o+=rect(st,84,len-st,16,'klg-paper2')+rect(st,84,len-st,2.6,'klg-must')+rect(st,0,len-st,8.6,'klg-navy')+rect(st,8.6,len-st,1.7,'klg-must');
 var signs=wins.map(function(w){var tw=Math.min(w[1]*.84,124);return {c:Dfg+w[0],tw:tw,th:Math.max(tw*.2,15)}});
 function clear(c,pad){return signs.every(function(g){return Math.abs(c-g.c)>g.tw/2+pad})}
 for(x=st+22;x<len-4;x+=74)if(clear(x,7)){o+=rect(x-2.1,10,4.2,74,'klg-navy')+rect(x-4,10,8,2.6,'klg-navy')+rect(x-3.2,81.4,6.4,2.6,'klg-navy');
  if(clear(x+26,9))o+='<path class="klg-su2" d="M'+f1(x+26)+',10V17"/><circle cx="'+f1(x+26)+'" cy="20" r="3.3" class="klg-paper"/>'}
 signs.forEach(function(g){var ty=30;
  o+=rect(g.c-g.tw*.36,10,1.4,ty-9,'klg-navy')+rect(g.c+g.tw*.36-1.4,10,1.4,ty-9,'klg-navy');
  o+='<g class="klg-sign">'+rect(g.c-g.tw/2,ty,g.tw,g.th,'klg-navy klg-edge')+rect(g.c-g.tw/2+g.th*.1,ty+g.th*.1,g.tw-g.th*.2,g.th*.8,'klg-line-must')+
   '<text x="'+f1(g.c)+'" y="'+f1(ty+g.th*.72)+'" font-size="'+f1(g.th*.62)+'" text-anchor="middle" textLength="'+f1(g.tw-g.th*.75)+'" lengthAdjust="spacingAndGlyphs" class="klg-tx klg-fpaper">THE KARANI LINE</text></g>'});
 return {len:len,svg:o}}

function scene(sc,o,A){
 var b=sc.getBoundingClientRect(),u=b.height>20?100/b.height:.25,VW=Math.max(60,Math.min(b.width*u,520)),wins=[];
 [].forEach.call(o.querySelectorAll('.klg-hole'),function(hl){var q=hl.getBoundingClientRect(),c=(q.left+q.width/2-b.left)*u,w=q.width*u;
  if(w>8&&!wins.some(function(x){return Math.abs(x[0]-c)<2}))wins.push([c,w])});
 if(!wins.length)wins.push([VW/2,VW]);
 var mv=h('div','klg-mv',null,sc);h('div','klg-sun',null,mv);
 var span=T.stop-T.ext;
 function ext(len,body,cls,dist){var el=layer(mv,len,body,cls);A(el,[{transform:'translateX(0)'},{transform:'translateX('+(-dist/len*100).toFixed(4)+'%)'}],T.ext,span,EXT);return el}
 var Df=60,Dm=175,Dn=560,Dg=1400,L;
 L=Df+VW+12;ext(L,skyline(L,5,'klg-red',8,17,22,50,.25,0),'klg-far',Df);
 L=Dm+VW+12;var bx=Dm*.6+VW/2-60;ext(L,skyline(L,23,'klg-teal',9,20,34,70,.3,1,[[bx-84,bx+204]])+bridge(bx),'klg-mid',Dm);
 L=Dn+VW+12;ext(L,skyline(L,9,'klg-navy',15,30,20,47,.45,2),'klg-near',Dn);
 var fg=foreground(VW,Dg,wins);ext(fg.len,fg.svg,'klg-fg',Dg);
 var ug=underground(VW),ul=layer(mv,ug.len,ug.svg,'klg-ug');
 A(ul,[{transform:'translateX(0)'},{transform:'translateX(-100%)'}],0,ug.len/V*1000,'linear');
 /* daylight */
 var fl=h('div','klg-flash',null,sc);A(fl,[{opacity:0},{opacity:.42,offset:.25},{opacity:0}],T.b2-120,700,'ease-out');
 /* stepping out: the windows white out to the colour of the page */
 var wo=h('div','klg-flash',null,sc);A(wo,[{opacity:0},{opacity:1}],T.reveal-360,320,'cubic-bezier(.4,0,.8,1)');
 /* the car rocks a little until it stops */
 var a=mv.animate([{transform:'translateY(0)'},{transform:'translateY(-1.6px)',offset:.3},{transform:'translateY(.9px)',offset:.62},{transform:'translateY(0)'}],
  {duration:460,iterations:Math.floor((T.stop-500)/460),easing:'ease-in-out',fill:'both'});
 return a}

/* ================= the inside of the car, built twice: one copy per door leaf ================= */
function car(par,side,A,hidden){
 var lf=h('div','klg-leaf klg-'+side,null,par);if(hidden)lf.setAttribute('aria-hidden','true');
 h('div','klg-hole',null,lf);
 /* the car card: one sentence at a time, rolling like a destination sign */
 var card=h('div','klg-card',null,lf),faces=[];
 function face(parts){var f=h('p','klg-face',null,card);parts.forEach(function(p){if(p[1])h('em',null,p[0],f);else f.appendChild(D.createTextNode(p[0]))});faces.push(f);return f}
 face([['Growing up, I was fascinated by '],['the subway system.',1]]);
 face([['New York',1],[' has always been home.']]);
 var f3=h('div','klg-face klg-last',null,card);faces.push(f3);
 h('p','klg-pre','Growing up, I was fascinated by the subway system. New York has always been home.',f3);
 var big=h('p','klg-big',null,f3);big.appendChild(D.createTextNode('So I made '));h('em',null,'my own system.',big);
 var sub=h('p','klg-sub','Every station is a place I\u2019ve worked or studied.',f3);
 var IN=[{transform:'translateY(108%)'},{transform:'translateY(0)'}],OUT=[{transform:'translateY(0)'},{transform:'translateY(-108%)'}];
 A(faces[0],IN,T.say,620,'cubic-bezier(.2,.8,.2,1)');A(faces[0],OUT,T.b2,520,ROLL).effect.updateTiming({fill:'forwards'});
 A(faces[1],IN,T.b2,520,ROLL);A(faces[1],OUT,T.b3,520,ROLL).effect.updateTiming({fill:'forwards'});
 A(faces[2],IN,T.b3,520,ROLL);
 A(sub,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],T.sub,480);
 panel(lf,A);
 var bench=h('div','klg-bench',null,lf);bench.setAttribute('aria-hidden','true');for(var i=0;i<22;i++)h('i',null,null,bench);
 /* the doors */
 A(lf,[{transform:'translateX(0)'},{transform:'translateX('+(side=='l'?'-':'')+'51%)'}],T.reveal,T.out,'cubic-bezier(.7,0,.25,1)');
 return lf}

function build(isStill){
 var anims=[];
 var A=function(el,kf,delay,dur,ease){var a=el.animate(kf,{delay:delay,duration:dur,fill:'both',easing:ease||EASE});anims.push(a);return a};
 var o=h('div','kl-intro kl-g'+(isStill?' klg-static':''));o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Welcome to the Karani Line');o.tabIndex=-1;
 /* in the page first: the panel and the windows are measured as they are built */
 D.body.appendChild(o);
 try{var w=o.getBoundingClientRect().width;if(w)o.style.setProperty('--kg-h',Math.round(w/2)+'px')}catch(e){}
 var sc=h('div','klg-scene',null,o);sc.setAttribute('role','img');
 sc.setAttribute('aria-label','Inside a subway car: the route map on the wall becomes a map of two lines, Work and School, while the windows show a tunnel, then the skyline, then a station sign reading The Karani Line');
 car(o,'l',A,false);car(o,'r',A,true);
 var skip=h('button','klg-skip',isStill?'Close':'Skip',o);skip.type='button';
 anims.push(scene(sc,o,A));
 A(sc,[{opacity:1},{opacity:0}],T.reveal-30,400,'cubic-bezier(.4,0,.7,1)');
 A(skip,[{opacity:1},{opacity:0}],T.reveal,260,'linear');
 return {o:o,skip:skip,anims:anims}}

function lock(on){if(!run)return;
 if(on){R.classList.add('kl-intro-on');run.inert=[];[].forEach.call(D.body.children,function(c){if(c!==run.o&&!c.inert&&c.tagName!='SCRIPT'){try{c.inert=true;run.inert.push(c)}catch(e){}}})}
 else{R.classList.remove('kl-intro-on');(run.inert||[]).forEach(function(c){try{c.inert=false}catch(e){}});run.inert=[];
  if(run.back){var b=run.back;run.back=null;try{if(D.contains(b)&&b!==D.body)b.focus({preventScroll:true})}catch(e){}}}}

function drop(r){try{(r.anims||[]).forEach(function(a){a.onfinish=null;a.cancel()})}catch(e){}
 try{if(r.o&&r.o.parentNode)r.o.parentNode.removeChild(r.o)}catch(e){}}

function teardown(){R.classList.remove('kl-intro-pending');var r=run;if(!r){R.classList.remove('kl-intro-on');return}
 try{lock(false)}catch(e){R.classList.remove('kl-intro-on')}
 run=null;clearTimeout(r.dog);clearTimeout(r.rz);
 try{D.removeEventListener('keydown',onKey,true);removeEventListener('resize',onSize)}catch(e){}
 drop(r)}

/* the page is handed back as the doors start to open */
function leave(){if(!run||run.leaving)return;run.leaving=true;run.o.classList.add('kl-leaving');lock(false)}

/* skip jumps straight to the doors opening */
function skip(){if(!run)return;if(run.still||run.leaving&&!run.frozen)return teardown();
 try{leave();run.frozen=false;run.clock.onfinish=teardown;
  run.anims.forEach(function(a){var end=a.effect.getComputedTiming().endTime;if(end<=T.reveal)return a.finish();if((a.currentTime||0)<T.reveal)a.currentTime=T.reveal;if(a.playState=='paused')a.play()});
  clearTimeout(run.dog);run.dog=setTimeout(teardown,T.out+1500)}catch(e){teardown()}}

function onKey(e){if(!run||e.altKey||e.ctrlKey||e.metaKey)return;var k=e.key;
 if(k=='Escape'||k=='Esc'||k=='Enter'||k==' '||k=='Spacebar'){e.preventDefault();e.stopPropagation();skip()}
 else if(k=='Tab'){e.preventDefault();try{run.skip.focus()}catch(x){}}}

/* build the overlay and put every animation at one moment of the ride */
function mount(time){
 var b=build(run.still);run.o=b.o;run.skip=b.skip;run.anims=b.anims;
 /* silent clocks: one gives the page back when the doors start to open, one clears up when they are open */
 var gate=b.o.animate([],{duration:T.reveal});gate.onfinish=leave;run.anims.push(gate);
 run.clock=b.o.animate([],{duration:T.reveal+T.out,fill:'forwards'});run.anims.push(run.clock);
 b.o.addEventListener('click',function(e){if(run&&run.still&&e.target!==run.skip)return;skip()});
 if(run.still||run.frozen){var t=run.still?T.hold:run.at;run.anims.forEach(function(a){a.pause();a.currentTime=t});
  if(run.still){try{b.skip.focus({preventScroll:true})}catch(e){}return}
  if(t>=T.reveal)leave()}
 else{var t0=D.timeline.currentTime-(time||0);run.anims.forEach(function(a){try{a.startTime=t0}catch(e){}});run.clock.onfinish=teardown}
 try{b.o.focus({preventScroll:true})}catch(e){}}

/* the layout is measured in pixels, so a resized window gets a fresh car at the same moment of the ride */
function onSize(){if(!run)return;clearTimeout(run.rz);run.rz=setTimeout(function(){if(!run||run.leaving)return;
 try{var t=run.clock.currentTime||0,old={o:run.o,anims:run.anims};drop(old);mount(t)}catch(e){teardown()}},140)}

function play(opt){opt=opt||{};if(run)return;
 try{if(!D.body||!R.animate)throw 0;
  run={still:opt.at==null&&still(),frozen:opt.at!=null,at:opt.at,back:D.activeElement,inert:[]};
  mount(0);R.classList.remove('kl-intro-pending');lock(true);
  addEventListener('resize',onSize);
  D.addEventListener('keydown',onKey,true);
  if(!run.still&&!run.frozen)run.dog=setTimeout(teardown,T.reveal+T.out+2500);
 }catch(e){try{var x=D.querySelectorAll('.kl-intro.kl-g');for(var i=0;i<x.length;i++)x[i].parentNode.removeChild(x[i])}catch(e2){}
  if(run)run.o=null;teardown()}}

/* ---- boot: define the API; only the test hook plays by itself ---- */
try{
 window.KLIntro={play:function(){play()},skip:skip};
 var atM=flag(/[?&]introAt=(\d+)/);
 if(atM){var go=function(){play({at:+atM[1]})};if(D.readyState=='complete')go();else addEventListener('load',go)}
}catch(e){try{teardown()}catch(e2){R.classList.remove('kl-intro-pending','kl-intro-on')}}
})();
