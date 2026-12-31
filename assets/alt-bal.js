/* Alternative poster art for the Balyasny stop: the tower at Fifth Avenue and 59th Street, in three styles.
   Each d is a descriptor for KL.draw (see poster.js); art() draws in a 300 x 272 box. */
(function(){
var CR='#f3e6c8',NV='#1b2a41';
function f1(n){return (Math.round(n*10)/10)}
function R(x,y,w,h,f,x2){return '<rect x="'+f1(x)+'" y="'+f1(y)+'" width="'+f1(w)+'" height="'+f1(h)+'" fill="'+f+'"'+(x2||'')+'/>'}
function circ(x,y,r,f,x2){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(x2||'')+'/>'}
function ell(x,y,rx,ry,f,x2){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+(x2||'')+'/>'}
function pts(a){return a.map(function(p){return f1(p[0])+','+f1(p[1])}).join(' ')}
function poly(a,f,x2){return '<polygon points="'+(typeof a=='string'?a:pts(a))+'" fill="'+f+'"'+(x2||'')+'/>'}
function ln(x1,y1,x2,y2,c,w,x3){return '<path d="M'+f1(x1)+','+f1(y1)+'L'+f1(x2)+','+f1(y2)+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"'+(x3||'')+'/>'}
function grid(x,y,c,r,w,h,gx,gy,f){var s='';for(var j=0;j<r;j++)for(var i=0;i<c;i++)s+=R(x+i*(w+gx),y+j*(h+gy),w,h,f);return s}
/* perspective spacing: t in 0..1 from the near corner; k<1 squeezes the far end */
function sp(t,k){return t/(t+(1-t)*k)}

/* ---------- 1. screen print ---------- */
function printArt(){var G='#2f6b4f',G2='#3f8560',Y='#e9b44c',A='#9fd3ce',A2='#5fa5a2',s='',i;
 s+=circ(66,70,36,CR);
 s+=R(96,40,44,5,CR)+R(108,50,24,4,CR)+R(236,58,44,5,CR)+R(250,68,26,4,CR);
 /* lower, darker neighbours */
 s+=R(106,112,48,124,NV)+grid(112,122,4,11,5,6,4,4,Y)+R(246,100,44,136,'#7a2e2a')+grid(255,110,3,11,5,6,4.5,5,Y)+R(274,150,26,86,NV);
 /* the tower: front in light, side in shade */
 var x0=152,w=71,yt=13,yb=236,pw=4.2,gp=(w-11*pw)/10;
 s+=R(x0,yt,w,yb-yt,NV);
 for(i=0;i<11;i++)s+=R(x0+i*(pw+gp),yt,pw,yb-yt-16,CR)+R(x0+i*(pw+gp)+1,yb-16,pw-2,16,CR);
 s+=R(x0,yb-19,w,3,CR);
 var sx=x0+w,sw=26,dy=9;s+=poly([[sx,yt],[sx+sw,yt+dy],[sx+sw,yb],[sx,yb]],NV);
 for(i=0;i<6;i++){var a=sx+1.6+i*4.2,b=a+2.2;s+=poly([[a,yt+dy*(a-sx)/sw+1],[b,yt+dy*(b-sx)/sw+1],[b,yb-16],[a,yb-16]],Y)}
 s+=poly([[sx,yb-19],[sx+sw,yb-19],[sx+sw,yb-16],[sx,yb-16]],Y);
 /* plaza */
 s+=R(0,236,300,40,CR)+R(0,236,300,3,NV)+R(130,258,170,2,Y);
 /* glass cube */
 s+=poly('216,246 224,250 196,250 190,246',Y);
 s+=R(176,220,28,30,A)+poly('204,220 212,215 212,245 204,250',A2)+poly('176,220 184,215 212,215 204,220',CR)+poly('176,238 194,220 200,220 176,244',CR)+R(176,220,28,1.6,NV)+R(176,248.4,28,1.6,NV)+R(189.2,220,1.4,30,A2);
 /* park edge */
 function tree(x,y,r,f){return R(x-2.5,y,5,r+30,NV)+circ(x,y,r,f)}
 s+=tree(22,152,26,G2)+tree(96,190,24,G2)+tree(60,176,34,G)+tree(16,206,30,G)+tree(124,214,17,G)+circ(48,216,22,G2);
 /* fountain */
 s+=ell(84,256,34,8,NV)+ell(84,255,29,5.5,A)+R(81.5,236,5,20,NV)+ell(84,238,13,3.6,NV)+ell(84,237,10,2.2,A)+R(82.5,226,3,10,NV)+circ(84,225,3.4,NV);
 return s}

/* ---------- 2. architect's ink ---------- */
function inkArt(){var K='#22303f',P='#ece2cc',W='#8fb6c6',W2='#5f8ea3',s='',i,
 xc=152,yt=15,yb=250,H=245,VL=-430,VR=720,xl=98,xr=240;
 function ty(x){var v=x<xc?VL:VR;return yt+(H-yt)*(x-xc)/(v-xc)}
 function by(x){var v=x<xc?VL:VR;return yb+(H-yb)*(x-xc)/(v-xc)}
 function lev(x,k){return by(x)+(ty(x)-by(x))*k}
 /* sky wash and sun */
 s+='<path d="M26,34 C70,22 120,40 150,30 S250,20 280,40 C286,80 270,120 282,160 C240,172 60,176 22,160 C30,120 14,80 26,34Z" fill="'+W+'" opacity=".38"/>';
 s+=circ(58,62,20,P)+circ(58,62,20,'none',' stroke="'+K+'" stroke-width=".7"');
 /* neighbours, hatched because they are darker */
 function block(x,y,w,h,step){var d='';for(var q=x+step;q<x+w-.5;q+=step)d+='M'+f1(q)+','+y+'v'+h;for(q=y+9;q<y+h-2;q+=9)d+='M'+x+','+q+'h'+w;return R(x,y,w,h,P,' stroke="'+K+'" stroke-width="1"')+'<path d="'+d+'" stroke="'+K+'" stroke-width=".45" fill="none"/>'}
 s+=block(30,150,72,97,2.6)+block(56,118,30,32,2.6)+block(236,150,26,98,2.2)+block(256,190,34,58,3.2);
 /* tower faces */
 var LF=[[xl,ty(xl)],[xc,yt],[xc,yb],[xl,by(xl)]],RF=[[xc,yt],[xr,ty(xr)],[xr,by(xr)],[xc,yb]];
 s+=poly(LF,P)+poly(LF,W,' opacity=".45"')+poly(RF,P);
 function face(xe,n,k,fill,lob){var T=n*1.9+(n-1),t='',g='',l='',w=xe-xc,j,a,b,lk=.062;
  t+=poly([[xc,lev(xc,lk)],[xe,lev(xe,lk)],[xe,by(xe)],[xc,yb]],lob,' opacity=".8"');
  for(j=0;j<n-1;j++){a=xc+w*sp((j*2.9+1.9)/T,k);b=xc+w*sp(((j+1)*2.9)/T,k);
   g+='M'+pts([[a,ty(a)+.8],[b,ty(b)+.8],[b,lev(b,lk)],[a,lev(a,lk)]]).replace(/ /g,'L')+'Z';
   l+='M'+f1(a)+','+f1(lev(a,lk))+'V'+f1(by(a))+'M'+f1(b)+','+f1(lev(b,lk))+'V'+f1(by(b))}
  t+='<path d="'+g+'" fill="'+fill+'" stroke="'+K+'" stroke-width=".4"/><path d="'+l+'" stroke="'+K+'" stroke-width=".5" fill="none"/>';
  for(j=1;j<10;j++)t+=ln(xc,lev(xc,lk+(1-lk)*j/10),xe,lev(xe,lk+(1-lk)*j/10),P,.45,' opacity=".55"');
  t+=ln(xc,lev(xc,lk),xe,lev(xe,lk),K,1);return t}
 s+=face(xr,14,.72,W2,W)+face(xl,9,.8,K,W2);
 s+=poly(LF,'none',' stroke="'+K+'" stroke-width="1.5" stroke-linejoin="round"')+poly(RF,'none',' stroke="'+K+'" stroke-width="1.5" stroke-linejoin="round"')+ln(xc,yt-3,xc,yb+2,K,2.2,' stroke-linecap="round"');
 /* ground, paving lines to both vanishing points */
 s+=ln(10,247,290,247,K,.6);s+=ln(8,252,292,252,K,1.4);
 for(i=0;i<7;i++){s+=ln(xc+10+i*22,252,xc+30+i*34,272,K,.4)+ln(xc-10-i*22,252,xc-30-i*34,272,K,.4)}
 s+=ln(10,259,290,259,K,.4)+ln(10,267,290,267,K,.4);
 /* glass cube */
 var cx=196,c1=228,c2=265,ca=176,cb=219;
 function cy(x,y){var v=x<cx?VL:VR;return y+(H-y)*(x-cx)/(v-cx)}
 var CL=[[ca,cy(ca,c1)],[cx,c1],[cx,c2],[ca,cy(ca,c2)]],CRt=[[cx,c1],[cb,cy(cb,c1)],[cb,cy(cb,c2)],[cx,c2]];
 s+=poly(CL,P)+poly(CRt,P)+poly(CL,W,' opacity=".75"')+poly(CRt,W,' opacity=".4"');
 for(i=1;i<3;i++){var u=ca+(cx-ca)*i/3,v2=cx+(cb-cx)*i/3;s+=ln(u,cy(u,c1),u,cy(u,c2),K,.45)+ln(v2,cy(v2,c1),v2,cy(v2,c2),K,.45)}
 for(i=1;i<3;i++){var m=c1+(c2-c1)*i/3;s+=ln(ca,cy(ca,m),cx,m,K,.45)+ln(cx,m,cb,cy(cb,m),K,.45)}
 s+=poly(CL,'none',' stroke="'+K+'" stroke-width="1.2" stroke-linejoin="round"')+poly(CRt,'none',' stroke="'+K+'" stroke-width="1.2" stroke-linejoin="round"');
 /* park trees and fountain */
 function tr(x,y,r){var t=ln(x,y+r*.5,x,y+r+16,K,1.3)+ln(x,y+r+4,x-r*.4,y+r*.5,K,.6)+ln(x,y+r+7,x+r*.4,y+r*.6,K,.6);
  t+=circ(x,y,r,P,' stroke="'+K+'" stroke-width="1"')+circ(x-r*.5,y+r*.3,r*.62,P,' stroke="'+K+'" stroke-width=".8"')+circ(x+r*.55,y+r*.25,r*.58,P,' stroke="'+K+'" stroke-width=".8"');
  t+='<path d="M'+f1(x-r*.5)+','+f1(y-r*.2)+' q'+f1(r*.3)+','+f1(-r*.5)+' '+f1(r*.8)+','+f1(-r*.35)+'" stroke="'+K+'" stroke-width=".5" fill="none"/>';return t}
 s+=tr(30,206,20)+tr(104,214,17)+tr(66,196,25)+tr(132,226,12);
 s+=ell(66,261,34,6.5,P,' stroke="'+K+'" stroke-width="1.1"')+ell(66,260.4,29,4.6,W,' opacity=".7"')+ell(66,260.4,29,4.6,'none',' stroke="'+K+'" stroke-width=".5"');
 s+=ln(66,246,66,260,K,1.4)+ell(66,247,11,2.6,P,' stroke="'+K+'" stroke-width=".8"')+ln(66,238,66,246,K,1)+circ(66,237,2.2,K);
 /* dimension line */
 s+=ln(268,yt,268,yb+2,K,.5)+ln(264,yt+3,272,yt-3,K,.9)+ln(264,yb+5,272,yb-1,K,.9);
 s+=ln(xc+4,yt,274,yt,K,.4,' stroke-dasharray="2 2"');
 s+='<text transform="translate(273 60) rotate(90)" font-size="7.5" font-weight="700" letter-spacing="1.6" fill="'+K+'">705 FT \u00b7 50 FLOORS</text>';
 return s}

/* ---------- 3. WPA woodcut ---------- */
function woodArt(){var D='#182235',O='#d8612c',T='#2c7b79',P='#f1e3c3',s='',i,
 VX=150,VY=-440,B=268;
 function pt(bx,h){return [bx+(VX-bx)*h,B+(VY-B)*h]}
 /* sun and rays behind everything */
 var sx=60,sy=196;
 for(i=0;i<9;i++){var a0=(-172+i*21)*Math.PI/180,a1=a0+9.5*Math.PI/180;s+=poly([[sx,sy],[sx+420*Math.cos(a0),sy+420*Math.sin(a0)],[sx+420*Math.cos(a1),sy+420*Math.sin(a1)]],O)}
 s+=circ(sx,sy,58,T)+circ(sx,sy,50,O);
 /* clouds */
 function cloud(x,y,k){return '<path d="M'+x+','+y+' h'+70*k+' a'+9*k+','+9*k+' 0 0 0 '+(-8*k)+','+(-12*k)+' a'+13*k+','+13*k+' 0 0 0 '+(-22*k)+','+(-8*k)+' a'+12*k+','+12*k+' 0 0 0 '+(-22*k)+','+(4*k)+' a'+9*k+','+9*k+' 0 0 0 '+(-18*k)+','+(16*k)+'Z" fill="'+P+'"/>'+R(x+6*k,y,70*k,3.2*k,D)}
 s+=cloud(214,74,.95)+cloud(22,56,.7)+cloud(236,112,.55);
 /* neighbours */
 s+=R(232,128,60,140,D)+grid(240,138,5,9,4,7,5.5,6,O)+R(14,172,58,96,D)+grid(21,180,5,2,4,6,6,6,O);
 /* tower, seen from the pavement: every vertical leans to one point high overhead */
 var xc=142,xl=74,xr=246,hc=.36,hl=.318,hr=.3;
 function hh(x){var t=x<xc?(xc-x)/(xc-xl):(x-xc)/(xr-xc);return hc+((x<xc?hl:hr)-hc)*t}
 s+=poly([pt(xl,0),pt(xc,0),pt(xc,hc),pt(xl,hl)],D)+poly([pt(xc,0),pt(xr,0),pt(xr,hr),pt(xc,hc)],D);
 var n=11,T2=n*1.5+(n-1),a,b;
 for(i=0;i<n;i++){a=xc+(xr-xc)*sp((i*2.5)/T2,.74);b=xc+(xr-xc)*sp((i*2.5+1.5)/T2,.74);
  s+=poly([pt(a,.045),pt(b,.045),pt(b,hh(b)-.004),pt(a,hh(a)-.004)],P)+poly([pt(a+.9,0),pt(b-.9,0),pt(b-.9,.036),pt(a+.9,.036)],P)}
 n=8;T2=n*.7+(n-1)*1.5;
 for(i=0;i<n;i++){a=xc-(xc-xl)*sp((i*2.2+1.2)/(T2+1.2),.8);b=xc-(xc-xl)*sp((i*2.2+1.9)/(T2+1.2),.8);
  s+=poly([pt(a,.045),pt(b,.045),pt(b,hh(b)-.006),pt(a,hh(a)-.006)],O)}
 /* plaza and long shadow */
 s+=R(0,250,300,26,P)+R(0,247,300,4,D)+poly('150,251 300,262 300,251',D)+ln(150,262,300,272,D,1.6)+ln(96,258,300,280,D,1.6);
 /* glass cube */
 s+=poly('236,266 262,266 282,258 258,258',D);
 s+=poly('200,226 236,226 236,266 200,266',P)+poly('236,226 250,220 250,258 236,266',T)+poly('200,226 214,220 250,220 236,226',D);
 s+=poly('200,226 236,226 236,266 200,266','none',' stroke="'+D+'" stroke-width="2.6" stroke-linejoin="miter"')+ln(218,226,218,266,D,1.4)+ln(200,246,236,246,D,1.4)+poly('203,244 216,229 216,236 203,251',O)+ln(236,266,250,258,D,2)+ln(250,220,250,258,D,2);
 /* park: black trees with cut highlights, fountain */
 function tree(x,y,r){return R(x-3,y,6,r+40,D)+circ(x,y,r,D)+'<path d="M'+f1(x-r*.72)+','+f1(y-r*.1)+' a'+f1(r*.75)+','+f1(r*.75)+' 0 0 1 '+f1(r*.9)+','+f1(-r*.62)+' a'+f1(r*.95)+','+f1(r*.95)+' 0 0 0 '+f1(-r*.9)+','+f1(r*.62)+'Z" fill="'+T+'"/>'}
 s+=tree(26,196,26)+tree(104,214,22)+tree(64,222,30);
 s+=ell(70,261,40,8,D)+ell(70,259.5,34,5.2,T)+R(67,240,6,20,D)+ell(70,242,14,3.6,D)+R(68.4,231,3.2,10,D)+circ(70,230,3.6,D)+ln(46,259.5,94,259.5,P,1.2);
 return s}

window.KLALT=window.KLALT||{};
window.KLALT.bal=[
 {id:'print',name:'Screen print',note:'Flat cut-paper shapes: the pinstriped marble tower over the plaza cube and the park edge.',
  d:{verb:'Stroll up to',lines:['Balyasny'],bg:'#f2b5a7',blk:'#2f6b4f',ink:CR,acc:'#f3c95a',art:printArt}},
 {id:'ink',name:'Architect\u2019s ink',note:'Two-point perspective in pen on buff paper, with one blue-grey wash for glass and sky.',
  d:{verb:'Stroll up to',lines:['Balyasny'],bg:'#ece2cc',blk:'#22303f',ink:'#ece2cc',acc:'#8fb6c6',art:inkArt}},
 {id:'woodcut',name:'WPA woodcut',note:'Seen from the pavement: the tower leaning into a rayed sky, in ink blue, orange and teal.',
  d:{verb:'Stroll up to',lines:['Balyasny'],bg:'#2c7b79',blk:'#182235',ink:'#f1e3c3',acc:'#d8612c',art:woodArt}}
];
})();
