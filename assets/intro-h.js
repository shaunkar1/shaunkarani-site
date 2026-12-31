/* The Karani Line: welcome animation, option H "F + skyline ride". Self-contained: builds its own overlay, needs only intro-h.css.
   Beat 1 is option B's tangle of real lines. Beat 2: the star lands on home, and a train window opens under it with option C's
   ride past the skyline at golden hour. Beat 3: a train rushes through and wipes the old map away; in its wake are the title and
   his two lines as a route strip; a second train pulls in, its centre doors open onto the page, and the picture parts from that seam.
   window.KLIntro = {play, skip}. It never plays by itself, except for the test hook ?introAt=<ms> (render paused at that time). */
(function(){
'use strict';
var D=document,R=D.documentElement,SVGNS='http://www.w3.org/2000/svg';
/* the timetable, in ms */
var T={lines:150,lineStep:105,card:320,cardStep:50,b1out:3300,star:3500,say2:4050,win:4300,winDur:900,say2out:7800,say3:8050,
 rush:11500,rushDur:1300,t2:12750,t2Dur:1500,doors:14300,doorDur:460,reveal:14700,out:950};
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
function bullet(par,r,ch,col,cls){var g=s('g',{class:cls||'klh-bul'},par);s('circle',{r:r,fill:C[col]},g);
 var t=s('text',{y:(r*.4).toFixed(2),'font-size':(r*1.22).toFixed(2),'text-anchor':'middle',fill:col=='yel'?'#000':'#fff'},g);t.textContent=ch;return g}
/* draw a path on, with something riding its head */
function drawOn(pathEl,L,delay,dur,rider,unit){
 A(pathEl,[{strokeDashoffset:(L+2).toFixed(1)},{strokeDashoffset:0}],delay,dur,RUN);
 if(!rider)return;var kf=[],N=Math.max(12,Math.min(44,Math.round(L/(unit||28))));
 for(var i=0;i<=N;i++){var q=pathEl.getPointAtLength(L*i/N);kf.push({offset:i/N,transform:'translate('+q.x.toFixed(2)+'px,'+q.y.toFixed(2)+'px)'})}
 A(rider,kf,delay,dur,RUN)}

/* ---- beat 1: the tangle of real lines ---- */
function tangle(par,W,H,narrow){
 var svg=s('svg',{class:'klh-tangle',viewBox:'0 0 '+W+' '+H,preserveAspectRatio:'xMidYMid slice','aria-hidden':'true',focusable:'false'},par);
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
  var d=pathD(pts,narrow?12:20),cs=s('path',{class:'klh-case',d:d,'stroke-width':sw+(narrow?4:6)},gl),p=s('path',{class:'klh-ln',d:d,stroke:C[ln[0]],'stroke-width':sw},gl),L=p.getTotalLength();
  p.setAttribute('stroke-dasharray',(L+2).toFixed(1));cs.setAttribute('stroke-dasharray',(L+2).toFixed(1));
  var t0=T.lines+T.lineStep*n,dur=Math.max(1050,Math.min(1750,L*1.15)),b=bullet(gb,br,ln[1],ln[0]);
  A(cs,[{strokeDashoffset:(L+2).toFixed(1)},{strokeDashoffset:0}],t0,dur,RUN);
  drawOn(p,L,t0,dur,b);
  A(b,[{opacity:0},{opacity:1}],t0,120,'linear').effect.updateTiming({composite:'replace'});
  /* stations along the way */
  for(var at=(narrow?50:70)+rnd()*40;at<L-(narrow?46:64);at+=(narrow?54:78)+rnd()*(narrow?44:62)){var q=p.getPointAtLength(at);if(!inside(q.x,q.y,8))continue;
   var c=s('circle',{class:'klh-dot',cx:q.x.toFixed(1),cy:q.y.toFixed(1),r:narrow?4.2:6,'stroke-width':narrow?2:2.6},gd);
   A(c,[{transform:'scale(0)'},{transform:'scale(1.5)',offset:.55},{transform:'scale(1)'}],t0+dur*when(at/L)+30,380,'ease-out')}});
 /* the bullet's fade must not fight its ride: wrap opacity on the group instead */
 A(svg,[{opacity:1},{opacity:.13}],T.b1out,650,'ease-in-out');
 return svg}


/* ---- beat 2: home ---- */
function home(par,W){
 var svg=s('svg',{class:'klh-home',viewBox:'-32 -9 64 28',preserveAspectRatio:'xMidYMid meet','aria-hidden':'true',focusable:'false'},par);
 svg.style.width=Math.min(W*.9,500).toFixed(0)+'px';
 [0,1].forEach(function(i){var rp=s('circle',{class:'klh-rip',r:4.6},svg);A(rp,[{transform:'scale(.6)',opacity:0},{transform:'scale(1)',opacity:.9,offset:.12},{transform:'scale('+(3.6+i)+')',opacity:0}],T.star+330+i*260,1150,'cubic-bezier(.2,.6,.3,1)')});
 var pts='';for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,r=i%2?2.15:5.2;pts+=(Math.cos(a)*r).toFixed(2)+','+(Math.sin(a)*r).toFixed(2)+' '}
 var star=s('polygon',{class:'klh-star',points:pts},svg);
 A(star,[{opacity:0,transform:'scale(3.4) rotate(-70deg)'},{opacity:1,transform:'scale(.86) rotate(4deg)',offset:.62},{opacity:1,transform:'scale(1) rotate(0deg)'}],T.star,520,'cubic-bezier(.3,.6,.3,1)');
 var lab=s('text',{class:'klh-hlab',x:0,y:10.6,'text-anchor':'middle'},svg);lab.textContent='Forest Hills\u201371 Av';
 A(lab,[{opacity:0,transform:'translate(0,1.6px)'},{opacity:1,transform:'translate(0,0)'}],T.star+380,420,EASE);
 var gb=s('g',{},svg);HOMETR.forEach(function(t,i){var b=bullet(s('g',{transform:'translate('+((i-1.5)*4.6).toFixed(2)+',15.4)'},gb),1.9,t[0],t[1],'klh-bul klh-pop');
  A(b,[{transform:'scale(0)'},{transform:'scale(1.3)',offset:.6},{transform:'scale(1)'}],T.star+560+i*70,360,'ease-out')});
 return svg}


/* ---- beat 2: the ride, seen through a train window (option C's drawing). Layers are 100 units tall ---- */
function f1(n){return (+n).toFixed(1)}
function rect(x,y,w,ht,cls,extra){return '<rect x="'+f1(x)+'" y="'+f1(y)+'" width="'+f1(w)+'" height="'+f1(ht)+'" class="'+cls+'"'+(extra||'')+'/>'}
function layer(par,len,body,cls){var svg=D.createElementNS(SVGNS,'svg');svg.setAttribute('viewBox','0 0 '+f1(len)+' 100');svg.setAttribute('class','klh-ly '+cls);
 svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.setAttribute('preserveAspectRatio','xMinYMin meet');svg.style.aspectRatio=f1(len)+' / 100';svg.innerHTML=body;par.appendChild(svg);return svg}
function skyline(len,seed,cls,wmin,wmax,hmin,hmax,gap,fancy,holes){
 var r=rng(seed),s='',x=-4,w,ht,y,k;
 while(x<len+10){w=wmin+r()*(wmax-wmin);ht=hmin+r()*(hmax-hmin);y=100-ht;
  var skip=false;(holes||[]).forEach(function(o){if(x+w>o[0]&&x<o[1])skip=true});
  if(!skip){s+=rect(x,y,w,ht+1,cls);k=r();
   if(fancy==1){if(k<.3)s+=rect(x+w*.2,y-6,w*.6,7,cls)+rect(x+w*.38,y-11,w*.24,6,cls)+rect(x+w*.48,y-20,w*.05+.5,10,cls);
    else if(k<.5)s+='<polygon class="'+cls+'" points="'+f1(x)+','+f1(y+.5)+' '+f1(x+w/2)+','+f1(y-9)+' '+f1(x+w)+','+f1(y+.5)+'"/>'+rect(x+w/2-.4,y-16,.8,8,cls);
    else if(k<.65)s+=rect(x+w*.3,y-4,w*.4,5,cls)}
   if(fancy==2){var wx,wy;for(wx=x+2.6;wx<x+w-3.4;wx+=4.6)for(wy=y+4;wy<84;wy+=5.6)if(r()<.46)s+=rect(wx,wy,1.9,2.7,'klh-must');
    if(k<.38){var tx=x+w*(.2+r()*.4);s+=rect(tx,y-9.5,7,6.5,cls)+'<polygon class="'+cls+'" points="'+f1(tx-.6)+','+f1(y-9.3)+' '+f1(tx+3.5)+','+f1(y-13)+' '+f1(tx+7.6)+','+f1(y-9.3)+'"/>'+rect(tx+.6,y-3.2,.8,4,cls)+rect(tx+5.6,y-3.2,.8,4,cls)}
    else if(k<.6)s+=rect(x+w*.55,y-4.5,w*.3,5,cls)+rect(x+w*.2,y-8,.7,8.5,cls)}}
  x+=w+(r()<gap?1.5+r()*5:-.4)}
 return s}
function bridge(x){var s='',t1=x,t2=x+120,dk=68,i,cx;
 s+=rect(x-90,dk,300,3,'klh-teal')+rect(x-90,dk+3,300,1,'klh-teal');
 [t1,t2].forEach(function(t){s+=rect(t-3.6,18,7.2,84,'klh-teal')+rect(t-5,16,10,3,'klh-teal')+'<path class="klh-arch" d="M'+f1(t-1.6)+',40V30a1.6,3 0 0 1 3.2,0V40Z"/>'});
 s+='<path class="klh-cbl" d="M'+f1(x-90)+','+dk+'L'+f1(t1)+',19Q'+f1(x+60)+','+(dk+34)+' '+f1(t2)+',19L'+f1(x+210)+','+dk+'"/>';
 for(i=1;i<15;i++){cx=t1+i*8;var u=i/15;s+='<path class="klh-su" d="M'+f1(cx)+','+f1(19+(dk+34-19)*2*u*(1-u))+'V'+dk+'"/>'}
 for(i=1;i<8;i++){s+='<path class="klh-su" d="M'+f1(t1-i*11)+','+f1(19+(dk-19)*i*11/90)+'V'+dk+'"/><path class="klh-su" d="M'+f1(t2+i*11)+','+f1(19+(dk-19)*i*11/90)+'V'+dk+'"/>'}
 s+=rect(x-96,88,312,13,'klh-teal');
 return s}
/* the el's own railing, line-side poles, and a truss bridge the train rattles across */
function lineside(VW,Dg){
 var len=Dg+VW+30,s='',x,p='',b0=VW+Dg*.5,bl=184;
 s+=rect(0,88,len,2,'klh-navy')+rect(0,94,len,1.2,'klh-navy');for(x=4;x<len;x+=13)s+=rect(x,88,1.3,12,'klh-navy');
 for(x=VW*.4;x<len;x+=235)if(x<b0-30||x>b0+bl+30)s+=rect(x,8,2.6,92,'klh-navy')+rect(x-9,13,20,1.8,'klh-navy')+rect(x-9,13,1.6,7,'klh-navy')+rect(x+9.4,13,1.6,7,'klh-navy');
 s+=rect(b0,3,bl,3.4,'klh-navy')+rect(b0,84,bl,4,'klh-navy');
 for(x=b0;x<b0+bl-1;x+=46)p+='M'+f1(x)+',86L'+f1(x+23)+',4.5L'+f1(x+46)+',86';
 s+='<path class="klh-truss" d="'+p+'"/>';for(x=b0;x<=b0+bl+1;x+=46)s+=rect(x-1.6,3,3.2,85,'klh-navy');
 return {len:len,svg:s}}
/* the window opens out of a line under the star, rides for a few seconds, and closes again */
function ride(par,W,H,narrow,anims){
 var bw=Math.round(Math.min(W-(narrow?46:140),1180)),bh=Math.round(Math.max(110,Math.min(H*(narrow?.22:.3),bw*.5,300))),pad=5,VW=Math.max(60,Math.min(bw/bh*100,460));
 var win=h('div','klh-win',null,par),pane=h('div','klh-pane',null,win),sc=h('div','klh-scene',null,pane),mv=h('div','klh-mv',null,sc);
 px(win,{width:bw+pad*2});px(pane,{width:bw,height:bh,marginLeft:-bw/2,marginTop:-bh/2});
 h('div','klh-sun',null,mv);
 var t0=T.win,span=T.say2out+500-T.win;
 function ext(len,body,cls,dist){A(layer(mv,len,body,cls),[{transform:'translateX(0)'},{transform:'translateX('+(-dist/len*100).toFixed(4)+'%)'}],t0,span,'linear')}
 var Df=42,Dm=120,Dn=390,Dg=1000,L;
 L=Df+VW+12;ext(L,skyline(L,5,'klh-red',8,17,22,50,.25,0),'klh-far',Df);
 L=Dm+VW+12;var bx=Dm*.5+VW/2-60;ext(L,skyline(L,23,'klh-teal',9,20,34,70,.3,1,[[bx-84,bx+204]])+bridge(bx),'klh-mid2',Dm);
 L=Dn+VW+12;ext(L,skyline(L,9,'klh-navy',15,30,20,47,.45,2),'klh-near',Dn);
 var fg=lineside(VW,Dg);ext(fg.len,fg.svg,'klh-fg',Dg);
 h('div','klh-glint',null,sc);
 /* the car rocks a little */
 anims.push(mv.animate([{transform:'translateY(0)'},{transform:'translateY(-1.6px)',offset:.3},{transform:'translateY(.9px)',offset:.62},{transform:'translateY(0)'}],{delay:t0,duration:460,iterations:Math.ceil(span/460),easing:'ease-in-out',fill:'both'}));
 var full=(bh+pad*2)+'px',gap='calc(var(--klh-f)*.3)';
 A(win,[{height:'0px',marginTop:'0px',transform:'scaleX(0)'},{height:'6px',marginTop:gap,transform:'scaleX(1)',offset:.38,easing:'cubic-bezier(.5,0,.2,1)'},{height:full,marginTop:gap,transform:'scaleX(1)'}],T.win,T.winDur,'cubic-bezier(.3,.7,.2,1)');
 A(win,[{height:full,marginTop:gap,opacity:1},{height:'0px',marginTop:'0px',opacity:0}],T.say2out,480,'cubic-bezier(.6,0,.3,1)').effect.updateTiming({fill:'forwards'});
 return win}

/* ---- the train, side on: flat cars, lit windows, a yellow K on the lead car. One car is 320 x 100, nose to the right ---- */
function r4(x,y,w,ht,cls,rx){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+ht+'" class="'+cls+'"'+(rx?' rx="'+rx+'"':'')+'/>'}
function kb(cx,cy,r){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" class="klh-kb"/><text x="'+cx+'" y="'+(cy+r*.42).toFixed(1)+'" font-size="'+(r*1.3).toFixed(1)+'" text-anchor="middle" class="klh-kt">K</text>'}
function carSvg(x,lead,mid){
 var o='<g transform="translate('+x+',0)">';
 o+=r4(16,79,288,8,'klh-cn',2);[46,78,242,274].forEach(function(c){o+='<circle cx="'+c+'" cy="90" r="7.5" class="klh-cn"/><circle cx="'+c+'" cy="90" r="2.4" class="klh-ch"/>'});
 o+=lead?'<path class="klh-cb" d="M10,8H282Q317,8 317,42V73Q317,80 310,80H10Q3,80 3,73V15Q3,8 10,8Z"/>':r4(3,8,314,72,'klh-cb',7);
 o+=r4(4.5,21,lead?296:311,31,'klh-cn')+r4(4.5,59,311,5,'klh-cr');
 var wins=lead?[[10,30],[84,25],[113,25],[182,25],[211,25],[284,21]]:[[10,30],[84,17],[121,17],[182,25],[211,25],[280,30]];
 wins.forEach(function(w){o+=r4(w[0],25,w[1],23,'klh-cw',2)});
 if(lead)o+=kb(255,40,14)+'<circle cx="311" cy="68" r="3.2" class="klh-cw"/>';else o+=kb(111,36.5,8.5);
 (lead?[62,160]:[62,160,258]).forEach(function(c){var ctr=mid&&c==160;o+=(ctr?'':r4(c-17,18,34,61,'klh-gap'))+
  '<g class="klh-dl'+(ctr?' klh-ctr':'')+'">'+r4(c-17,18,17,61,'klh-dp')+r4(c-13,25,9,23,'klh-cw',1.5)+'</g><g class="klh-dr'+(ctr?' klh-ctr':'')+'">'+r4(c,18,17,61,'klh-dp')+r4(c+4,25,9,23,'klh-cw',1.5)+'</g>'});
 if(!lead)o+=r4(317,60,9,6,'klh-cn');
 return o+'</g>'}
function train(par,n,cls,hpx,mid){var vbw=n*326-6,o='',i;for(i=0;i<n;i++)o+=carSvg(i*326,i==n-1,mid&&i==1);
 var svg=s('svg',{class:'klh-train '+cls,viewBox:'0 0 '+vbw+' 100','aria-hidden':'true',focusable:'false'},par);svg.innerHTML=o;
 var w=hpx*vbw/100;px(svg,{width:w,height:hpx});return {el:svg,w:w,u:hpx/100}}

/* ---- his two lines as a route strip ---- */
function strip(par,W,narrow){
 var sw=Math.min(W-(narrow?24:120),980),rot=sw<880,pl=rot?16:84,pr=rot?(narrow?54:84):84,yY=rot?(narrow?96:112):46,yO=yY+(narrow?36:44),ht=yO+(narrow?30:36),lw=narrow?6:8,dr=narrow?5.5:7;
 var svg=s('svg',{class:'klh-strip'+(rot?' klh-rot':''),viewBox:'0 0 '+sw+' '+ht,'aria-hidden':'true',focusable:'false'},par),dots=[];px(svg,{width:sw,height:ht});
 [[C.yel,yY],[C.org,yO]].forEach(function(l){s('path',{class:'klh-rl',d:'M'+pl+','+l[1]+'H'+(sw-pr),stroke:l[0],'stroke-width':lw},svg)});
 WORK.forEach(function(nm,i){var x=pl+(sw-pl-pr)*i/(WORK.length-1),t;
  if(rot){t=s('text',{class:'klh-sl',x:0,y:0,'text-anchor':'start',transform:'translate('+(x+3).toFixed(1)+','+(yY-dr-7)+') rotate(-40)'},svg)}
  else t=s('text',{class:'klh-sl',x:x.toFixed(1),y:yY-dr-11,'text-anchor':'middle'},svg);
  t.textContent=nm;dots.push([s('circle',{class:'klh-sd',cx:x.toFixed(1),cy:yY,r:dr},svg),t])});
 SCHOOL.forEach(function(nm,i){var x=pl+(sw-pl-pr)*(i?.76:.24),t=s('text',{class:'klh-sl',x:x.toFixed(1),y:yO+dr+(narrow?17:21),'text-anchor':'middle'},svg);
  t.textContent=nm;dots.push([s('circle',{class:'klh-sd',cx:x.toFixed(1),cy:yO,r:dr},svg),t])});
 return dots}

function fit(o,W,H,narrow){try{
 [].forEach.call(o.querySelectorAll('.klh-name'),function(nm){nm.style.fontSize='100px';var w=nm.scrollWidth||nm.getBoundingClientRect().width,cw=Math.min(W-(narrow?28:120),1080);
  if(w)nm.style.fontSize=Math.max(20,Math.min(cw/w*100*.98,H*.17,170)).toFixed(1)+'px'});
 o.style.setProperty('--klh-f',Math.max(26,Math.min(W/(narrow?8.6:11),H/9.5,90)).toFixed(1)+'px')}catch(e){}}

function words(el,parts,t0,step){var n=0;parts.forEach(function(part,pi){part[0].split(' ').forEach(function(w,wi){if(pi||wi)el.appendChild(D.createTextNode(' '));
  var sp=h('span',part[1]?'klh-hi':'',w,el);A(sp,[{opacity:0,transform:'translateY(.5em)'},{opacity:1,transform:'translateY(0)'}],t0+step*n++,480)})});return n}

function build(isStill){
 var W=R.clientWidth||innerWidth||1200,H=innerHeight||R.clientHeight||800,anims=[],narrow=W<700;
 A=function(el,kf,delay,dur,ease){var a=el.animate(kf,{delay:delay,duration:dur,fill:'both',easing:ease||EASE});anims.push(a);return a};
 var o=h('div','kl-intro kl-h'+(narrow?' klh-narrow':''));o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Welcome to the Karani Line');o.tabIndex=-1;
 D.body.appendChild(o);

 /* ---- the old world: the tangle, then home ---- */
 var old=h('div','klh-old',null,o),bg=h('div','klh-bg',null,old);
 tangle(bg,W,H,narrow);
 var card=h('div','klh-card',null,bg),stripe=h('div','klh-stripe',null,card);
 ['pur','grn','org','yel','blu','red','lime','brn','gry'].forEach(function(k){h('i',null,null,stripe).style.background=C[k]});
 var say1=h('p','klh-say1',null,card);
 words(say1,[['Growing up, I was fascinated by the',0],['subway system.',1]],T.card+160,T.cardStep);
 A(card,[{opacity:0,transform:'translate(-50%,-50%) scale(.94)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],T.card,420);
 A(card,[{opacity:1,transform:'translate(-50%,-50%)'},{opacity:0,transform:'translate(-50%,calc(-50% - 22px))'}],T.b1out,360,'ease-in').effect.updateTiming({fill:'forwards'});
 var mid=h('div','klh-mid',null,old);home(mid,W);ride(mid,W,H,narrow,anims);
 var txt=h('div','klh-txt',null,mid),b2=h('div','klh-b2',null,txt),say2=h('p','klh-say',null,b2);
 words(say2,[['New York has always been',0],['home.',1]],T.say2,60);
 A(b2,[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-14px)'}],T.say2out,260,'ease-in').effect.updateTiming({fill:'forwards'});
 var b3=h('div','klh-b3',null,txt),say3=h('p','klh-say klh-say3',null,b3);
 words(say3,[['So I made',0],['my own system.',1]],T.say3,80);
 var rule=h('div','klh-rule',null,b3);A(rule,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],T.say3+480,480);
 /* once the train has gone by, the old world is no longer there */
 A(old,[{opacity:1},{opacity:0}],T.rush+T.rushDur,1,'linear');

 /* ---- the new world, in the train's wake. Built twice: one copy per door leaf ---- */
 var hr=Math.round(Math.max(110,Math.min(H*.24,230))),hc=Math.round(Math.max(62,Math.min(H*.13,120,W*.3))),sl=Math.round(H*.11);
 var wake=h('div','klh-wake',null,o),leaves=[],allDots=[],doorAnims=[],t2w=0;
 ['l','r'].forEach(function(side,n){
  var lf=h('div','klh-leaf klh-'+side,null,wake);if(n)lf.setAttribute('aria-hidden','true');
  var col=h('div','klh-col',null,lf);col.style.paddingBottom=(hc+Math.max(64,H*.09)+10).toFixed(0)+'px';
  var prev=h('p','klh-prev','Growing up, I was fascinated by the subway system. New York has always been home.',col);if(!isStill)prev.style.display='none';
  var kick=h('p','klh-kick',null,col);kick.appendChild(D.createTextNode('So I made '));h('span','klh-khi','my own system.',kick);
  var name=h('p','klh-name','The Karani Line',col);
  allDots.push(strip(col,W,narrow));
  /* the second train, which stops with its middle doors on the seam */
  var bed=h('div','klh-bed',null,lf);bed.style.bottom=Math.max(64,H*.09).toFixed(0)+'px';bed.style.height=hc+'px';
  var t2=train(bed,3,'klh-t2',hc,true),stop=Math.round(W/2)-486*t2.u;t2w=t2.w;
  A(t2.el,[{transform:'translateX('+(-t2.w-40).toFixed(1)+'px)'},{transform:'translateX('+stop.toFixed(1)+'px)'}],T.t2,T.t2Dur,'cubic-bezier(.12,.62,.18,1)');
  /* only the doors on the seam open, and the doorway is a real hole in this leaf: the page shows through it.
     Above and below the doorway the two leaves overlap by a hair, so no seam shows before they part */
  var DE='cubic-bezier(.5,0,.2,1)',sg=n?1:-1,cx=Math.round(W/2),ov=(cx-sg*.6).toFixed(1),far=n?W+80:-80,by=bed.getBoundingClientRect().top-o.getBoundingClientRect().top,y0=by+18.7*t2.u,y1=by+78.3*t2.u,
   cut=function(g){var e=(cx+sg*g).toFixed(1)+'px ';return 'polygon('+far+'px -8px,'+ov+'px -8px,'+ov+'px '+y0.toFixed(1)+'px,'+e+y0.toFixed(1)+'px,'+e+y1.toFixed(1)+'px,'+ov+'px '+y1.toFixed(1)+'px,'+ov+'px calc(100% + 8px),'+far+'px calc(100% + 8px))'};
  lf.style.clipPath=cut(0);
  doorAnims.push(A(t2.el.querySelector(n?'.klh-dr.klh-ctr':'.klh-dl.klh-ctr'),[{transform:'translateX(0)'},{transform:'translateX('+(sg*15.5)+'px)'}],T.doors,T.doorDur,DE));
  doorAnims.push(A(lf,[{clipPath:cut(0)},{clipPath:cut(15.5*t2.u)}],T.doors,T.doorDur,DE));
  leaves.push(lf)});

 /* ---- the first train: it rushes through, and its tail is the edge of the wipe ---- */
 var rush=h('div','klh-rush',null,o),t1=train(rush,5,'klh-t1',hr);t1.el.style.top=((H-hr)/2).toFixed(0)+'px';
 var x0=-t1.w-sl-90,x1=W+sl+30,IN=70,e0=x0+IN,e1=x1+IN,rnd=rng(7),i;
 for(i=0;i<22;i++){var sy=rnd()*H,band=sy>(H-hr)/2-12&&sy<(H+hr)/2+12,back=i<12,sx=back?-80-rnd()*520:IN+40+rnd()*(t1.w*.8),len=110+rnd()*420;
  if(band){if(!back)continue;sy=(H-hr)/2+hr*(.2+.5*rnd());sx=-len-10-rnd()*120}
  var st=h('i','klh-streak'+(back?' klh-sb':''),null,rush);px(st,{left:back&&!band?Math.min(sx,-len*.4):sx,top:sy,width:len,height:2+Math.round(rnd()*3)})}
 /* the train keeps its speed until its slipstream has left the screen too */
 A(rush,[{transform:'translateX('+x0.toFixed(1)+'px)'},{transform:'translateX('+(x1+760).toFixed(1)+'px)'}],T.rush,T.rushDur*(x1+760-x0)/(x1-x0),'linear');
 function poly(e){return 'polygon(-60px -8px,'+(e+sl).toFixed(1)+'px -8px,'+(e-sl).toFixed(1)+'px calc(100% + 8px),-60px calc(100% + 8px))'}
 A(wake,[{clipPath:poly(e0)},{clipPath:poly(e1)}],T.rush,T.rushDur,'linear');

 var skip=h('button','klh-skip',isStill?'Close':'Skip',o);skip.type='button';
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
 return {o:o,skip:skip,anims:anims,out:out,doors:doorAnims,last:last,P:{W:W,H:H,narrow:narrow}}}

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
 if(isStill){b.o.classList.add('klh-static');b.out.concat(b.doors).forEach(function(a){a.cancel()});
  b.anims.forEach(function(a){if(b.out.indexOf(a)<0&&b.doors.indexOf(a)<0)try{a.pause();a.currentTime=T.reveal}catch(e){}});b.skip.focus({preventScroll:true});return}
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
 }catch(e){try{var x=D.querySelectorAll('.kl-intro.kl-h');for(var i=0;i<x.length;i++)x[i].parentNode.removeChild(x[i])}catch(e2){}
  if(run)run.o=null;teardown()}}

/* ---- boot: define the API; only the test hook plays by itself ---- */
try{
 window.KLIntro={play:function(){play()},skip:skip};
 var atM=flag(/[?&]introAt=(\d+)/);
 if(atM){var go=function(){play({at:+atM[1]})};if(D.readyState=='complete')go();else addEventListener('load',go)}
}catch(e){try{teardown()}catch(e2){R.classList.remove('kl-intro-on')}}
})();
