/* Alternative poster art for the Princeton stop: Nassau Hall in three styles. Used by the comparison page; same descriptor shape as ART in poster.js. */
(function(){
window.KLALT=window.KLALT||{};
function n(v){return Math.round(v*10)/10}
function R(x,y,w,h,f,e){return '<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" fill="'+f+'"'+(e||'')+'/>'}
function PG(p,f,e){return '<polygon points="'+p.map(function(q){return n(q[0])+','+n(q[1])}).join(' ')+'" fill="'+f+'"'+(e||'')+'/>'}
function CI(x,y,r,f,e){return '<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+n(r)+'" fill="'+f+'"'+(e||'')+'/>'}
function PA(d,f,e){return '<path d="'+d+'" fill="'+f+'"'+(e||'')+'/>'}
function LN(d,c,w,e){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(e||'')+'/>'}
function rnd(s){return function(){s=(s*9301+49297)%233280;return s/233280}}
/* arch-topped opening in screen units: x0..x1, bottom yb, springing ys */
function arch(x0,x1,yb,ys){var r=(x1-x0)/2;return 'M'+n(x0)+','+n(yb)+'V'+n(ys)+'A'+n(r)+','+n(r)+' 0 0 1 '+n(x1)+','+n(ys)+'V'+n(yb)+'Z'}
/* a bare, branching tree made of strokes */
function tree(x,y,a,l,w,dep,seed,col,e){var r=rnd(seed),lv=[];
 (function br(x,y,a,l,d){var x2=x+Math.sin(a)*l,y2=y-Math.cos(a)*l;lv[d]=(lv[d]||'')+'M'+n(x)+','+n(y)+'L'+n(x2)+','+n(y2);
  if(d<dep){var m=d==0?3:2;for(var i=0;i<m;i++)br(x2,y2,a+(i-(m-1)/2)*.66+(r()-.5)*.5,l*(d==0?.42:.66+r()*.16),d+1)}})(x,y,a,l,0);
 return lv.map(function(d,i){return LN(d,col,n(w*Math.pow(.56,i)),' stroke-linecap="round"'+(e||''))}).join('')}
/* the 25 bays of the front, in feet from the centre line; the middle three belong to the entrance pavilion */
var PITCH=7.04,SILL=[9,20,31],WH=7.4,WW=3.2;
function bays(fn){for(var i=0;i<25;i++)if(i!=12)fn((i-12)*PITCH,i)}
var U=0;
var IVY=[[-66,-52,30],[-36,-24,38],[-20,-14,22],[15,22,26],[36,52,36],[68,76,24]];

/* ---------- 1. screen print: flat frontal view, the wings running off the sheet ---------- */
function printArt(){var k=1.9,cx=150,gy=228,O='#f3e6c8',S='#d6a565',S2='#b5803f',K='#1d1a17',G='#3d6b46',G2='#2c5236',SL='#4b5258',DM='#3f8f7c',s='';
 function X(a){return cx+a*k}function Y(h){return gy-h*k}
 function B(a0,h0,a1,h1,f){return R(X(a0),Y(h1),(a1-a0)*k,(h1-h0)*k,f)}
 s+=CI(62,104,60,O);
 /* chimneys, roof */
 [-58,-30,30,58].forEach(function(a){s+=B(a-2.2,48,a+2.2,60,S2)+B(a-2.8,59,a+2.8,61,K)});
 s+=PG([[X(-91),Y(42)],[X(91),Y(42)],[X(80),Y(53)],[X(-80),Y(53)]],SL);
 /* cupola */
 s+=B(-8.5,50,8.5,66,O)+B(3,50,8.5,66,'#dcc99c')+B(-9.5,65.5,9.5,67.5,S2)+CI(X(0),Y(59),5.4,K)+CI(X(0),Y(59),3.6,O);
 s+=B(-6.5,67.5,6.5,73,O)+B(-6,73,6,89,O)+B(2.6,67.5,6.5,89,'#dcc99c');
 s+=PA(arch(X(-1.9),X(1.9),Y(74.5),Y(84)),K)+PA(arch(X(-5),X(-3.2),Y(74.5),Y(83)),K)+PA(arch(X(3.2),X(5),Y(74.5),Y(83)),K);
 s+=B(-7.2,88.5,7.2,90.5,S2);
 s+=PA('M'+n(X(-6.2))+','+n(Y(90.5))+'C'+n(X(-6.6))+','+n(Y(99))+' '+n(X(-2.5))+','+n(Y(101))+' '+n(X(0))+','+n(Y(102))+'C'+n(X(2.5))+','+n(Y(101))+' '+n(X(6.6))+','+n(Y(99))+' '+n(X(6.2))+','+n(Y(90.5))+'Z',DM);
 s+=B(-1.3,101.5,1.3,105.5,O)+PG([[X(-1.9),Y(105.5)],[X(1.9),Y(105.5)],[X(0),Y(108.5)]],DM)+B(-.35,108,.35,113,K);
 /* walls */
 s+=B(-90,0,90,42,S)+B(-90,0,90,5,S2)+B(-90,40.6,90,42.6,S2);
 s+=B(-11.2,0,11.2,42,'#e2b676')+B(-11.2,0,11.2,5,S2);
 s+=PG([[X(-12.6),Y(42.3)],[X(12.6),Y(42.3)],[X(0),Y(52)]],S2)+PG([[X(-9.4),Y(43.3)],[X(9.4),Y(43.3)],[X(0),Y(50.4)]],'#e2b676')+CI(X(0),Y(45.8),2.6,K);
 /* ivy, then windows over it */
 var r=rnd(7);[G2,G].forEach(function(c,j){IVY.forEach(function(v){var p=[[X(v[0]+j),Y(2)]];for(var a=v[0]+j;a<=v[1]-j;a+=2.2)p.push([X(a),Y((v[2]-j*5)*(.55+r()*.45))]);p.push([X(v[1]-j),Y(2)]);s+=PG(p,c,' stroke="'+c+'" stroke-width="5" stroke-linejoin="round"')})});
 var id='klpp'+(++U),tw=PITCH*k,b='';
 s+='<pattern id="'+id+'" patternUnits="userSpaceOnUse" x="'+n(X(-12.5*PITCH))+'" y="'+n(Y(40.5))+'" width="'+tw+'" height="'+11*k+'">'+R((PITCH-WW)/2*k,2.1*k,WW*k,WH*k,K)+LN('M'+n(tw/2)+','+n(2.1*k)+'v'+n(WH*k)+'M'+n((PITCH-WW)/2*k)+','+n((2.1+WH/2)*k)+'h'+n(WW*k),'#8a7a5c','.9')+'</pattern>';
 s+=R(X(-12.5*PITCH),Y(40.5),12*tw,33*k,'url(#'+id+')')+R(X(.5*PITCH),Y(40.5),12*tw,33*k,'url(#'+id+')');
 bays(function(a,i){if(i!=11&&i!=13)b+='M'+n(X(a-1.6))+','+n(Y(1.4))+'h'+n(3.2*k)+'v'+n(-2.2*k)+'h'+n(-3.2*k)+'z'});s+=PA(b,K);
 /* centre: tall arched window, door, steps, tigers */
 s+=PA(arch(X(-2.9),X(2.9),Y(20),Y(32)),O)+PA(arch(X(-2),X(2),Y(21),Y(32)),K)+B(-4,18.6,4,20,O);
 s+=PA(arch(X(-4.4),X(4.4),Y(3),Y(11.5)),O)+PA(arch(X(-3),X(3),Y(3),Y(11.5)),'#2f6f76')+LN('M'+n(X(0))+','+n(Y(3))+'V'+n(Y(11.5)),K,'1');
 s+=PG([[X(-5.5),Y(3)],[X(5.5),Y(3)],[X(7),Y(0)],[X(-7),Y(0)]],O)+LN('M'+n(X(-6))+','+n(Y(2))+'H'+n(X(6))+'M'+n(X(-6.5))+','+n(Y(1))+'H'+n(X(6.5)),S2,'.8');
 [-1,1].forEach(function(d){var a=d*9.6;s+=B(a-2.6,0,a+2.6,3.2,O)+'<ellipse cx="'+n(X(a))+'" cy="'+n(Y(4.3))+'" rx="4.4" ry="2.2" fill="'+G2+'"/>'+CI(X(a-d*1.7),Y(5.6),2.1,G2)});
 /* flag on the roof */
 s+=LN('M'+n(X(0))+','+n(Y(52))+'V'+n(Y(77)),K,'1.3')+PG([[X(0),Y(77)],[X(-9),Y(76)],[X(-9),Y(70.6)],[X(0),Y(71.4)]],'#c8452c')+PG([[X(0),Y(77)],[X(-4),Y(76.6)],[X(-4),Y(73.8)],[X(0),Y(74.2)]],'#1b2a41');
 /* lawn and path */
 s+=R(0,gy,300,272-gy,G)+R(0,gy,300,3,G2)+PG([[X(-7),gy],[X(7),gy],[196,272],[104,272]],O)+LN('M150,'+gy+'V272M'+n(X(-5))+','+(gy+14)+'H'+n(X(5))+'M127,'+(gy+30)+'H173','#d9c79b','.9');
 s+=PG([[20,gy+6],[92,gy+13],[20,gy+15]],G2)+PG([[282,gy+6],[214,gy+12],[282,gy+15]],G2);
 /* bare trees in front */
 s+=tree(24,gy+8,.03,116,9,4,11,K)+tree(279,gy+8,-.05,124,8,4,5,K)+PG([[14,gy+13],[21,gy-8],[28,gy-8],[36,gy+13]],K)+PG([[270,gy+13],[276,gy-8],[282,gy-8],[289,gy+13]],K);
 return s}

/* ---------- 2. architect's ink: measured front elevation, one wash ---------- */
function inkArt(){var k=1.5,cx=150,gy=212,I='#2a2420',P='#f1e8d4',W='#eaa55a',s='',a1='',a2='',a3='';
 function X(a){return n(cx+a*k)}function Y(h){return n(gy-h*k)}
 function bx(a0,h0,a1,h1){return 'M'+X(a0)+','+Y(h0)+'H'+X(a1)+'V'+Y(h1)+'H'+X(a0)+'Z'}
 /* construction lines, then the wash (a little out of register, as a brush would leave it) */
 s+=LN('M150,22V262','#b9a98a','.5',' stroke-dasharray="9 2.5 1.5 2.5"')+LN('M14,'+Y(42)+'H286M14,'+Y(53)+'H286M14,'+Y(108)+'H286','#cdbfa2','.4');
 s+=tree(12,gy,.05,84,1.6,3,3,'#8d8170')+tree(289,gy,-.04,100,1.6,3,9,'#8d8170');
 s+=R(X(-88)+1.5,Y(42)+1.5,176*k,42*k,W)+PA('M'+X(-6)+','+Y(90.5)+'C'+X(-6.6)+','+Y(99)+' '+X(-2.5)+','+Y(101)+' '+X(0)+','+Y(102)+'C'+X(2.5)+','+Y(101)+' '+X(6.6)+','+Y(99)+' '+X(6)+','+Y(90.5)+'Z',W,' transform="translate(1 1)"');
 /* roof and chimneys */
 a2+='M'+X(-90)+','+Y(42.8)+'L'+X(-79)+','+Y(53)+'H'+X(79)+'L'+X(90)+','+Y(42.8);
 for(var h=44.5;h<53;h+=1.7){var e=90-(h-42.8)*1.08;a3+='M'+X(-e)+','+Y(h)+'H'+X(-12.5+(h-42.8)*1.3)+'M'+X(12.5-(h-42.8)*1.3)+','+Y(h)+'H'+X(e)}
 [-58,-30,30,58].forEach(function(a){s+=PA(bx(a-2.2,49,a+2.2,60)+bx(a-2.8,60,a+2.8,61.2),P,' stroke="'+I+'" stroke-width=".7"')});
 /* cupola */
 s+=PA(bx(-8.5,53,8.5,66)+bx(-9.5,66,9.5,67.5)+bx(-6.5,67.5,6.5,73)+bx(-6,73,6,89)+bx(-7.2,89,7.2,90.5),P,' stroke="'+I+'" stroke-width=".8"');
 s+=PA('M'+X(-6)+','+Y(90.5)+'C'+X(-6.6)+','+Y(99)+' '+X(-2.5)+','+Y(101)+' '+X(0)+','+Y(102)+'C'+X(2.5)+','+Y(101)+' '+X(6.6)+','+Y(99)+' '+X(6)+','+Y(90.5),'none',' stroke="'+I+'" stroke-width=".9"');
 a3+='M'+X(-3)+','+Y(91)+'Q'+X(-3.4)+','+Y(98)+' '+X(-.6)+','+Y(101.6)+'M'+X(3)+','+Y(91)+'Q'+X(3.4)+','+Y(98)+' '+X(.6)+','+Y(101.6)+'M'+X(0)+','+Y(91)+'V'+Y(101.8);
 s+=PA(bx(-1.2,102,1.2,105.5),P,' stroke="'+I+'" stroke-width=".6"')+CI(X(0),Y(106.8),1.7,P,' stroke="'+I+'" stroke-width=".6"')+LN('M'+X(0)+','+Y(108)+'V'+Y(113),I,'.7');
 s+=CI(X(0),Y(59.5),4.6,P,' stroke="'+I+'" stroke-width=".7"')+CI(X(0),Y(59.5),3.3,'none',' stroke="'+I+'" stroke-width=".3"')+LN('M'+X(0)+','+Y(59.5)+'V'+Y(61.6)+'M'+X(0)+','+Y(59.5)+'h2',I,'.5');
 s+=PA(arch(X(-1.9),X(1.9),Y(74.5),Y(84))+arch(X(-5),X(-3.2),Y(74.5),Y(83))+arch(X(3.2),X(5),Y(74.5),Y(83)),I);
 a3+='M'+X(-6)+','+Y(74.5)+'H'+X(6)+'M'+X(-6)+','+Y(87)+'H'+X(6)+'M'+X(-6.5)+','+Y(71.6)+'H'+X(6.5)+'M'+X(-8.5)+','+Y(64.6)+'H'+X(8.5);
 /* walls, belt courses, cornice, pavilion and pediment */
 a1+=bx(-88,0,88,42);
 a2+='M'+X(-90)+','+Y(42.8)+'H'+X(90)+'M'+X(-11)+','+Y(0)+'V'+Y(42)+'M'+X(11)+','+Y(0)+'V'+Y(42)+'M'+X(-12.6)+','+Y(42.8)+'L'+X(0)+','+Y(52.2)+'L'+X(12.6)+','+Y(42.8)+'M'+X(-9.6)+','+Y(43.8)+'L'+X(0)+','+Y(50.6)+'L'+X(9.6)+','+Y(43.8)+'Z';
 a3+='M'+X(-88)+','+Y(5.4)+'H'+X(88)+'M'+X(-88)+','+Y(17.6)+'H'+X(88)+'M'+X(-88)+','+Y(28.6)+'H'+X(88)+'M'+X(-88)+','+Y(40.6)+'H'+X(88);
 s+=CI(X(0),Y(46.2),2.1,P,' stroke="'+I+'" stroke-width=".6"');
 /* ivy as loose scribble */
 var r=rnd(4),iv='';IVY.forEach(function(v){for(var a=v[0];a<=v[1];a+=2.6)for(var h=1.5;h<v[2]*(.5+r()*.5);h+=4.6){var x=X(a+r()*1.6),y=Y(h+r()*1.6);iv+='M'+x+','+y+'l'+n(1+r())+',-2.4l'+n(.6+r())+',2l1.4,-1.6'}});
 s+=LN(iv,'#35523b','.6',' stroke-linejoin="round"');
 /* windows: twelve-over-twelve sashes drawn as a frame and a cross */
 var id='klpi'+(++U),tw=PITCH*k,wx=n((PITCH-WW)/2*k),b='';
 s+='<pattern id="'+id+'" patternUnits="userSpaceOnUse" x="'+X(-12.5*PITCH)+'" y="'+Y(40.5)+'" width="'+tw+'" height="'+11*k+'">'+R(wx,2.1*k,WW*k,WH*k,P,' stroke="'+I+'" stroke-width=".6"')+LN('M'+n(tw/2)+','+n(2.1*k)+'v'+n(WH*k)+'M'+wx+','+n((2.1+WH/2)*k)+'h'+n(WW*k),I,'.25')+LN('M'+n(wx-1.2)+','+n(10.2*k)+'h'+n(WW*k+2.4),I,'.35')+'</pattern>';
 s+=R(X(-12.5*PITCH),Y(40.5),12*tw,33*k,'url(#'+id+')')+R(X(.5*PITCH),Y(40.5),12*tw,33*k,'url(#'+id+')');
 bays(function(a,i){if(i!=11&&i!=13)b+=bx(a-1.6,1.4,a+1.6,3.6)});s+=PA(b,I);
 /* centre bay */
 s+=PA(arch(X(-2.2),X(2.2),Y(21),Y(32)),P,' stroke="'+I+'" stroke-width=".6"')+LN('M'+X(0)+','+Y(21)+'V'+Y(34)+'M'+X(-2.2)+','+Y(26.5)+'h'+n(4.4*k)+'M'+X(-2.2)+','+Y(32)+'h'+n(4.4*k),I,'.25')+PA(bx(-4,19.2,4,20.4),P,' stroke="'+I+'" stroke-width=".5"');
 s+=PA(arch(X(-4.3),X(4.3),Y(3),Y(11.5)),P,' stroke="'+I+'" stroke-width=".6"')+PA(arch(X(-3),X(3),Y(3),Y(11.5)),W,' stroke="'+I+'" stroke-width=".6"')+LN('M'+X(0)+','+Y(3)+'V'+Y(11.5)+'M'+X(-3)+','+Y(11.5)+'h'+n(6*k),I,'.35');
 s+=PA('M'+X(-5.5)+','+Y(3)+'H'+X(5.5)+'L'+X(7.2)+','+Y(0)+'H'+X(-7.2)+'Z',P,' stroke="'+I+'" stroke-width=".5"');a3+='M'+X(-6)+','+Y(2)+'H'+X(6)+'M'+X(-6.6)+','+Y(1)+'H'+X(6.6);
 [-1,1].forEach(function(d){var a=d*10;s+=PA(bx(a-2.7,0,a+2.7,3.2),P,' stroke="'+I+'" stroke-width=".5"')+PA('M'+X(a+d*3)+','+Y(3.3)+'q'+n(-d*1)+',-4 '+n(-d*4.6)+',-3.2 q'+n(-d*1)+',-2.6 '+n(-d*2.8)+',-.6 q'+n(-d*.6)+',1.6 '+n(d*.6)+',3.8Z',I)});
 /* flagpole and flag in outline */
 s+=LN('M'+X(0)+','+Y(52.2)+'V'+Y(79),I,'.7')+PA('M'+X(0)+','+Y(79)+'q-4,-1.6 -7,0 t-6.5,.4 v7 q-3.5,1.2 -6.5,-.4 t-7,0Z',P,' stroke="'+I+'" stroke-width=".5"')+LN('M'+X(0)+','+Y(76.4)+'q-4,-1.6 -7,0 t-6.5,.4',I,'.25');
 s+=LN(a3,I,'.3')+LN(a2,I,'.9',' stroke-linejoin="round"')+LN(a1,I,'1.5');
 /* ground line, hatching, the path and a dimension string */
 s+=LN('M10,'+gy+'H290',I,'1.6');var g='';for(var x=14;x<288;x+=7)if(x<138||x>160)g+='M'+x+','+(gy+1)+'l-4,5';s+=LN(g,I,'.35');
 s+=LN('M'+X(-7.2)+','+gy+'L112,262M'+X(7.2)+','+gy+'L188,262',I,'.6')+LN('M'+X(-5)+','+(gy+12)+'H'+X(5)+'M129,'+(gy+28)+'H171M120,'+(gy+44)+'H180','#8d8170','.35');
 s+=LN('M'+X(-88)+','+(gy+18)+'H'+X(-12)+'M'+X(12)+','+(gy+18)+'H'+X(88)+'M'+X(-88)+','+(gy+14)+'v8M'+X(88)+','+(gy+14)+'v8M'+X(-11)+','+(gy+14)+'v8M'+X(11)+','+(gy+14)+'v8',I,'.4');
 s+='<text x="22" y="31" font-size="8.5" font-weight="800" letter-spacing="2.2" fill="'+I+'">NASSAU HALL</text><text x="22" y="40.5" font-size="5.6" font-weight="700" letter-spacing="1.8" fill="#6f6456">FRONT ELEVATION</text>';
 return s}

/* ---------- 3. WPA woodcut: low three-quarter view, worked out in true perspective ---------- */
function woodArt(){var P='#f1e2bf',O='#e2761b',K='#1b1a17',T='#2f6f66',s='';
 var cam=[50,3,-72],th=-.62,sn=Math.sin(th),cs=Math.cos(th),f=182,hy=238,ox=-2;
 /* world: x along the front (ft from centre), y up, z back into the building; the front wall is z=0 */
 function pr(x,y,z){var dx=x-cam[0],dz=z-cam[2],xc=dx*cs-dz*sn,zc=Math.max(6,dx*sn+dz*cs);return [150+ox+f*xc/zc,hy-f*(y-cam[1])/zc]}
 function F(x0,x1,h0,h1,z,c,e){return PG([pr(x0,h0,z),pr(x1,h0,z),pr(x1,h1,z),pr(x0,h1,z)],c,e)}/* a panel facing front */
 function FP(x0,x1,h0,h1,z){return 'M'+[pr(x0,h0,z),pr(x1,h0,z),pr(x1,h1,z),pr(x0,h1,z)].map(function(q){return n(q[0])+','+n(q[1])}).join('L')+'Z'}
 function S(x,z0,z1,h0,h1,c){return PG([pr(x,h0,z0),pr(x,h0,z1),pr(x,h1,z1),pr(x,h1,z0)],c)}/* a panel facing right */
 function box(x0,x1,z0,z1,h0,h1,c){return F(x0,x1,h0,h1,z0,c||P)+S(x1,z0,z1,h0,h1,K)}
 function farch(x0,x1,h0,hs,z,c){var p=[pr(x0,h0,z),pr(x0,hs,z)],r=(x1-x0)/2;for(var i=1;i<6;i++){var a=Math.PI*i/6;p.push(pr(x0+r-r*Math.cos(a),hs+r*Math.sin(a),z))}p.push(pr(x1,hs,z),pr(x1,h0,z));return PG(p,c)}
 /* sky: rays fanning out from behind the cupola */
 var c0=pr(0,78,17);for(var i=0;i<14;i++){var a=-Math.PI+.05+i*Math.PI/13.5,b=a+Math.PI/27;if(i%1==0)s+=PG([c0,[c0[0]+420*Math.cos(a),c0[1]+420*Math.sin(a)],[c0[0]+420*Math.cos(b),c0[1]+420*Math.sin(b)]],P)}
 s+=CI(c0[0],c0[1],56,O);
 /* chimneys behind the eaves, then the cupola */
 [-58,-30,30,58].forEach(function(x){s+=box(x-2.4,x+2.4,24,29,44,66,O)+box(x-3,x+3,23.5,29.5,66,68,K)});
 /* the cupola is nudged forward and up a little so more of it clears the pediment */
 function pc(x,y,z){return pr(x,y+4,z-10)}function bc(a,b,c,d,e,g,h){return box(a,b,c-10,d-10,e+4,g+4,h)}function fc(a,b,c,d,z,h){return farch(a,b,c+4,d+4,z-10,h)}function Sc(x,a,b,c,d,h){return S(x,a-10,b-10,c+4,d+4,h)}
 s+=bc(-8.5,8.5,18.5,35.5,48,66)+bc(-9.6,9.6,17.4,36.6,66,68,K)+bc(-6.5,6.5,20.5,33.5,68,73.5)+bc(-6,6,21,33,73.5,89.5);
 var ck=pc(0,60.5,18.5);s+=CI(ck[0],ck[1],5.2,K)+CI(ck[0],ck[1],3.3,P);
 s+=fc(-1.9,1.9,75,84.5,21,K)+fc(-5,-3.3,75,83.5,21,K)+fc(3.3,5,75,83.5,21,K)+Sc(6,23.5,30.5,75,86,T);
 s+=bc(-7.3,7.3,19.7,34.3,89.5,91.5,K);
 var dA=pc(-6.4,91.5,21),dB=pc(6.4,91.5,33),dT=pc(0,104,27),dM=[(dA[0]+dB[0])/2+2,dA[1]];
 s+=PA('M'+n(dA[0])+','+n(dA[1])+'C'+n(dA[0]-1)+','+n(dT[1]+9)+' '+n(dT[0]-7)+','+n(dT[1]+1)+' '+n(dT[0])+','+n(dT[1])+'C'+n(dT[0]+7)+','+n(dT[1]+1)+' '+n(dB[0]+1)+','+n(dT[1]+9)+' '+n(dB[0])+','+n(dB[1])+'Z',T,' stroke="'+K+'" stroke-width="1.6"');
 s+=PA('M'+n(dT[0])+','+n(dT[1])+'C'+n(dT[0]+7)+','+n(dT[1]+1)+' '+n(dB[0]+1)+','+n(dT[1]+9)+' '+n(dB[0])+','+n(dB[1])+'H'+n(dM[0]+3)+'Q'+n(dM[0]+6)+','+n(dT[1]+10)+' '+n(dT[0])+','+n(dT[1])+'Z',K);
 var l0=pc(0,104,27),l1=pc(0,109,27),l2=pc(0,118,27);s+=R(l0[0]-2.6,l1[1],5.2,l0[1]-l1[1]+1,P,' stroke="'+K+'" stroke-width="1.2"')+CI(l1[0],l1[1]-2.6,3,K)+LN('M'+n(l1[0])+','+n(l1[1])+'V'+n(l2[1]),K,'1.6');
 /* the long front wall, lit, with its black cornice and eaves shadow */
 s+=F(-88,96,0,42,0,O)+F(-89.5,96,41.5,44.5,-1.2,K)+F(-88,96,38.8,41.5,0,K)+F(-88,96,0,4.6,0,K);
 /* ivy (teal) under the windows */
 var r=rnd(12);IVY.concat([[58,70,30]]).forEach(function(v){var p=[pr(v[0]-1,4.6,0)];for(var x=v[0];x<=v[1];x+=1.6)p.push(pr(x,v[2]*(.62+r()*.38),0));p.push(pr(v[1]+1,4.6,0));s+=PG(p,T)});
 var wk='',wp='';bays(function(x,i){if(i==11||i==13)return;SILL.forEach(function(h){wk+=FP(x-WW/2,x+WW/2,h,h+WH,0);if(x>10)wp+=FP(x-WW/2,x+WW/2,h-1,h,0)});wp+=FP(x-1.6,x+1.6,1.3,3.5,0)});s+=PA(wk,K)+PA(wp,P);
 /* entrance pavilion standing forward of the wall, with the shadow it throws to the right */
 s+=F(11.2,17.5,0,41.5,0,K)+S(11.2,-4,0,0,44.5,K);
 s+=F(-11.2,11.2,0,42,-4,O)+F(-11.2,11.2,0,4.6,-4,K)+F(-12.6,12.6,41.5,44.5,-5,K);
 s+=PG([pr(-12.6,44.5,-5),pr(12.6,44.5,-5),pr(0,54,-5)],K)+PG([pr(-8.6,45.6,-5),pr(8.6,45.6,-5),pr(0,51.6,-5)],O);
 var oc=pr(0,47.6,-5);s+=CI(oc[0],oc[1],2.6,K);
 [-PITCH,PITCH].forEach(function(x){SILL.forEach(function(h){s+=F(x-WW/2,x+WW/2,h,h+WH,-4,K)+F(x-WW/2,x+WW/2,h-1,h,-4,P)})});
 s+=farch(-3,3,20,32,-4,P)+farch(-2.1,2.1,21,32,-4,K)+F(-4.2,4.2,18.6,20,-4,P);
 s+=farch(-4.6,4.6,3,11.5,-4,P)+farch(-3.1,3.1,3,11.5,-4,T)+F(-.3,.3,3,14,-4,K);
 /* steps, the two tigers, flag */
 s+=PG([pr(-6,3,-4),pr(6,3,-4),pr(7.5,0,-9),pr(-7.5,0,-9)],P)+PG([pr(6,3,-4),pr(7.5,0,-9),pr(7.5,0,-4)],K);
 [-10.5,10.5].forEach(function(x){var d=x<0?-1:1;s+=box(x-2.6,x+2.6,-12,-6,0,3.4);var a=pr(x-2.4,3.4,-9),b=pr(x+2.4,3.4,-9),t=pr(x-d*1.4,7.6,-9);
  s+=PA('M'+n(a[0])+','+n(a[1])+'L'+n(b[0])+','+n(b[1])+'Q'+n(b[0])+','+n(t[1]+3)+' '+n((a[0]+b[0])/2)+','+n(t[1]+3)+'L'+n(t[0])+','+n(t[1])+'Q'+n(a[0]-1)+','+n(t[1])+' '+n(a[0])+','+n(a[1])+'Z',K)});
 var f0=pr(0,54,-5),f1=pr(0,82,-5),f2=pr(-11,81,-5),f3=pr(-11,74.5,-5),f4=pr(0,75.5,-5);s+=LN('M'+n(f0[0])+','+n(f0[1])+'L'+n(f1[0])+','+n(f1[1]),K,'2')+PG([f1,f2,f3,f4],P,' stroke="'+K+'" stroke-width="1.4"');
 /* lawn, the stone path running at us, and long tree shadows */
 var gl=pr(-88,0,0),gm=pr(0,0,-9),gr=pr(96,0,0);
 s+=PG([[-5,gl[1]],gl,pr(-11.2,0,0),pr(-11.2,0,-4),pr(-7.5,0,-9),pr(7.5,0,-9),pr(11.2,0,-4),pr(11.2,0,0),gr,[305,gr[1]],[305,280],[-5,280]],T);
 var pa=pr(-6.5,0,-9),pb=pr(6.5,0,-9);s+=PG([pa,pb,[212,280],[92,280]],P)+LN('M'+n((pa[0]+pb[0])/2)+','+n(pa[1])+'L152,280',K,'1.1');
 s+=PG([[20,264],[190,gm[1]+11],[20,274]],K)+PG([[305,gm[1]+7],[176,gm[1]+10],[305,gm[1]+13]],K);
 /* black tree hard against the left edge */
 s+=tree(22,286,.04,176,17,3,21,K)+PG([[8,290],[14,150],[30,150],[38,290]],K);
 return s}

window.KLALT.pr=[
 {id:'print',name:'Screen print',note:'Flat orange-and-sandstone shapes; Nassau Hall seen square on, its wings running off the sheet, bare black trees in front.',d:{lines:['Princeton'],bg:'#ea8226',blk:'#1d1a17',ink:'#f3e6c8',acc:'#ea8226',top:0,art:printArt}},
 {id:'ink',name:"Architect's ink",note:'A measured front elevation in fine ink line on cream paper, with one orange wash over the stonework and the dome.',d:{lines:['Princeton'],bg:'#f1e8d4',blk:'#2a2420',ink:'#f1e8d4',acc:'#eaa55a',top:0,art:inkArt}},
 {id:'woodcut',name:'WPA woodcut',note:'Low three-quarter view in orange, teal and black; the cupola against a burst of rays, heavy shadows across the lawn.',d:{lines:['Princeton'],bg:'#2f6f66',blk:'#1b1a17',ink:'#f1e2bf',acc:'#e2761b',top:0,art:woodArt}}
];
})();
