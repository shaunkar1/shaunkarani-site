/* The Karani Line: welcome animation, option D "Signage".
   Self-contained: builds its own overlay, needs only intro-d.css. Defines window.KLIntro = {play, skip} and nothing else:
   the loader decides when to play. ?introAt=<ms> renders the animation paused at that time (for checking). */
(function(){
'use strict';
var D=document,R=D.documentElement;
/* true line colours */
var LINE={'7':'#b933ad','4':'#00933c',B:'#ff6319',D:'#ff6319',F:'#ff6319',M:'#ff6319',N:'#fccc0a',Q:'#fccc0a',R:'#fccc0a',W:'#fccc0a',E:'#0039a6'};
var LAND=['Q','4','F','7','R','B','E','N','M','D','W'];/* the order they arrive in */
var SORT=['7','4','B','D','F','M','R','E','N','Q','W'];/* the order they settle into */
var HOME=['F','M','R','E'];
/* the timetable, in ms */
var T={rule:80,roll:220,drop:900,say:450,sort:2000,b2:3000,tile:3250,b3:5650,line:6750,flip:7200,cap:7800,hold:8700,reveal:9200,out:880};
var OUT='cubic-bezier(.2,.75,.2,1)',IN='cubic-bezier(.6,0,.9,.5)',IO='cubic-bezier(.55,0,.25,1)',BACK='cubic-bezier(.3,1.55,.5,1)',ROLL='cubic-bezier(.15,.6,.25,1)';
var WIDE={W:120,H:64,d:7.2,g:1.8,x0:11.4,ry:25.5,rh:.45,ty:29.9,ty3:33.3,hs:1,hp:9,dK:10,lh:1.7,dd:2.7,dot0:30,dot1:106.5,tile:3.24,cols:30,rows:5,
 s1:['Growing up, I was fascinated','by the subway system.'],f1:8.6,tab:['New York has always been home.'],s3:['So I made my own system.'],f3:10.5,
 pre:null,name:'The Karani Line',fn:16.5,lab:['Forest Hills\u201371 Av'],fl:2.5};
var SLIM={W:39,H:66,d:2.9,g:.5,x0:1.05,ry:24,rh:.3,ty:27,ty3:29.4,hs:1.25,hp:4.15,dK:6.4,lh:1.15,dd:1.8,dot0:11,dot1:36.6,tile:2.46,cols:15,rows:9,
 s1:['Growing up,','I was fascinated by','the subway system.'],f1:5.2,tab:['New York','has always','been home.'],s3:['So I made','my own system.'],f3:6.4,
 pre:'The',name:'Karani Line',fn:8.2,lab:['Forest Hills','71 Av'],fl:1.5};
var run=null;

function flag(re){try{return re.exec(location.search||'')}catch(e){return null}}
function still(){try{return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}}
function h(tag,cls,txt,par){var e=D.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e}
function vw(){return R.clientWidth||innerWidth||1200}
function vh(){return R.clientHeight||innerHeight||800}
function n2(v){return (+v).toFixed(3)}
function tx(x){return {transform:'translateX('+n2(x)+'em)'}}
function tys(y,s){return {transform:'translateY('+n2(y)+'em) scale('+n2(s==null?1:s)+')'}}
function rot(a){return {transform:'rotate('+n2(a)+'deg)'}}
/* cheap repeatable noise, so both doors get identical tiles */
function rnd(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}

/* everything that moves gets ONE animation spanning the whole timetable: pts = [[ms, props, easing to next], ...] */
function track(bag,el,pts){
 var kf=[],END=T.reveal,last=0,i,p,o,f,k;
 for(i=0;i<pts.length;i++){p=pts[i];o=Math.max(last,Math.min(1,p[0]/END));last=o;
  if(i==0&&o>0){f={offset:0,easing:'linear'};for(k in p[1])f[k]=p[1][k];kf.push(f)}
  f={offset:o,easing:p[2]||OUT};for(k in p[1])f[k]=p[1][k];kf.push(f)}
 if(last<1){f={offset:1};p=pts[pts.length-1];for(k in p[1])f[k]=p[1][k];kf.push(f)}
 var a=el.animate(kf,{duration:END,fill:'both',easing:'linear'});bag.push(a);return a}

/* scale a line of lettering so its widest line fits maxW (in stage ems) */
function fit(el,maxW,maxF,u){try{el.style.fontSize='10em';var w=el.offsetWidth/u;if(!w)return;el.style.fontSize=Math.min(maxF,10*maxW/w*.985).toFixed(2)+'em'}catch(e){el.style.fontSize=(maxF*.6)+'em'}}

function words(bag,par,lines,t0,step){var n=0;lines.forEach(function(ln){var l=h('span','kd-ln',null,par);
 ln.split(' ').forEach(function(w,i){if(i)l.appendChild(D.createTextNode(' '));var sp=h('span','kd-w',w,l);
  track(bag,sp,[[t0+step*n++,{opacity:0,transform:'translateY(.45em)'}],[t0+step*(n-1)+420,{opacity:1,transform:'translateY(0)'}]])})});return n}

/* one copy of the artwork (there are two: one behind each door) */
function scene(stage,L,u,bag){
 var mx=Math.max(0,(vw()/u-L.W)/2),my=Math.max(0,(vh()/u-L.H)/2),CW=11*L.d+10*L.g,pitch=L.d+L.g,
  sx=function(i){return L.x0+i*pitch},hx=function(i){return L.x0+i*L.hp+(L.d*L.hs-L.d)/2},
  yb=L.ry-L.d,offL=-(mx+L.d+3),offR=L.W+mx+3,xKc=L.x0+L.dK/2,yc=L.ry+L.rh/2,circ=Math.PI*L.d,K=function(el,pts){return track(bag,el,pts)};
 stage.style.width=L.W+'em';stage.style.height=L.H+'em';

 /* the sign's top rule; later the line itself */
 var rule=h('div','kd-rule',null,stage);rule.style.top=L.ry+'em';rule.style.height=L.rh+'em';
 K(rule,[[T.rule,{transform:'scaleX(0)',opacity:1},IO],[T.rule+650,{transform:'scaleX(1)',opacity:1}],[T.line+60,{transform:'scaleX(1)',opacity:1},'ease-in'],[T.line+300,{transform:'scaleX(1)',opacity:0}]]);
 var line=h('div','kd-line',null,stage);line.style.top=(yc-L.lh/2)+'em';line.style.height=L.lh+'em';
 K(line,[[T.line,{transform:'scaleX(0)'},'cubic-bezier(.6,0,.2,1)'],[T.line+650,{transform:'scaleX(1)'}]]);
 var size=function(){var u2=unit(L),m=Math.max(0,(vw()/u2-L.W)/2);rule.style.left=-(m+4)+'em';rule.style.width=(L.W+2*m+8)+'em';line.style.left=xKc+'em';line.style.width=(L.W-xKc+m+4)+'em'};size();
 for(var i=0;i<7;i++){var x=L.dot0+(L.dot1-L.dot0)*i/6,dot=h('div','kd-dot',null,stage),t=T.line+110+470*(x-xKc)/(L.W-xKc);
  dot.style.cssText='left:'+(x-L.dd/2)+'em;top:'+(yc-L.dd/2)+'em;width:'+L.dd+'em;height:'+L.dd+'em';
  K(dot,[[t,{transform:'scale(0)'}],[t+190,{transform:'scale(1.5)'},'ease-in-out'],[t+360,{transform:'scale(1)'}]])}

 /* beat 1 lettering */
 var s1=h('p','kd-say kd-s1',null,stage);s1.style.left=L.x0+'em';s1.style.top=L.ty+'em';
 var s1i=h('span','kd-fit',null,s1);words(bag,s1i,L.s1,T.say,72);fit(s1i,CW,L.f1,u);
 K(s1,[[T.b2,{opacity:1,transform:'translateY(0)'},'ease-in'],[T.b2+240,{opacity:0,transform:'translateY(-1.2em)'}]]);

 /* beat 2: the tile name tablet */
 var tab=h('div','kd-tab',null,stage),tw=L.cols*L.tile,th=L.rows*L.tile,span=L.cols+L.rows*.7+3,r,c,n=0;
 tab.style.cssText='left:'+(L.x0+(CW-tw)/2)+'em;top:'+L.ty+'em;width:'+tw+'em;height:'+th+'em';
 tab.style.setProperty('--kd-tile',L.tile+'em');
 for(r=0;r<L.rows;r++)for(c=0;c<L.cols;c++){var edge=!r||!c||r==L.rows-1||c==L.cols-1,tl=h('i',edge?'kd-t kd-te':'kd-t',null,tab),
   tin=T.tile+(c+r*.7+rnd(n)*3)/span*640,tout=T.b3+rnd(n+999)*230;
  tl.style.cssText='left:'+(c*L.tile)+'em;top:'+(r*L.tile)+'em;width:'+(L.tile+.04)+'em;height:'+(L.tile+.04)+'em;opacity:'+(.84+rnd(n+77)*.16).toFixed(2);n++;
  K(tl,[[tin,{transform:'scale(0) rotate(-90deg)'}],[tin+300,{transform:'scale(1) rotate(0deg)'}],[tout,{transform:'scale(1) rotate(0deg)'},'ease-in'],[tout+190,{transform:'scale(0) rotate(40deg)'}]])}
 var gr=h('i','kd-grout',null,tab);K(gr,[[T.tile-20,{opacity:0},'steps(1,start)'],[T.tile,{opacity:1},'steps(1,end)'],[T.b3+430,{opacity:0}]]);
 var tt=h('p','kd-tt',null,tab),tti=h('span','kd-fit',null,tt),li=0;tt.style.inset=L.tile+'em';
 L.tab.forEach(function(ln){var l=h('span','kd-ln',null,tti);ln.split('').forEach(function(ch){if(ch==' '){l.appendChild(D.createTextNode(' '));return}
  var sp=h('span','kd-w',ch,l),t=T.tile+450+li++*13;K(sp,[[t,{opacity:0}],[t+170,{opacity:1}]])})});
 fit(tti,(L.cols-2)*L.tile*.92,(L.rows-2)*L.tile/L.tab.length*.8,u);
 K(tt,[[T.b3,{opacity:1},'ease-in'],[T.b3+170,{opacity:0}]]);

 /* beat 3 lettering, and the name it flips to */
 var s3=h('p','kd-say kd-s3',null,stage);s3.style.left=L.x0+'em';s3.style.top=L.ty3+'em';
 var s3i=h('span','kd-fit',null,s3);words(bag,s3i,L.s3,T.b3+420,65);fit(s3i,CW,L.f3,u);
 K(s3,[[T.flip,{opacity:1,transform:'perspective(60em) rotateX(0deg)'},'ease-in'],[T.flip+210,{opacity:0,transform:'perspective(60em) rotateX(-88deg)'}]]);
 var end=h('div','kd-end',null,stage);end.style.left=L.x0+'em';end.style.top=L.ty3+'em';end.style.width=CW+'em';
 var ttl=h('p','kd-ttl',null,end);if(L.pre)h('span','kd-pre',L.pre,ttl);var nm=h('span','kd-name',L.name,ttl);fit(nm,CW,L.fn,u);
 K(ttl,[[T.flip+190,{opacity:0,transform:'perspective(60em) rotateX(88deg)'},'cubic-bezier(.2,1.3,.4,1)'],[T.flip+640,{opacity:1,transform:'perspective(60em) rotateX(0deg)'}]]);
 var cap=h('p','kd-cap','Every station is a place I\u2019ve worked or studied.',end);
 K(cap,[[T.cap,{opacity:0,transform:'translateY(.8em)'}],[T.cap+480,{opacity:1,transform:'translateY(0)'}]]);

 /* the three sentences, small: only shown on the still card */
 var ls=h('div','kd-lines',null,stage);ls.style.left=L.x0+'em';ls.style.width=CW+'em';ls.style.bottom=(L.H-(yc-L.dK/2)+1.6)+'em';
 ['Growing up, I was fascinated by the subway system.','New York has always been home.','So I made my own system.'].forEach(function(x){h('p',null,x,ls)});

 /* the route bullets */
 var dropOrder=[5,1,9,3,0,7];
 LAND.forEach(function(ch,a){
  var s=SORT.indexOf(ch),b=h('div','kd-b',null,stage),by=h('div','kd-by',null,b),bi=h('div','kd-bi',ch,by),X=[],Y=[],Ro=[],r0=0,t0,dist,deg;
  b.style.cssText='top:'+yb+'em;width:'+L.d+'em;height:'+L.d+'em';bi.style.background=LINE[ch];bi.style.fontSize=(L.d*.62)+'em';if(LINE[ch]=='#fccc0a')bi.style.color='#000';
  if(a%2==0&&a>0){/* rolls in along the rule */
   t0=T.roll+(10-a)/2*100;deg=(sx(a)-offL)/circ*360;
   X.push([t0,tx(offL),ROLL],[t0+780,tx(sx(a))]);Ro.push([t0,rot(-deg),ROLL],[t0+780,rot(0)]);Y.push([0,tys(0)])}
  else{/* drops and bounces */
   t0=T.drop+dropOrder.indexOf(a)*85;X.push([0,tx(sx(a))]);Ro.push([0,rot(0)]);
   Y.push([t0,tys(-(my+yb+L.d+3)),'cubic-bezier(.55,0,1,.7)'],[t0+300,tys(0),'cubic-bezier(.1,.6,.4,1)'],[t0+440,tys(-L.d*.42),'cubic-bezier(.6,0,.9,.6)'],
    [t0+560,tys(0),'cubic-bezier(.1,.6,.4,1)'],[t0+612,tys(-L.d*.08),'ease-in'],[t0+660,tys(0)])}
  /* they hop into line order */
  var dl=Math.abs(s-a),ts=T.sort+a*22,te=ts+540+dl*26,hop=L.d*(dl?.4+.17*dl:.3);
  Y.push([ts,tys(0),'cubic-bezier(.2,.6,.4,1)'],[(ts+te)/2,tys(-hop),'cubic-bezier(.6,0,.8,.4)'],[te,tys(0)]);
  if(dl){X.push([ts,tx(sx(a)),IO],[te,tx(sx(s))]);r0=s>a?360:-360;Ro.push([ts,rot(0),IO],[te,rot(r0)])}
  var hi=HOME.indexOf(ch);
  if(hi<0){/* swept aside */
   var left=s<4,to=left?offL:offR;t0=T.b2+(left?s:10-s)*70;deg=(to-sx(s))/circ*360;
   X.push([t0,tx(sx(s)),IN],[t0+640,tx(to)]);Ro.push([t0,rot(r0),IN],[t0+640,rot(r0+deg)])}
  else{/* home: slide up beside the star, then fold into the new line */
   t0=T.b2+430+hi*70;dist=hx(hi+1)-sx(s);deg=Math.round(dist/circ)*360;
   X.push([t0,tx(sx(s)),IO],[t0+640,tx(hx(hi+1))]);Ro.push([t0,rot(r0),IO],[t0+640,rot(r0+deg)]);Y.push([t0,tys(0,1),IO],[t0+640,tys(0,L.hs)]);
   t0=T.b3+130+hi*45;
   X.push([t0,tx(hx(hi+1)),IN],[t0+360,tx(xKc-L.d/2)]);Y.push([t0,tys(0,L.hs),IN],[t0+360,tys(L.rh/2,0)])}
  K(b,X);K(by,Y);K(bi,Ro)});

 /* home star and station name */
 var hd=L.d*L.hs,star=h('div','kd-star',null,stage);h('i',null,null,star);
 star.style.cssText='left:'+L.x0+'em;top:'+(L.ry-hd)+'em;width:'+hd+'em;height:'+hd+'em';
 K(star,[[T.b2+800,{transform:'translateX(0em) scale(0) rotate(-140deg)'},BACK],[T.b2+1200,{transform:'translateX(0em) scale(1) rotate(0deg)'}],
  [T.b3+100,{transform:'translateX(0em) scale(1) rotate(0deg)'},IN],[T.b3+460,{transform:'translateX('+n2(xKc-L.x0-hd/2)+'em) scale(0) rotate(140deg)'}]]);
 var lab=h('p','kd-lab',null,stage);L.lab.forEach(function(x){h('span',null,x,lab)});
 lab.style.cssText='left:'+(L.x0+4*L.hp+hd+L.d*.42)+'em;top:'+(L.ry-hd)+'em;height:'+hd+'em;font-size:'+L.fl+'em';lab.style.height=(hd/L.fl)+'em';lab.style.top=((L.ry-hd)/L.fl)+'em';lab.style.left=((L.x0+4*L.hp+hd+L.d*.42)/L.fl)+'em';
 K(lab,[[T.b2+1150,{opacity:0,transform:'translateX(-.8em)'}],[T.b2+1550,{opacity:1,transform:'translateX(0)'}],[T.b3,{opacity:1,transform:'translateX(0)'},'ease-in'],[T.b3+200,{opacity:0,transform:'translateX(0)'}]]);

 /* the line that does not exist */
 var kb=h('div','kd-k','K',stage);kb.style.cssText='left:'+L.x0+'em;top:'+(yc-L.dK/2)+'em;width:'+L.dK+'em;height:'+L.dK+'em';kb.style.fontSize=(L.dK*.64)+'em';
 kb.style.left=(L.x0/(L.dK*.64))+'em';kb.style.top=((yc-L.dK/2)/(L.dK*.64))+'em';kb.style.width=kb.style.height=(1/.64)+'em';
 K(kb,[[T.b3+440,{transform:'scale(0) rotate(-200deg)'},BACK],[T.b3+900,{transform:'scale(1) rotate(0deg)'}],[T.line-40,{transform:'scale(1) rotate(0deg)'},'ease-out'],[T.line+120,{transform:'scale(1.12) rotate(0deg)'},'ease-in-out'],[T.line+420,{transform:'scale(1) rotate(0deg)'}]]);
 return size}

function unit(L){return Math.max(2,Math.min(vw()/L.W,vh()/L.H))}

function build(isStill){
 var L=vw()<700?SLIM:WIDE,u=unit(L),anims=[],sizers=[];
 var o=h('div','kl-intro kl-intro-d'+(L===SLIM?' kd-slim':''));o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Welcome to the Karani Line');o.tabIndex=-1;
 o.style.setProperty('--kd-u',u.toFixed(3)+'px');
 D.body.appendChild(o);/* in the document first, so lettering can be measured */
 var doors=['kd-l','kd-r'].map(function(c){var d=h('div','kd-door '+c,null,o);d.setAttribute('aria-hidden','true');
  sizers.push(scene(h('div','kd-stage',null,h('div','kd-pan',null,d)),L,u,anims));return d});
 h('p','kd-sr','Growing up, I was fascinated by the subway system. New York has always been home. So I made my own system: the Karani Line. Every station is a place I\u2019ve worked or studied.',o);
 var skip=h('button','kl-skip',isStill?'Close':'Skip',o);skip.type='button';
 return {o:o,L:L,doors:doors,skip:skip,anims:anims,sizers:sizers}}

function lock(on){if(!run)return;
 if(on){R.classList.add('kl-intro-on');run.inert=[];[].forEach.call(D.body.children,function(c){if(c!==run.o&&!c.inert&&c.tagName!='SCRIPT'){try{c.inert=true;run.inert.push(c)}catch(e){}}})}
 else{R.classList.remove('kl-intro-on');(run.inert||[]).forEach(function(c){try{c.inert=false}catch(e){}});run.inert=[];
  if(run.back){var b=run.back;run.back=null;try{if(D.contains(b))b.focus({preventScroll:true})}catch(e){}}}}

function teardown(){var r=run;if(!r){R.classList.remove('kl-intro-on');return}
 try{lock(false)}catch(e){R.classList.remove('kl-intro-on')}
 run=null;clearTimeout(r.dog);
 try{D.removeEventListener('keydown',onKey,true);removeEventListener('resize',r.onSize)}catch(e){}
 try{(r.anims||[]).concat(r.exit||[]).forEach(function(a){a.onfinish=null;a.cancel()})}catch(e){}
 try{if(r.o&&r.o.parentNode)r.o.parentNode.removeChild(r.o)}catch(e){}}

/* give the page back (scrolling, focus) and let the doors show it */
function leave(){if(!run||run.leaving)return;run.leaving=true;run.o.classList.add('kl-leaving');lock(false)}

/* skip: jump to the finished sign and open the doors */
function skip(){if(!run)return;if(run.still||run.leaving&&!run.frozen)return teardown();
 try{run.frozen=false;run.anims.forEach(function(a){a.finish()});leave();
  run.exit.forEach(function(a){if((a.currentTime||0)<T.reveal)a.currentTime=T.reveal;a.play()});
  clearTimeout(run.dog);run.dog=setTimeout(teardown,T.out+1500)}catch(e){teardown()}}

function onKey(e){if(!run||e.altKey||e.ctrlKey||e.metaKey)return;var k=e.key;
 if(k=='Escape'||k=='Esc'||k=='Enter'||k==' '||k=='Spacebar'){e.preventDefault();e.stopPropagation();skip()}
 else if(k=='Tab'){e.preventDefault();try{run.skip.focus()}catch(x){}}}

function play(opt){opt=opt||{};if(run)return;
 try{if(!D.body||!R.animate)throw 0;
  var m=flag(/[?&]introAt=(\d+)/),at=opt.at!=null?opt.at:m?+m[1]:null,isStill=at==null&&still();
  run={still:isStill,back:D.activeElement&&D.activeElement!==D.body?D.activeElement:null,inert:[],exit:[]};
  var b=build(isStill);run.o=b.o;run.skip=b.skip;run.anims=b.anims;
  lock(true);
  run.onSize=function(){if(!run)return;try{run.o.style.setProperty('--kd-u',unit(b.L).toFixed(3)+'px');b.sizers.forEach(function(f){f()})}catch(e){}};addEventListener('resize',run.onSize);
  b.o.addEventListener('click',function(e){if(run&&run.still&&e.target!==run.skip)return;skip()});
  D.addEventListener('keydown',onKey,true);
  if(isStill){b.o.classList.add('kl-static');b.anims.forEach(function(a){a.pause();a.currentTime=T.hold});b.skip.focus({preventScroll:true});return}
  /* a silent clock: at the reveal the page comes back to life, then the doors slide open */
  var clock=b.o.animate([],{duration:T.reveal});clock.onfinish=leave;run.anims.push(clock);
  b.doors.forEach(function(d,i){var a=d.animate([{transform:'translateX(0)'},{transform:'translateX('+(i?'':'-')+'102%)'}],{delay:T.reveal,duration:T.out,fill:'both',easing:'cubic-bezier(.7,0,.2,1)'});run.exit.push(a)});
  run.exit[1].onfinish=teardown;
  if(at!=null){run.frozen=true;run.anims.concat(run.exit).forEach(function(a){a.pause();a.currentTime=Math.min(at,a.effect.getComputedTiming().endTime)});if(at>=T.reveal)leave()}
  else run.dog=setTimeout(teardown,T.reveal+T.out+2500);
  try{b.o.focus({preventScroll:true})}catch(e){}
 }catch(e){try{var x=D.querySelectorAll('.kl-intro-d');[].forEach.call(x,function(n){n.parentNode.removeChild(n)})}catch(e2){}teardown()}}

window.KLIntro={play:function(){play()},skip:skip};
/* the paused-frame hook plays itself (the loader stays out of the way when ?introAt is present) */
try{if(flag(/[?&]introAt=\d+/)){if(D.body&&D.readyState!='loading')play();else D.addEventListener('DOMContentLoaded',function(){play()})}}catch(e){}
})();
