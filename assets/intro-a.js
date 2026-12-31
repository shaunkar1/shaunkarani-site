/* The Karani Line: welcome animation, option A "Platform". Self-contained: builds its own overlay, needs only intro-a.css.
   window.KLIntro = {play, skip}. It never starts itself: the loader calls KLIntro.play().
   ?introAt=<ms> makes play() render paused at that time, for checking. */
(function(){
'use strict';
var D=document,R=D.documentElement;
/* the timetable, in ms */
var T={say:300,sayStep:60,glow1:150,t1:850,t1Dur:1650,sayOut:2550,flip1:2650,home:3000,
 glow2:3900,t2:4250,t2Dur:1650,name:6350,nameStep:34,flip2:6650,doors:7900,doorsDur:620,push:8250,pushDur:950,reveal:8900,out:500,
 hold:7700,skipTo:7900};
var EASE='cubic-bezier(.2,.75,.2,1)';
/* true line colours */
var LINE={'7':'#b933ad','4':'#00933c',B:'#ff6319',D:'#ff6319',F:'#ff6319',M:'#ff6319',N:'#fccc0a',Q:'#fccc0a',R:'#fccc0a',W:'#fccc0a',E:'#0039a6'};
var ROWS=[
 {b:'7',d:'Flushing\u2013Main St',m:'2 min',msg:'New York has',end:'Every station is a place',still:'Growing up, I was fascinated'},
 {b:'4',d:'Bedford Park Blvd',m:'5 min',msg:'always been',end:'I\u2019ve worked or studied.',still:'by the subway system.'},
 {b:'R',d:'Forest Hills\u201371 Av',m:'9 min',msg:'home.',hi:1,end:'Doors opening',endHi:1,still:'New York has always been home.'}];
var PASS=['7','F','R','4','E','N','D','M'];
var run=null,A=function(){};

function flag(re){try{return re.exec(location.search||'')}catch(e){return null}}
function still(){try{return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}}
function h(tag,cls,txt,par){var e=D.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e}
function bullet(l,cls,par){var b=h('b',cls,l,par);b.style.background=LINE[l]||'#808183';if(LINE[l]=='#fccc0a')b.style.color='#111';return b}

/* one car, 4.94 car-heights long: three door pairs, lit windows, route signs in two of the windows */
function car(par,opt){var c=h('div','kla-car',null,par),doors=[];
 [.13,1.2,1.5,2.87,3.47,4.55].forEach(function(x){h('i','kla-win',null,c).style.left=x+'em'});
 [1.8,3.17].forEach(function(x){var r=h('i','kla-rs',null,c);r.style.left=x+'em';if(opt.route)bullet(opt.route,'',r);else{var k=h('b','','K',r);k.style.background='var(--must,#e9a93a)';k.style.color='#111'}});
 [.8,2.47,4.14].forEach(function(x){var d=h('div','kla-door',null,c);d.style.left=(x-.32).toFixed(2)+'em';doors.push([h('i','kla-leaf kla-l',null,d),h('i','kla-leaf kla-r',null,d)])});
 var sg=h('div','kla-sign',null,c);if(opt.sign){h('b','','K',sg);h('span','',opt.sign,sg)}
 return doors}

function fit(o){try{var z=o.querySelector('.kla-zone'),tab=o.querySelector('.kla-tab'),nm=o.querySelector('.kla-name');if(!z||!tab||!nm)return;
 var zw=z.clientWidth,zh=z.clientHeight;if(!zw||!zh)return;tab.style.fontSize='100px';
 var w=nm.scrollWidth||nm.getBoundingClientRect().width;if(!w)return;
 tab.style.fontSize=Math.max(24,Math.min((zw*.9-64)/w*100,(zh-34)*.5,150)).toFixed(1)+'px'}catch(e){}}

function build(isStill){
 var anims=[];
 A=function(el,kf,delay,dur,ease,fill){var a=el.animate(kf,{delay:delay,duration:dur,fill:fill||'both',easing:ease||EASE});anims.push(a);return a};
 var o=h('div','kl-intro kl-intro-a');o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Welcome to the Karani Line');o.tabIndex=-1;
 h('p','kla-sr','Growing up, I was fascinated by the subway system. New York has always been home. So I made my own system. Introducing the Karani Line. Every station is a place I\u2019ve worked or studied.',o);
 var inn=h('div','kl-in',null,o);inn.setAttribute('aria-hidden','true');
 var sc=h('div','kla-scene',null,inn);
 h('div','kla-wall',null,sc);h('div','kla-band',null,sc);
 var ads=h('div','kla-ads',null,sc);['--must,#e9a93a','--teal,#1f5d63','--red,#c8452c','--orange,#e2622b','--teal,#1f5d63','--must,#e9a93a','--red,#c8452c'].forEach(function(c){h('i','',null,ads).style.background='var('+c+')'});
 var bed=h('div','kla-bed',null,sc);h('i','',null,bed);h('i','',null,bed);
 var glow=h('div','kla-glow',null,sc);

 /* the train that rushes through */
 var t1=h('div','kla-train kla-fast',null,sc),i;
 for(i=0;i<4;i++)car(t1,{route:PASS[i%PASS.length]});
 [].forEach.call(t1.querySelectorAll('.kla-rs'),function(r,n){var b=r.firstChild,l=PASS[n%PASS.length];b.textContent=l;b.style.background=LINE[l];b.style.color=LINE[l]=='#fccc0a'?'#111':'#fff'});
 A(t1,[{transform:'translateX(102vw) skewX(-5deg)'},{transform:'translateX(-20.4em) skewX(-5deg)'}],T.t1,T.t1Dur,'linear');
 A(glow,[{opacity:0,transform:'scale(.15)'},{opacity:.95,transform:'scale(1)',offset:.8},{opacity:0,transform:'scale(1.15)'}],T.glow1,T.t1-T.glow1+140,'cubic-bezier(.5,0,.9,.6)');
 [[.16,.7],[.52,.45],[.8,.6]].forEach(function(s,n){var k=h('i','kla-streak',null,sc);k.style.bottom='calc(var(--kp) + var(--kh)*'+s[0]+')';k.style.width=(s[1]*100)+'%';
  A(k,[{opacity:0,transform:'translateX(110vw)'},{opacity:.8,offset:.15},{opacity:.8,offset:.8},{opacity:0,transform:'translateX(-120%)'}],T.t1+120+n*330,620,'linear')});

 /* the train that stops, centre door of the middle car on the centre line */
 var t2=h('div','kla-train kla-t2',null,sc),doors=[];
 for(i=0;i<3;i++)doors=doors.concat(car(t2,{sign:'So I made my own system.'}));
 A(glow,[{opacity:0,transform:'scale(.15)'},{opacity:.9,transform:'scale(1)',offset:.75},{opacity:0,transform:'scale(1.1)'}],T.glow2,T.t2-T.glow2+260,'ease-in','forwards');
 A(t2,[{transform:'translateX(calc(50vw + 7.6em))'},{transform:'translateX(0)'}],T.t2,T.t2Dur,'cubic-bezier(.1,.62,.2,1)');
 doors.forEach(function(d){
  A(d[0],[{transform:'translateX(0)'},{transform:'translateX(-97%)'}],T.doors,T.doorsDur,'cubic-bezier(.5,0,.2,1)');
  A(d[1],[{transform:'translateX(0)'},{transform:'translateX(97%)'}],T.doors,T.doorsDur,'cubic-bezier(.5,0,.2,1)')});

 var plat=h('div','kla-plat',null,sc);h('div','kla-edge',null,plat);
 A(h('div','kla-spill',null,plat),[{opacity:0},{opacity:.42}],T.doors+80,T.doorsDur);

 /* arrivals board */
 var top=h('div','kla-top',null,sc),board=h('div','kla-board',null,top);
 ROWS.forEach(function(r,n){var row=h('div','kla-row',null,board),t;
  var f0=h('div','kla-face',null,row);bullet(r.b,'kla-b',f0);h('span','kla-d',r.d,f0);h('span','kla-m',r.m,f0);
  var f1=h('div','kla-face kla-msg'+(r.hi?' kla-hi':''),r.msg,row);
  var f2=h('div','kla-face kla-msg'+(!isStill&&r.endHi?' kla-hi':''),isStill?r.still:r.end,row);
  var OUT=[{transform:'rotateX(0deg)',opacity:1},{transform:'rotateX(88deg)',opacity:1,offset:.97},{transform:'rotateX(90deg)',opacity:0}],
   IN=[{transform:'rotateX(-90deg)',opacity:0},{transform:'rotateX(-88deg)',opacity:1,offset:.03},{transform:'rotateX(0deg)',opacity:1}];
  t=T.flip1+n*130;A(f1,IN,t+200,300,'cubic-bezier(.2,.9,.3,1)');A(f0,OUT,t,200,'ease-in','forwards');
  t=T.flip2+n*130;A(f2,IN,t+200,300,'cubic-bezier(.2,.9,.3,1)');A(f1,OUT,t,200,'ease-in','forwards')});

 /* wall: his sentence, then the name tablet */
 var zone=h('div','kla-zone',null,top),say=h('p','kla-say',null,zone),n=0;
 [['Growing up, I was fascinated by the',0],['subway system.',1]].forEach(function(part,pi){
  part[0].split(' ').forEach(function(w,wi){if(pi||wi)say.appendChild(D.createTextNode(' '));var sp=h('span',part[1]?'kla-hi':'',w,say);
   A(sp,[{opacity:0,transform:'translateY(.55em)'},{opacity:1,transform:'translateY(0)'}],T.say+T.sayStep*n++,520)})});
 A(say,[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-18px)'}],T.sayOut,340,'ease-in','forwards');
 var tab=h('div','kla-tab',null,zone),home=h('div','',null,tab),ttl=h('div','',null,tab);
 h('p','kla-k','Home station',home);h('p','kla-hname','Forest Hills\u201371 Av',home);
 var pre=h('p','kla-k','Introducing',ttl),name=h('p','kla-name',null,ttl);
 A(tab,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],T.home,460);
 A(home,[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-.35em)'}],T.name-260,240,'ease-in','forwards');
 A(pre,[{opacity:0},{opacity:1}],T.name-40,380);
 'The Karani Line'.split('').forEach(function(ch,i){var sp=h('span',ch==' '?'kla-sp':'',ch==' '?'':ch,name);
  if(ch!=' ')A(sp,[{transform:'translateY(118%)'},{transform:'translateY(0)'}],T.name+T.nameStep*i,560,'cubic-bezier(.16,.9,.2,1)')});

 /* through the doors */
 A(sc,[{transform:'scale(1)'},{transform:'scale(9)'}],T.push,T.pushDur,'cubic-bezier(.5,0,.8,.5)');
 A(h('div','kla-wash',null,inn),[{opacity:0},{opacity:1}],T.push+T.pushDur*.36,T.pushDur*.3,'ease-in');
 var skip=h('button','kl-skip',isStill?'Close':'Skip',o);skip.type='button';
 A(skip,[{opacity:1},{opacity:0}],T.push,300,'linear');
 D.body.appendChild(o);fit(o);
 return {o:o,skip:skip,anims:anims}}

function lock(on){if(!run)return;
 if(on){R.classList.add('kl-intro-on');run.inert=[];[].forEach.call(D.body.children,function(c){if(c!==run.o&&!c.inert&&c.tagName!='SCRIPT'){try{c.inert=true;run.inert.push(c)}catch(e){}}})}
 else{R.classList.remove('kl-intro-on');(run.inert||[]).forEach(function(c){try{c.inert=false}catch(e){}});run.inert=[];
  if(run.back){var b=run.back;run.back=null;try{if(D.contains(b))b.focus({preventScroll:true})}catch(e){}}}}

function teardown(){var r=run;if(!r){R.classList.remove('kl-intro-on');return}
 try{lock(false)}catch(e){R.classList.remove('kl-intro-on')}
 run=null;clearTimeout(r.dog);clearTimeout(r.tl);clearTimeout(r.tt);
 try{D.removeEventListener('keydown',onKey,true);removeEventListener('resize',r.onSize)}catch(e){}
 try{(r.anims||[]).forEach(function(a){a.onfinish=null;a.cancel()})}catch(e){}
 try{if(r.o&&r.o.parentNode)r.o.parentNode.removeChild(r.o)}catch(e){}}

/* give the page back (scrolling, focus, clicks) while the overlay fades */
function leave(){if(!run||run.leaving)return;run.leaving=true;run.o.classList.add('kl-leaving');lock(false)}

/* timers that back up the animation events, which a hidden tab may hold back */
function sched(ms){clearTimeout(run.tl);clearTimeout(run.tt);run.tl=setTimeout(leave,ms+40);run.tt=setTimeout(teardown,ms+T.out+90)}

/* skip: jump to the doors opening on the finished platform, then go through them */
function skip(){if(!run)return;if(run.still||run.skipped||run.leaving)return teardown();
 try{run.skipped=true;run.frozen=false;
  run.anims.forEach(function(a){var end=a.effect.getComputedTiming().endTime;if(end<=T.skipTo)return a.finish();if((a.currentTime||0)<T.skipTo)a.currentTime=T.skipTo;if(a.playState=='paused')a.play()});
  sched(T.reveal-Math.max(T.skipTo,run.at||0));clearTimeout(run.dog);run.dog=setTimeout(teardown,T.reveal+T.out-T.skipTo+1500)}catch(e){teardown()}}

function onKey(e){if(!run||e.altKey||e.ctrlKey||e.metaKey)return;var k=e.key;
 if(k=='Escape'||k=='Esc'||k=='Enter'||k==' '||k=='Spacebar'){e.preventDefault();e.stopPropagation();skip()}
 else if(k=='Tab'){e.preventDefault();try{run.skip.focus()}catch(x){}}}

function play(opt){opt=opt||{};if(run)return;
 try{if(!D.body||!R.animate)throw 0;
  var m=flag(/[?&]introAt=(\d+)/),at=opt.at!=null?opt.at:m?+m[1]:null,isStill=at==null&&still();
  run={still:isStill,back:D.activeElement&&D.activeElement!==D.body?D.activeElement:null,inert:[]};
  var b=build(isStill);run.o=b.o;run.skip=b.skip;run.anims=b.anims;
  lock(true);
  run.onSize=function(){if(run)fit(run.o)};addEventListener('resize',run.onSize);
  b.o.addEventListener('click',function(e){if(run&&run.still&&e.target!==run.skip)return;skip()});
  D.addEventListener('keydown',onKey,true);
  if(isStill){b.o.classList.add('kl-static');b.anims.forEach(function(a){try{a.pause();a.currentTime=T.hold}catch(e){}});fit(b.o);b.skip.focus({preventScroll:true});return}
  /* a silent clock: when it reaches the reveal, give the page back, then fade the last of the light away */
  var clock=b.o.animate([],{duration:T.reveal});clock.onfinish=leave;run.anims.push(clock);
  var out=b.o.animate([{opacity:1},{opacity:0}],{delay:T.reveal,duration:T.out,fill:'both',easing:'ease-out'});
  out.onfinish=teardown;run.anims.push(out);
  if(at!=null){run.frozen=true;run.at=at;run.anims.forEach(function(a){a.pause();a.currentTime=at});if(at>=T.reveal)leave()}
  else{sched(T.reveal);run.dog=setTimeout(teardown,T.reveal+T.out+2500)}
  try{b.o.focus({preventScroll:true})}catch(e){}
 }catch(e){try{var x=D.querySelectorAll('.kl-intro-a');for(var i=0;i<x.length;i++)x[i].parentNode.removeChild(x[i])}catch(e2){}
  if(run)teardown();else R.classList.remove('kl-intro-on')}}

window.KLIntro={play:function(o){play(o&&typeof o=='object'&&o.at!=null?{at:+o.at}:null)},skip:skip};
})();
