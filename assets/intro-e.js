/* The Karani Line: welcome animation, option E "Map + real map". Self-contained: builds its own overlay, needs only intro-e.css.
   Beats 1 and 2 are option B's (the tangle of subway lines, then the star on Forest Hills-71 Av). Beat 3 draws the REAL Karani Line
   map: it copies the hero map the page has already drawn (#m, from map.js/geo.js/core.js) into a poster frame that sits exactly over
   the hero poster, then draws the coast, the two lines and the seven stations on, so the handoff to the page lines up.
   window.KLIntro = {play, skip}. It never plays by itself, except for the test hook ?introAt=<ms> (render paused at that time). */
(function(){
'use strict';
var D=document,R=D.documentElement,SVGNS='http://www.w3.org/2000/svg';
/* the timetable, in ms */
var T={lines:150,lineStep:105,card:320,cardStep:50,b1out:3600,star:3850,say2:4000,say2out:7250,pan:7350,say3:7500,
 coast:7700,coastDur:1050,sl:8350,slDur:950,wl:9350,wlDur:1200,gap:190,ttl:10400,ttlStep:30,hint:10650,reveal:12000,out:960,holdMax:2600};
var EASE='cubic-bezier(.2,.75,.2,1)',RUN='cubic-bezier(.4,.1,.3,1)';
/* true line colours */
var C={pur:'#b933ad',grn:'#00933c',org:'#ff6319',yel:'#fccc0a',blu:'#0039a6',red:'#ee352e',lime:'#6cbe45',brn:'#996633',gry:'#a7a9ac'};
/* the tangle: [colour, bullet, starting edge, position along it, heading]. Headings: 0 E, 1 SE, 2 S, 3 SW, 4 W, 5 NW, 6 N, 7 NE */
var TANGLE=[['pur','7','l',.2,0],['red','1','t',.14,2],['yel','N','r',.3,4],['brn','J','b',.27,6],['blu','E','l',.55,0],['grn','4','t',.43,2],
 ['org','F','r',.7,4],['lime','G','t',.73,2],['gry','L','l',.86,0],['org','D','b',.6,6],['blu','A','l',.03,1],['yel','R','b',.9,6]];
/* home on the real map (core.js: G.fh) and the hero's view box (index.html: FULL). Both are read from the page when it has them. */
var FH=[937.2,472.7],HOMETR=[['F','org'],['M','org'],['R','yel'],['E','blu']];
var run=null,A=function(){},F=function(){};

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
function bullet(par,r,ch,col,cls){var g=s('g',{class:cls||'klie-bul'},par);s('circle',{r:r,fill:C[col]},g);
 var t=s('text',{y:(r*.4).toFixed(2),'font-size':(r*1.22).toFixed(2),'text-anchor':'middle',fill:col=='yel'?'#000':'#fff'},g);t.textContent=ch;return g}
/* draw a path on, with something riding its head */
function drawOn(pathEl,L,delay,dur,rider,unit){
 A(pathEl,[{strokeDashoffset:(L+2).toFixed(1)},{strokeDashoffset:0}],delay,dur,RUN);
 if(!rider)return;var kf=[],N=Math.max(12,Math.min(44,Math.round(L/(unit||28))));
 for(var i=0;i<=N;i++){var q=pathEl.getPointAtLength(L*i/N);kf.push({offset:i/N,transform:'translate('+q.x.toFixed(2)+'px,'+q.y.toFixed(2)+'px)'})}
 A(rider,kf,delay,dur,RUN)}

/* ---- beat 1: the tangle of real lines ---- */
function tangle(par,W,H,narrow){
 var svg=s('svg',{class:'klie-tangle',viewBox:'0 0 '+W+' '+H,preserveAspectRatio:'xMidYMid slice','aria-hidden':'true',focusable:'false'},par);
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
  var d=pathD(pts,narrow?12:20),cs=s('path',{class:'klie-case',d:d,'stroke-width':sw+(narrow?4:6)},gl),p=s('path',{class:'klie-ln',d:d,stroke:C[ln[0]],'stroke-width':sw},gl),L=p.getTotalLength();
  p.setAttribute('stroke-dasharray',(L+2).toFixed(1));cs.setAttribute('stroke-dasharray',(L+2).toFixed(1));
  var t0=T.lines+T.lineStep*n,dur=Math.max(1050,Math.min(1750,L*1.15)),b=bullet(gb,br,ln[1],ln[0]);
  A(cs,[{strokeDashoffset:(L+2).toFixed(1)},{strokeDashoffset:0}],t0,dur,RUN);
  drawOn(p,L,t0,dur,b);
  A(b,[{opacity:0},{opacity:1}],t0,120,'linear').effect.updateTiming({composite:'replace'});
  /* stations along the way */
  for(var at=(narrow?50:70)+rnd()*40;at<L-(narrow?46:64);at+=(narrow?54:78)+rnd()*(narrow?44:62)){var q=p.getPointAtLength(at);if(!inside(q.x,q.y,8))continue;
   var c=s('circle',{class:'klie-dot',cx:q.x.toFixed(1),cy:q.y.toFixed(1),r:narrow?4.2:6,'stroke-width':narrow?2:2.6},gd);
   A(c,[{transform:'scale(0)'},{transform:'scale(1.5)',offset:.55},{transform:'scale(1)'}],t0+dur*when(at/L)+30,380,'ease-out')}});
 /* the bullet's fade must not fight its ride: wrap opacity on the group instead */
 A(svg,[{opacity:1},{opacity:.13}],T.b1out,650,'ease-in-out');
 return svg}

/* ---- where the poster goes: over the real hero poster when it is on screen, else a layout of our own ---- */
function plan(W,H){
 var o={W:W,H:H,narrow:W<700,hero:null,b:9,vb:fullVB(),home:homeXY()},pad=W<700?16:Math.min(56,W*.04);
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
 /* where a point of the real map lands inside the map box */
 var sc=Math.min(o.map.w/o.vb[2],o.map.h/o.vb[3]);o.sc=sc;o.hx=o.map.x+(o.map.w-o.vb[2]*sc)/2+(o.home[0]-o.vb[0])*sc;o.hy=o.map.y+(o.map.h-o.vb[3]*sc)/2+(o.home[1]-o.vb[1])*sc;
 return o}

/* ---- the real map's frame of reference ---- */
function fullVB(){var mob=false;try{mob=matchMedia('(max-width:1000px)').matches}catch(e){}
 try{var m=realSvg();if(m&&!m.classList.contains('sel')){var v=(m.getAttribute('viewBox')||'').trim().split(/[\s,]+/).map(Number);if(v.length==4&&v.every(isFinite)&&v[2]>100&&v[3]>100)return v}}catch(e){}
 return mob?[14,6,1052,930]:[62,6,972,930]}
function homeXY(){try{var p=window.WORK&&window.WORK.G&&window.WORK.G.fh;if(p&&isFinite(p[0])&&isFinite(p[1]))return [+p[0],+p[1]]}catch(e){}return FH}
function realSvg(){try{var m=D.querySelector('.hero #m svg.map');return m&&m.querySelector('.ln')&&m.querySelector('.st')?m:null}catch(e){return null}}

/* ---- beat 2: home. The star lands big on Forest Hills, then shrinks onto the real map's own star ---- */
function homeMark(par,P){
 var vb=P.vb,svg=s('svg',{class:'klie-map',viewBox:vb.join(' '),preserveAspectRatio:'xMidYMid meet','aria-hidden':'true',focusable:'false'},par);
 px(svg,{left:P.map.x,top:P.map.y,width:P.map.w,height:P.map.h});
 var k=(P.narrow?.064:.052)*vb[2]/11,fs=(P.narrow?.05:.031)*vb[2],R0=11*k,hg=s('g',{transform:'translate('+P.home[0]+','+P.home[1]+')'},svg);
 [0,1].forEach(function(i){var rp=s('circle',{class:'klie-rip',r:(R0*.9).toFixed(1)},hg);rp.style.strokeWidth=(R0*.13).toFixed(2);
  A(rp,[{transform:'scale(.6)',opacity:0},{transform:'scale(1)',opacity:.9,offset:.12},{transform:'scale('+(3.6+i)+')',opacity:0}],T.star+330+i*260,1150,'cubic-bezier(.2,.6,.3,1)')});
 /* same star as the page draws: radii 11 and 4.6 */
 var pts='';for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,r=i%2?4.6:11;pts+=(Math.cos(a)*r).toFixed(2)+','+(Math.sin(a)*r).toFixed(2)+' '}
 var star=s('polygon',{class:'klie-star',points:pts},hg);
 A(star,[{opacity:0,transform:'scale('+(k*3.4).toFixed(3)+') rotate(-70deg)'},{opacity:1,transform:'scale('+(k*.86).toFixed(3)+') rotate(4deg)',offset:.62},{opacity:1,transform:'scale('+k.toFixed(3)+') rotate(0deg)'}],T.star,520,'cubic-bezier(.3,.6,.3,1)');
 F(star,[{transform:'scale('+k.toFixed(3)+')'},{transform:'scale(1)'}],T.pan+120,700,'cubic-bezier(.5,0,.2,1)');
 /* its name and trains sit to the left: home is near the right edge of the map */
 var tag=s('g',{class:'klie-tag'},hg),lx=-R0*1.32,br=fs*.6;
 var lab=s('text',{class:'klie-hlab',x:lx.toFixed(1),y:(-fs*.1).toFixed(1),'text-anchor':'end'},tag);lab.style.fontSize=fs.toFixed(1)+'px';lab.textContent='Forest Hills\u201371 Av';
 A(lab,[{opacity:0,transform:'translate('+(fs*.5).toFixed(1)+'px,0)'},{opacity:1,transform:'translate(0,0)'}],T.star+380,420,EASE);
 HOMETR.forEach(function(t,i){var g=s('g',{transform:'translate('+(lx-br-(3-i)*(br*2+fs*.16)).toFixed(1)+','+(fs*1.02).toFixed(1)+')'},tag),b=bullet(g,br,t[0],t[1],'klie-bul klie-pop');
  b.firstChild.style.strokeWidth=(br*.14).toFixed(2);
  A(b,[{transform:'scale(0)'},{transform:'scale(1.3)',offset:.6},{transform:'scale(1)'}],T.star+560+i*70,360,'ease-out')});
 F(tag,[{opacity:1},{opacity:0}],T.pan,260,'linear');
 return {svg:svg,hg:hg}}

/* ---- beat 3: the real map. A copy of the page's own hero map, drawn on piece by piece ---- */
function dress(svg,r){
 var vb=r.P.vb,q=function(sel){return [].slice.call(svg.querySelectorAll(sel))},fade=function(el,t,d){A(el,[{opacity:0},{opacity:1}],t,d,'ease-in-out')};
 svg.setAttribute('class','map klie-svg');svg.setAttribute('viewBox',vb.join(' '));svg.setAttribute('preserveAspectRatio','xMidYMid meet');
 svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.removeAttribute('role');svg.removeAttribute('aria-label');svg.removeAttribute('style');
 q('.pulse').forEach(function(e){e.parentNode.removeChild(e)});
 q('[tabindex],[role],[id],[aria-label]').forEach(function(e){e.removeAttribute('tabindex');e.removeAttribute('role');e.removeAttribute('id');e.removeAttribute('aria-label')});
 q('.dim,.on').forEach(function(e){e.classList.remove('dim');e.classList.remove('on')});
 r.holder.appendChild(svg);
 /* the coast draws itself, then the land fills in behind it */
 var g0=svg.firstElementChild,land=g0&&g0.querySelector('.land'),sea=g0&&g0.querySelector('path.water');
 /* the outline of the water, tucked under the water itself: only the land side of it shows, which is the coast */
 if(land){if(sea){var c=s('path',{class:'klie-coast',d:sea.getAttribute('d')});g0.insertBefore(c,sea);
   A(c,[{strokeDashoffset:1900},{strokeDashoffset:0}],T.coast,T.coastDur,'cubic-bezier(.35,.1,.3,1)');F(c,[{opacity:1},{opacity:0}],T.coast+T.coastDur+120,420,'linear')}
  fade(land,T.coast+360,T.coastDur-220)}
 q('.park').forEach(function(e){fade(e,T.coast+680,480)});
 if(g0)[].forEach.call(g0.querySelectorAll('text'),function(e){fade(e,T.coast+860,520)});
 q('.rail,.railst,.railtx').forEach(function(e){fade(e,T.sl-260,520)});
 /* the two lines: School first (Bronx Science down to Princeton), then Work (Flushing to City Hall) */
 var lines=[],cases=q('.case');
 q('.ln').forEach(function(p,i){var sch=p.getAttribute('data-ln')=='S',t0=sch?T.sl:T.wl,dur=sch?T.slDur:T.wlDur,L=p.getTotalLength(),da=(L+2).toFixed(1),smp=[];
  [cases[i],p].forEach(function(e){if(!e)return;e.style.strokeDasharray=da;A(e,[{strokeDashoffset:da},{strokeDashoffset:0}],t0,dur,RUN)});
  for(var j=0;j<=240;j++){var pt=p.getPointAtLength(L*j/240);smp.push([pt.x,pt.y])}
  lines.push({t0:t0,dur:dur,smp:smp})});
 /* the moment the nearest line's head passes a point */
 function at(x,y){var best=T.wl,bd=1e9;lines.forEach(function(l){l.smp.forEach(function(m,j){var d=Math.hypot(m[0]-x,m[1]-y);if(d<bd){bd=d;best=l.t0+l.dur*when(j/240)}})});return best}
 var pop=[{transform:'scale(0)'},{transform:'scale(1.55)',offset:.55},{transform:'scale(1)'}],last=-1e9;
 /* the stations pop in one at a time, each with its name */
 q('.st').map(function(g){var mk=g.querySelector('.mk');return {g:g,mk:mk,t:mk?at(+mk.getAttribute('cx'),+mk.getAttribute('cy')):T.wl}}).sort(function(a,b){return a.t-b.t}).forEach(function(o){
  o.t=Math.max(o.t,last+T.gap);last=o.t;if(o.mk)A(o.mk,pop,o.t,440,'ease-out');
  [].forEach.call(o.g.querySelectorAll('text'),function(tx){A(tx,[{opacity:0},{opacity:1}],o.t+90,380,'ease-out')})});
 q('.bul').forEach(function(g){var b=g.querySelector('rect'),t=b?at(+b.getAttribute('x')+10,+b.getAttribute('y')+10):T.wl;A(g,pop,t+60,420,'ease-out')});
 /* the page's own home star takes over from ours once ours has shrunk onto it */
 var home=svg.querySelector('.home');
 if(home){[].forEach.call(home.children,function(e){if(e.tagName.toLowerCase()=='polygon')fade(e,T.pan+820,240);else fade(e,T.coast+860,520)});
  if(r.mark)F(r.mark.hg,[{opacity:1},{opacity:0}],T.pan+900,240,'linear')}}

/* copy the page's map in as soon as it exists; if the page never drew one but the data is there, draw it ourselves */
function attach(force){var r=run;if(!r||r.mapDone||!r.holder)return false;
 var svg=null,n0=r.anims.length;
 try{var src=realSvg();if(src)svg=src.cloneNode(true);
  else if(force&&window.WORK&&window.WORK.map&&window.GEO){var tmp=D.createElement('div');window.WORK.map(tmp,{vbox:r.P.vb,casing:1,roundBul:1,radius:30});svg=tmp.querySelector('svg')}}catch(e){svg=null}
 if(!svg)return false;
 r.mapDone=true;skin(r.look);
 try{dress(svg,r)}catch(e){}
 /* these animations join the timeline wherever it is by now */
 var t=now();r.anims.slice(n0).forEach(function(a){try{if(r.still){a.pause();a.currentTime=T.reveal}else if(r.frozen){a.pause();a.currentTime=r.opt.at}
  else if(r.leaving){var end=a.effect.getComputedTiming().endTime;if(end<=T.reveal)a.finish();else a.currentTime=Math.max(t,T.reveal)}
  else{a.currentTime=t;if(r.holding){a.pause();r.held.push(a)}}}catch(e){}});
 return true}
function now(){try{return run&&run.clock&&run.clock.currentTime||0}catch(e){return 0}}
function stopPoll(){if(run){clearInterval(run.poll);run.poll=0}}
function moved(){try{var r=run,n=plan(r.P.W,r.P.H),a=n.m,b=r.P.m;return !!n.match!=!!r.P.match||Math.abs(a.x-b.x)+Math.abs(a.y-b.y)+Math.abs(a.w-b.w)+Math.abs(a.h-b.h)>1.5||n.vb.join()!=r.P.vb.join()}catch(e){return false}}
function tick(){var r=run;if(!r||r.mapDone||r.leaving&&!r.frozen)return stopPoll();
 var t=r.still?T.reveal:r.frozen?r.opt.at:now(),paused=r.frozen||r.still,src=realSvg();
 /* the page has just laid itself out: if the hero poster moved and ours is not up yet, measure again */
 if(src&&r.relaid<3&&(paused||t<T.pan-40)&&moved()){r.relaid++;return relayout()}
 if(attach(!src&&performance.now()-r.born>1400&&(paused||t>=T.pan-500))){stopPoll();if(r.holding)release()}}
/* the map is not there yet when it is due: wait for it a little, then go on without */
function hold(){var r=run;if(!r||r.holding||r.mapDone||r.frozen||r.still||r.leaving)return;if(attach(true))return stopPoll();
 r.holding=true;r.held=[];r.anims.forEach(function(a){try{if(a.playState=='running'){a.pause();r.held.push(a)}}catch(e){}});
 clearTimeout(r.dog);r.holdT=setTimeout(release,T.holdMax)}
function release(){var r=run;if(!r||!r.holding)return;r.holding=false;clearTimeout(r.holdT);if(!r.mapDone)attach(true);
 (r.held||[]).forEach(function(a){try{if(a.playState=='paused')a.play()}catch(e){}});r.held=[];
 clearTimeout(r.dog);r.dog=setTimeout(teardown,Math.max(0,T.reveal-now())+T.out+2500)}

/* the poster wears whatever the real hero poster wears in the current palette, so the two match at the handoff */
function skin(k){try{var he=D.querySelector('.hero');if(!he||!k||!k.sheet)return;var c=getComputedStyle(he),st=k.sheet.style;
  st.backgroundColor=c.backgroundColor;st.borderColor=c.borderTopColor;st.outline=c.outlineWidth+' '+c.outlineStyle+' '+c.outlineColor;st.boxShadow=c.boxShadow;
  var h1=he.querySelector('h1'),sm=h1&&h1.querySelector('small');if(h1){var j=getComputedStyle(h1);k.name.style.color=j.color;k.name.style.textShadow=j.textShadow}
  if(sm)k.pre.style.color=getComputedStyle(sm).color}catch(e){}}

function fit(o,P){try{var hd=o.querySelector('.klie-head'),nm=o.querySelector('.klie-name');if(hd&&nm){var cw=hd.clientWidth-14,ch=hd.clientHeight;nm.style.fontSize='100px';
  var w=nm.scrollWidth||nm.getBoundingClientRect().width;if(cw>0&&w)nm.style.fontSize=Math.max(20,Math.min(cw/w*100*.97,ch*.56,200)).toFixed(1)+'px'}
 /* the sentences must stay inside their zone */
 var z=o.querySelector('.klie-txt');if(z&&P){var f=Math.max(24,Math.min(P.zone.w/(P.narrow?10.5:8.6),P.zone.h/(P.narrow?5.2:6),96)),n=0;
  do{z.style.setProperty('--klie-f',f.toFixed(1)+'px');f*=.93}while(n++<14&&f>17&&[].some.call(z.children,function(c){return c.scrollHeight>P.zone.h+1||c.scrollWidth>P.zone.w+1}))}}catch(e){}}

function words(el,parts,t0,step,bag){var n=0;parts.forEach(function(part,pi){part[0].split(' ').forEach(function(w,wi){if(pi||wi)el.appendChild(D.createTextNode(' '));
  var sp=h('span',part[1]?'klie-hi':'',w,el);A(sp,[{opacity:0,transform:'translateY(.5em)'},{opacity:1,transform:'translateY(0)'}],t0+step*n++,480,null,bag)})});return n}

function build(isStill){
 var W=R.clientWidth||innerWidth||1200,H=innerHeight||R.clientHeight||800,anims=[],P=plan(W,H),narrow=P.narrow;
 A=function(el,kf,delay,dur,ease){var a=el.animate(kf,{delay:delay,duration:dur,fill:'both',easing:ease||EASE});anims.push(a);return a};
 /* a second animation of something already animated must not hold its first frame before it starts */
 F=function(el,kf,delay,dur,ease){var a=A(el,kf,delay,dur,ease);a.effect.updateTiming({fill:'forwards'});return a};
 var o=h('div','kl-intro kl-e'+(narrow?' klie-narrow':''));o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Welcome to the Karani Line');o.tabIndex=-1;
 var bg=h('div','klie-bg',null,o);D.body.appendChild(o);
 tangle(bg,W,H,narrow);

 /* beat 1: his sentence, on a legend card in the middle of the map */
 var card=h('div','klie-card',null,bg),stripe=h('div','klie-stripe',null,card);
 ['pur','grn','org','yel','blu','red','lime','brn','gry'].forEach(function(k){h('i',null,null,stripe).style.background=C[k]});
 var say1=h('p','klie-say1',null,card);
 words(say1,[['Growing up, I was fascinated by the',0],['subway system.',1]],T.card+160,T.cardStep);
 A(card,[{opacity:0,transform:'translate(-50%,-50%) scale(.94)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],T.card,420);
 A(card,[{opacity:1,transform:'translate(-50%,-50%)'},{opacity:0,transform:'translate(-50%,calc(-50% - 22px))'}],T.b1out,360,'ease-in').effect.updateTiming({fill:'forwards'});

 /* beats 2 and 3: the sentences sit beside (or under) the poster */
 var txt=h('div','klie-txt',null,o);px(txt,{left:P.zone.x,top:P.zone.y,width:P.zone.w,height:P.zone.h});
 var b2=h('div','klie-b2',null,txt),say2=h('p','klie-say',null,b2);
 words(say2,[['New York has always been',0],['home.',1]],T.say2,60);
 A(b2,[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-14px)'}],T.say2out,260,'ease-in').effect.updateTiming({fill:'forwards'});
 var b3=h('div','klie-b3',null,txt),prev=h('p','klie-prev','Growing up, I was fascinated by the subway system. New York has always been home.',b3),say3=h('p','klie-say',null,b3);
 words(say3,[['So I made',0],['my own system.',1]],T.say3,70);
 var rule=h('div','klie-rule',null,b3);A(rule,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],T.say3+420,480);
 var hint=h('p','klie-hint','Every station is a place I\u2019ve worked or studied.',b3);
 A(hint,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],T.hint,520);
 if(!isStill)prev.style.display='none';

 /* the poster */
 var pan=h('div','klie-pan',null,o);px(pan,{left:P.m.x,top:P.m.y,width:P.m.w,height:P.m.h});
 var sheet=h('div','klie-sheet',null,pan);sheet.style.borderWidth=P.b+'px';
 var holder=h('div','klie-real',null,sheet);px(holder,{left:P.map.x-P.b,top:P.map.y-P.b,width:P.map.w,height:P.map.h});
 var mark=homeMark(pan,P),cx=P.hx,cy=P.hy,far=Math.hypot(Math.max(cx,P.m.w-cx),Math.max(cy,P.m.h-cy))+12;
 /* the poster spreads out from home */
 A(sheet,[{clipPath:'circle(0px at '+cx.toFixed(1)+'px '+cy.toFixed(1)+'px)'},{clipPath:'circle('+far.toFixed(1)+'px at '+cx.toFixed(1)+'px '+cy.toFixed(1)+'px)'}],T.pan,760,'cubic-bezier(.5,0,.2,1)');
 var head=h('div','klie-head',null,pan);px(head,{left:P.head.x,top:P.head.y,width:P.head.w,height:P.head.h});
 var pre=h('p','klie-pre','Introducing',head),name=h('p','klie-name',null,head),label='The Karani Line';
 name.setAttribute('role','img');name.setAttribute('aria-label',label);
 A(pre,[{opacity:0},{opacity:1}],T.ttl-80,380);
 label.split('').forEach(function(ch,i){var sp=h('span',ch==' '?'klie-sp':'',ch==' '?'':ch,name);sp.setAttribute('aria-hidden','true');
  if(ch!=' ')A(sp,[{transform:'translateY(118%)'},{transform:'translateY(0)'}],T.ttl+T.ttlStep*i,540,'cubic-bezier(.16,.9,.2,1)')});

 var skip=h('button','klie-skip',isStill?'Close':'Skip',o);skip.type='button';
 var look={sheet:sheet,name:name,pre:pre};skin(look);
 fit(o,P);

 /* the handoff: the map sheet and words fade, the poster settles onto the real one, then gives way to it */
 var out=[];
 function O(el,kf,delay,dur,ease){var a=A(el,kf,delay,dur,ease);out.push(a);return a}
 O(bg,[{opacity:1},{opacity:0}],T.reveal,520,'ease-in-out');O(txt,[{opacity:1},{opacity:0}],T.reveal-320,320,'ease-in');O(skip,[{opacity:1},{opacity:0}],T.reveal,240,'linear');
 /* the poster's own fade is on the sheet wrapper so the settle (see leave) can use the transform */
 /* our title bows out first, so it never double-exposes with the page's own heading */
 O(head,[{opacity:1},{opacity:0}],T.reveal+60,400,'ease-in');
 var last=O(pan,[{opacity:1},{opacity:0}],T.reveal+(P.hero?480:200),T.out-(P.hero?480:200),'ease-in-out');
 return {o:o,skip:skip,pan:pan,anims:anims,out:out,last:last,P:P,holder:holder,mark:mark,look:look}}

function lock(on){if(!run)return;
 if(on){R.classList.add('kl-intro-on');run.inert=[];[].forEach.call(D.body.children,function(c){if(c!==run.o&&!c.inert&&c.tagName!='SCRIPT'){try{c.inert=true;run.inert.push(c)}catch(e){}}})}
 else{R.classList.remove('kl-intro-on');(run.inert||[]).forEach(function(c){try{c.inert=false}catch(e){}});run.inert=[];
  if(run.back){var b=run.back;run.back=null;try{if(D.contains(b))b.focus({preventScroll:true})}catch(e){}}}}

function teardown(){var r=run;if(!r){R.classList.remove('kl-intro-on');return}
 try{lock(false)}catch(e){R.classList.remove('kl-intro-on')}
 run=null;clearTimeout(r.dog);clearTimeout(r.holdT);clearInterval(r.poll);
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
 try{if(!run.mapDone)attach(true);stopPoll();clearTimeout(run.holdT);run.holding=false;run.held=[];leave();run.frozen=false;run.anims.forEach(function(a){var end=a.effect.getComputedTiming().endTime;if(end<=T.reveal)return a.finish();if((a.currentTime||0)<T.reveal)a.currentTime=T.reveal;if(a.playState=='paused')a.play()});
  clearTimeout(run.dog);run.dog=setTimeout(teardown,T.out+1500)}catch(e){teardown()}}

function onKey(e){if(!run||e.altKey||e.ctrlKey||e.metaKey)return;var k=e.key;
 if(k=='Escape'||k=='Esc'||k=='Enter'||k==' '||k=='Spacebar'){e.preventDefault();e.stopPropagation();skip()}
 else if(k=='Tab'){e.preventDefault();try{run.skip.focus()}catch(x){}}}

function start(opt,resume){
 var isStill=run.still,b=build(isStill);run.o=b.o;run.skip=b.skip;run.anims=b.anims;run.pan=b.pan;run.P=b.P;run.leaving=false;
 run.holder=b.holder;run.mark=b.mark;run.look=b.look;run.mapDone=false;run.holding=false;run.held=[];run.clock=null;stopPoll();
 b.o.addEventListener('click',function(e){if(run&&run.still&&e.target!==run.skip)return;skip()});
 if(isStill){b.o.classList.add('klie-static');b.out.forEach(function(a){a.cancel()});
  b.anims.forEach(function(a){if(b.out.indexOf(a)<0)try{a.pause();a.currentTime=T.reveal}catch(e){}});fit(b.o,b.P);b.skip.focus({preventScroll:true});tick();if(run&&!run.mapDone&&!run.poll)run.poll=setInterval(tick,120);return}
 /* a silent clock: when it reaches the reveal, give the page back */
 var clock=b.o.animate([],{duration:T.reveal});clock.onfinish=leave;run.anims.push(clock);run.clock=clock;
 b.last.onfinish=teardown;
 /* just before the poster is due, make sure the real map is in it */
 var gate=b.o.animate([],{duration:T.pan-60});gate.onfinish=hold;run.anims.push(gate);
 if(opt.at!=null){run.frozen=true;run.anims.forEach(function(a){a.pause();a.currentTime=opt.at});if(opt.at>=T.reveal)leave()}
 else if(resume)run.anims.forEach(function(a){a.currentTime=resume});
 try{b.o.focus({preventScroll:true})}catch(e){}
 tick();if(run&&run.o===b.o&&!run.mapDone&&!run.poll)run.poll=setInterval(tick,120)}

/* the layout is measured in pixels, so a resized window gets a fresh one at the same moment of the timeline */
function relayout(){var r=run;if(!r)return;
 try{var t=r.frozen||r.still?0:now(),old=r.o;stopPoll();clearTimeout(r.holdT);r.holding=false;r.held=[];
  r.anims.forEach(function(a){a.onfinish=null;a.cancel()});if(old&&old.parentNode)old.parentNode.removeChild(old);
  start(r.opt,t)}catch(e){teardown()}}
function resized(){if(!run)return;clearTimeout(run.rz);run.rz=setTimeout(function(){if(!run||run.leaving)return;
 try{var W=R.clientWidth||innerWidth,H=innerHeight;if(Math.abs(W-run.P.W)<8&&Math.abs(H-run.P.H)<130)return fit(run.o,run.P)}catch(e){}
 relayout()},140)}

function play(opt){opt=opt||{};if(run)return;
 try{if(!D.body||!R.animate)throw 0;
  run={still:opt.at==null&&still(),opt:opt,back:D.activeElement&&D.activeElement!==D.body?D.activeElement:null,inert:[],born:performance.now(),relaid:0,held:[]};
  lock(true);start(opt,0);
  addEventListener('resize',resized);
  D.addEventListener('keydown',onKey,true);
  if(!run.still&&opt.at==null)run.dog=setTimeout(teardown,T.reveal+T.out+2500);
 }catch(e){try{var x=D.querySelectorAll('.kl-intro.kl-e');for(var i=0;i<x.length;i++)x[i].parentNode.removeChild(x[i])}catch(e2){}
  if(run)run.o=null;teardown()}}

/* ---- boot: define the API; only the test hook plays by itself ---- */
try{
 window.KLIntro={play:function(){play()},skip:skip};
 var atM=flag(/[?&]introAt=(\d+)/);
 if(atM){var go=function(){play({at:+atM[1]})};if(D.readyState=='complete')go();else addEventListener('load',go)}
}catch(e){try{teardown()}catch(e2){R.classList.remove('kl-intro-on')}}
})();
