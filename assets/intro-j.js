/* The Karani Line: welcome animation, option J "Skyline into station". Self-contained: builds its own overlay, needs only intro-j.css.
   Beats 1 and 2 are option H's: the tangle of real lines, then the star lands on home and a train window opens under it onto
   option C's ride past the skyline at golden hour. Beat 3 is option C's: that window grows until we are inside the car, the
   sign rolls to "So I made my own system.", the train brakes into the station signed THE KARANI LINE, and the car parts like
   a pair of doors onto the page. The scenery is one continuous ride from the window opening to the stop.
   window.KLIntro = {play, skip}. It never plays by itself, except for the test hook ?introAt=<ms> (render paused at that time). */
(function(){
'use strict';
var D=document,R=D.documentElement,SVGNS='http://www.w3.org/2000/svg';
/* the timetable, in ms */
var T={lines:150,lineStep:105,card:320,cardStep:50,b1out:3300,star:3500,say2:4050,win:4300,winDur:900,
 zoom:7800,zoomDur:1200,b3:8550,cruise:9300,sub:11400,stop:11800,hold:13400,reveal:14100,out:1000};
var BRAKE='cubic-bezier(.33,.67,.67,1)';/* the long brake into the station: speed falls away evenly from cruising to nothing */
var ROLL='cubic-bezier(.6,0,.2,1)',ZOOM='cubic-bezier(.6,0,.25,1)';
var LINES=[['7','#b933ad'],['4','#00933c'],['D','#ff6319'],['N','#fccc0a',1],['Q','#fccc0a',1],['R','#fccc0a',1],['W','#fccc0a',1],['B','#ff6319'],['F','#ff6319'],['M','#ff6319'],['E','#0039a6']];
var EASE='cubic-bezier(.2,.75,.2,1)',RUN='cubic-bezier(.4,.1,.3,1)';
/* true line colours */
var C={pur:'#b933ad',grn:'#00933c',org:'#ff6319',yel:'#fccc0a',blu:'#0039a6',red:'#ee352e',lime:'#6cbe45',brn:'#996633',gry:'#a7a9ac'};
/* the tangle: [colour, bullet, starting edge, position along it, heading]. Headings: 0 E, 1 SE, 2 S, 3 SW, 4 W, 5 NW, 6 N, 7 NE */
var TANGLE=[['pur','7','l',.2,0],['red','1','t',.14,2],['yel','N','r',.3,4],['brn','J','b',.27,6],['blu','E','l',.55,0],['grn','4','t',.43,2],
 ['org','F','r',.7,4],['lime','G','t',.73,2],['gry','L','l',.86,0],['org','D','b',.6,6],['blu','A','l',.03,1],['yel','R','b',.9,6]];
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
function bullet(par,r,ch,col,cls){var g=s('g',{class:cls||'klj-bul'},par);s('circle',{r:r,fill:C[col]},g);
 var t=s('text',{y:(r*.4).toFixed(2),'font-size':(r*1.22).toFixed(2),'text-anchor':'middle',fill:col=='yel'?'#000':'#fff'},g);t.textContent=ch;return g}
/* draw a path on, with something riding its head */
function drawOn(pathEl,L,delay,dur,rider,unit){
 A(pathEl,[{strokeDashoffset:(L+2).toFixed(1)},{strokeDashoffset:0}],delay,dur,RUN);
 if(!rider)return;var kf=[],N=Math.max(12,Math.min(44,Math.round(L/(unit||28))));
 for(var i=0;i<=N;i++){var q=pathEl.getPointAtLength(L*i/N);kf.push({offset:i/N,transform:'translate('+q.x.toFixed(2)+'px,'+q.y.toFixed(2)+'px)'})}
 A(rider,kf,delay,dur,RUN)}

/* ---- beat 1: the tangle of real lines ---- */
function tangle(par,W,H,narrow){
 var svg=s('svg',{class:'klj-tangle',viewBox:'0 0 '+W+' '+H,preserveAspectRatio:'xMidYMid slice','aria-hidden':'true',focusable:'false'},par);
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
  var d=pathD(pts,narrow?12:20),cs=s('path',{class:'klj-case',d:d,'stroke-width':sw+(narrow?4:6)},gl),p=s('path',{class:'klj-ln',d:d,stroke:C[ln[0]],'stroke-width':sw},gl),L=p.getTotalLength();
  p.setAttribute('stroke-dasharray',(L+2).toFixed(1));cs.setAttribute('stroke-dasharray',(L+2).toFixed(1));
  var t0=T.lines+T.lineStep*n,dur=Math.max(1050,Math.min(1750,L*1.15)),b=bullet(gb,br,ln[1],ln[0]);
  A(cs,[{strokeDashoffset:(L+2).toFixed(1)},{strokeDashoffset:0}],t0,dur,RUN);
  drawOn(p,L,t0,dur,b);
  A(b,[{opacity:0},{opacity:1}],t0,120,'linear').effect.updateTiming({composite:'replace'});
  /* stations along the way */
  for(var at=(narrow?50:70)+rnd()*40;at<L-(narrow?46:64);at+=(narrow?54:78)+rnd()*(narrow?44:62)){var q=p.getPointAtLength(at);if(!inside(q.x,q.y,8))continue;
   var c=s('circle',{class:'klj-dot',cx:q.x.toFixed(1),cy:q.y.toFixed(1),r:narrow?4.2:6,'stroke-width':narrow?2:2.6},gd);
   A(c,[{transform:'scale(0)'},{transform:'scale(1.5)',offset:.55},{transform:'scale(1)'}],t0+dur*when(at/L)+30,380,'ease-out')}});
 /* the bullet's fade must not fight its ride: wrap opacity on the group instead */
 A(svg,[{opacity:1},{opacity:.13}],T.b1out,650,'ease-in-out');
 return svg}


/* ---- beat 2: home ---- */
function home(par,W){
 var svg=s('svg',{class:'klj-home',viewBox:'-32 -9 64 28',preserveAspectRatio:'xMidYMid meet','aria-hidden':'true',focusable:'false'},par);
 svg.style.width=Math.min(W*.9,500).toFixed(0)+'px';
 [0,1].forEach(function(i){var rp=s('circle',{class:'klj-rip',r:4.6},svg);A(rp,[{transform:'scale(.6)',opacity:0},{transform:'scale(1)',opacity:.9,offset:.12},{transform:'scale('+(3.6+i)+')',opacity:0}],T.star+330+i*260,1150,'cubic-bezier(.2,.6,.3,1)')});
 var pts='';for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,r=i%2?2.15:5.2;pts+=(Math.cos(a)*r).toFixed(2)+','+(Math.sin(a)*r).toFixed(2)+' '}
 var star=s('polygon',{class:'klj-star',points:pts},svg);
 A(star,[{opacity:0,transform:'scale(3.4) rotate(-70deg)'},{opacity:1,transform:'scale(.86) rotate(4deg)',offset:.62},{opacity:1,transform:'scale(1) rotate(0deg)'}],T.star,520,'cubic-bezier(.3,.6,.3,1)');
 var lab=s('text',{class:'klj-hlab',x:0,y:10.6,'text-anchor':'middle'},svg);lab.textContent='Forest Hills\u201371 Av';
 A(lab,[{opacity:0,transform:'translate(0,1.6px)'},{opacity:1,transform:'translate(0,0)'}],T.star+380,420,EASE);
 var gb=s('g',{},svg);HOMETR.forEach(function(t,i){var b=bullet(s('g',{transform:'translate('+((i-1.5)*4.6).toFixed(2)+',15.4)'},gb),1.9,t[0],t[1],'klj-bul klj-pop');
  A(b,[{transform:'scale(0)'},{transform:'scale(1.3)',offset:.6},{transform:'scale(1)'}],T.star+560+i*70,360,'ease-out')});
 return svg}


/* ---- beat 2: the ride, seen through a train window (option C's drawing). Layers are 100 units tall ---- */
function f1(n){return (+n).toFixed(1)}
function rect(x,y,w,ht,cls,extra){return '<rect x="'+f1(x)+'" y="'+f1(y)+'" width="'+f1(w)+'" height="'+f1(ht)+'" class="'+cls+'"'+(extra||'')+'/>'}
function layer(par,len,body,cls){var svg=D.createElementNS(SVGNS,'svg');svg.setAttribute('viewBox','0 0 '+f1(len)+' 100');svg.setAttribute('class','klj-ly '+cls);
 svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.setAttribute('preserveAspectRatio','xMinYMin meet');svg.style.aspectRatio=f1(len)+' / 100';svg.innerHTML=body;par.appendChild(svg);return svg}
function skyline(len,seed,cls,wmin,wmax,hmin,hmax,gap,fancy,holes){
 var r=rng(seed),s='',x=-4,w,ht,y,k;
 while(x<len+10){w=wmin+r()*(wmax-wmin);ht=hmin+r()*(hmax-hmin);y=100-ht;
  var skip=false;(holes||[]).forEach(function(o){if(x+w>o[0]&&x<o[1])skip=true});
  if(!skip){s+=rect(x,y,w,ht+1,cls);k=r();
   if(fancy==1){if(k<.3)s+=rect(x+w*.2,y-6,w*.6,7,cls)+rect(x+w*.38,y-11,w*.24,6,cls)+rect(x+w*.48,y-20,w*.05+.5,10,cls);
    else if(k<.5)s+='<polygon class="'+cls+'" points="'+f1(x)+','+f1(y+.5)+' '+f1(x+w/2)+','+f1(y-9)+' '+f1(x+w)+','+f1(y+.5)+'"/>'+rect(x+w/2-.4,y-16,.8,8,cls);
    else if(k<.65)s+=rect(x+w*.3,y-4,w*.4,5,cls)}
   if(fancy==2){var wx,wy;for(wx=x+2.6;wx<x+w-3.4;wx+=4.6)for(wy=y+4;wy<84;wy+=5.6)if(r()<.46)s+=rect(wx,wy,1.9,2.7,'klj-must');
    if(k<.38){var tx=x+w*(.2+r()*.4);s+=rect(tx,y-9.5,7,6.5,cls)+'<polygon class="'+cls+'" points="'+f1(tx-.6)+','+f1(y-9.3)+' '+f1(tx+3.5)+','+f1(y-13)+' '+f1(tx+7.6)+','+f1(y-9.3)+'"/>'+rect(tx+.6,y-3.2,.8,4,cls)+rect(tx+5.6,y-3.2,.8,4,cls)}
    else if(k<.6)s+=rect(x+w*.55,y-4.5,w*.3,5,cls)+rect(x+w*.2,y-8,.7,8.5,cls)}}
  x+=w+(r()<gap?1.5+r()*5:-.4)}
 return s}
function bridge(x){var s='',t1=x,t2=x+120,dk=68,i,cx;
 s+=rect(x-90,dk,300,3,'klj-teal')+rect(x-90,dk+3,300,1,'klj-teal');
 [t1,t2].forEach(function(t){s+=rect(t-3.6,18,7.2,84,'klj-teal')+rect(t-5,16,10,3,'klj-teal')+'<path class="klj-arch" d="M'+f1(t-1.6)+',40V30a1.6,3 0 0 1 3.2,0V40Z"/>'});
 s+='<path class="klj-cbl" d="M'+f1(x-90)+','+dk+'L'+f1(t1)+',19Q'+f1(x+60)+','+(dk+34)+' '+f1(t2)+',19L'+f1(x+210)+','+dk+'"/>';
 for(i=1;i<15;i++){cx=t1+i*8;var u=i/15;s+='<path class="klj-su" d="M'+f1(cx)+','+f1(19+(dk+34-19)*2*u*(1-u))+'V'+dk+'"/>'}
 for(i=1;i<8;i++){s+='<path class="klj-su" d="M'+f1(t1-i*11)+','+f1(19+(dk-19)*i*11/90)+'V'+dk+'"/><path class="klj-su" d="M'+f1(t2+i*11)+','+f1(19+(dk-19)*i*11/90)+'V'+dk+'"/>'}
 s+=rect(x-96,88,312,13,'klj-teal');
 return s}

/* the el's own railing and line-side poles, a truss bridge the train rattles across, then the station (option C's drawing):
   canopy on columns, open to the skyline, and the name sign. VWm is the widest the window ever shows, VWv what it shows at the stop */
function foreground(VWm,VWv,Dg){
 var len=Dg+VWm+30,cx=Dg+VWm/2,s='',x,p='',small=VWv<150;
 var tw=Math.min(VWv*.84,small?96:200),th=Math.max(tw*.2,15),ty=small?34:30,st=cx-VWv/2-70,b0=Dg*.3+VWm/2-92,bl=184;
 s+=rect(0,88,st,2,'klj-navy')+rect(0,94,st,1.2,'klj-navy');for(x=4;x<st;x+=13)s+=rect(x,88,1.3,12,'klj-navy');
 for(x=VWm*.4;x<st-150;x+=235)if(x<b0-30||x>b0+bl+30)s+=rect(x,8,2.6,92,'klj-navy')+rect(x-9,13,20,1.8,'klj-navy')+rect(x-9,13,1.6,7,'klj-navy')+rect(x+9.4,13,1.6,7,'klj-navy');
 s+=rect(b0,3,bl,3.4,'klj-navy')+rect(b0,84,bl,4,'klj-navy');
 for(x=b0;x<b0+bl-1;x+=46)p+='M'+f1(x)+',86L'+f1(x+23)+',4.5L'+f1(x+46)+',86';
 s+='<path class="klj-truss" d="'+p+'"/>';for(x=b0;x<=b0+bl+1;x+=46)s+=rect(x-1.6,3,3.2,85,'klj-navy');
 s+=rect(st,84,len-st,16,'klj-paper2')+rect(st,84,len-st,2.6,'klj-must')+rect(st,0,len-st,8.6,'klj-navy')+rect(st,8.6,len-st,1.7,'klj-must');
 var cs=[],d0=tw/2+13;for(x=d0;cx-x>st+4;x+=Math.max(70,d0*1.2)){cs.push(cx-x);cs.push(cx+x)}
 cs.forEach(function(c){s+=rect(c-2.1,10,4.2,74,'klj-navy')+rect(c-4,10,8,2.6,'klj-navy')+rect(c-3.2,81.4,6.4,2.6,'klj-navy')});
 cs.forEach(function(c){if(Math.abs(c-cx)>d0+10)s+='<path class="klj-su2" d="M'+f1(c+(c<cx?26:-26))+',10V17"/><circle cx="'+f1(c+(c<cx?26:-26))+'" cy="20" r="3.3" class="klj-paper"/>'});
 s+=rect(cx-tw*.36,10,1.4,ty-9,'klj-navy')+rect(cx+tw*.36-1.4,10,1.4,ty-9,'klj-navy');
 s+=rect(cx-tw/2,ty,tw,th,'klj-navy klj-edge')+rect(cx-tw/2+th*.1,ty+th*.1,tw-th*.2,th*.8,'klj-line-must')+
  '<text x="'+f1(cx)+'" y="'+f1(ty+th*.72)+'" font-size="'+f1(th*.62)+'" text-anchor="middle" textLength="'+f1(tw-th*.75)+'" lengthAdjust="spacingAndGlyphs" class="klj-tx klj-fpaper">THE KARANI LINE</text>';
 return {len:len,svg:s}}

/* ---- the window. It opens out of a line under the star (sp is the gap the page leaves for it), rides for a few seconds, then
   grows into the big window of the car. One box does all of it, and the scenery inside never stops sliding ---- */
function ride(o,win,sp,holes,old,W,H,anims){
 var ob=o.getBoundingClientRect(),a=sp.getBoundingClientRect(),c=holes[0].getBoundingClientRect(),hs=getComputedStyle(holes[0]),os=getComputedStyle(o);
 var navy=(os.getPropertyValue('--navy')||'').trim()||'#1b2a41',wall=(os.getPropertyValue('--teal')||'').trim()||'#1f5d63';
 var b0=Math.max(5,Math.min(W*.007,9)),r0=Math.max(16,Math.min(W*.026,34)),b1=parseFloat(hs.borderTopWidth)||9,r1=parseFloat(hs.borderTopLeftRadius)||30;
 var x0=a.left-ob.left+5,y0=a.top-ob.top+5,w0=Math.max(40,a.width-10),h0=Math.max(40,a.height-10),x1=c.left-ob.left,y1=c.top-ob.top,w1=Math.max(60,c.width),h1=Math.max(60,c.height);
 var iw0=w0-2*b0,ih0=h0-2*b0,iw1=w1-2*b1,ih1=h1-2*b1,k=ih0/ih1,Wm=Math.max(iw1,iw0/k)+4,VWm=Wm/ih1*100,VWv=iw1/ih1*100;
 var sc=h('div','klj-scene',null,win),mv=h('div','klj-mv',null,sc);px(sc,{width:Wm,height:ih1,marginLeft:-Wm/2,marginTop:-ih1/2});
 h('div','klj-sun',null,mv);
 /* one ride from the window opening to the stop: steady at option H's speed through the zoom, then braking. The brake starts
    at twice its average speed, so the join is seamless when it covers half the ground cruising would have */
 var span=T.stop-T.win,tc=T.cruise-T.win,pc=tc/(tc+(span-tc)/2);
 function tx(p,len,dist){return 'translateX('+(-dist*p/len*100).toFixed(4)+'%)'}
 function ext(len,body,cls,dist){A(layer(mv,len,body,cls),[{transform:tx(0,len,dist),easing:'linear'},{transform:tx(pc,len,dist),offset:tc/span,easing:BRAKE},{transform:tx(1,len,dist)}],T.win,span,'linear')}
 var Dg=.25*(tc+(span-tc)/2),Df=Dg*.042,Dm=Dg*.122,Dn=Dg*.395,L;
 L=Df+VWm+12;ext(L,skyline(L,5,'klj-red',8,17,22,50,.25,0),'klj-far',Df);
 L=Dm+VWm+12;var bx=Dm*.6+VWm/2-60;ext(L,skyline(L,23,'klj-teal',9,20,34,70,.3,1,[[bx-84,bx+204]])+bridge(bx),'klj-mid2',Dm);
 L=Dn+VWm+12;ext(L,skyline(L,9,'klj-navy',15,30,20,47,.45,2),'klj-near',Dn);
 var fg=foreground(VWm,VWv,Dg);ext(fg.len,fg.svg,'klj-fg',Dg);
 h('div','klj-glint',null,win);
 /* stepping out: the window whites out to the colour of the page */
 var wo=h('div','klj-flash',null,win);A(wo,[{opacity:0},{opacity:1}],T.reveal-360,320,'cubic-bezier(.4,0,.8,1)');
 var ring=h('i','klj-ring',null,win);
 /* the car rocks a little until it stops */
 anims.push(mv.animate([{transform:'translateY(0)'},{transform:'translateY(-1.6px)',offset:.3},{transform:'translateY(.9px)',offset:.62},{transform:'translateY(0)'}],{delay:T.win,duration:460,iterations:Math.max(1,Math.floor((T.stop-500-T.win)/460)),easing:'ease-in-out',fill:'both'}));
 /* opening */
 A(win,[{clipPath:'inset(50% -8px)',transform:'scaleX(0)'},{clipPath:'inset(calc(50% - 3px) -8px)',transform:'scaleX(1)',offset:.38,easing:'cubic-bezier(.5,0,.2,1)'},{clipPath:'inset(-8px -8px)',transform:'scaleX(1)'}],T.win,T.winDur,'cubic-bezier(.3,.7,.2,1)').effect.updateTiming({fill:'backwards'});
 /* growing: the frame travels to the car's window, and its outer ring spreads into the wall of the car */
 function f(n){return n.toFixed(2)+'px'}
 function box(x,y,w,ht,b,r,sp){return {left:f(x),top:f(y),width:f(w),height:f(ht),borderWidth:f(b),borderRadius:f(r),boxShadow:'0 0 0 3px '+navy+',0 0 0 '+f(sp)+' '+wall}}
 var from=box(x0,y0,w0,h0,b0,r0,3),to=box(x1,y1,w1,h1,b1,r1,Math.ceil(Math.hypot(Math.max(x1,W-x1-w1)+r1,Math.max(y1,H-y1-h1)+r1)-r1)+40),te=T.zoom+T.zoomDur;
 for(var q in from)win.style[q]=from[q];ring.style.borderRadius=f(r0-b0);
 A(win,[from,to],T.zoom,T.zoomDur,ZOOM);
 A(sc,[{transform:'scale('+k.toFixed(5)+')'},{transform:'scale(1)'}],T.zoom,T.zoomDur,ZOOM);
 A(ring,[{borderRadius:f(r0-b0)},{borderRadius:f(Math.max(0,r1-b1))}],T.zoom,T.zoomDur,ZOOM);
 /* arrived: the car's own window frame and wall (one per door leaf) take over from this box, in the same place */
 function step(el,kf){A(el,[kf,kf],te,1,'linear').effect.updateTiming({fill:'forwards'})}
 step(win,{borderColor:'transparent',boxShadow:'0 0 0 0 transparent'});step(ring,{opacity:0});
 holes.forEach(function(hl){step(hl,{opacity:1})});
 A(old,[{opacity:1},{opacity:0}],te,1,'linear');
 A(win,[{opacity:1},{opacity:0}],T.reveal-30,400,'cubic-bezier(.4,0,.7,1)')}

/* ---- the inside of the car (option C's), built twice: one copy per door leaf. It assembles around the window as it grows ---- */
function car(par,side,hidden){
 var lf=h('div','klj-leaf klj-'+side,null,par);if(hidden)lf.setAttribute('aria-hidden','true');
 var hole=h('div','klj-hole',null,lf),te=T.zoom+T.zoomDur,IN='cubic-bezier(.2,.8,.2,1)';
 var card=h('div','klj-ccard',null,lf),f3=h('div','klj-face',null,card);
 h('p','klj-pre','Growing up, I was fascinated by the subway system. New York has always been home.',f3);
 var big=h('p','klj-big',null,f3);big.appendChild(D.createTextNode('So I made '));h('em',null,'my own system.',big);
 var sub=h('p','klj-sub','Every station is a place I\u2019ve worked or studied.',f3);
 A(card,[{transform:'translateY(-135%)'},{transform:'translateY(0)'}],T.zoom+420,760,IN);
 A(f3,[{transform:'translateY(108%)'},{transform:'translateY(0)'}],T.b3,520,ROLL);
 A(sub,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],T.sub,480);
 /* overhead strip map */
 var sm=h('div','klj-cstrip',null,lf);sm.setAttribute('aria-hidden','true');var fill=h('i','klj-fill',null,sm);
 A(fill,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],T.win,T.stop-T.win,'linear');
 LINES.forEach(function(l){var b=h('b',l[2]?'klj-k':'',l[0],sm);b.style.background=l[1]});
 A(sm,[{opacity:0},{opacity:1}],T.zoom+650,450,'linear');
 var bench=h('div','klj-bench',null,lf);bench.setAttribute('aria-hidden','true');for(var i=0;i<22;i++)h('i',null,null,bench);
 A(bench,[{transform:'translateY(106%)'},{transform:'translateY(0)'}],T.zoom+420,760,IN);
 A(h('div','klj-pole',null,lf),[{transform:'translateY(102%)'},{transform:'translateY(0)'}],T.zoom+480,760,IN);
 A(h('i','klj-grain',null,lf),[{opacity:0},{opacity:.34}],te,450,'linear');
 return {lf:lf,hole:hole,out:A(lf,[{transform:'translateX(0)'},{transform:'translateX('+(side=='l'?'-':'')+'51%)'}],T.reveal,T.out,'cubic-bezier(.7,0,.25,1)')}}

function fit(o,W,H,narrow){try{o.style.setProperty('--klj-f',Math.max(26,Math.min(W/(narrow?8.6:11),H/9.5,90)).toFixed(1)+'px');
 var w=o.getBoundingClientRect().width;if(w)o.style.setProperty('--klj-h',Math.round(w/2)+'px')}catch(e){}}

function words(el,parts,t0,step){var n=0;parts.forEach(function(part,pi){part[0].split(' ').forEach(function(w,wi){if(pi||wi)el.appendChild(D.createTextNode(' '));
  var sp=h('span',part[1]?'klj-hi':'',w,el);A(sp,[{opacity:0,transform:'translateY(.5em)'},{opacity:1,transform:'translateY(0)'}],t0+step*n++,480)})});return n}

function build(isStill){
 var W=R.clientWidth||innerWidth||1200,H=innerHeight||R.clientHeight||800,anims=[],narrow=W<700;
 A=function(el,kf,delay,dur,ease){var a=el.animate(kf,{delay:delay,duration:dur,fill:'both',easing:ease||EASE});anims.push(a);return a};
 var o=h('div','kl-intro kl-j'+(narrow?' klj-narrow':'')+(isStill?' klj-static':''));o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Welcome to the Karani Line');o.tabIndex=-1;
 D.body.appendChild(o);

 /* ---- beats 1 and 2: the tangle, then home ---- */
 var old=h('div','klj-old',null,o),bg=h('div','klj-bg',null,old);
 tangle(bg,W,H,narrow);
 var card=h('div','klj-card',null,bg),stripe=h('div','klj-stripe',null,card);
 ['pur','grn','org','yel','blu','red','lime','brn','gry'].forEach(function(k){h('i',null,null,stripe).style.background=C[k]});
 var say1=h('p','klj-say1',null,card);
 words(say1,[['Growing up, I was fascinated by the',0],['subway system.',1]],T.card+160,T.cardStep);
 A(card,[{opacity:0,transform:'translate(-50%,-50%) scale(.94)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],T.card,420);
 A(card,[{opacity:1,transform:'translate(-50%,-50%)'},{opacity:0,transform:'translate(-50%,calc(-50% - 22px))'}],T.b1out,360,'ease-in').effect.updateTiming({fill:'forwards'});
 var mid=h('div','klj-mid',null,old);home(mid,W);
 /* the gap the page leaves for the window, sized as option H sizes it */
 var bw=Math.round(Math.min(W-(narrow?46:140),1180)),bh=Math.round(Math.max(110,Math.min(H*(narrow?.22:.3),bw*.5,300))),sp=h('div','klj-sp',null,mid);px(sp,{width:bw+10});
 var txt=h('div','klj-txt',null,mid),b2=h('div','klj-b2',null,txt),say2=h('p','klj-say',null,b2);
 words(say2,[['New York has always been',0],['home.',1]],T.say2,60);
 A(b2,[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-14px)'}],T.zoom,260,'ease-in').effect.updateTiming({fill:'forwards'});
 /* an unseen stand-in for the taller third sentence option H keeps here, so this beat sits exactly where H's does */
 var b3=h('div','klj-b3',null,txt);b3.setAttribute('aria-hidden','true');b3.style.visibility='hidden';h('p','klj-say klj-say3','So I made my own system.',b3);h('div','klj-rule',null,b3);

 /* ---- the window, and the car it grows into ---- */
 var win=h('div','klj-win',null,o);win.setAttribute('role','img');win.setAttribute('aria-label','A train window: the skyline at golden hour, then a station sign reading The Karani Line');
 var cars=[car(o,'l',false),car(o,'r',true)];
 var skip=h('button','klj-skip',isStill?'Close':'Skip',o);skip.type='button';
 fit(o,W,H,narrow);
 var full=(bh+10)+'px',gap='calc(var(--klj-f)*.3)';sp.style.height=full;sp.style.marginTop=gap;
 ride(o,win,sp,[cars[0].hole,cars[1].hole],old,W,H,anims);
 A(sp,[{height:'0px',marginTop:'0px'},{height:'6px',marginTop:gap,offset:.38,easing:'cubic-bezier(.5,0,.2,1)'},{height:full,marginTop:gap}],T.win,T.winDur,'cubic-bezier(.3,.7,.2,1)');
 A(skip,[{opacity:1},{opacity:0}],T.reveal,260,'linear');
 return {o:o,skip:skip,anims:anims,last:cars[1].out,P:{W:W,H:H,narrow:narrow}}}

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
 /* still version: the train already at the station */
 if(isStill){b.anims.forEach(function(a){try{a.pause();a.currentTime=T.hold}catch(e){}});b.skip.focus({preventScroll:true});return}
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
 }catch(e){try{var x=D.querySelectorAll('.kl-intro.kl-j');for(var i=0;i<x.length;i++)x[i].parentNode.removeChild(x[i])}catch(e2){}
  if(run)run.o=null;teardown()}}

/* ---- boot: define the API; only the test hook plays by itself ---- */
try{
 window.KLIntro={play:function(){play()},skip:skip};
 var atM=flag(/[?&]introAt=(\d+)/);
 if(atM){var go=function(){play({at:+atM[1]})};if(D.readyState=='complete')go();else addEventListener('load',go)}
}catch(e){try{teardown()}catch(e2){R.classList.remove('kl-intro-on')}}
})();
