/* Alternative poster art for Flushing Food Mart: the real corner shop (red awning, barrel corner piece), three styles. Self-contained; same descriptor shape as ART in poster.js. */
(function(){
function f(n){return Math.round(n*10)/10}
function P(a){return a.map(function(p){return f(p[0])+','+f(p[1])}).join(' ')}
function pg(a,fill,x){return '<polygon points="'+P(a)+'" fill="'+fill+'"'+(x||'')+'/>'}
function rc(x,y,w,h,fill,x2){return '<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'" fill="'+fill+'"'+(x2||'')+'/>'}
function ci(x,y,r,fill,x2){return '<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="'+fill+'"'+(x2||'')+'/>'}
function pa(d,fill,x){return '<path d="'+d+'" fill="'+fill+'"'+(x||'')+'/>'}
function ln(a,b,c,w,x){return '<path d="M'+P([a])+'L'+P([b])+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(x||'')+'/>'}
function inter(a,b,c,d){var x1=a[0],y1=a[1],x2=b[0],y2=b[1],x3=c[0],y3=c[1],x4=d[0],y4=d[1],den=(x1-x2)*(y3-y4)-(y1-y2)*(x3-x4),p=x1*y2-y1*x2,q=x3*y4-y3*x4;
 return [(p*(x3-x4)-(x1-x2)*q)/den,(p*(y3-y4)-(y1-y2)*q)/den]}

/* two-point perspective for a corner building: a flat corner face between x=cl and x=cr, a wing running left to lx (scale ls there) and one running right to rx (scale rs); heights are given as y at the corner */
function geo(c){
 function W(w){return w=='L'?{x0:c.cl,x1:c.lx,s:c.ls}:{x0:c.cr,x1:c.rx,s:c.rs}}
 function tu(w,u){var e=W(w).s;return (1-1/((1-u)+u/e))/(1-e)}
 function sc(w,u){return 1-(1-W(w).s)*tu(w,u)}
 function pt(w,u,y){var o=W(w),t=tu(w,u);return [o.x0+(o.x1-o.x0)*t,c.hz+(y-c.hz)*(1-(1-o.s)*t)]}
 function q(w,u0,u1,y0,y1,fill,x){return pg([pt(w,u0,y0),pt(w,u1,y0),pt(w,u1,y1),pt(w,u0,y1)],fill,x)}
 function vp(w){var o=W(w);return [o.x0+(o.x1-o.x0)/(1-o.s),c.hz]}
 function ray(w,p,x){var v=vp(w);return [x,v[1]+(p[1]-v[1])*(x-v[0])/(p[0]-v[0])]}
 function words(w,ws,ya,yb,fill,u0,u1){var n=ws.join(' ').length,k=0,s='';
  ws.forEach(function(wd){var a=k/n,b=(k+wd.length)/n;k+=wd.length+1;
   var ua=u0+(u1-u0)*(w=='L'?1-a:a),ub=u0+(u1-u0)*(w=='L'?1-b:b),A=pt(w,ua,yb),B=pt(w,ub,yb),fs=(yb-ya)*sc(w,(ua+ub)/2)/.72;
   s+='<text transform="translate('+f(A[0])+' '+f(A[1])+') skewY('+f(Math.atan2(B[1]-A[1],B[0]-A[0])*180/Math.PI)+')" font-size="'+f(fs)+'" font-weight="900" stroke="none" fill="'+fill+'" textLength="'+f(B[0]-A[0])+'" lengthAdjust="spacingAndGlyphs">'+wd+'</text>'});
  return s}
 return {pt:pt,q:q,vp:vp,ray:ray,words:words,sc:sc}}

var WORDS=['FLUSHING','MINI','FOOD','MARKET'];
/* little signs crowding each window bay: [u0,u1,v0,v1] as fractions of the bay */
var SG=[[[.07,.46,.08,.36],[.54,.93,.14,.5],[.1,.44,.5,.9],[.56,.9,.62,.9]],[[.08,.36,.1,.5],[.42,.92,.08,.3],[.5,.9,.4,.62],[.1,.6,.66,.9]],[[.1,.9,.06,.28],[.08,.4,.4,.86],[.5,.92,.38,.6],[.52,.9,.68,.9]]];

/* the shop itself. S: {sk,st,sg: extra attributes for heavy / light / sign outlines, L,R: wing colours, C: corner colours} */
function shop(g,c,Y,S){var s='',sk=S.sk||'',st=S.st||'',sg=S.sg||'';
 ['L','R'].forEach(function(w){var o=S[w],n=o.bays,H=Y.wb-Y.wt;
  s+=g.q(w,0,1,Y.roof,Y.gr,o.wall,sk)+g.q(w,0,1,Y.roof,Y.roof+5,o.cap,st)+g.q(w,0,1,Y.wb,Y.gr,o.base,st);
  for(var i=0;i<n;i++){var a=(i+.1)/n,b=(i+.9)/n,d=b-a;s+=g.q(w,a,b,Y.wt,Y.wb,o.glass,st);
   SG[i%3].forEach(function(r,j){s+=g.q(w,a+d*r[0],a+d*r[1],Y.wt+H*r[2],Y.wt+H*r[3],o.signs[(i*2+j)%o.signs.length],sg)})}
  s+=g.q(w,0,1,Y.at,Y.ab,o.awn,sk)+g.q(w,0,1,Y.ab,Y.vb,o.val,st)+g.words(w,WORDS,Y.at+(Y.ab-Y.at)*.26,Y.ab-(Y.ab-Y.at)*.2,o.txt,o.t0||.08,o.tu||.96)});
 var cl=c.cl,cr=c.cr,m=(cl+cr)/2,wd=cr-cl,o=S.C,e=wd*.2,bt=Y.at-(Y.ab-Y.at)*.72,fs=wd*.21;
 s+=rc(cl,Y.roof,wd,Y.gr-Y.roof,o.wall,sk)+rc(cl+wd*.12,Y.wt+3,wd*.76,Y.gr-Y.wt-3,o.glass,st);
 s+=rc(m-.6,Y.wt+3,1.2,Y.gr-Y.wt-3,o.frame)+rc(cl+wd*.12,Y.wt+12,wd*.76,1.2,o.frame);
 s+=rc(cl+wd*.2,Y.wt+20,wd*.22,wd*.2,o.signs[0],sg)+rc(m+wd*.08,Y.wt+18,wd*.22,wd*.3,o.signs[1],sg)+rc(m+wd*.08,Y.wt+36,wd*.2,wd*.16,o.signs[0],sg)+rc(cl+wd*.18,Y.wt+5,wd*.64,5,o.signs[0],sg);
 s+=pa('M'+f(cl-e)+','+f(bt+7)+'Q'+f(m)+','+f(bt-8)+' '+f(cr+e)+','+f(bt+7)+'V'+f(Y.vb)+'Q'+f(m)+','+f(Y.vb+11)+' '+f(cl-e)+','+f(Y.vb)+'Z',o.awn,sk);
 if(o.shade)s+=pa('M'+f(cr+e-wd*.26)+','+f(bt+3)+'L'+f(cr+e)+','+f(bt+7)+'V'+f(Y.vb)+'L'+f(cr+e-wd*.26)+','+f(Y.vb+4)+'Z',o.shade);
 s+=pa('M'+f(cl-e)+','+f(Y.ab)+'Q'+f(m)+','+f(Y.ab+11)+' '+f(cr+e)+','+f(Y.ab),'none',' stroke="'+o.txt+'" stroke-width="1"');
 var ty=bt+(Y.ab-bt)*.5;
 s+='<g font-weight="900" text-anchor="middle" stroke="none" fill="'+o.txt+'"><text x="'+f(m)+'" y="'+f(ty)+'" font-size="'+f(fs)+'" textLength="'+f(wd*.8)+'" lengthAdjust="spacingAndGlyphs">DELI &amp;</text><text x="'+f(m)+'" y="'+f(ty+fs*1.05)+'" font-size="'+f(fs)+'" textLength="'+f(wd*1.08)+'" lengthAdjust="spacingAndGlyphs">GROCERY</text></g>';
 return s}
/* kerb line round the corner (open path) */
function kerb(g,c,Y,k){var m=(c.cl+c.cr)/2,K=[m,Y.gr+k];return 'M'+P([g.ray('L',K,-6)])+'L'+P([g.ray('L',K,m-30)])+'Q'+f(m)+','+f(K[1]+4)+' '+P([g.ray('R',K,m+30)])+'L'+P([g.ray('R',K,306)])}
/* zebra crossing over the street in the right foreground */
function zebra(g,c,y1,y2,x0,n,dx,sw,fill,x){var m=(c.cl+c.cr)/2,vl=g.vp('L'),vr=g.vp('R'),s='';
 for(var i=0;i<n;i++){var p1=g.ray('R',[m,y1],x0+i*dx),p2=g.ray('R',[m,y1],x0+i*dx+sw);s+=pg([p1,p2,inter(p2,vl,[m,y2],vr),inter(p1,vl,[m,y2],vr)],fill,x)}
 return s}
function zig(x,y,h,n,w){var d='M'+x+','+(y+h);for(var i=0;i<n;i++)d+=' l'+w/2+','+(-h)+' l'+w/2+','+h;return d}

var PA='#f3e6c8',NV='#1b2a41';

/* 1. screen print */
function print(){var SK='#a9d6cd',T='#1f5d63',RD='#c93a2b',D='#8f2a22',PU='#b933ad',YL='#f0b840',s='',i;
 var c={hz:180,cl:128,cr:168,lx:24,ls:.6,rx:322,rs:.55},Y={roof:106,at:114,ab:146,vb:152,wt:157,wb:202,gr:216},g=geo(c);
 s+=ci(118,82,70,PA);
 /* elevated line and train */
 for(i=0;i<4;i++){var x=-62+i*98;s+=rc(x,45,94,29,T,' rx="5"')+rc(x,63,94,4.5,PU)+[8,24,40,58,74].map(function(k){return rc(x+k,50,11,9,PA)}).join('')+rc(x+53.5,49,1.5,25,NV)}
 s+=rc(0,74,300,8,NV)+rc(0,92,300,3,NV)+pa(zig(-8,82,10,20,16),'none',' stroke="'+NV+'" stroke-width="2"');
 [52,250].forEach(function(x){s+=rc(x,82,8,110,NV)+rc(x-7,104,22,3.5,NV)});
 /* houses and trees behind */
 s+=pg([[34,150],[34,112],[52,96],[70,112],[70,150]],T)+rc(47,116,10,11,YL)+pg([[70,150],[70,120],[84,108],[98,120],[98,150]],D)+rc(79,124,9,9,PA);
 s+=rc(9.5,150,5,50,NV)+ci(12,150,17,T)+rc(271.5,118,5,40,NV)+ci(274,116,19,T)+ci(296,128,14,T);
 /* street */
 s+=rc(0,c.hz,300,272-c.hz,NV)+pa(kerb(g,c,Y,23)+'L306,'+c.hz+'L-6,'+c.hz+'Z',PA)+zebra(g,c,Y.gr+33,Y.gr+62,164,5,31,15,PA);
 s+=zebra({vp:function(w){return g.vp(w=='L'?'R':'L')},ray:function(w,p,x){return g.ray(w=='L'?'R':'L',p,x)}},c,Y.gr+33,Y.gr+62,132,5,-31,-15,PA);
 var e=function(a,b,u,z){return {bays:b,tu:u,t0:z,wall:PA,cap:NV,base:NV,glass:NV,signs:a,awn:RD,val:D,txt:PA}};
 s+=shop(g,c,Y,{L:e([YL,PA,RD,PA],4,.94),R:e([PA,YL,PA,RD],5,.64,.2),C:{wall:PA,glass:NV,frame:PA,signs:[YL,PA],awn:RD,shade:D,txt:PA}});
 /* utility pole, wires, box on the corner */
 s+=pa('M189,31Q100,58 -5,44M189,41Q110,64 -5,56M189,31Q250,46 305,34M189,41Q250,54 305,46','none',' stroke="'+NV+'" stroke-width="1"');
 s+=rc(186.5,16,5.5,Y.gr+4,NV)+rc(171,29,36,3.6,NV)+rc(176,39,26,3.2,NV);
 s+=rc(98,208,14,22,T)+rc(96.5,206,17,4,NV);
 return s.replace(/<text[^>]*>[^<]*<\/text>/g,'')} /* awning lettering removed at Shaun's request */

/* 2. architect's ink */
function ink(){var K='#232a3d',PP='#efe5cf',RD='#d4503f',s='',i;
 var c={hz:178,cl:130,cr:170,lx:20,ls:.56,rx:324,rs:.5},Y={roof:104,at:112,ab:145,vb:151,wt:156,wb:201,gr:215},g=geo(c);
 var A=' stroke-width="',h=A+'1.9"',t=A+'.85"',v=A+'.5"',dash=' stroke-dasharray="1.5 3" opacity=".6"';
 s+='<g stroke="'+K+'" stroke-linejoin="round" stroke-linecap="round">';
 /* construction lines to the two vanishing points, and the horizon */
 s+=ln([-5,c.hz],[305,c.hz],K,.5,dash);
 [Y.roof,Y.at,Y.gr].forEach(function(y){s+=ln(g.pt('L',1,y),g.ray('L',g.pt('L',0,y),-5),K,.45,dash)});
 s+=ln([150,24],[150,Y.roof-34],K,.45,' stroke-dasharray="6 2 1 2" opacity=".6"');
 /* elevated line and train */
 for(i=0;i<4;i++){var x=-64+i*99;s+=rc(x,46,95,28,PP,' rx="4"'+h)+rc(x+3,62,89,3,K,' opacity=".85"')+[8,24,40,59,75].map(function(k){return rc(x+k,51,11,8,PP,t)}).join('')+rc(x+52,50,5,22,PP,t)+ln([x+3,48.5],[x+92,48.5],K,.45)}
 s+=rc(-5,74,310,7,PP,h)+ln([-5,91],[305,91],K,.9)+pa(zig(-8,81,10,20,16),'none',t);
 [50,248].forEach(function(x){s+=rc(x,81,8,100,PP,t)+pa('M'+(x-8)+',81L'+x+',95M'+(x+16)+',81L'+(x+8)+',95M'+x+',110l8,10m-8,0l8,-10M'+x+',130l8,10m-8,0l8,-10','none',v)});
 /* houses and trees */
 s+=pg([[32,150],[32,112],[50,97],[68,112],[68,150]],PP,t)+rc(45,117,10,11,PP,v)+ln([45,122.5],[55,122.5],K,.45)+ln([28,115],[50,96],K,1.1)+ln([50,96],[72,115],K,1.1);
 s+=pg([[68,150],[68,122],[83,110],[98,122],[98,150]],PP,t)+rc(78,126,9,9,PP,v);
 var tr=function(x,y,r){return ln([x,y+r*.6],[x,y+r+30],K,1.1)+pa('M'+f(x-r)+','+f(y+2)+'q-3,-'+f(r*.8)+' '+f(r*.5)+',-'+f(r*.8)+'q'+f(r*.3)+',-'+f(r*.6)+' '+f(r*.9)+',-2q'+f(r*.8)+',-1 '+f(r*.6)+','+f(r*.7)+'q'+f(r*.5)+','+f(r*.6)+' -'+f(r*.3)+','+f(r*.8)+'q-'+f(r*.6)+','+f(r*.7)+' -'+f(r*1.1)+',1q-'+f(r*.6)+',0 -'+f(r*.6)+',-'+f(r*.7)+'Z',PP,t)+pa('M'+f(x-r*.3)+','+f(y)+'q4,-5 8,0M'+f(x+r*.1)+','+f(y+r*.4)+'q4,-5 8,0M'+f(x-r*.7)+','+f(y+r*.3)+'q3,-4 6,0','none',v)};
 s+=tr(11,146,15)+tr(272,114,17)+tr(293,128,12);
 s+=pa('M96,26q4,-9 14,-5q7,-8 15,0q9,-1 9,6M24,32q5,-7 12,-3q8,-4 11,3','none',v);
 /* street: kerb, paving joints, crossing */
 s+=pa(kerb(g,c,Y,23),'none',h)+pa(kerb(g,c,Y,26),'none',v);
 var m=150;[-90,-50,-10,40,80,130,180,230,280,330,390].forEach(function(x){var w=x<m?'R':'L',a=g.ray(w=='L'?'R':'L',[m,Y.gr+23],x),o=g.vp(w);if(x>0&&x<300&&Math.abs(x-m)>34)s+=ln(a,[a[0]+(o[0]-a[0])*.085,a[1]+(o[1]-a[1])*.085],K,.4)});
 s+=zebra(g,c,Y.gr+33,Y.gr+62,164,5,31,15,PP,t)+zebra({vp:function(w){return g.vp(w=='L'?'R':'L')},ray:function(w,p,x){return g.ray(w=='L'?'R':'L',p,x)}},c,Y.gr+33,Y.gr+62,132,5,-31,-15,PP,t);
 var e=function(b,u,z){return {bays:b,tu:u,t0:z,wall:PP,cap:PP,base:PP,glass:PP,signs:[PP],awn:RD,val:PP,txt:PP}};
 s+=shop(g,c,Y,{sk:h,st:t,sg:v,L:e(4,.94),R:e(5,.62,.2),C:{wall:PP,glass:PP,frame:K,signs:[PP,PP],awn:RD,txt:PP}});
 /* shade under the awnings, mullions, brick courses on the bulkhead */
 ['L','R'].forEach(function(w){var n=w=='L'?4:5,j,d='';for(j=1;j<40;j++){var u=j/40;d+='M'+P([g.pt(w,u,Y.vb)])+'L'+P([g.pt(w,u+.012,Y.vb+(j%2?7:4.5))])}
  s+=pa(d,'none',' stroke-width=".4"');
  for(j=0;j<n;j++){s+=ln(g.pt(w,(j+.5)/n,Y.wt),g.pt(w,(j+.5)/n,Y.wb),K,.6)}
  s+=ln(g.pt(w,0,Y.wb+5),g.pt(w,1,Y.wb+5),K,.4)+ln(g.pt(w,0,Y.wb+9.5),g.pt(w,1,Y.wb+9.5),K,.4)+ln(g.pt(w,0,Y.gr),g.pt(w,1,Y.gr),K,2.2,' stroke-linecap="round"')});
 s+=ln([c.cl,Y.gr],[c.cr,Y.gr],K,2.2);
 /* utility pole, wires, box */
 s+=pa('M191,31Q100,58 -5,44M191,41Q110,64 -5,56M191,31Q250,46 305,34M191,41Q250,54 305,46','none',v);
 s+=rc(188.5,14,5,Y.gr-3,PP,t)+rc(173,29,36,3.4,PP,t)+rc(178,39,26,3,PP,t)+[175,183,199,207].map(function(x){return ci(x,27.5,1.3,PP,v)}).join('')+pa('M186,'+(Y.gr+11)+'h10','none',h);
 s+=rc(98,208,14,21,PP,h)+rc(96.5,205.5,17,3.5,PP,t)+ln([101,214],[109,214],K,.45)+ln([101,218],[109,218],K,.45);
 return s+'</g>'}

/* 3. WPA woodcut */
function wood(){var K='#1a2233',PP='#f1e2bf',RD='#c8392a',TL='#3a8591',s='',i;
 var c={hz:224,cl:108,cr:154,lx:-16,ls:.5,rx:318,rs:.4},Y={roof:88,at:98,ab:142,vb:150,wt:157,wb:216,gr:234},g=geo(c);
 /* sun and rays */
 var sx=44,sy=46;for(i=0;i<18;i++){var a=(4+i*20)*Math.PI/180,b=a+7*Math.PI/180;s+=pg([[sx,sy],[sx+420*Math.cos(a),sy+420*Math.sin(a)],[sx+420*Math.cos(b),sy+420*Math.sin(b)]],PP)}
 s+=ci(sx,sy,31,TL)+ci(sx,sy,23,PP);
 /* elevated line climbing across the sky, train on it */
 s+='<g transform="translate(-10 104) skewY(-10.6)">';
 [-8,78,164,250].forEach(function(x){s+=rc(x,-29,82,29,K,' rx="4"')+rc(x,-9.5,82,3.5,RD)+[7,21,35,52,66].map(function(k){return rc(x+k,-24,9.5,9,PP)}).join('')});
 s+=rc(0,0,330,7,K)+rc(0,17,330,3,K)+pa(zig(-4,7,10,21,16),'none',' stroke="'+K+'" stroke-width="2.2"');
 [84,206,292].forEach(function(x){s+=rc(x,7,9,160,K)+rc(x-8,24,25,4,K)});s+='</g>';
 /* house and trees behind */
 s+=pg([[238,170],[238,134],[251,121],[264,134],[264,170]],K)+rc(246,137,8,9,PP)+pa('M235,137L251,121L267,137','none',' stroke="'+PP+'" stroke-width="1.6"')+ci(278,150,17,K)+ci(296,138,13,K)+pa('M270,146q5,-7 10,0M288,134q4,-6 8,0','none',' stroke="'+PP+'" stroke-width="1.4"');
 /* street */
 s+=rc(0,c.hz,300,272-c.hz,TL)+pa(kerb(g,c,Y,17)+'L306,'+c.hz+'L-6,'+c.hz+'Z',PP)+pa(kerb(g,c,Y,17),'none',' stroke="'+K+'" stroke-width="2.6"');
 s+=pg([g.pt('R',0,Y.gr),g.pt('R',1,Y.gr),g.ray('R',[c.cr+26,Y.gr+12],306),[c.cr+26,Y.gr+12]],K);
 s+=zebra(g,c,Y.gr+25,Y.gr+60,172,4,36,18,PP);
 s+=shop(g,c,Y,{L:{bays:4,tu:.58,wall:PP,cap:K,base:K,glass:K,signs:[PP,RD,PP,TL],awn:RD,val:K,txt:PP},R:{bays:5,tu:.66,t0:.2,wall:K,cap:K,base:K,glass:TL,signs:[PP,K,PP],awn:RD,val:K,txt:PP},C:{wall:PP,glass:K,frame:PP,signs:[PP,RD],awn:RD,shade:K,txt:PP}});
 /* cut marks: shadow lines on the awnings and the lit wall */
 for(i=1;i<9;i++)s+=ln(g.pt('R',i/9,Y.at),g.pt('R',i/9-.03,Y.at+9),K,1.6);
 for(i=0;i<4;i++)s+=ln(g.pt('L',(i+.02)/4,Y.wt-1),g.pt('L',(i+.02)/4,Y.gr),PP,1.4);
 /* utility pole, wires, box */
 s+=pa('M198,25Q100,62 -5,40M198,39Q110,74 -5,56M198,25Q256,38 305,22M198,39Q256,50 305,38','none',' stroke="'+K+'" stroke-width="1.3"');
 s+=rc(194,-4,8,Y.gr+20,K)+rc(194,-4,2,Y.gr+20,PP)+rc(175,23,46,4.6,K)+rc(181,37,34,4,K)+pg([[194,Y.gr+16],[202,Y.gr+16],[306,Y.gr+36],[306,Y.gr+42]],K);
 s+=rc(64,214,20,31,K)+rc(66.5,220,15,22.5,TL)+rc(62,211,24,5.5,K)+rc(69,224,10,1.6,PP)+rc(69,228,10,1.6,PP)+pg([[64,245],[84,245],[104,250],[84,250]],K);
 return s}

window.KLALT=window.KLALT||{};
var LN=['Flushing','Food Mart'];
window.KLALT.ffm=[
 {id:'print',name:'Screen print',note:'Flat poster shapes: the red-awning corner shop under a cream sun, the 7 train on the el behind.',d:{verb:'Ride out to',lines:LN,bg:'#a9d6cd',blk:NV,ink:PA,acc:'#f0b840',art:print}},
 {id:'ink',name:'Architect\u2019s ink',note:'Two-point perspective line drawing on cream paper, with one red wash on the awnings.',d:{verb:'Ride out to',lines:LN,bg:'#efe5cf',blk:'#232a3d',ink:'#efe5cf',acc:'#d4503f',art:ink}},
 {id:'woodcut',name:'WPA woodcut',note:'Low corner view cut in navy, red and teal: sun rays, hard shadows, the train climbing behind.',d:{verb:'Ride out to',lines:LN,bg:'#3a8591',blk:'#1a2233',ink:'#f1e2bf',acc:'#c8392a',art:wood}}
];
})();
