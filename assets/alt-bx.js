/* Alternative poster art for Bronx Science (station id "bx"): the 1959 main building, in three styles.
   Self-contained. Each d works with KL.draw exactly like the descriptors in poster.js. */
(function(){
window.KLALT=window.KLALT||{};
function f1(n){return (Math.round(n*10)/10)+''}
function R(x,y,w,h,f,x2){return '<rect x="'+f1(x)+'" y="'+f1(y)+'" width="'+f1(w)+'" height="'+f1(h)+'" fill="'+f+'"'+(x2||'')+'/>'}
function circ(x,y,r,f,x2){return '<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+f1(r)+'" fill="'+f+'"'+(x2||'')+'/>'}
function poly(p,f,x2){return '<polygon points="'+p.map(function(q){return f1(q[0])+','+f1(q[1])}).join(' ')+'" fill="'+f+'"'+(x2||'')+'/>'}
function ln(a,b,c,d,col,w,x2){return '<line x1="'+f1(a)+'" y1="'+f1(b)+'" x2="'+f1(c)+'" y2="'+f1(d)+'" stroke="'+col+'" stroke-width="'+w+'"'+(x2||'')+'/>'}
function lerp(a,b,t){return a+(b-a)*t}
/* a wall seen in perspective: x0 (top t0, bottom b0) to x1 (t1, b1); a>0 makes the x0 end the near one */
function face(x0,t0,b0,x1,t1,b1,a){a=a||0;var F={
 P:function(u,v){var g=u*(1+a)/(1+a*u),x=lerp(x0,x1,g),t=lerp(t0,t1,g),b=lerp(b0,b1,g);return [x,lerp(t,b,v)]},
 Q:function(u0,v0,u1,v1,f,x2){return poly([F.P(u0,v0),F.P(u1,v0),F.P(u1,v1),F.P(u0,v1)],f,x2)},
 L:function(u0,v0,u1,v1,col,w,x2){var p=F.P(u0,v0),q=F.P(u1,v1);return ln(p[0],p[1],q[0],q[1],col,w,x2)}};return F}
/* many strokes of one weight gathered into a single path */
function pen(){var d='',K={l:function(a,b,c,e){d+='M'+f1(a)+','+f1(b)+'L'+f1(c)+','+f1(e);return K},
 f:function(F,u0,v0,u1,v1){var p=F.P(u0,v0),q=F.P(u1,v1);return K.l(p[0],p[1],q[0],q[1])},
 out:function(col,w,x2){return '<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'"'+(x2||'')+'/>'}};return K}
/* scalloped blob (foliage, cloud) */
function scallop(cx,cy,rx,ry,n,bump,rot){var d='',i,a,p=[];for(i=0;i<n;i++){a=(rot||0)+i/n*Math.PI*2;p.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry])}
 d='M'+f1(p[0][0])+','+f1(p[0][1]);for(i=1;i<=n;i++){var q=p[i%n];d+='A'+bump+','+bump+' 0 0 1 '+f1(q[0])+','+f1(q[1])}return d+'Z'}
/* the lobby mural, invented: abstract figures and blocks inside a w x h box at x,y. c = 4 colours */
function mural(x,y,w,h,c,op){var s='<g opacity="'+op+'">';
 s+=R(x,y,w,h,c[3]);
 s+='<path d="M'+f1(x)+','+f1(y+h)+'V'+f1(y+h*.35)+'A'+f1(w*.42)+','+f1(h*.65)+' 0 0 1 '+f1(x+w*.42)+','+f1(y+h)+'Z" fill="'+c[0]+'"/>';
 s+=poly([[x+w*.34,y+h],[x+w*.56,y+h*.12],[x+w*.78,y+h]],c[1]);
 s+=circ(x+w*.56,y+h*.2,h*.13,c[2]);
 s+=R(x+w*.8,y+h*.1,w*.2,h*.9,c[0])+circ(x+w*.9,y+h*.3,h*.11,c[1]);
 s+=R(x+w*.08,y+h*.08,w*.16,h*.2,c[2])+R(x+w*.62,y+h*.62,w*.14,h*.38,c[2]);
 return s+'</g>'}

/* ---------- 1. Screen print: flat elevation, big sun ---------- */
function print(){var SK='#a8d2d0',SUN='#f7d67c',CR='#f3e6c8',BR='#cf5630',BR2='#a23d22',WN='#2d5d62',GL='#16303a',GN='#2f8f63',DK='#1b2a41',s='';
 s+=R(0,0,300,272,SK)+circ(100,92,72,SUN)+R(176,40,74,10,CR,' rx="5"')+R(198,30,40,10,CR,' rx="5"')+R(18,34,44,9,CR,' rx="4.5"');
 /* left wing: panel bands and ribbon windows */
 var by=240,ty=112,fh=(by-ty)/4,j,i;
 s+=R(0,ty,134,by-ty,CR)+R(0,ty-4,134,4,DK);
 for(j=0;j<4;j++){var wy=ty+j*fh+12;s+=R(0,wy,134,fh-16,WN);for(i=0;i<8;i++)s+=R(13+i*16,wy,2.4,fh-16,CR);s+=R(0,ty+j*fh+5,134,1.2,'#d9c9a3')}
 /* brick block */
 s+=R(134,106,40,by-106,BR)+R(134,102,40,4,DK)+R(134,106,5,by-106,BR2);
 for(j=0;j<3;j++)s+=R(148,126+j*34,20,12,CR)+R(150,128+j*34,16,8,WN)+R(157.4,128+j*34,1.2,8,CR);
 /* glass entrance wall with the mural behind it */
 var gx=174,gw=80,gt=116;
 s+=R(gx,gt,gw,by-gt,GL)+R(gx,gt-4,gw,4,DK);
 s+=mural(gx+6,gt+22,gw-12,66,['#e9a23b','#d8573a','#f3e6c8','#3f86a8'],.8);
 for(i=1;i<8;i++)s+=R(gx+i*10-.7,gt,1.4,by-gt,'#3d6c74');
 for(j=1;j<8;j++)s+=R(gx,gt+j*(by-gt)/8-.7,gw,1.4,'#3d6c74');
 s+=R(gx+16,216,52,by-216,GN)+R(gx+14,213,56,4,CR)+R(gx+34,226,16,by-226,GL);
 /* right brick block */
 s+=R(254,98,46,by-98,BR)+R(254,94,46,4,DK)+R(254,98,5,by-98,BR2);
 for(j=0;j<3;j++)s+=R(263,120+j*36,20,13,CR)+R(265,122+j*36,16,9,WN)+R(272.4,122+j*36,1.2,9,CR);
 /* tree at the right edge */
 s+=R(284,140,4.5,100,DK)+circ(288,114,16,GN)+circ(292,86,20,GN)+circ(275,84,10,GN)+circ(290,140,12,'#237550');
 /* flagpoles, walkway and railing */
 s+=R(44.5,16,3.4,228,DK)+R(88.6,30,3,214,DK)+circ(46.2,15,3.6,DK)+circ(90.1,29,3.2,DK);
 s+=R(0,by,300,32,'#6f8f86')+R(0,252,300,5,CR)+R(0,257,300,15,DK);
 s+=R(0,241,300,2.4,DK);for(i=0;i<25;i++)s+=R(4+i*12.2,241,1.6,11,DK);
 return s}

/* ---------- 2. Architect's ink: two-point perspective line drawing with one wash ---------- */
function ink(){var PA='#ece2cc',IK='#22303c',WA='#de8f6c',s='',i,j,x,rc=' stroke-linecap="round"',T=pen(),N=pen(),H=pen();
 s+=R(0,0,300,272,PA);
 var L=face(-8,70,252,116,112,236,.7),M=face(116,108,236,164,111,236),G=face(164,117,236,244,117,236),Rt=face(244,100,236,308,82,243);
 function box(F,col){return F.Q(0,0,1,1,col,' stroke="'+IK+'" stroke-width="1.8" stroke-linejoin="round"')}
 function win(F,u0,v0,u1,v1){T.f(F,(u0+u1)/2,v0,(u0+u1)/2,v1).f(F,u0,(v0+v1)/2,u1,(v0+v1)/2);return F.Q(u0,v0,u1,v1,PA,' stroke="'+IK+'" stroke-width=".9"')}
 /* left wing: louvred panel bands over ribbon windows */
 for(j=0;j<4;j++){var v0=j/4,vw=v0+.105,v1=v0+.23;
  s+=L.Q(0,vw,1,v1,IK,' opacity=".13"');
  N.f(L,0,vw,1,vw).f(L,0,v1,1,v1);T.f(L,0,v0+.035,1,v0+.035).f(L,0,v0+.07,1,v0+.07).f(L,0,(vw+v1)/2,1,(vw+v1)/2);
  for(i=1;i<14;i++)(i%2?T:N).f(L,i/14,vw,i/14,v1)}
 s+=L.L(0,0,1,0,IK,2)+L.L(0,1,1,1,IK,1.2);T.f(L,0,-.025,1,-.03);
 /* brick blocks in wash, glass wall in a grey tint with the mural showing through */
 s+=box(M,WA)+G.Q(0,0,1,1,IK,' opacity=".16"')+mural(174,140,60,54,[WA,PA,WA,'none'],.9)+box(Rt,WA);
 for(j=1;j<10;j++){H.f(M,0,j/10,1,j/10);H.f(Rt,0,j/10,1,j/10)}
 for(j=0;j<3;j++)s+=win(M,.42,.2+j*.26,.86,.3+j*.26)+win(Rt,.22,.16+j*.25,.74,.25+j*.25);
 for(i=1;i<8;i++){(i%2?T:N).f(G,i/8,0,i/8,1);T.f(G,0,i/8,1,i/8)}
 s+=G.Q(0,0,1,1,'none',' stroke="'+IK+'" stroke-width="1.8"')+ln(244,100,244,236,IK,2.4);
 /* entrance canopy */
 s+=R(192,213,50,23,PA,' stroke="'+IK+'" stroke-width="1.2"')+R(190,210,54,3.5,IK);
 for(i=1;i<10;i++)T.l(192+i*5,214,192+i*5,236);
 s+=R(210,223,14,13,PA,' stroke="'+IK+'" stroke-width=".8"');T.l(217,223,217,236);
 /* dimension line over the glass wall */
 T.l(164,104,244,104).l(164,100,164,108).l(244,96,244,108);N.l(162,106,166,102).l(242,106,246,102);
 /* walkway and railing */
 s+=poly([[-2,256],[302,247],[302,253],[-2,263]],PA,' stroke="'+IK+'" stroke-width="1"');
 s+=ln(-2,244,302,236.5,IK,1.6);T.l(-2,250,302,242).l(-2,268,302,259).l(40,271,150,267).l(180,268,270,264);
 for(i=0;i<34;i++){x=2+i*9;(i%4?T:N).l(x,244-x*.0247,x,256.3-x*.0296)}
 s+=H.out(IK,.3,' opacity=".6"')+T.out(IK,.45)+N.out(IK,.9);
 /* tree: loose scalloped outline */
 s+='<path d="'+scallop(284,112,24,30,11,8,.2)+'" fill="'+PA+'" stroke="'+IK+'" stroke-width="1"/>';
 s+='<path d="'+scallop(292,84,16,18,8,7,.5)+'" fill="'+PA+'" stroke="'+IK+'" stroke-width=".8"/>';
 s+='<path d="M286,246C287,200 284,170 288,140M288,176C294,166 297,160 300,150M286,190C280,180 276,172 272,160" fill="none" stroke="'+IK+'" stroke-width="1.2"'+rc+'/>';
 /* flagpoles */
 s+=R(44.6,12,2.8,238,PA,' stroke="'+IK+'" stroke-width=".8"')+R(91,26,2.4,222,PA,' stroke="'+IK+'" stroke-width=".8"')+circ(46,10,2.4,IK)+circ(92.2,24,2.1,IK);
 return s}

/* ---------- 3. WPA woodcut: low three-quarter view, solid shadows, rays ---------- */
function woodcut(){var PA='#efe2c2',RD='#bf4527',DK='#15232d',TL='#3f8480',s='',i,j,W=pen(),T=pen();
 s+=R(0,0,300,272,PA);
 /* rays from behind the entrance */
 var cx=196,cy=150;for(i=0;i<11;i++){var a0=Math.PI*(1+(i*2)/22),a1=Math.PI*(1+(i*2+1)/22);
  s+=poly([[cx,cy],[cx+Math.cos(a0)*420,cy+Math.sin(a0)*420],[cx+Math.cos(a1)*420,cy+Math.sin(a1)*420]],TL)}
 s+=circ(cx,cy,58,PA);
 s+='<path d="'+scallop(60,34,30,9,9,9,0)+'" fill="'+PA+'"/><path d="'+scallop(150,22,22,7,8,7,0)+'" fill="'+PA+'"/>';
 var L=face(-10,60,256,118,122,240,.8),M=face(118,116,240,162,112,240),G=face(162,122,240,236,116,240),Rt=face(236,100,240,310,52,252,-.3);
 /* left wing: paper panels, dark ribbon windows */
 s+=L.Q(0,0,1,1,PA);
 for(j=0;j<4;j++){var vw=j/4+.11,v1=j/4+.235;s+=L.Q(0,vw,1,v1,DK);for(i=1;i<10;i++)W.f(L,i/10,vw,i/10,v1);
  s+=L.L(0,j/4+.055,1,j/4+.055,DK,.7)}
 s+=W.out(PA,2.6);
 s+=L.Q(0,-.035,1,0,DK)+L.Q(0,.985,1,1,DK);
 /* brick block, its shaded half solid */
 s+=M.Q(0,0,1,1,RD)+M.Q(0,0,.34,1,DK)+M.Q(0,-.035,1,0,DK);
 for(j=0;j<3;j++)s+=M.Q(.5,.2+j*.26,.88,.31+j*.26,PA)+M.Q(.55,.225+j*.26,.83,.285+j*.26,DK);
 /* glass wall */
 s+=G.Q(0,0,1,1,DK);
 s+=mural(170,142,60,56,[RD,PA,TL,'none'],1);
 for(i=1;i<8;i++){T.f(G,i/8,0,i/8,1);T.f(G,0,i/8,1,i/8)}
 s+=T.out(TL,1.3)+G.Q(0,-.04,1,0,DK);
 s+=poly([[186,214],[236,212],[236,240],[186,240]],TL)+poly([[183,210],[238,208],[238,213],[183,215]],PA)+R(204,225,14,15,DK);
 /* right brick block looming, with a slab of shadow */
 s+=Rt.Q(0,0,1,1,RD)+Rt.Q(0,0,.2,1,DK);
 s+=poly([Rt.P(.2,.62),Rt.P(1,.86),Rt.P(1,1),Rt.P(.2,1)],DK);
 for(j=0;j<3;j++)s+=Rt.Q(.36,.13+j*.17,.84,.2+j*.17,PA)+Rt.Q(.4,.145+j*.17,.59,.185+j*.17,DK)+Rt.Q(.62,.145+j*.17,.8,.185+j*.17,DK);
 s+=Rt.Q(0,-.03,1,0,DK);
 /* tree: bold leaf masses */
 s+='<path d="M292,272C293,220 288,190 292,150L297,150C296,190 299,225 300,272Z" fill="'+DK+'"/>';
 s+='<path d="'+scallop(292,178,20,30,9,10,.3)+'" fill="'+DK+'"/><path d="'+scallop(288,166,8,10,6,6,0)+'" fill="'+TL+'"/><path d="'+scallop(284,190,5,6,5,5,.5)+'" fill="'+TL+'"/>';
 /* flagpoles with plain pennants */
 s+=poly([[44,6],[48,6],[49.5,250],[42.5,250]],DK)+poly([[90,30],[93.4,30],[94.6,246],[88.8,246]],DK)+circ(46,5,3.6,DK)+circ(91.7,29,3,DK);
 s+=poly([[48,12],[74,17],[48,30]],RD)+poly([[93.4,36],[113,40],[93.4,50]],RD);
 /* forecourt, walkway and railing */
 s+=poly([[-2,244],[302,236],[302,272],[-2,272]],DK);
 s+=poly([[-2,256],[302,247],[302,253],[-2,263]],PA);
 s+=poly([[-2,240],[302,231.5],[302,234.5],[-2,243.4]],DK);
 for(i=0;i<22;i++){var x=3+i*14;s+=poly([[x,242],[x+2.6,242],[x+2.6,258-x*.03],[x,258-x*.03]],DK)}
 return s}

window.KLALT.bx=[
 {id:'print',name:'Screen print',note:'Flat mid-century elevation: cream ribbon-window wing, brick blocks and the glass entrance wall with its mural under a big sun.',
  d:{lines:['Bronx','Science'],bg:'#a8d2d0',blk:'#1b2a41',ink:'#f3e6c8',acc:'#f7d67c',art:print}},
 {id:'ink',name:"Architect's ink",note:'Two-point perspective in dark ink on buff paper, the brick blocks picked out in one terracotta wash.',
  d:{lines:['Bronx','Science'],bg:'#ece2cc',blk:'#22303c',ink:'#ece2cc',acc:'#de8f6c',art:ink}},
 {id:'woodcut',name:'WPA woodcut',note:'Low three-quarter view with solid shadows and teal sun rays breaking behind the glass entrance.',
  d:{lines:['Bronx','Science'],bg:'#efe2c2',blk:'#15232d',ink:'#efe2c2',acc:'#bf4527',art:woodcut}}
];
})();
