/* The Karani Line: welcome animation, option B "The Map". Self-contained: builds its own overlay, needs only intro-b.css.
   window.KLIntro = {play, skip}. It never plays by itself, except for the test hook ?introAt=<ms> (render paused at that time). */
(function(){
'use strict';
var D=document,R=D.documentElement,SVGNS='http://www.w3.org/2000/svg';
/* the timetable, in ms */
var T={lines:150,lineStep:105,card:320,cardStep:50,b1out:2850,star:3100,say2:3250,say2out:5050,pan:5150,say3:5300,yl:5600,ylDur:1050,or:5800,orDur:1150,
 ttl:6900,ttlStep:30,hint:7350,reveal:8800,out:960};
var EASE='cubic-bezier(.2,.75,.2,1)',RUN='cubic-bezier(.4,.1,.3,1)';
/* true line colours */
var C={pur:'#b933ad',grn:'#00933c',org:'#ff6319',yel:'#fccc0a',blu:'#0039a6',red:'#ee352e',lime:'#6cbe45',brn:'#996633',gry:'#a7a9ac'};
/* the tangle: [colour, bullet, starting edge, position along it, heading]. Headings: 0 E, 1 SE, 2 S, 3 SW, 4 W, 5 NW, 6 N, 7 NE */
var TANGLE=[['pur','7','l',.2,0],['red','1','t',.14,2],['yel','N','r',.3,4],['brn','J','b',.27,6],['blu','E','l',.55,0],['grn','4','t',.43,2],
 ['org','F','r',.7,4],['lime','G','t',.73,2],['gry','L','l',.86,0],['org','D','b',.6,6],['blu','A','l',.03,1],['yel','R','b',.9,6]];
/* his own system, on a 100 x 96 sheet. [name, x, y, label anchor, label dx, label dy] */
var WORKLINE={c:'yel',pts:[[80,26],[58,26],[42,42],[42,79]],st:[['Flushing Food Mart',80,26,'middle',0,-5.2],['Balyasny',42,43,'start',4.6,1.2],['NBCUniversal',42,52,'start',4.6,1.2],['LinkedIn',42,61,'start',4.6,1.2],['NYC DOT',42,79,'start',4.6,1.2]]};
var SCHOOLLINE={c:'org',pts:[[60,9],[60,14],[32,42],[32,62],[10,84]],st:[['Bronx Science',60,9,'start',4.6,1.2],['Princeton',10,84,'start',4.8,1.4]]};
var HOME=[84,50],HOMETR=[['F','org'],['M','org'],['R','yel'],['E','blu']];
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
function bullet(par,r,ch,col,cls){var g=s('g',{class:cls||'klb-bul'},par);s('circle',{r:r,fill:C[col]},g);
 var t=s('text',{y:(r*.4).toFixed(2),'font-size':(r*1.22).toFixed(2),'text-anchor':'middle',fill:col=='yel'?'#000':'#fff'},g);t.textContent=ch;return g}
/* draw a path on, with something riding its head */
function drawOn(pathEl,L,delay,dur,rider,unit){
 A(pathEl,[{strokeDashoffset:(L+2).toFixed(1)},{strokeDashoffset:0}],delay,dur,RUN);
 if(!rider)return;var kf=[],N=Math.max(12,Math.min(44,Math.round(L/(unit||28))));
 for(var i=0;i<=N;i++){var q=pathEl.getPointAtLength(L*i/N);kf.push({offset:i/N,transform:'translate('+q.x.toFixed(2)+'px,'+q.y.toFixed(2)+'px)'})}
 A(rider,kf,delay,dur,RUN)}

/* ---- beat 1: the tangle of real lines ---- */
function tangle(par,W,H,narrow){
 var svg=s('svg',{class:'klb-tangle',viewBox:'0 0 '+W+' '+H,preserveAspectRatio:'xMidYMid slice','aria-hidden':'true',focusable:'false'},par);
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
  var d=pathD(pts,narrow?12:20),cs=s('path',{class:'klb-case',d:d,'stroke-width':sw+(narrow?4:6)},gl),p=s('path',{class:'klb-ln',d:d,stroke:C[ln[0]],'stroke-width':sw},gl),L=p.getTotalLength();
  p.setAttribute('stroke-dasharray',(L+2).toFixed(1));cs.setAttribute('stroke-dasharray',(L+2).toFixed(1));
  var t0=T.lines+T.lineStep*n,dur=Math.max(1050,Math.min(1750,L*1.15)),b=bullet(gb,br,ln[1],ln[0]);
  A(cs,[{strokeDashoffset:(L+2).toFixed(1)},{strokeDashoffset:0}],t0,dur,RUN);
  drawOn(p,L,t0,dur,b);
  A(b,[{opacity:0},{opacity:1}],t0,120,'linear').effect.updateTiming({composite:'replace'});
  /* stations along the way */
  for(var at=(narrow?50:70)+rnd()*40;at<L-(narrow?46:64);at+=(narrow?54:78)+rnd()*(narrow?44:62)){var q=p.getPointAtLength(at);if(!inside(q.x,q.y,8))continue;
   var c=s('circle',{class:'klb-dot',cx:q.x.toFixed(1),cy:q.y.toFixed(1),r:narrow?4.2:6,'stroke-width':narrow?2:2.6},gd);
   A(c,[{transform:'scale(0)'},{transform:'scale(1.5)',offset:.55},{transform:'scale(1)'}],t0+dur*when(at/L)+30,380,'ease-out')}});
 /* the bullet's fade must not fight its ride: wrap opacity on the group instead */
 A(svg,[{opacity:1},{opacity:.13}],T.b1out,650,'ease-in-out');
 return svg}

/* ---- where the poster goes: over the real hero poster when it is on screen, else a layout of our own ---- */
function plan(W,H){
 var o={W:W,H:H,narrow:W<700,hero:null,b:9},pad=W<700?16:Math.min(56,W*.04);
 try{var he=D.querySelector('.hero'),r=he&&he.getBoundingClientRect();
  if(r&&r.width>=240&&r.height>=260&&r.bottom>40&&r.top<H-40&&r.right>40&&r.left<W-40){o.hero={x:r.left,y:r.top,w:r.width,h:r.height};
   var hh=he.querySelector('header'),mm=he.querySelector('#m'),a=hh&&hh.getBoundingClientRect(),c=mm&&mm.getBoundingClientRect(),bw=parseFloat(getComputedStyle(he).borderTopWidth)||0;
   var fits=r.top>=-1&&r.left>=-1&&r.right<=W+1&&r.bottom<=H+1,right=W-r.right-pad*1.6,below=H-r.bottom-18;
   if(fits&&a&&c&&a.height>30&&c.height>120&&(right>=340||below>=205)){o.m={x:r.left,y:r.top,w:r.width,h:r.height};o.b=bw;o.match=true;
    o.head={x:a.left-r.left,y:a.top-r.top,w:a.width,h:a.height};o.map={x:c.left-r.left,y:c.top-r.top,w:c.width,h:c.height};
    o.zone=right>=340?{x:r.right+pad*.8,y:pad,w:W-r.right-pad*1.8,h:H-pad*2-40}:{x:pad,y:r.bottom+8,w:W-pad*2,h:H-r.bottom-18-52}}}}catch(e){}
 if(!o.m){var w,ht;
  if(W>=820&&W>H*1.05){ht=Math.min(H-80,740);w=Math.min(W*.44,ht*.84);o.m={x:Math.max(24,W*.06),y:(H-ht)/2,w:w,h:ht};
   o.zone={x:o.m.x+w+pad*.8,y:pad,w:W-o.m.x-w-pad*1.8,h:H-pad*2-40}}
  else{w=Math.min(W-24,540);ht=Math.max(230,Math.min(H-250,w*1.22));o.b=W<700?6:9;o.m={x:(W-w)/2,y:12,w:w,h:ht};
   o.zone={x:pad,y:o.m.y+ht+8,w:W-pad*2,h:H-o.m.y-ht-18-52}}
  var b=o.b,hd=Math.max(64,Math.min(o.m.h*.2,o.m.w*.3));o.head={x:b,y:b,w:o.m.w-b*2,h:hd};o.map={x:b,y:b+hd,w:o.m.w-b*2,h:o.m.h-b*2-hd}}
 return o}

/* ---- beats 2 and 3: home, then his own two lines ---- */
function ownMap(par,P){
 var svg=s('svg',{class:'klb-map',viewBox:'0 0 100 96',preserveAspectRatio:'xMidYMid meet','aria-hidden':'true',focusable:'false'},par);
 px(svg,{left:P.map.x,top:P.map.y,width:P.map.w,height:P.map.h});
 var gl=s('g',{},svg),gt=s('g',{},svg),gs=s('g',{},svg);
 [[WORKLINE,T.yl,T.ylDur],[SCHOOLLINE,T.or,T.orDur]].forEach(function(o){var ln=o[0],d=pathD(ln.pts,3.2);
  var cs=s('path',{class:'klb-ocase',d:d},gl),p=s('path',{class:'klb-own',d:d,stroke:C[ln.c]},gl),L=p.getTotalLength(),da=(L+1).toFixed(2);
  p.setAttribute('stroke-dasharray',da);cs.setAttribute('stroke-dasharray',da);
  A(p,[{strokeDashoffset:da},{strokeDashoffset:0}],o[1],o[2],RUN);A(cs,[{strokeDashoffset:da},{strokeDashoffset:0}],o[1],o[2],RUN);
  /* how far along the line each station sits */
  ln.st.forEach(function(st){var best=0,bd=1e9;for(var i=0;i<=200;i++){var q=p.getPointAtLength(L*i/200),dd=Math.hypot(q.x-st[1],q.y-st[2]);if(dd<bd){bd=dd;best=i/200}}
   var t=o[1]+o[2]*when(best),c=s('circle',{class:'klb-odot',cx:st[1],cy:st[2],r:2.25},gs);
   A(c,[{transform:'scale(0)'},{transform:'scale(1.5)',offset:.55},{transform:'scale(1)'}],t,420,'ease-out');
   var tx=s('text',{class:'klb-olab',x:st[1]+st[4],y:st[2]+st[5],'text-anchor':st[3]},gt);tx.textContent=st[0];
   A(tx,[{opacity:0,transform:st[3]=='middle'?'translate(0,1.6px)':'translate(-2px,0)'},{opacity:1,transform:'translate(0,0)'}],t+90,380,EASE)})});
 /* home */
 var hg=s('g',{transform:'translate('+HOME[0]+','+HOME[1]+')'},svg);
 [0,1].forEach(function(i){var rp=s('circle',{class:'klb-rip',r:4.6},hg);A(rp,[{transform:'scale(.6)',opacity:0},{transform:'scale(1)',opacity:.9,offset:.12},{transform:'scale('+(3.6+i)+')',opacity:0}],T.star+330+i*260,1150,'cubic-bezier(.2,.6,.3,1)')});
 var pts='';for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,r=i%2?2.15:5.2;pts+=(Math.cos(a)*r).toFixed(2)+','+(Math.sin(a)*r).toFixed(2)+' '}
 var star=s('polygon',{class:'klb-star',points:pts},hg);
 A(star,[{opacity:0,transform:'scale(3.4) rotate(-70deg)'},{opacity:1,transform:'scale(.86) rotate(4deg)',offset:.62},{opacity:1,transform:'scale(1) rotate(0deg)'}],T.star,520,'cubic-bezier(.3,.6,.3,1)');
 var lab=s('text',{class:'klb-hlab',x:0,y:10.6,'text-anchor':'middle'},hg);lab.textContent='Forest Hills\u201371 Av';
 A(lab,[{opacity:0,transform:'translate(0,1.6px)'},{opacity:1,transform:'translate(0,0)'}],T.star+380,420,EASE);
 var gb=s('g',{},hg);HOMETR.forEach(function(t,i){var b=bullet(s('g',{transform:'translate('+((i-1.5)*4.6).toFixed(2)+',15.4)'},gb),1.9,t[0],t[1],'klb-bul klb-pop');
  A(b,[{transform:'scale(0)'},{transform:'scale(1.3)',offset:.6},{transform:'scale(1)'}],T.star+560+i*70,360,'ease-out')});
 return {svg:svg,lab:lab}}

function fit(o,P){try{var hd=o.querySelector('.klb-head'),nm=o.querySelector('.klb-name');if(hd&&nm){var cw=hd.clientWidth-14,ch=hd.clientHeight;nm.style.fontSize='100px';
  var w=nm.scrollWidth||nm.getBoundingClientRect().width;if(cw>0&&w)nm.style.fontSize=Math.max(20,Math.min(cw/w*100*.97,ch*.56,200)).toFixed(1)+'px'}
 /* the sentences must stay inside their zone */
 var z=o.querySelector('.klb-txt');if(z&&P){var f=Math.max(24,Math.min(P.zone.w/(P.narrow?10.5:8.6),P.zone.h/(P.narrow?5.2:6),96)),n=0;
  do{z.style.setProperty('--klb-f',f.toFixed(1)+'px');f*=.93}while(n++<14&&f>17&&[].some.call(z.children,function(c){return c.scrollHeight>P.zone.h+1||c.scrollWidth>P.zone.w+1}))}}catch(e){}}

function words(el,parts,t0,step,bag){var n=0;parts.forEach(function(part,pi){part[0].split(' ').forEach(function(w,wi){if(pi||wi)el.appendChild(D.createTextNode(' '));
  var sp=h('span',part[1]?'klb-hi':'',w,el);A(sp,[{opacity:0,transform:'translateY(.5em)'},{opacity:1,transform:'translateY(0)'}],t0+step*n++,480,null,bag)})});return n}

function build(isStill){
 var W=R.clientWidth||innerWidth||1200,H=innerHeight||R.clientHeight||800,anims=[],P=plan(W,H),narrow=P.narrow;
 A=function(el,kf,delay,dur,ease){var a=el.animate(kf,{delay:delay,duration:dur,fill:'both',easing:ease||EASE});anims.push(a);return a};
 var o=h('div','kl-intro kl-b'+(narrow?' klb-narrow':''));o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Welcome to the Karani Line');o.tabIndex=-1;
 var bg=h('div','klb-bg',null,o);D.body.appendChild(o);
 tangle(bg,W,H,narrow);

 /* beat 1: his sentence, on a legend card in the middle of the map */
 var card=h('div','klb-card',null,bg),stripe=h('div','klb-stripe',null,card);
 ['pur','grn','org','yel','blu','red','lime','brn','gry'].forEach(function(k){h('i',null,null,stripe).style.background=C[k]});
 var say1=h('p','klb-say1',null,card);
 words(say1,[['Growing up, I was fascinated by the',0],['subway system.',1]],T.card+160,T.cardStep);
 A(card,[{opacity:0,transform:'translate(-50%,-50%) scale(.94)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],T.card,420);
 A(card,[{opacity:1,transform:'translate(-50%,-50%)'},{opacity:0,transform:'translate(-50%,calc(-50% - 22px))'}],T.b1out,360,'ease-in').effect.updateTiming({fill:'forwards'});

 /* beats 2 and 3: the sentences sit beside (or under) the poster */
 var txt=h('div','klb-txt',null,o);px(txt,{left:P.zone.x,top:P.zone.y,width:P.zone.w,height:P.zone.h});
 var b2=h('div','klb-b2',null,txt),say2=h('p','klb-say',null,b2);
 words(say2,[['New York has always been',0],['home.',1]],T.say2,60);
 A(b2,[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-14px)'}],T.say2out,260,'ease-in').effect.updateTiming({fill:'forwards'});
 var b3=h('div','klb-b3',null,txt),prev=h('p','klb-prev','Growing up, I was fascinated by the subway system. New York has always been home.',b3),say3=h('p','klb-say',null,b3);
 words(say3,[['So I made',0],['my own system.',1]],T.say3,70);
 var rule=h('div','klb-rule',null,b3);A(rule,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],T.say3+420,480);
 var hint=h('p','klb-hint','Every station is a place I\u2019ve worked or studied.',b3);
 A(hint,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],T.hint,520);
 if(!isStill)prev.style.display='none';

 /* the poster */
 var pan=h('div','klb-pan',null,o);px(pan,{left:P.m.x,top:P.m.y,width:P.m.w,height:P.m.h});
 var sheet=h('div','klb-sheet',null,pan);sheet.style.borderWidth=P.b+'px';
 var mapbg=h('div','klb-mapbg',null,sheet);px(mapbg,{left:P.map.x-P.b,top:P.map.y-P.b,width:P.map.w,height:P.map.h});
 var own=ownMap(pan,P),sx=P.map.x+P.map.w/2,sc=Math.min(P.map.w/100,P.map.h/96),cx=sx+(HOME[0]-50)*sc,cy=P.map.y+P.map.h/2+(HOME[1]-48)*sc,far=Math.hypot(Math.max(cx,P.m.w-cx),Math.max(cy,P.m.h-cy))+12;
 /* the poster spreads out from home */
 A(sheet,[{clipPath:'circle(0px at '+cx.toFixed(1)+'px '+cy.toFixed(1)+'px)'},{clipPath:'circle('+far.toFixed(1)+'px at '+cx.toFixed(1)+'px '+cy.toFixed(1)+'px)'}],T.pan,760,'cubic-bezier(.5,0,.2,1)');
 A(own.lab,[{fill:'var(--navy,#1b2a41)'},{fill:'var(--paper,#f3e6c8)'}],T.pan+40,200,'linear');
 var head=h('div','klb-head',null,pan);px(head,{left:P.head.x,top:P.head.y,width:P.head.w,height:P.head.h});
 var pre=h('p','klb-pre','Introducing',head),name=h('p','klb-name',null,head),label='The Karani Line';
 name.setAttribute('role','img');name.setAttribute('aria-label',label);
 A(pre,[{opacity:0},{opacity:1}],T.ttl-80,380);
 label.split('').forEach(function(ch,i){var sp=h('span',ch==' '?'klb-sp':'',ch==' '?'':ch,name);sp.setAttribute('aria-hidden','true');
  if(ch!=' ')A(sp,[{transform:'translateY(118%)'},{transform:'translateY(0)'}],T.ttl+T.ttlStep*i,540,'cubic-bezier(.16,.9,.2,1)')});

 var skip=h('button','klb-skip',isStill?'Close':'Skip',o);skip.type='button';
 fit(o,P);

 /* the handoff: the map sheet and words fade, the poster settles onto the real one, then gives way to it */
 var out=[];
 function O(el,kf,delay,dur,ease){var a=A(el,kf,delay,dur,ease);out.push(a);return a}
 O(bg,[{opacity:1},{opacity:0}],T.reveal,520,'ease-in-out');O(txt,[{opacity:1},{opacity:0}],T.reveal-320,320,'ease-in');O(skip,[{opacity:1},{opacity:0}],T.reveal,240,'linear');
 /* the poster's own fade is on the sheet wrapper so the settle (see leave) can use the transform */
 var last=O(pan,[{opacity:1},{opacity:0}],T.reveal+(P.hero?480:200),T.out-(P.hero?480:200),'ease-in-out');
 return {o:o,skip:skip,pan:pan,anims:anims,out:out,last:last,P:P}}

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

/* the page is handed back; the poster slides onto wherever the real hero poster is by now */
function leave(){if(!run||run.leaving)return;run.leaving=true;run.o.classList.add('kl-leaving');lock(false);
 try{var he=D.querySelector('.hero'),q=he&&he.getBoundingClientRect(),m=run.P.m,W=R.clientWidth||innerWidth,H=innerHeight;
  if(q&&q.width>=200&&q.height>=200&&q.bottom>60&&q.top<H-60&&q.right>60&&q.left<W-60&&(Math.abs(q.left-m.x)+Math.abs(q.top-m.y)+Math.abs(q.width-m.w)+Math.abs(q.height-m.h))>2){
   run.pan.style.transformOrigin='0 0';
   var a=run.pan.animate([{transform:'translate(0,0) scale(1,1)'},{transform:'translate('+(q.left-m.x).toFixed(1)+'px,'+(q.top-m.y).toFixed(1)+'px) scale('+(q.width/m.w).toFixed(4)+','+(q.height/m.h).toFixed(4)+')'}],
    {delay:T.reveal,duration:620,fill:'both',easing:'cubic-bezier(.6,0,.2,1)'});
   a.currentTime=run.frozen?Math.max(T.reveal,run.opt.at||0):T.reveal;if(run.frozen)a.pause();run.anims.push(a)}}catch(e){}}

/* skip jumps straight to the finished poster and lets the handoff play */
function skip(){if(!run)return;if(run.still||run.leaving&&!run.frozen)return teardown();
 try{leave();run.frozen=false;run.anims.forEach(function(a){var end=a.effect.getComputedTiming().endTime;if(end<=T.reveal)return a.finish();if((a.currentTime||0)<T.reveal)a.currentTime=T.reveal;if(a.playState=='paused')a.play()});
  clearTimeout(run.dog);run.dog=setTimeout(teardown,T.out+1500)}catch(e){teardown()}}

function onKey(e){if(!run||e.altKey||e.ctrlKey||e.metaKey)return;var k=e.key;
 if(k=='Escape'||k=='Esc'||k=='Enter'||k==' '||k=='Spacebar'){e.preventDefault();e.stopPropagation();skip()}
 else if(k=='Tab'){e.preventDefault();try{run.skip.focus()}catch(x){}}}

function start(opt,resume){
 var isStill=run.still,b=build(isStill);run.o=b.o;run.skip=b.skip;run.anims=b.anims;run.pan=b.pan;run.P=b.P;run.leaving=false;
 b.o.addEventListener('click',function(e){if(run&&run.still&&e.target!==run.skip)return;skip()});
 if(isStill){b.o.classList.add('klb-static');b.out.forEach(function(a){a.cancel()});
  b.anims.forEach(function(a){if(b.out.indexOf(a)<0)try{a.pause();a.currentTime=T.reveal}catch(e){}});fit(b.o,b.P);b.skip.focus({preventScroll:true});return}
 /* a silent clock: when it reaches the reveal, give the page back */
 var clock=b.o.animate([],{duration:T.reveal});clock.onfinish=leave;run.anims.push(clock);run.clock=clock;
 b.last.onfinish=teardown;
 if(opt.at!=null){run.frozen=true;run.anims.forEach(function(a){a.pause();a.currentTime=opt.at});if(opt.at>=T.reveal)leave()}
 else if(resume)run.anims.forEach(function(a){a.currentTime=resume});
 else run.t0=performance.now();
 try{b.o.focus({preventScroll:true})}catch(e){}}

/* the layout is measured in pixels, so a resized window gets a fresh one at the same moment of the timeline */
function resized(){if(!run)return;clearTimeout(run.rz);run.rz=setTimeout(function(){if(!run||run.leaving)return;
 try{var W=R.clientWidth||innerWidth,H=innerHeight;if(Math.abs(W-run.P.W)<8&&Math.abs(H-run.P.H)<130)return fit(run.o,run.P);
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
 }catch(e){try{var x=D.querySelectorAll('.kl-intro.kl-b');for(var i=0;i<x.length;i++)x[i].parentNode.removeChild(x[i])}catch(e2){}
  if(run)run.o=null;teardown()}}

/* ---- boot: define the API; only the test hook plays by itself ---- */
try{
 window.KLIntro={play:function(){play()},skip:skip};
 var atM=flag(/[?&]introAt=(\d+)/);
 if(atM){var go=function(){play({at:+atM[1]})};if(D.readyState=='complete')go();else addEventListener('load',go)}
}catch(e){try{teardown()}catch(e2){R.classList.remove('kl-intro-on')}}
})();
