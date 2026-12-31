/* The Karani Line: welcome animation, option F "Map + train". Self-contained: builds its own overlay, needs only intro-f.css.
   Beats 1 and 2 are option B's (the tangle of real lines, then home). Beat 3: a train rushes through and wipes the old map away;
   in its wake are the title and his two lines as a route strip; a second train pulls in, and the picture opens like its doors.
   window.KLIntro = {play, skip}. It never plays by itself, except for the test hook ?introAt=<ms> (render paused at that time). */
(function(){
'use strict';
var D=document,R=D.documentElement,SVGNS='http://www.w3.org/2000/svg';
/* the timetable, in ms */
var T={lines:150,lineStep:105,card:320,cardStep:50,b1out:3300,star:3500,say2:3650,say2out:6350,say3:6500,
 rush:7900,rushDur:1300,t2:9450,t2Dur:1650,doors:11150,reveal:11700,out:1000};
var EASE='cubic-bezier(.2,.75,.2,1)',RUN='cubic-bezier(.4,.1,.3,1)';
/* true line colours */
var C={pur:'#b933ad',grn:'#00933c',org:'#ff6319',yel:'#fccc0a',blu:'#0039a6',red:'#ee352e',lime:'#6cbe45',brn:'#996633',gry:'#a7a9ac'};
/* the tangle: [colour, bullet, starting edge, position along it, heading]. Headings: 0 E, 1 SE, 2 S, 3 SW, 4 W, 5 NW, 6 N, 7 NE */
var TANGLE=[['pur','7','l',.2,0],['red','1','t',.14,2],['yel','N','r',.3,4],['brn','J','b',.27,6],['blu','E','l',.55,0],['grn','4','t',.43,2],
 ['org','F','r',.7,4],['lime','G','t',.73,2],['gry','L','l',.86,0],['org','D','b',.6,6],['blu','A','l',.03,1],['yel','R','b',.9,6]];
var WORK=['Flushing Food Mart','NYC DOT','Balyasny','NBCUniversal','LinkedIn'],SCHOOL=['Bronx Science','Princeton'];
var HOMETR=[['F','org'],['M','org'],['R','yel'],['E','blu']];
var run=null,A=function(){};

function flag(re){try{return re.exec(location.search||'')}catch(e){return null}}
function still(){try{return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}}
function h(tag,cls,txt,par){var e=D.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e}
function s(tag,at,par){var e=D.createElementNS(SVGNS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function px(el,o){for(var k in o)el.style[k]=typeof o[k]=='number'?o[k].toFixed(1)+'px':o[k]}
/* time fraction at which an animation eased with RUN reaches a given progress */
function when(p){function c(t,a,b){var u=1-t;return 3*u*u*t*a+3*u*t*t*b+t*t*t}var lo=0,hi=1,m=.5;for(var i=0;i<22;i++){m=(lo+hi)/2;if(c(m,.1,1)<p)lo=m;else hi=m}return c(m,.4,.3)}
/* a polyline with rounded corners */
function pathD(p,r){var d='M'+p[0][0].toFixed(1)+','+p[0][1].toFixed(1);for(var i=1;i<p.length-1;i++){var a=p[i-1],b=p[i],c=p[i+1],la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]);
  if(!la||!lc)continue;var k=Math.min(r,la/2),m=Math.min(r,lc/2);
  d+='L'+(b[0]+(a[0]-b[0])/la*k).toFixed(1)+','+(b[1]+(a[1]-b[1])/la*k).toFixed(1)+'Q'+b[0].toFixed(1)+','+b[1].toFixed(1)+' '+(b[0]+(c[0]-b[0])/lc*m).toFixed(1)+','+(b[1]+(c[1]-b[1])/lc*m).toFixed(1)}
 var z=p[p.length-1];return d+'L'+z[0].toFixed(1)+','+z[1].toFixed(1)}
function bullet(par,r,ch,col,cls){var g=s('g',{class:cls||'klf-bul'},par);s('circle',{r:r,fill:C[col]},g);
 var t=s('text',{y:(r*.4).toFixed(2),'font-size':(r*1.22).toFixed(2),'text-anchor':'middle',fill:col=='yel'?'#000':'#fff'},g);t.textContent=ch;return g}
/* draw a path on, with something riding its head */
function drawOn(pathEl,L,delay,dur,rider,unit){
 A(pathEl,[{strokeDashoffset:(L+2).toFixed(1)},{strokeDashoffset:0}],delay,dur,RUN);
 if(!rider)return;var kf=[],N=Math.max(12,Math.min(44,Math.round(L/(unit||28))));
 for(var i=0;i<=N;i++){var q=pathEl.getPointAtLength(L*i/N);kf.push({offset:i/N,transform:'translate('+q.x.toFixed(2)+'px,'+q.y.toFixed(2)+'px)'})}
 A(rider,kf,delay,dur,RUN)}

/* ---- beat 1: the tangle of real lines ---- */
function tangle(par,W,H,narrow){
 var svg=s('svg',{class:'klf-tangle',viewBox:'0 0 '+W+' '+H,preserveAspectRatio:'xMidYMid slice','aria-hidden':'true',focusable:'false'},par);
 var rnd=rng(71),sw=narrow?6.5:10,m=narrow?24:36,br=narrow?10.5:15,DX=[1,1,0,-1,-1,-1,0,1],DY=[0,1,1,1,0,-1,-1,-1],gl=s('g',{},svg),gd=s('g',{},svg),gb=s('g',{},svg);
 function inside(x,y,k){return x>=k&&x<=W-k&&y>=k&&y<=H-k}
 TANGLE.forEach(function(ln,n){
  var e=ln[2],f=ln[3],d0=ln[4],x=e=='l'?-40:e=='r'?W+40:f*W,y=e=='t'?-40:e=='b'?H+40:f*H,horiz=d0==0||d0==4,base=d0%2?Math.max(W,H):horiz?W:H,sm=Math.min(W,H);
  var hd=d0,pts=[[x,y]],entered=false,done=false,guard=0,side=rnd()<.5?1:-1,first=true;
  while(!done&&guard++<40){
   var len=hd==d0?(first?.1+rnd()*.14:.12+rnd()*.2)*base:(.07+rnd()*.13)*sm,ux=DX[hd],uy=DY[hd],k=hd%2?Math.SQRT1_2:1,st=3;first=false;
   for(var g=0;g<len;g+=st){x+=ux*k*st;y+=uy*k*st;if(inside(x,y,m))entered=true;else if(entered){done=true;break}else if(g>len*3)break;if(!entered&&g+st>=len)len+=st}
   pts.push([x,y]);
   if(hd==d0){side=rnd()<.62?-side:side;hd=(d0+side+8)%8}else hd=d0}
  if(pts.length<2)return;
  var d=pathD(pts,narrow?12:20),cs=s('path',{class:'klf-case',d:d,'stroke-width':sw+(narrow?4:6)},gl),p=s('path',{class:'klf-ln',d:d,stroke:C[ln[0]],'stroke-width':sw},gl),L=p.getTotalLength();
  p.setAttribute('stroke-dasharray',(L+2).toFixed(1));cs.setAttribute('stroke-dasharray',(L+2).toFixed(1));
  var t0=T.lines+T.lineStep*n,dur=Math.max(1050,Math.min(1750,L*1.15)),b=bullet(gb,br,ln[1],ln[0]);
  A(cs,[{strokeDashoffset:(L+2).toFixed(1)},{strokeDashoffset:0}],t0,dur,RUN);
  drawOn(p,L,t0,dur,b);
  A(b,[{opacity:0},{opacity:1}],t0,120,'linear').effect.updateTiming({composite:'replace'});
  /* stations along the way */
  for(var at=(narrow?50:70)+rnd()*40;at<L-(narrow?46:64);at+=(narrow?54:78)+rnd()*(narrow?44:62)){var q=p.getPointAtLength(at);if(!inside(q.x,q.y,8))continue;
   var c=s('circle',{class:'klf-dot',cx:q.x.toFixed(1),cy:q.y.toFixed(1),r:narrow?4.2:6,'stroke-width':narrow?2:2.6},gd);
   A(c,[{transform:'scale(0)'},{transform:'scale(1.5)',offset:.55},{transform:'scale(1)'}],t0+dur*when(at/L)+30,380,'ease-out')}});
 /* the bullet's fade must not fight its ride: wrap opacity on the group instead */
 A(svg,[{opacity:1},{opacity:.13}],T.b1out,650,'ease-in-out');
 return svg}


/* ---- beat 2: home ---- */
function home(par,W){
 var svg=s('svg',{class:'klf-home',viewBox:'-32 -9 64 28',preserveAspectRatio:'xMidYMid meet','aria-hidden':'true',focusable:'false'},par);
 svg.style.width=Math.min(W*.9,500).toFixed(0)+'px';
 [0,1].forEach(function(i){var rp=s('circle',{class:'klf-rip',r:4.6},svg);A(rp,[{transform:'scale(.6)',opacity:0},{transform:'scale(1)',opacity:.9,offset:.12},{transform:'scale('+(3.6+i)+')',opacity:0}],T.star+330+i*260,1150,'cubic-bezier(.2,.6,.3,1)')});
 var pts='';for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,r=i%2?2.15:5.2;pts+=(Math.cos(a)*r).toFixed(2)+','+(Math.sin(a)*r).toFixed(2)+' '}
 var star=s('polygon',{class:'klf-star',points:pts},svg);
 A(star,[{opacity:0,transform:'scale(3.4) rotate(-70deg)'},{opacity:1,transform:'scale(.86) rotate(4deg)',offset:.62},{opacity:1,transform:'scale(1) rotate(0deg)'}],T.star,520,'cubic-bezier(.3,.6,.3,1)');
 var lab=s('text',{class:'klf-hlab',x:0,y:10.6,'text-anchor':'middle'},svg);lab.textContent='Forest Hills\u201371 Av';
 A(lab,[{opacity:0,transform:'translate(0,1.6px)'},{opacity:1,transform:'translate(0,0)'}],T.star+380,420,EASE);
 var gb=s('g',{},svg);HOMETR.forEach(function(t,i){var b=bullet(s('g',{transform:'translate('+((i-1.5)*4.6).toFixed(2)+',15.4)'},gb),1.9,t[0],t[1],'klf-bul klf-pop');
  A(b,[{transform:'scale(0)'},{transform:'scale(1.3)',offset:.6},{transform:'scale(1)'}],T.star+560+i*70,360,'ease-out')});
 return svg}

/* ---- the train, side on: flat cars, lit windows, a yellow K on the lead car. One car is 320 x 100, nose to the right ---- */
function r4(x,y,w,ht,cls,rx){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+ht+'" class="'+cls+'"'+(rx?' rx="'+rx+'"':'')+'/>'}
function kb(cx,cy,r){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" class="klf-kb"/><text x="'+cx+'" y="'+(cy+r*.42).toFixed(1)+'" font-size="'+(r*1.3).toFixed(1)+'" text-anchor="middle" class="klf-kt">K</text>'}
function carSvg(x,lead){
 var o='<g transform="translate('+x+',0)">';
 o+=r4(16,79,288,8,'klf-cn',2);[46,78,242,274].forEach(function(c){o+='<circle cx="'+c+'" cy="90" r="7.5" class="klf-cn"/><circle cx="'+c+'" cy="90" r="2.4" class="klf-ch"/>'});
 o+=lead?'<path class="klf-cb" d="M10,8H282Q317,8 317,42V73Q317,80 310,80H10Q3,80 3,73V15Q3,8 10,8Z"/>':r4(3,8,314,72,'klf-cb',7);
 o+=r4(4.5,21,lead?296:311,31,'klf-cn')+r4(4.5,59,311,5,'klf-cr');
 var wins=lead?[[10,30],[84,25],[113,25],[182,25],[211,25],[284,21]]:[[10,30],[84,17],[121,17],[182,25],[211,25],[280,30]];
 wins.forEach(function(w){o+=r4(w[0],25,w[1],23,'klf-cw',2)});
 if(lead)o+=kb(255,40,14)+'<circle cx="311" cy="68" r="3.2" class="klf-cw"/>';else o+=kb(111,36.5,8.5);
 (lead?[62,160]:[62,160,258]).forEach(function(c){o+=r4(c-17,18,34,61,'klf-gap')+
  '<g class="klf-dl">'+r4(c-17,18,17,61,'klf-dp')+r4(c-13,25,9,23,'klf-cw',1.5)+'</g><g class="klf-dr">'+r4(c,18,17,61,'klf-dp')+r4(c+4,25,9,23,'klf-cw',1.5)+'</g>'});
 if(!lead)o+=r4(317,60,9,6,'klf-cn');
 return o+'</g>'}
function train(par,n,cls,hpx){var vbw=n*326-6,o='',i;for(i=0;i<n;i++)o+=carSvg(i*326,i==n-1);
 var svg=s('svg',{class:'klf-train '+cls,viewBox:'0 0 '+vbw+' 100','aria-hidden':'true',focusable:'false'},par);svg.innerHTML=o;
 var w=hpx*vbw/100;px(svg,{width:w,height:hpx});return {el:svg,w:w,u:hpx/100}}

/* ---- his two lines as a route strip ---- */
function strip(par,W,narrow){
 var sw=Math.min(W-(narrow?24:120),980),rot=sw<880,pl=rot?16:84,pr=rot?(narrow?54:84):84,yY=rot?(narrow?96:112):46,yO=yY+(narrow?36:44),ht=yO+(narrow?30:36),lw=narrow?6:8,dr=narrow?5.5:7;
 var svg=s('svg',{class:'klf-strip'+(rot?' klf-rot':''),viewBox:'0 0 '+sw+' '+ht,'aria-hidden':'true',focusable:'false'},par),dots=[];px(svg,{width:sw,height:ht});
 [[C.yel,yY],[C.org,yO]].forEach(function(l){s('path',{class:'klf-rl',d:'M'+pl+','+l[1]+'H'+(sw-pr),stroke:l[0],'stroke-width':lw},svg)});
 WORK.forEach(function(nm,i){var x=pl+(sw-pl-pr)*i/(WORK.length-1),t;
  if(rot){t=s('text',{class:'klf-sl',x:0,y:0,'text-anchor':'start',transform:'translate('+(x+3).toFixed(1)+','+(yY-dr-7)+') rotate(-40)'},svg)}
  else t=s('text',{class:'klf-sl',x:x.toFixed(1),y:yY-dr-11,'text-anchor':'middle'},svg);
  t.textContent=nm;dots.push([s('circle',{class:'klf-sd',cx:x.toFixed(1),cy:yY,r:dr},svg),t])});
 SCHOOL.forEach(function(nm,i){var x=pl+(sw-pl-pr)*(i?.76:.24),t=s('text',{class:'klf-sl',x:x.toFixed(1),y:yO+dr+(narrow?17:21),'text-anchor':'middle'},svg);
  t.textContent=nm;dots.push([s('circle',{class:'klf-sd',cx:x.toFixed(1),cy:yO,r:dr},svg),t])});
 return dots}

function fit(o,W,H,narrow){try{
 [].forEach.call(o.querySelectorAll('.klf-name'),function(nm){nm.style.fontSize='100px';var w=nm.scrollWidth||nm.getBoundingClientRect().width,cw=Math.min(W-(narrow?28:120),1080);
  if(w)nm.style.fontSize=Math.max(20,Math.min(cw/w*100*.98,H*.17,170)).toFixed(1)+'px'});
 o.style.setProperty('--klf-f',Math.max(26,Math.min(W/(narrow?8.6:11),H/9.5,90)).toFixed(1)+'px')}catch(e){}}

function words(el,parts,t0,step){var n=0;parts.forEach(function(part,pi){part[0].split(' ').forEach(function(w,wi){if(pi||wi)el.appendChild(D.createTextNode(' '));
  var sp=h('span',part[1]?'klf-hi':'',w,el);A(sp,[{opacity:0,transform:'translateY(.5em)'},{opacity:1,transform:'translateY(0)'}],t0+step*n++,480)})});return n}

function build(isStill){
 var W=R.clientWidth||innerWidth||1200,H=innerHeight||R.clientHeight||800,anims=[],narrow=W<700;
 A=function(el,kf,delay,dur,ease){var a=el.animate(kf,{delay:delay,duration:dur,fill:'both',easing:ease||EASE});anims.push(a);return a};
 var o=h('div','kl-intro kl-f'+(narrow?' klf-narrow':''));o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Welcome to the Karani Line');o.tabIndex=-1;
 D.body.appendChild(o);

 /* ---- the old world: the tangle, then home ---- */
 var old=h('div','klf-old',null,o),bg=h('div','klf-bg',null,old);
 tangle(bg,W,H,narrow);
 var card=h('div','klf-card',null,bg),stripe=h('div','klf-stripe',null,card);
 ['pur','grn','org','yel','blu','red','lime','brn','gry'].forEach(function(k){h('i',null,null,stripe).style.background=C[k]});
 var say1=h('p','klf-say1',null,card);
 words(say1,[['Growing up, I was fascinated by the',0],['subway system.',1]],T.card+160,T.cardStep);
 A(card,[{opacity:0,transform:'translate(-50%,-50%) scale(.94)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],T.card,420);
 A(card,[{opacity:1,transform:'translate(-50%,-50%)'},{opacity:0,transform:'translate(-50%,calc(-50% - 22px))'}],T.b1out,360,'ease-in').effect.updateTiming({fill:'forwards'});
 var mid=h('div','klf-mid',null,old);home(mid,W);
 var txt=h('div','klf-txt',null,mid),b2=h('div','klf-b2',null,txt),say2=h('p','klf-say',null,b2);
 words(say2,[['New York has always been',0],['home.',1]],T.say2,60);
 A(b2,[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-14px)'}],T.say2out,260,'ease-in').effect.updateTiming({fill:'forwards'});
 var b3=h('div','klf-b3',null,txt),say3=h('p','klf-say',null,b3);
 words(say3,[['So I made',0],['my own system.',1]],T.say3,70);
 var rule=h('div','klf-rule',null,b3);A(rule,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],T.say3+420,480);
 /* once the train has gone by, the old world is no longer there */
 A(old,[{opacity:1},{opacity:0}],T.rush+T.rushDur,1,'linear');

 /* ---- the new world, in the train's wake. Built twice: one copy per door leaf ---- */
 var hr=Math.round(Math.max(110,Math.min(H*.24,230))),hc=Math.round(Math.max(62,Math.min(H*.13,120,W*.3))),sl=Math.round(H*.11);
 var wake=h('div','klf-wake',null,o),leaves=[],allDots=[],t2w=0;
 ['l','r'].forEach(function(side,n){
  var lf=h('div','klf-leaf klf-'+side,null,wake);if(n)lf.setAttribute('aria-hidden','true');
  var col=h('div','klf-col',null,lf);col.style.paddingBottom=(hc+Math.max(64,H*.09)+10).toFixed(0)+'px';
  var prev=h('p','klf-prev','Growing up, I was fascinated by the subway system. New York has always been home.',col);if(!isStill)prev.style.display='none';
  var kick=h('p','klf-kick',null,col);kick.appendChild(D.createTextNode('So I made '));h('span','klf-khi','my own system.',kick);
  var name=h('p','klf-name','The Karani Line',col);
  allDots.push(strip(col,W,narrow));
  /* the second train, which stops with its middle doors on the seam */
  var bed=h('div','klf-bed',null,lf);bed.style.bottom=Math.max(64,H*.09).toFixed(0)+'px';bed.style.height=hc+'px';
  var t2=train(bed,3,'klf-t2',hc),stop=W/2-486*t2.u;t2w=t2.w;
  A(t2.el,[{transform:'translateX('+(-t2.w-40).toFixed(1)+'px)'},{transform:'translateX('+stop.toFixed(1)+'px)'}],T.t2,T.t2Dur,'cubic-bezier(.12,.62,.18,1)');
  [].forEach.call(t2.el.querySelectorAll('.klf-dl'),function(d){A(d,[{transform:'translateX(0)'},{transform:'translateX(-15.5px)'}],T.doors,420,'cubic-bezier(.5,0,.2,1)')});
  [].forEach.call(t2.el.querySelectorAll('.klf-dr'),function(d){A(d,[{transform:'translateX(0)'},{transform:'translateX(15.5px)'}],T.doors,420,'cubic-bezier(.5,0,.2,1)')});
  leaves.push(lf)});

 /* ---- the first train: it rushes through, and its tail is the edge of the wipe ---- */
 var rush=h('div','klf-rush',null,o),t1=train(rush,5,'klf-t1',hr);t1.el.style.top=((H-hr)/2).toFixed(0)+'px';
 var x0=-t1.w-sl-90,x1=W+sl+30,IN=70,e0=x0+IN,e1=x1+IN,rnd=rng(7),i;
 for(i=0;i<22;i++){var sy=rnd()*H,band=sy>(H-hr)/2-12&&sy<(H+hr)/2+12,back=i<12,sx=back?-80-rnd()*520:IN+40+rnd()*(t1.w*.8),len=110+rnd()*420;
  if(band){if(!back)continue;sy=(H-hr)/2+hr*(.2+.5*rnd());sx=-len-10-rnd()*120}
  var st=h('i','klf-streak'+(back?' klf-sb':''),null,rush);px(st,{left:back&&!band?Math.min(sx,-len*.4):sx,top:sy,width:len,height:2+Math.round(rnd()*3)})}
 /* the train keeps its speed until its slipstream has left the screen too */
 A(rush,[{transform:'translateX('+x0.toFixed(1)+'px)'},{transform:'translateX('+(x1+760).toFixed(1)+'px)'}],T.rush,T.rushDur*(x1+760-x0)/(x1-x0),'linear');
 function poly(e){return 'polygon(-60px -8px,'+(e+sl).toFixed(1)+'px -8px,'+(e-sl).toFixed(1)+'px calc(100% + 8px),-60px calc(100% + 8px))'}
 A(wake,[{clipPath:poly(e0)},{clipPath:poly(e1)}],T.rush,T.rushDur,'linear');

 var skip=h('button','klf-skip',isStill?'Close':'Skip',o);skip.type='button';
 fit(o,W,H,narrow);
 /* each station pops as the wipe uncovers it */
 allDots.forEach(function(dots){dots.forEach(function(d){var b=d[0].getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2,
  t=T.rush+T.rushDur*Math.max(0,Math.min(1,(x-sl*(1-2*y/H)-e0)/(e1-e0)))+30;
  A(d[0],[{transform:'scale(0)'},{transform:'scale(1.55)',offset:.55},{transform:'scale(1)'}],t,420,'ease-out');
  A(d[1],[{opacity:0},{opacity:1}],t+60,360,'ease-out')})});

 /* the handoff: the whole picture parts like a pair of doors */
 var out=[];
 function O(el,kf,delay,dur,ease){var a=A(el,kf,delay,dur,ease);out.push(a);return a}
 O(skip,[{opacity:1},{opacity:0}],T.reveal,240,'linear');
 O(leaves[0],[{transform:'translateX(0)'},{transform:'translateX(-51%)'}],T.reveal,T.out,'cubic-bezier(.62,0,.22,1)');
 var last=O(leaves[1],[{transform:'translateX(0)'},{transform:'translateX(51%)'}],T.reveal,T.out,'cubic-bezier(.62,0,.22,1)');
 return {o:o,skip:skip,anims:anims,out:out,last:last,P:{W:W,H:H,narrow:narrow}}}

function lock(on){if(!run)return;
 if(on){R.classList.add('kl-intro-on');run.inert=[];[].forEach.call(D.body.children,function(c){if(c!==run.o&&!c.inert&&c.tagName!='SCRIPT'){try{c.inert=true;run.inert.push(c)}catch(e){}}})}
 else{R.classList.remove('kl-intro-on');(run.inert||[]).forEach(function(c){try{c.inert=false}catch(e){}});run.inert=[];
  if(run.back){var b=run.back;run.back=null;try{if(D.contains(b))b.focus({preventScroll:true})}catch(e){}}}}

function teardown(){var r=run;if(!r){R.classList.remove('kl-intro-on');return}
 try{lock(false)}catch(e){R.classList.remove('kl-intro-on')}
 run=null;clearTimeout(r.dog);
 try{D.removeEventListener('keydown',onKey,true);removeEventListener('resize',resized);clearTimeout(r.rz)}catch(e){}
 try{(r.anims||[]).forEach(function(a){a.onfinish=null;a.cancel()})}catch(e){}
 try{if(r.o&&r.o.parentNode)r.o.parentNode.removeChild(r.o)}catch(e){}}

/* the page is handed back as the doors part */
function leave(){if(!run||run.leaving)return;run.leaving=true;run.o.classList.add('kl-leaving');lock(false)}

/* skip jumps straight to the stopped train and lets the doors open onto the page */
function skip(){if(!run)return;if(run.still||run.leaving&&!run.frozen)return teardown();
 try{leave();run.frozen=false;run.anims.forEach(function(a){var end=a.effect.getComputedTiming().endTime;if(end<=T.reveal)return a.finish();if((a.currentTime||0)<T.reveal)a.currentTime=T.reveal;if(a.playState=='paused')a.play()});
  clearTimeout(run.dog);run.dog=setTimeout(teardown,T.out+1500)}catch(e){teardown()}}

function onKey(e){if(!run||e.altKey||e.ctrlKey||e.metaKey)return;var k=e.key;
 if(k=='Escape'||k=='Esc'||k=='Enter'||k==' '||k=='Spacebar'){e.preventDefault();e.stopPropagation();skip()}
 else if(k=='Tab'){e.preventDefault();try{run.skip.focus()}catch(x){}}}

function start(opt,resume){
 var isStill=run.still,b=build(isStill);run.o=b.o;run.skip=b.skip;run.anims=b.anims;run.P=b.P;run.leaving=false;
 b.o.addEventListener('click',function(e){if(run&&run.still&&e.target!==run.skip)return;skip()});
 if(isStill){b.o.classList.add('klf-static');b.out.forEach(function(a){a.cancel()});
  b.anims.forEach(function(a){if(b.out.indexOf(a)<0)try{a.pause();a.currentTime=T.reveal}catch(e){}});b.skip.focus({preventScroll:true});return}
 /* a silent clock: when it reaches the reveal, give the page back */
 var clock=b.o.animate([],{duration:T.reveal});clock.onfinish=leave;run.anims.push(clock);run.clock=clock;
 b.last.onfinish=teardown;
 if(opt.at!=null){run.frozen=true;run.anims.forEach(function(a){a.pause();a.currentTime=opt.at});if(opt.at>=T.reveal)leave()}
 else if(resume)run.anims.forEach(function(a){a.currentTime=resume});
 else run.t0=performance.now();
 try{b.o.focus({preventScroll:true})}catch(e){}}

/* the layout is measured in pixels, so a resized window gets a fresh one at the same moment of the timeline */
function resized(){if(!run)return;clearTimeout(run.rz);run.rz=setTimeout(function(){if(!run||run.leaving)return;
 try{var W=R.clientWidth||innerWidth,H=innerHeight;if(Math.abs(W-run.P.W)<8&&Math.abs(H-run.P.H)<130)return;
  var t=run.frozen||run.still?0:Math.max(0,performance.now()-run.t0),old=run.o,oa=run.anims;
  oa.forEach(function(a){a.onfinish=null;a.cancel()});if(old&&old.parentNode)old.parentNode.removeChild(old);
  start(run.opt,t)}catch(e){teardown()}},140)}

function play(opt){opt=opt||{};if(run)return;
 try{if(!D.body||!R.animate)throw 0;
  run={still:opt.at==null&&still(),opt:opt,back:D.activeElement&&D.activeElement!==D.body?D.activeElement:null,inert:[]};
  lock(true);start(opt,0);
  addEventListener('resize',resized);
  D.addEventListener('keydown',onKey,true);
  if(!run.still&&opt.at==null)run.dog=setTimeout(teardown,T.reveal+T.out+2500);
 }catch(e){try{var x=D.querySelectorAll('.kl-intro.kl-f');for(var i=0;i<x.length;i++)x[i].parentNode.removeChild(x[i])}catch(e2){}
  if(run)run.o=null;teardown()}}

/* ---- boot: define the API; only the test hook plays by itself ---- */
try{
 window.KLIntro={play:function(){play()},skip:skip};
 var atM=flag(/[?&]introAt=(\d+)/);
 if(atM){var go=function(){play({at:+atM[1]})};if(D.readyState=='complete')go();else addEventListener('load',go)}
}catch(e){try{teardown()}catch(e2){R.classList.remove('kl-intro-on')}}
})();
