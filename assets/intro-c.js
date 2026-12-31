/* The Karani Line: welcome animation, option C "The Ride". Self-contained: builds its own overlay, needs only intro-c.css.
   window.KLIntro = {play, skip}. It never plays by itself, except ?introAt=<ms>, which renders one paused frame for checking.
   The picture: you are in a subway car looking out of the window. Underground first (tunnel lights, a station flashing by),
   then out onto an elevated line at golden hour, then the train slows into a station whose sign reads THE KARANI LINE,
   and the car splits open like a pair of doors onto the page. */
(function(){
'use strict';
var D=document,R=D.documentElement,SVGNS='http://www.w3.org/2000/svg';
/* the timetable, in ms */
var T={say:150,b2:4800,b3:8800,ext:4400,stop:11600,sub:11800,hold:13800,reveal:14400,out:1000}; /* slowed (was 9 s) */
var V=290;                    /* tunnel speed, in window-heights/100 per second */
var EXT='cubic-bezier(.33,.42,.6,1)';/* cruising, then a long brake into the station */
var ROLL='cubic-bezier(.6,0,.2,1)';
var LINES=[['7','#b933ad'],['4','#00933c'],['D','#ff6319'],['N','#fccc0a',1],['Q','#fccc0a',1],['R','#fccc0a',1],['W','#fccc0a',1],['B','#ff6319'],['F','#ff6319'],['M','#ff6319'],['E','#0039a6']];
var run=null;

function flag(re){try{return re.exec(location.search||'')}catch(e){return null}}
function still(){try{return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}}
function h(tag,cls,txt,par){var e=D.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e}
function f1(n){return (+n).toFixed(1)}
function rnd(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function rect(x,y,w,ht,cls,extra){return '<rect x="'+f1(x)+'" y="'+f1(y)+'" width="'+f1(w)+'" height="'+f1(ht)+'" class="'+cls+'"'+(extra||'')+'/>'}
function layer(par,len,body,cls){var svg=D.createElementNS(SVGNS,'svg');svg.setAttribute('viewBox','0 0 '+f1(len)+' 100');svg.setAttribute('class','klc-ly '+cls);
 svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.setAttribute('preserveAspectRatio','xMinYMin meet');svg.style.aspectRatio=f1(len)+' / 100';svg.innerHTML=body;par.appendChild(svg);return svg}
function bullet(x,y,r,l){return '<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+f1(r)+'" fill="'+l[1]+'"/><text x="'+f1(x)+'" y="'+f1(y+r*.46)+'" font-size="'+f1(r*1.35)+'" text-anchor="middle" class="klc-bt" fill="'+(l[2]?'#111':'#fff')+'">'+l[0]+'</text>'}

/* ---------- what is outside the window ---------- */
function underground(VW){
 var xs=V*1.75+VW/2,xp=V*T.b2/1000+VW/2,len=xp+250,s='',x,i,r=rnd(11);
 s+=rect(0,0,xp,100,'klc-dark')+rect(0,84,xp,16,'klc-navy');
 s+='<path class="klc-cab" d="M0,26H'+f1(xp)+'M0,30.5H'+f1(xp)+'"/><path class="klc-cab2" d="M0,36H'+f1(xp)+'"/>';
 for(i=0;i<46;i++){x=r()*xp;s+=rect(x,40+r()*40,18+r()*50,.7,'klc-streak')}
 for(x=30;x<xp;x+=80){s+='<circle cx="'+f1(x+3)+'" cy="15.2" r="8.5" class="klc-halo"/>'+rect(x,14,6,2.4,'klc-must')}
 for(x=62;x<xp;x+=160)s+='<circle cx="'+f1(x)+'" cy="58" r="1.5" class="klc-sig"/>';
 /* the station that flashes by: tiled wall, name tablets, a sign of route bullets, people waiting */
 var a=xs-190,w=380;
 s+=rect(a,0,w,100,'klc-paper')+rect(a,0,w,10,'klc-navy')+rect(a,27,w,4.4,'klc-teal');
 for(x=a+1.5;x<a+w-3;x+=6)s+=rect(x,28.2,2,2,'klc-paper');
 [-95,95].forEach(function(dx){var c=xs+dx;s+=rect(c-41,38,82,15,'klc-navy')+rect(c-39.4,39.6,78.8,11.8,'klc-line-must')+
  '<text x="'+f1(c)+'" y="48.6" font-size="8" text-anchor="middle" textLength="68" lengthAdjust="spacingAndGlyphs" class="klc-tx klc-fpaper">FOREST HILLS \u00b7 71 AV</text>'});
 s+=rect(xs-29,10,58,13.5,'klc-navy');[['F','#ff6319'],['M','#ff6319'],['R','#fccc0a',1],['E','#0039a6']].forEach(function(l,n){s+=bullet(xs-19.5+13*n,16.8,4.6,l)});
 s+=rect(a,80,w,20,'klc-paper2')+rect(a,80,w,2.6,'klc-must');
 [[-160,'klc-navy'],[-128,'klc-teal'],[-121,'klc-red'],[-20,'klc-navy'],[8,'klc-red'],[70,'klc-teal'],[118,'klc-navy'],[126,'klc-navy'],[168,'klc-red']].forEach(function(p){var c=xs+p[0];
  s+='<circle cx="'+f1(c)+'" cy="60.2" r="2.7" class="'+p[1]+'"/>'+rect(c-3.3,63.6,6.6,17,p[1],' rx="2.6"')});
 [-142.5,-47.5,47.5,142.5].forEach(function(dx){s+=rect(xs+dx-2.2,10,4.4,70,'klc-navy')+rect(xs+dx-3.6,10,7.2,3,'klc-navy')});
 /* tunnel columns, close to the glass */
 for(x=12;x<xp-10;x+=40)if(x<a-8||x>a+w+2)s+=rect(x,0,6,100,'klc-col');
 /* the portal, and the retaining wall falling away as the line climbs out */
 s+='<polygon class="klc-navy" points="'+f1(xp-.5)+',0 '+f1(xp+16)+',0 '+f1(xp+250)+',100 '+f1(xp-.5)+',100"/><path class="klc-cope" d="M'+f1(xp+16)+',0L'+f1(xp+250)+',100"/>'+rect(xp-9,0,9,100,'klc-paper2')+rect(xp-9,0,1.4,100,'klc-navy');
 return {len:len,svg:s}}

function skyline(len,seed,cls,wmin,wmax,hmin,hmax,gap,fancy,holes){
 var r=rnd(seed),s='',x=-4,w,ht,y,k;
 while(x<len+10){w=wmin+r()*(wmax-wmin);ht=hmin+r()*(hmax-hmin);y=100-ht;
  var skip=false;(holes||[]).forEach(function(o){if(x+w>o[0]&&x<o[1])skip=true});
  if(!skip){s+=rect(x,y,w,ht+1,cls);k=r();
   if(fancy==1){if(k<.3)s+=rect(x+w*.2,y-6,w*.6,7,cls)+rect(x+w*.38,y-11,w*.24,6,cls)+rect(x+w*.48,y-20,w*.05+.5,10,cls);
    else if(k<.5)s+='<polygon class="'+cls+'" points="'+f1(x)+','+f1(y+.5)+' '+f1(x+w/2)+','+f1(y-9)+' '+f1(x+w)+','+f1(y+.5)+'"/>'+rect(x+w/2-.4,y-16,.8,8,cls);
    else if(k<.65)s+=rect(x+w*.3,y-4,w*.4,5,cls)}
   if(fancy==2){var wx,wy;for(wx=x+2.6;wx<x+w-3.4;wx+=4.6)for(wy=y+4;wy<84;wy+=5.6)if(r()<.46)s+=rect(wx,wy,1.9,2.7,'klc-must');
    if(k<.38){var tx=x+w*(.2+r()*.4);s+=rect(tx,y-9.5,7,6.5,cls)+'<polygon class="'+cls+'" points="'+f1(tx-.6)+','+f1(y-9.3)+' '+f1(tx+3.5)+','+f1(y-13)+' '+f1(tx+7.6)+','+f1(y-9.3)+'"/>'+rect(tx+.6,y-3.2,.8,4,cls)+rect(tx+5.6,y-3.2,.8,4,cls)}
    else if(k<.6)s+=rect(x+w*.55,y-4.5,w*.3,5,cls)+rect(x+w*.2,y-8,.7,8.5,cls)}}
  x+=w+(r()<gap?1.5+r()*5:-.4)}
 return s}

function bridge(x){var s='',t1=x,t2=x+120,dk=68,i,cx;
 s+=rect(x-90,dk,300,3,'klc-teal')+rect(x-90,dk+3,300,1,'klc-teal');
 [t1,t2].forEach(function(t){s+=rect(t-3.6,18,7.2,84,'klc-teal')+rect(t-5,16,10,3,'klc-teal')+'<path class="klc-arch" d="M'+f1(t-1.6)+',40V30a1.6,3 0 0 1 3.2,0V40Z"/>'});
 s+='<path class="klc-cb" d="M'+f1(x-90)+','+dk+'L'+f1(t1)+',19Q'+f1(x+60)+','+(dk+34)+' '+f1(t2)+',19L'+f1(x+210)+','+dk+'"/>';
 for(i=1;i<15;i++){cx=t1+i*8;var u=i/15,cy=19+(dk-2-19)*4*u*(1-u)*1.0;s+='<path class="klc-su" d="M'+f1(cx)+','+f1(19+(dk+34-19)*2*u*(1-u))+'V'+dk+'"/>'}
 for(i=1;i<8;i++){s+='<path class="klc-su" d="M'+f1(t1-i*11)+','+f1(19+(dk-19)*i*11/90)+'V'+dk+'"/><path class="klc-su" d="M'+f1(t2+i*11)+','+f1(19+(dk-19)*i*11/90)+'V'+dk+'"/>'}
 s+=rect(x-96,88,312,13,'klc-teal');
 return s}

function foreground(VW,Dfg){
 var len=Dfg+VW+30,cx=Dfg+VW/2,s='',x,narrow=VW<150;
 var tw=Math.min(VW*.84,narrow?96:200),th=Math.max(tw*.2,15),ty=narrow?34:30,st=cx-VW/2-70;
 /* the el's own railing, and line-side poles */
 s+=rect(0,88,st,2,'klc-navy')+rect(0,94,st,1.2,'klc-navy');for(x=4;x<st;x+=13)s+=rect(x,88,1.3,12,'klc-navy');
 for(x=VW+120;x<st-150;x+=235)s+=rect(x,8,2.6,92,'klc-navy')+rect(x-9,13,20,1.8,'klc-navy')+rect(x-9,13,1.6,7,'klc-navy')+rect(x+9.4,13,1.6,7,'klc-navy');
 /* a truss bridge the train rattles across */
 var b0=640+VW*.5,bl=230,p='';s+=rect(b0,3,bl,3.4,'klc-navy')+rect(b0,84,bl,4,'klc-navy');
 for(x=b0;x<b0+bl-1;x+=46)p+='M'+f1(x)+',86L'+f1(x+23)+',4.5L'+f1(x+46)+',86';
 s+='<path class="klc-truss" d="'+p+'"/>';for(x=b0;x<=b0+bl+1;x+=46)s+=rect(x-1.6,3,3.2,85,'klc-navy');
 /* the station: canopy on columns, open to the skyline, and the name sign */
 s+=rect(st,84,len-st,16,'klc-paper2')+rect(st,84,len-st,2.6,'klc-must')+rect(st,0,len-st,8.6,'klc-navy')+rect(st,8.6,len-st,1.7,'klc-must');
 var cs=[],d0=tw/2+13;for(x=d0;cx-x>st+4;x+=Math.max(70,d0*1.2)){cs.push(cx-x);cs.push(cx+x)}
 cs.forEach(function(c){s+=rect(c-2.1,10,4.2,74,'klc-navy')+rect(c-4,10,8,2.6,'klc-navy')+rect(c-3.2,81.4,6.4,2.6,'klc-navy')});
 cs.forEach(function(c){if(Math.abs(c-cx)>d0+10)s+='<path class="klc-su2" d="M'+f1(c+(c<cx?26:-26))+',10V17"/><circle cx="'+f1(c+(c<cx?26:-26))+'" cy="20" r="3.3" class="klc-paper"/>'});
 s+=rect(cx-tw*.36,10,1.4,ty-9,'klc-navy')+rect(cx+tw*.36-1.4,10,1.4,ty-9,'klc-navy');
 s+='<g class="klc-sign">'+rect(cx-tw/2,ty,tw,th,'klc-navy klc-edge')+rect(cx-tw/2+th*.1,ty+th*.1,tw-th*.2,th*.8,'klc-line-must')+
  '<text x="'+f1(cx)+'" y="'+f1(ty+th*.72)+'" font-size="'+f1(th*.62)+'" text-anchor="middle" textLength="'+f1(tw-th*.75)+'" lengthAdjust="spacingAndGlyphs" class="klc-tx klc-fpaper">THE KARANI LINE</text></g>';
 return {len:len,svg:s}}

function scene(sc,A){
 var b=sc.getBoundingClientRect(),VW=b.height>20?b.width/b.height*100:300;VW=Math.max(60,Math.min(VW,460));
 var bag=[],AA=function(el,kf,delay,dur,ease){return A(el,kf,delay,dur,ease,bag)};
 sc.textContent='';
 var mv=h('div','klc-mv',null,sc);h('div','klc-sun',null,mv);
 var span=T.stop-T.ext;
 function ext(len,body,cls,dist){var el=layer(mv,len,body,cls);AA(el,[{transform:'translateX(0)'},{transform:'translateX('+(-dist/len*100).toFixed(4)+'%)'}],T.ext,span,EXT);return el}
 var Df=60,Dm=175,Dn=560,Dg=1400,L;
 L=Df+VW+12;ext(L,skyline(L,5,'klc-red',8,17,22,50,.25,0),'klc-far',Df);
 L=Dm+VW+12;var bx=Dm*.6+VW/2-60;ext(L,skyline(L,23,'klc-teal',9,20,34,70,.3,1,[[bx-84,bx+204]])+bridge(bx),'klc-mid',Dm);
 L=Dn+VW+12;ext(L,skyline(L,9,'klc-navy',15,30,20,47,.45,2),'klc-near',Dn);
 var fg=foreground(VW,Dg);ext(fg.len,fg.svg,'klc-fg',Dg);
 var ug=underground(VW),u=layer(mv,ug.len,ug.svg,'klc-ug');
 AA(u,[{transform:'translateX(0)'},{transform:'translateX(-100%)'}],0,ug.len/V*1000,'linear');
 /* daylight */
 var fl=h('div','klc-flash',null,sc);AA(fl,[{opacity:0},{opacity:.42,offset:.25},{opacity:0}],T.b2-120,700,'ease-out');
 /* stepping out: the window whites out to the colour of the page */
 var wo=h('div','klc-flash',null,sc);AA(wo,[{opacity:0},{opacity:1}],T.reveal-360,320,'cubic-bezier(.4,0,.8,1)');
 /* the car rocks a little until it stops */
 var n=Math.floor((T.stop-500)/460);
 bag.push(mv.animate([{transform:'translateY(0)'},{transform:'translateY(-1.6px)',offset:.3},{transform:'translateY(.9px)',offset:.62},{transform:'translateY(0)'}],{duration:460,iterations:n,easing:'ease-in-out',fill:'both'}));
 return bag}

/* ---------- the inside of the car, built twice: one copy per door leaf ---------- */
function car(par,side,A,hidden){
 var lf=h('div','klc-leaf klc-'+side,null,par);if(hidden)lf.setAttribute('aria-hidden','true');
 h('div','klc-hole',null,lf);
 var card=h('div','klc-card',null,lf),faces=[];
 function face(parts){var f=h('p','klc-face',null,card);parts.forEach(function(p){if(p[1])h('em',null,p[0],f);else f.appendChild(D.createTextNode(p[0]))});faces.push(f);return f}
 face([['Growing up, I was fascinated by '],['the subway system.',1]]);
 face([['New York',1],[' has always been home.']]);
 var f3=h('div','klc-face klc-last',null,card);faces.push(f3);
 h('p','klc-pre','Growing up, I was fascinated by the subway system. New York has always been home.',f3);
 var big=h('p','klc-big',null,f3);big.appendChild(D.createTextNode('So I made '));h('em',null,'my own system.',big);
 var sub=h('p','klc-sub','Every station is a place I\u2019ve worked or studied.',f3);
 var IN=[{transform:'translateY(108%)'},{transform:'translateY(0)'}],OUT=[{transform:'translateY(0)'},{transform:'translateY(-108%)'}];
 A(faces[0],IN,T.say,620,'cubic-bezier(.2,.8,.2,1)');A(faces[0],OUT,T.b2,520,ROLL).effect.updateTiming({fill:'forwards'});
 A(faces[1],IN,T.b2,520,ROLL);A(faces[1],OUT,T.b3,520,ROLL).effect.updateTiming({fill:'forwards'});
 A(faces[2],IN,T.b3,520,ROLL);
 A(sub,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],T.sub,480);
 /* overhead strip map */
 var sm=h('div','klc-strip',null,lf);sm.setAttribute('aria-hidden','true');var fill=h('i','klc-fill',null,sm);
 A(fill,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],0,T.stop,'linear');
 LINES.forEach(function(l){var b=h('b',l[2]?'klc-k':'',l[0],sm);b.style.background=l[1]});
 var bench=h('div','klc-bench',null,lf);bench.setAttribute('aria-hidden','true');for(var i=0;i<22;i++)h('i',null,null,bench);
 h('div','klc-pole',null,lf);
 A(lf,[{transform:'translateX(0)'},{transform:'translateX('+(side=='l'?'-':'')+'51%)'}],T.reveal,T.out,'cubic-bezier(.7,0,.25,1)');
 return lf}

function build(isStill){
 var anims=[];
 var A=function(el,kf,delay,dur,ease,bag){var a=el.animate(kf,{delay:delay,duration:dur,fill:'both',easing:ease||'cubic-bezier(.2,.75,.2,1)'});(bag||anims).push(a);return a};
 var o=h('div','kl-intro kl-intro-c'+(isStill?' kl-static':''));o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Welcome to the Karani Line');o.tabIndex=-1;
 var sc=h('div','klc-scene',null,o);sc.setAttribute('role','img');sc.setAttribute('aria-label','A train window: a subway tunnel, then the skyline at golden hour, then a station sign reading The Karani Line');
 car(o,'l',A,false);car(o,'r',A,true);
 var skip=h('button','kl-skip',isStill?'Close':'Skip',o);skip.type='button';
 D.body.appendChild(o);half(o);
 A(sc,[{opacity:1},{opacity:0}],T.reveal-30,400,'cubic-bezier(.4,0,.7,1)');
 A(skip,[{opacity:1},{opacity:0}],T.reveal,260,'linear');
 return {o:o,sc:sc,skip:skip,anims:anims,A:A,sceneAnims:scene(sc,A)}}

function half(o){try{var w=o.getBoundingClientRect().width;if(w)o.style.setProperty('--kc-h',Math.round(w/2)+'px')}catch(e){}}

function lock(on){if(!run)return;
 if(on){R.classList.add('kl-intro-on');run.inert=[];[].forEach.call(D.body.children,function(c){if(c!==run.o&&!c.inert&&c.tagName!='SCRIPT'){try{c.inert=true;run.inert.push(c)}catch(e){}}})}
 else{R.classList.remove('kl-intro-on');(run.inert||[]).forEach(function(c){try{c.inert=false}catch(e){}});run.inert=[];
  if(run.back){var b=run.back;run.back=null;try{if(D.contains(b)&&b!==D.body)b.focus({preventScroll:true})}catch(e){}}}}

function all(){return run?run.anims.concat(run.sceneAnims||[]):[]}

function teardown(){R.classList.remove('kl-intro-pending');var r=run;if(!r){R.classList.remove('kl-intro-on');return}
 try{lock(false)}catch(e){R.classList.remove('kl-intro-on')}
 var list=[];try{list=all()}catch(e){}
 run=null;clearTimeout(r.dog);clearTimeout(r.rz);
 try{D.removeEventListener('keydown',onKey,true);removeEventListener('resize',r.onSize)}catch(e){}
 try{list.forEach(function(a){a.onfinish=null;a.cancel()})}catch(e){}
 try{if(r.o&&r.o.parentNode)r.o.parentNode.removeChild(r.o)}catch(e){}}

function leave(){if(!run||run.leaving)return;run.leaving=true;run.o.classList.add('kl-leaving');lock(false)}

function skip(){if(!run)return;if(run.still||run.leaving&&run.frozen)return teardown();
 try{leave();run.frozen=false;all().forEach(function(a){var end=a.effect.getComputedTiming().endTime;if(end<=T.reveal)return a.finish();if((a.currentTime||0)<T.reveal)a.currentTime=T.reveal;if(a.playState=='paused')a.play()});
  clearTimeout(run.dog);run.dog=setTimeout(teardown,T.out+1500)}catch(e){teardown()}}

function onKey(e){if(!run||e.altKey||e.ctrlKey||e.metaKey)return;var k=e.key;
 if(k=='Escape'||k=='Esc'||k=='Enter'||k==' '||k=='Spacebar'){e.preventDefault();e.stopPropagation();skip()}
 else if(k=='Tab'){e.preventDefault();try{run.skip.focus()}catch(x){}}}

/* the window changed shape: redraw what is outside it, at the same moment of the ride */
function resized(){if(!run||run.leaving&&!run.frozen)return;
 try{half(run.o);var now=run.clock.currentTime||0,paused=run.clock.playState=='paused';
  (run.sceneAnims||[]).forEach(function(a){a.onfinish=null;a.cancel()});
  run.sceneAnims=scene(run.sc,run.A);
  run.sceneAnims.forEach(function(a){if(paused)a.pause();a.currentTime=now})}catch(e){}}

function play(opt){opt=opt||{};if(run)return;
 try{if(!D.body||!R.animate)throw 0;
  var atM=flag(/[?&]introAt=(\d+)/),at=opt.at!=null?opt.at:(atM?+atM[1]:null);
  var isStill=at==null&&still();
  run={still:isStill,back:D.activeElement,inert:[]};
  var b=build(isStill);run.o=b.o;run.sc=b.sc;run.skip=b.skip;run.anims=b.anims;run.sceneAnims=b.sceneAnims;run.A=b.A;
  R.classList.remove('kl-intro-pending');lock(true);
  /* silent clocks: one gives the page back when the doors start to open, one clears up when they are open */
  var gate=b.o.animate([],{duration:T.reveal});gate.onfinish=leave;run.anims.push(gate);
  run.clock=b.o.animate([],{duration:T.reveal+T.out,fill:'forwards'});run.anims.push(run.clock);
  run.onSize=function(){if(!run)return;clearTimeout(run.rz);run.rz=setTimeout(resized,140)};addEventListener('resize',run.onSize);
  b.o.addEventListener('click',function(e){if(run&&run.still&&e.target!==run.skip)return;skip()});
  D.addEventListener('keydown',onKey,true);
  if(isStill||at!=null){var t=isStill?T.hold:at;run.frozen=!isStill;all().forEach(function(a){a.pause();a.currentTime=t});
   if(isStill){b.skip.focus({preventScroll:true});return}
   if(at>=T.reveal)leave()}
  else{var t0=D.timeline.currentTime;all().forEach(function(a){try{a.startTime=t0}catch(e){}});
   run.clock.onfinish=teardown;run.dog=setTimeout(teardown,T.reveal+T.out+2500)}
  try{b.o.focus({preventScroll:true})}catch(e){}
 }catch(e){try{var x=D.querySelector('.kl-intro-c');if(x&&(!run||run.o!==x))x.parentNode.removeChild(x)}catch(e2){}teardown()}}

/* ---- boot: define the API; play only for a paused test frame ---- */
try{
 window.KLIntro={play:function(){play()},skip:skip};
 if(flag(/[?&]introAt=(\d+)/)){var go=function(){play()};if(D.body&&D.readyState!='loading')go();else D.addEventListener('DOMContentLoaded',go)}
}catch(e){try{teardown()}catch(e2){R.classList.remove('kl-intro-pending','kl-intro-on')}}
})();
