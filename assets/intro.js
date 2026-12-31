/* The Karani Line: welcome animation. Self-contained: builds its own overlay, needs only intro.css.
   window.KLIntro = {play, skip}. Query flags: ?nointro (never auto-play), ?introAt=<ms> (render paused at that time, for checking). */
(function(){
'use strict';
var D=document,R=D.documentElement,KEY='kl-intro-seen',SVGNS='http://www.w3.org/2000/svg';
var STN=['Flushing Food Mart','Bronx Science','NYC DOT','Balyasny','Princeton','NBCUniversal','LinkedIn'];
/* the timetable, in ms */
var T={kick:200,say:420,sayStep:55,sayOut:2600,draw:2750,drawDur:1350,own:3050,ownOut:4350,pre:4550,name:4650,nameStep:34,cap:5350,hold:7600,reveal:8000,out:800};
var run=null;

function flag(re){try{return re.exec(location.search||'')}catch(e){return null}}
function still(){try{return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}}
function seen(){try{return sessionStorage.getItem(KEY)=='1'}catch(e){return false}}
function mark(){try{sessionStorage.setItem(KEY,'1')}catch(e){}}
function h(tag,cls,txt,par){var e=D.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e}
function s(tag,at,par){var e=D.createElementNS(SVGNS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}

/* ---- the strip map: one thick line, seven stations, a small train ---- */
function route(par,A,narrow){
 var W=narrow?390:1200,H=narrow?222:236,lo=narrow?200:204,hi=narrow?182:166,sw=narrow?9:14,r=narrow?7:11,fs=narrow?13.2:20,ang=narrow?-55:-45,
  xs=narrow?[28,76,124,172,220,268,316]:[70,220,420,570,720,930,1080],j=narrow?[90,108,236,254]:[300,338,802,840],ys=[lo,lo,hi,hi,hi,lo,lo];
 var svg=s('svg',{class:'kl-route',viewBox:'0 0 '+W+' '+H,'aria-hidden':'true',focusable:'false'},par);
 /* run the line off both edges of the screen, however wide the screen is */
 var b=svg.getBoundingClientRect(),k=b.width?b.width/W:1,vw=R.clientWidth||innerWidth||W,m=b.width?Math.max(b.left,vw-b.right,0)/k+50:600;
 var P=[[-m,lo],[j[0],lo],[j[1],hi],[j[2],hi],[j[3],lo],[W+m,lo]],cum=[0],i;
 for(i=1;i<P.length;i++)cum[i]=cum[i-1]+Math.sqrt(Math.pow(P[i][0]-P[i-1][0],2)+Math.pow(P[i][1]-P[i-1][1],2));
 var L=cum[cum.length-1];
 function at(x){for(var n=1;n<P.length;n++)if(x<=P[n][0])return cum[n-1]+(cum[n]-cum[n-1])*(x-P[n-1][0])/(P[n][0]-P[n-1][0]);return L}
 /* spare track beyond the edges, only ever seen if the window grows mid-intro */
 var e1=s('path',{class:'kl-ln',d:'M-9000,'+lo+'H'+(-m+1),'stroke-width':sw},svg),e2=s('path',{class:'kl-ln',d:'M'+(W+m-1)+','+lo+'H9000','stroke-width':sw},svg);
 A(e1,[{opacity:0},{opacity:1}],T.draw,1);A(e2,[{opacity:0},{opacity:1}],T.draw+T.drawDur,1);
 var ln=s('path',{class:'kl-ln',d:'M'+P.map(function(p){return p[0].toFixed(1)+','+p[1]}).join('L'),'stroke-width':sw,'stroke-dasharray':(L+2).toFixed(1)},svg);
 A(ln,[{strokeDashoffset:(L+2).toFixed(1)},{strokeDashoffset:0}],T.draw,T.drawDur,'linear');
 xs.forEach(function(x,n){var y=ys[n],t=T.draw+T.drawDur*at(x)/L+40;
  var g=s('g',{transform:'translate('+x+','+y+') rotate('+ang+')'},svg),tx=s('text',{x:r+(narrow?7:11),y:fs*.34,'font-size':fs},g);tx.textContent=STN[n];
  A(tx,[{opacity:0,transform:'translate(-10px,0)'},{opacity:1,transform:'translate(0,0)'}],t+90,380,'cubic-bezier(.2,.8,.2,1)');
  var c=s('circle',{class:'kl-dot',cx:x,cy:y,r:r,'stroke-width':narrow?3:4.5},svg);
  A(c,[{transform:'scale(0)'},{transform:'scale(1.45)',offset:.6},{transform:'scale(1)'}],t,420,'ease-out')});
 /* the train rides the head of the line */
 var u=narrow?.62:1,tr=s('g',{},svg);
 s('rect',{class:'kl-car',x:-30*u,y:-12*u,width:60*u,height:24*u,rx:7*u,'stroke-width':3*u},tr);
 [-21,-8,5].forEach(function(x){s('rect',{class:'kl-win',x:x*u,y:-6*u,width:9*u,height:9*u,rx:1.5*u},tr)});
 s('circle',{class:'kl-lamp',cx:23.5*u,cy:2*u,r:2.6*u},tr);
 var kf=[];for(i=0;i<P.length-1;i++){var a=Math.atan2(P[i+1][1]-P[i][1],P[i+1][0]-P[i][0])*180/Math.PI;
  kf.push({offset:cum[i]/L,transform:'translate('+P[i][0].toFixed(1)+'px,'+P[i][1]+'px) rotate('+a.toFixed(1)+'deg)'});
  kf.push({offset:cum[i+1]/L,transform:'translate('+P[i+1][0].toFixed(1)+'px,'+P[i+1][1]+'px) rotate('+a.toFixed(1)+'deg)'})}
 A(tr,kf,T.draw,T.drawDur,'linear');
 return svg}

var A=function(){};/* set per run */

function fit(o){try{var head=o.querySelector('.kl-head'),nm=o.querySelector('.kl-name');if(!head||!nm)return;
 var cw=head.clientWidth,vh=R.clientHeight||innerHeight||800;if(!cw)return;nm.style.fontSize='100px';
 var w=nm.scrollWidth||nm.getBoundingClientRect().width;if(!w)return;
 nm.style.fontSize=Math.max(30,Math.min(cw/w*100*.985,vh*.23,200)).toFixed(1)+'px'}catch(e){}}

function build(isStill){
 var narrow=(R.clientWidth||innerWidth||1200)<700,anims=[],sayAnims=[];
 A=function(el,kf,delay,dur,ease,bag){var a=el.animate(kf,{delay:delay,duration:dur,fill:'both',easing:ease||'cubic-bezier(.2,.75,.2,1)'});(bag||anims).push(a);if(bag)anims.push(a);return a};
 var o=h('div','kl-intro');o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Welcome to the Karani Line');o.tabIndex=-1;
 var inn=h('div','kl-in',null,o);

 /* beat 1 */
 var s1=h('div','kl-s1',null,inn),kick=h('p','kl-kick',null,s1);h('b',null,'\u2605',kick).setAttribute('aria-hidden','true');kick.appendChild(D.createTextNode('Born and raised in New York City'));
 var say=h('p','kl-say',null,s1),n=0;
 [['Growing up, I\u2019ve always been a huge fan of',0],['subways',1],['and',0],['the MTA.',1]].forEach(function(part,pi){
  part[0].split(' ').forEach(function(w,wi){if(pi||wi)say.appendChild(D.createTextNode(' '));var sp=h('span',part[1]?'kl-hi':'',w,say);
   A(sp,[{opacity:0,transform:'translateY(.55em)'},{opacity:1,transform:'translateY(0)'}],T.say+T.sayStep*n++,520,null,sayAnims)})});
 var rule=h('div','kl-rule',null,s1);
 A(kick,[{opacity:0},{opacity:1}],T.kick,500,null,sayAnims);
 A(rule,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],T.say+T.sayStep*n,500,null,sayAnims);
 A(s1,[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-26px)'}],T.sayOut,380,'ease-in',sayAnims);

 /* beats 2 to 4 */
 var st=h('div','kl-stage',null,inn),head=h('div','kl-head',null,st);
 var own=h('p','kl-own',null,head);own.appendChild(D.createTextNode('So I drew '));h('i',null,'my own.',own);
 A(own,[{opacity:0,transform:'translateY(.4em)'},{opacity:1,transform:'translateY(0)'}],T.own,450);
 A(own,[{opacity:1},{opacity:0}],T.ownOut,220,'ease-in').effect.updateTiming({fill:'forwards'});
 var ttl=h('div','kl-ttl',null,head),pre=h('p','kl-pre',narrow?'Introducing the':'Introducing',ttl),name=h('p','kl-name',null,ttl),label=narrow?'Karani Line':'The Karani Line';
 name.setAttribute('role','img');name.setAttribute('aria-label',label);
 A(pre,[{opacity:0},{opacity:1}],T.pre,400);
 label.split('').forEach(function(ch,i){var sp=h('span',ch==' '?'kl-sp':'',ch==' '?'':ch,name);sp.setAttribute('aria-hidden','true');
  if(ch!=' ')A(sp,[{transform:'translateY(118%)'},{transform:'translateY(0)'}],T.name+T.nameStep*i,560,'cubic-bezier(.16,.9,.2,1)')});
 var cap=h('p','kl-cap',null,st);cap.appendChild(D.createTextNode('Every station is a place I\u2019ve worked or studied. '));h('b',null,'Pick a poster to see what happened there.',cap);

 var skip=h('button','kl-skip',isStill?'Close':'Skip',o);skip.type='button';
 D.body.appendChild(o);
 /* the map goes in once the overlay is laid out, so it can measure itself */
 var svg=route(st,A,narrow);st.insertBefore(svg,cap);
 A(cap,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],T.cap,520);
 fit(o);
 return {o:o,skip:skip,anims:anims,sayAnims:sayAnims}}

function lock(on){if(!run)return;
 if(on){R.classList.add('kl-intro-on');run.inert=[];[].forEach.call(D.body.children,function(c){if(c!==run.o&&!c.inert&&c.tagName!='SCRIPT'){try{c.inert=true;run.inert.push(c)}catch(e){}}})}
 else{R.classList.remove('kl-intro-on');(run.inert||[]).forEach(function(c){try{c.inert=false}catch(e){}});run.inert=[];
  if(run.back){var b=run.back;run.back=null;try{if(D.contains(b))b.focus({preventScroll:true})}catch(e){}}}}

function teardown(){R.classList.remove('kl-intro-pending');var r=run;if(!r){R.classList.remove('kl-intro-on');return}
 try{lock(false)}catch(e){R.classList.remove('kl-intro-on')}
 run=null;clearTimeout(r.dog);
 try{D.removeEventListener('keydown',onKey,true);removeEventListener('resize',r.onSize)}catch(e){}
 try{(r.anims||[]).forEach(function(a){a.onfinish=null;a.cancel()})}catch(e){}
 try{if(r.o&&r.o.parentNode)r.o.parentNode.removeChild(r.o)}catch(e){}}

function leave(){if(!run||run.leaving)return;run.leaving=true;run.o.classList.add('kl-leaving');lock(false)}

function skip(){if(!run)return;if(run.still||run.leaving&&run.frozen)return teardown();
 try{leave();run.frozen=false;run.anims.forEach(function(a){var end=a.effect.getComputedTiming().endTime;if(end<=T.reveal)return a.finish();if((a.currentTime||0)<T.reveal)a.currentTime=T.reveal;if(a.playState=='paused')a.play()});
  clearTimeout(run.dog);run.dog=setTimeout(teardown,T.out+1500)}catch(e){teardown()}}

function onKey(e){if(!run||e.altKey||e.ctrlKey||e.metaKey)return;var k=e.key;
 if(k=='Escape'||k=='Esc'||k=='Enter'||k==' '||k=='Spacebar'){e.preventDefault();e.stopPropagation();skip()}
 else if(k=='Tab'){e.preventDefault();try{run.skip.focus()}catch(x){}}}

function play(opt){opt=opt||{};if(run)return;
 try{if(!D.body||!R.animate)throw 0;
  var isStill=opt.at==null&&still();
  run={still:isStill,back:opt.auto?null:D.activeElement,inert:[]};
  var b=build(isStill);run.o=b.o;run.skip=b.skip;run.anims=b.anims;
  R.classList.remove('kl-intro-pending');mark();lock(true);
  run.onSize=function(){if(run)fit(run.o)};addEventListener('resize',run.onSize);
  b.o.addEventListener('click',function(e){if(run&&run.still&&e.target!==run.skip)return;skip()});
  D.addEventListener('keydown',onKey,true);
  if(isStill){b.sayAnims.forEach(function(a){a.cancel()});b.o.classList.add('kl-static');
   b.anims.forEach(function(a){if(b.sayAnims.indexOf(a)<0)try{a.pause();a.currentTime=T.hold}catch(e){}});fit(b.o);b.skip.focus({preventScroll:true});return}
  /* a silent clock: when it reaches the reveal, give the page back, then lift the shutter */
  var clock=b.o.animate([],{duration:T.reveal});clock.onfinish=leave;run.anims.push(clock);
  var up=b.o.animate([{transform:'translateY(0)'},{transform:'translateY(calc(-100% - 40px))'}],{delay:T.reveal,duration:T.out,fill:'both',easing:'cubic-bezier(.7,0,.25,1)'});
  up.onfinish=teardown;run.anims.push(up);
  if(opt.at!=null){run.frozen=true;run.anims.forEach(function(a){a.pause();a.currentTime=opt.at});if(opt.at>=T.reveal)leave()}
  else run.dog=setTimeout(teardown,T.reveal+T.out+2500);
  try{b.o.focus({preventScroll:true})}catch(e){}
 }catch(e){try{if(run&&!run.o){var x=D.querySelector('.kl-intro');if(x)x.parentNode.removeChild(x)}}catch(e2){}teardown()}}

function footer(){try{var f=D.querySelector('footer.end');if(!f||f.querySelector('.kl-replay'))return;
 var p=h('p'),b=h('button','kl-replay','Replay intro',p);b.type='button';b.addEventListener('click',function(){play()});
 var fine=f.querySelector(':scope > .fine');if(fine)f.insertBefore(p,fine);else f.appendChild(p)}catch(e){}}

/* ---- boot ---- */
try{
 var atM=flag(/[?&]introAt=(\d+)/),at=atM?+atM[1]:null;
 var auto=at!=null||(!flag(/[?&]nointro(?:[=&]|$)/)&&!(location.hash&&location.hash.length>1)&&!still()&&!seen());
 if(auto)R.classList.add('kl-intro-pending');
 window.KLIntro={play:function(){play()},skip:skip};
 var go=function(){footer();if(auto)play({auto:true,at:at})};
 if(D.body&&D.readyState!='loading')go();
 else if(D.body){if(auto)play({auto:true,at:at});D.addEventListener('DOMContentLoaded',footer)}
 else D.addEventListener('DOMContentLoaded',go);
}catch(e){try{teardown()}catch(e2){R.classList.remove('kl-intro-pending','kl-intro-on')}}
})();
