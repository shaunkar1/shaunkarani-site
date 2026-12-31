/* The Karani Line: shared poster art, dialog and helpers. Needs content.js (SITE); station posters also need core.js (WORK). */
/* ---------- poster art: flat colour, generic scenes, drawn in a 300 x 272 box ---------- */
var C='#f3e6c8',N='#1b2a41';
function R(x,y,w,h,f,x2){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(x2||'')+'/>'}
function grid(x,y,c,r,w,h,gx,gy,f){var s='';for(var j=0;j<r;j++)for(var i=0;i<c;i++)s+=R(x+i*(w+gx),y+j*(h+gy),w,h,f);return s}
function circ(x,y,r,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'}
function poly(p,f){return '<polygon points="'+p+'" fill="'+f+'"/>'}
function gull(x,y,s,c){return '<path d="M'+x+','+y+' q'+6*s+','+(-7*s)+' '+12*s+',0 q'+6*s+','+(-7*s)+' '+12*s+',0" fill="none" stroke="'+c+'" stroke-width="2.4" stroke-linecap="round"/>'}
function wave(y,c,w){var d='M-10,'+y;for(var i=0;i<11;i++)d+=' q8,-6 16,0 t16,0';return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(w||3)+'"/>'}
function tree(x,y,r,f,t){return R(x-2.5,y,5,r+26,t)+circ(x,y,r,f)}
var ART={
ffm:{verb:'Ride out to',lines:['Flushing','Food Mart'],bg:'#efb53c',blk:N,ink:C,acc:'#efb53c',art:function(){var T='#1f5d63',T2='#3f8a86',Rd='#c8452c',D='#7a2e2a',s='';
 s+=circ(206,94,62,C);
 s+='<path d="M0,200V152h30v-18h26v30h22v-46h30v28h28v-14h34v40h24v-30h30v20h26v-36h30v26h20V200Z" fill="'+T2+'"/>';
 for(var i=0;i<3;i++){var x=-12+i*106;s+='<rect x="'+x+'" y="126" width="102" height="34" rx="5" fill="'+T+'"/>'+R(x,150,102,4,Rd)+grid(x+8,133,5,1,12,11,6.5,0,C)+R(x+47,131,1.5,29,N)}
 s+=R(0,160,300,9,N)+R(0,181,300,4,N);var z='M0,181';for(i=0;i<20;i++)z+=' l8,-12 l8,12';s+='<path d="'+z+'" fill="none" stroke="'+N+'" stroke-width="2.2"/>';
 [34,124,214].forEach(function(x){s+=R(x,169,9,110,N)+R(x-7,196,23,4,N)});
 s+=R(0,216,72,60,Rd)+R(72,200,62,76,D)+R(134,224,78,52,Rd)+R(212,208,88,68,D);
 s+=grid(14,226,3,2,10,13,8,8,'#efb53c')+grid(82,212,3,3,9,12,8,7,C)+grid(146,234,4,1,9,14,8,0,'#efb53c')+grid(224,220,4,2,9,12,8,8,C);
 [[94,172],[250,180]].forEach(function(p){var x=p[0],y=p[1];s+=poly(x+','+(y+28)+' '+(x+4)+','+(y+12)+' '+(x+22)+','+(y+12)+' '+(x+26)+','+(y+28)+' '+(x+22)+','+(y+28)+' '+(x+13)+','+(y+16)+' '+(x+4)+','+(y+28),N)+R(x+1,y-6,24,20,N)+poly((x-2)+','+(y-6)+' '+(x+13)+','+(y-17)+' '+(x+28)+','+(y-6),N)+R(x+1,y,24,2.5,'#efb53c')});
 s+=gull(40,60,1,N)+gull(76,84,.7,N);return s}},
bx:{verb:'Study at',lines:['Bronx','Science'],bg:'#bfdcd2',blk:'#4d5c2a',ink:C,acc:'#f2b441',art:function(){var O='#e2622b',B='#3b2a20',G='#6b7a3a',G2='#4d5c2a',Wn='#2d5d62',s='';
 s+=circ(62,66,30,O)+R(196,52,62,9,C,' rx="4.5"')+R(214,43,34,9,C,' rx="4.5"');
 s+=R(0,230,300,46,G)+R(26,118,248,114,C)+R(26,112,248,8,B);
 for(var j=0;j<3;j++)s+=grid(36,132+j*30,9,1,20,17,6,0,Wn)+R(26,154+j*30,248,3,'#d9c496');
 s+=R(116,90,68,142,O)+R(116,84,68,8,B);
 s+=poly('126,100 174,100 150,132',C)+poly('126,164 150,132 174,164',B)+poly('126,100 150,132 126,164','#f2b441')+poly('174,100 150,132 174,164',Wn)+circ(150,132,7,C);
 s+=R(134,190,32,42,B)+R(149.2,190,1.6,42,C)+R(134,184,32,3,C);
 s+=R(104,232,92,6,'#d9c496')+R(96,238,108,6,C)+poly('120,244 180,244 206,276 94,276',C);
 s+=R(228,62,3,170,B)+R(231,64,26,15,O)+R(231,69,26,5,C);
 s+=tree(50,196,26,G2,B)+tree(18,214,18,G,B)+tree(262,200,24,G2,B)+tree(288,218,16,G,B);return s}},
dot:{verb:'Downtown to',lines:['NYC DOT'],bg:'#f3dfb8',blk:'#1d4e6e',ink:C,acc:'#f0a23c',art:function(){var Bl='#1d4e6e',L='#5fa8b8',O='#e8742c',F='#b9cfc9',St='#fbf3df',s='';
 s+=circ(238,60,30,O)+gull(34,52,1,N)+gull(70,74,.7,N);
 s+='<path d="M0,190v-60h18v-24h14v40h20v-58h12v58h16V190ZM220,190v-70h16v-30h14v30h14v-18h18v40h18V190Z" fill="'+F+'"/>';
 s+=R(34,150,232,74,St)+R(28,142,244,9,Bl)+grid(46,162,4,1,11,26,9,0,Bl)+grid(46,198,4,1,11,16,9,0,Bl)+grid(202,162,4,1,11,26,9,0,Bl)+grid(202,198,4,1,11,16,9,0,Bl);
 s+=R(128,92,44,26,St)+grid(133,97,5,1,4,21,4,0,Bl)+R(122,88,56,5,Bl)+'<path d="M126,88a24,30 0 0 1 48,0Z" fill="'+O+'"/>'+R(145,44,10,15,St)+R(143,42,14,3,Bl)+R(149.2,22,1.6,20,N)+poly('151,23 166,27 151,31',O);
 s+=poly('102,146 198,146 150,116',Bl)+poly('116,142 184,142 150,121',St)+circ(150,134,4.5,O);
 s+=R(104,146,92,78,St)+R(102,146,96,5,Bl);for(var i=0;i<6;i++)s+=R(110+i*15,154,6,62,Bl)+R(108+i*15,151,10,3,Bl)+R(108+i*15,216,10,3,Bl);
 s+=R(140,186,20,38,N)+'<path d="M140,186a10,10 0 0 1 20,0Z" fill="'+N+'"/>';
 s+=R(92,224,116,5,'#e9d7ad')+R(84,229,132,5,St)+R(76,234,148,5,'#e9d7ad')+R(0,239,300,6,L);
 s+=tree(26,188,24,L,N)+tree(60,206,16,'#3f8a9a',N)+tree(274,186,26,L,N)+tree(240,208,15,'#3f8a9a',N);
 s+=R(0,245,300,31,Bl);for(i=0;i<7;i++)s+=R(120+i*9,248,5,26,C);
 s+='<path d="M0,261h108M192,261h108" stroke="'+C+'" stroke-width="2" stroke-dasharray="12 9"/>';
 s+='<rect x="22" y="249" width="58" height="19" rx="4" fill="'+O+'"/>'+grid(27,252,5,1,7,7,3,0,C)+circ(34,269,4.5,N)+circ(68,269,4.5,N)+circ(34,269,1.8,C)+circ(68,269,1.8,C);
 s+=R(228,200,3,46,N)+circ(229.5,197,5.5,C)+'<circle cx="229.5" cy="197" r="5.5" fill="none" stroke="'+N+'" stroke-width="1.5"/>';return s}},
bal:{verb:'Stroll up to',lines:['Balyasny'],bg:'#f2b5a7',blk:'#2f6b4f',ink:C,acc:'#f3c95a',art:function(){var G='#2f6b4f',G2='#3f8560',Y='#e9b44c',s='';
 s+=circ(70,72,36,C);
 s+=R(128,74,38,170,N)+grid(134,84,3,12,6,7,4,5,C)+R(170,44,34,200,Y)+poly('170,44 187,22 204,44',Y)+R(185.5,10,3,14,N)+grid(176,54,3,14,5,8,4,5,N);
 s+=R(208,98,46,146,N)+grid(214,108,4,10,6,7,4,6,Y)+R(258,124,42,120,Y)+grid(264,134,3,8,6,8,5,5,N);
 s+=R(0,236,300,40,C)+R(0,236,300,3,N);
 s+=tree(100,196,24,G2,N)+tree(22,150,26,G2,N)+tree(62,176,34,G,N)+tree(18,206,30,G,N)+circ(50,214,22,G2);
 s+=R(118,196,3,52,N)+circ(119.5,192,6,C)+'<circle cx="119.5" cy="192" r="6" fill="none" stroke="'+N+'" stroke-width="1.6"/>';
 s+='<path d="M206,214 q-24,-26 -36,26 M206,214 q24,-26 36,26 M206,212 q-10,-30 -18,30 M206,212 q10,-30 18,30" fill="none" stroke="'+C+'" stroke-width="2.4" stroke-linecap="round"/>';
 s+=R(202,208,8,40,N)+'<ellipse cx="206" cy="222" rx="20" ry="5" fill="'+N+'"/><ellipse cx="206" cy="250" rx="50" ry="9" fill="'+N+'"/><ellipse cx="206" cy="248" rx="42" ry="5" fill="#f2b5a7"/>';
 s+=gull(226,56,.8,N)+gull(254,76,.6,N);return s}},
pr:{verb:'Change at the Junction for',lines:['Princeton'],bg:'#ea8226',blk:'#1d1a17',ink:C,acc:'#ea8226',top:1,art:function(){var K='#1d1a17',S='#f0dcae',S2='#d9bf85',G='#3d6b46',G2='#2c5236',s='';
 s+=circ(232,58,30,C);
 s+=R(36,116,228,160,S);for(var x=36;x<264;x+=24)s+=R(x,106,13,12,S);
 s+=R(36,62,56,214,S)+R(36,52,12,12,S)+R(58,52,12,12,S)+R(80,52,12,12,S)+R(36,116,228,3,S2)+R(92,62,3,54,S2);
 s+=R(60,82,7,24,K)+R(60,128,7,24,K)+R(60,176,7,24,K);
 s+='<path d="M106,276V178Q106,126 150,102Q194,126 194,178V276Z" fill="'+K+'"/><path d="M118,276V182Q118,140 150,120Q182,140 182,182V276Z" fill="#f7c873"/>';
 s+=R(148,196,4,30,K)+circ(150,196,13,G)+poly('150,214 176,276 124,276',C);
 [212,238].forEach(function(x){s+='<path d="M'+x+',206v-36q0,-14 9,-20q9,6 9,20v36Z" fill="'+K+'"/>'+R(x+8.2,152,1.6,54,S)+R(x,180,18,1.6,S)});
 s+=R(0,252,300,24,G)+poly('118,252 182,252 214,276 86,276',C);
 s+=tree(14,196,34,G2,K)+circ(40,222,22,G)+tree(288,188,36,G2,K)+circ(262,224,20,G);
 s+=gull(120,44,.8,K)+gull(92,28,.6,K);return s}},
nbc:{verb:'Meet me at',lines:['NBCUniversal'],bg:'#14213d',blk:'#c8362a',ink:C,acc:'#f0c96a',art:function(){var B2='#223a66',B3='#2f4f8c',Y='#f0c96a',Y2='#d9a441',Y3='#b8842f',Rd='#c8362a',s='';
 s+=poly('150,276 10,0 66,0',B2)+poly('150,276 234,0 290,0',B2)+poly('150,276 120,0 150,0','#1b2c52');
 s+=R(14,118,66,158,B3)+grid(22,128,5,10,6,8,5,6,Y)+R(220,100,66,176,B3)+grid(228,110,5,11,6,8,5,6,Y)+R(60,160,34,116,'#1b2c52')+R(206,150,34,126,'#1b2c52');
 s+=R(98,156,104,120,Y3)+R(110,96,80,180,Y2)+R(126,26,48,250,Y)+R(147,6,6,22,Y);
 for(var x=132;x<172;x+=7)s+=R(x,36,2.4,200,'#14213d');for(x=114;x<126;x+=6)s+=R(x,106,2,130,'#14213d')+R(x+62,106,2,130,'#14213d');
 s+=R(0,250,300,26,Rd)+R(0,250,300,3,C);
 for(x=22;x<290;x+=32){s+=R(x,216,2,36,C)+poly((x+2)+',217 '+(x+17)+',220 '+(x+2)+',228',(x/32|0)%2?Y:C)}
 s+='<path d="M40,36l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2Z M258,56l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2Z M84,74l1.5,4 4,1.5 -4,1.5 -1.5,4 -1.5,-4 -4,-1.5 4,-1.5Z M210,30l1.5,4 4,1.5 -4,1.5 -1.5,4 -1.5,-4 -4,-1.5 4,-1.5Z" fill="'+C+'"/>';return s}},
li:{verb:'Next stop',lines:['LinkedIn'],bg:'#e8684a',blk:N,ink:C,acc:'#f6c544',art:function(){var T='#1f7a7a',T2='#17494d',Y='#f6c544',s='';
 s+=circ(150,112,74,C);
 /* tower: stepped Art Deco skyscraper in the manner of the Empire State Building */
 s+=R(149.2,4,1.6,30,T2)+R(147,30,6,12,T2)+R(144.5,40,11,9,T2)+poly('141,66 141,52 144,48 156,48 159,52 159,66',T2)+R(137,64,26,9,T2)+R(133,71,34,9,T2)+R(129,78,42,10,T2)+R(126,86,48,190,T2)+R(119,140,62,136,T2)+R(112,168,76,108,T2)+R(104,196,92,80,T2)+R(94,216,112,60,T2);
 var k;for(k=0;k<7;k++)s+=R(130.2+k*6.1,92,2.6,k>0&&k<6?134:100,C);s+=R(146.6,54,1.6,10,C)+R(151.8,54,1.6,10,C);
 for(k=0;k<2;k++){s+=R(121.5+k*54.5,146,2.4,82,C)+R(114.5+k*68.5,174,2.4,54,C)+R(107+k*84,202,2.4,26,C)+R(98+k*101.5,221,2.4,7,C)+R(102.5+k*92.5,221,2.4,7,C)}
 s+=poly('0,26 78,112 78,276 0,276',T)+poly('300,16 222,106 222,276 300,276',T)+poly('78,136 108,166 108,276 78,276',N)+poly('222,130 192,162 192,276 222,276',N);
 for(var j=0;j<7;j++){s+=poly('10,'+(60+j*26)+' 66,'+(120+j*17)+' 66,'+(128+j*17)+' 10,'+(70+j*26),C)+poly('290,'+(52+j*27)+' 234,'+(114+j*18)+' 234,'+(122+j*18)+' 290,'+(62+j*27),C)}
 s+=R(0,240,300,36,N);
 for(var x=0;x<78;x+=13)s+=poly(x+',226 '+(x+13)+',226 '+(x+13)+',242 '+x+',242',(x/13|0)%2?C:'#e8684a');for(x=222;x<300;x+=13)s+=poly(x+',226 '+(x+13)+',226 '+(x+13)+',242 '+x+',242',(x/13|0)%2?'#e8684a':C);
 s+=R(96,196,3,52,C)+circ(97.5,190,11,C)+'<path d="M97.5,183v7l5,3" fill="none" stroke="'+N+'" stroke-width="2"/>';
 [[30,252],[184,256]].forEach(function(p){var x=p[0],y=p[1];s+='<rect x="'+x+'" y="'+y+'" width="52" height="12" rx="4" fill="'+Y+'"/><rect x="'+(x+13)+'" y="'+(y-8)+'" width="26" height="10" rx="3" fill="'+Y+'"/>'+R(x+17,y-5,8,6,N)+R(x+27,y-5,8,6,N)+grid(x+8,y+4,9,1,2,2,2,0,N)+circ(x+12,y+12,4.5,C)+circ(x+40,y+12,4.5,C)+R(x+22,y-11,8,3,C)});
 s+='<path d="M118,264h20M150,264h20" stroke="'+C+'" stroke-width="2.5"/>';return s}}
};

/* ---------- project posters (the branch line) ---------- */
var PART={
comida:{verb:'Food, close to home',sub:'Community',bg:'#bfe0d6',blk:'#2f6b4f',ink:C,acc:'#f6c544',art:function(){var Rd='#d2452f',G='#2f6b4f',G2='#4d9a6a',O='#e8742c',Y='#e9b44c',s='';
 s+=circ(52,58,26,C)+gull(214,46,.8,N)+gull(244,66,.6,N);
 s+=circ(150,52,24,Rd)+poly('131,66 169,66 150,102',Rd)+circ(150,52,9,C);
 s+=R(46,140,6,112,N)+R(248,140,6,112,N)+R(52,146,196,60,G);
 for(var i=0;i<5;i++)s+=R(66+i*36,150,2,18+(i%2)*8,C)+'<ellipse cx="'+(67+i*36)+'" cy="'+(176+(i%2)*8)+'" rx="9" ry="7" fill="'+(i%2?Y:O)+'"/>';
 for(i=0;i<11;i++){var x=40+i*20,f=i%2?C:Rd;s+=R(x,112,20,30,f)+'<path d="M'+x+',142a10,10 0 0 0 20,0Z" fill="'+f+'"/>'}
 s+=R(36,108,228,6,N);
 [[44,Rd,O],[118,G2,Y],[192,O,Rd]].forEach(function(c,k){var x=c[0];for(var j=0;j<4;j++)s+=circ(x+9+j*15.5,183,9,j%2?c[2]:c[1]);for(j=0;j<3;j++)s+=circ(x+17+j*15.5,172,9,j%2?c[1]:c[2]);
  s+=R(x,186,64,24,Y)+R(x,186,64,3,N)+R(x,197,64,2,'#b8842f')});
 s+=R(30,208,240,44,N)+R(30,208,240,4,C);for(i=0;i<8;i++)s+=poly((38+i*30)+',222 '+(50+i*30)+',222 '+(44+i*30)+',240',i%2?Y:C);
 s+=R(0,250,300,26,G);
 s+='<path d="M8,246h44l-6,26h-32Z" fill="'+Y+'"/>'+circ(20,244,8,Rd)+circ(34,242,8,O)+circ(44,246,7,Rd)+'<path d="M250,246h42l-6,26h-30Z" fill="'+Y+'"/>'+circ(262,243,8,G2)+circ(277,242,9,G2)+circ(270,236,7,C);return s}},
kinvoice:{verb:'Everyone understood',sub:'Winner · Emory Hacks 2026',bg:'#17494d',blk:'#e8684a',ink:N,acc:N,top:1,art:function(){var Co='#e8684a',Y='#f6c544',T='#1f7a7a',s='';
 s+=circ(150,150,118,T)+circ(150,150,84,'#2a8f8a');
 s+='<rect x="24" y="30" width="104" height="64" rx="16" fill="'+C+'"/>'+poly('58,92 84,92 66,116',C)+'<path d="M40,64q7,-20 14,0t14,0 14,0 14,0 14,0" fill="none" stroke="'+Co+'" stroke-width="4.5" stroke-linecap="round"/>';
 s+='<rect x="172" y="30" width="104" height="64" rx="16" fill="'+C+'"/>'+poly('216,92 242,92 234,116',C)+R(190,48,68,5,N,' rx="2.5"')+R(190,60,68,5,N,' rx="2.5"')+R(190,72,44,5,N,' rx="2.5"');
 s+=circ(70,166,28,Co)+'<path d="M20,276Q20,204 70,204Q120,204 120,276Z" fill="'+Co+'"/>'+circ(230,166,28,Y)+'<path d="M180,276Q180,204 230,204Q280,204 280,276Z" fill="'+Y+'"/>';
 [12,26,44,62,44,26,12].forEach(function(h,i){s+=R(128+i*7,176-h/2,4,h,C,' rx="2"')});
 s+='<path d="M136,56h22m-8,-8l8,8l-8,8" fill="none" stroke="'+Y+'" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>';
 s+=R(0,268,300,8,N);return s}},
radar:{verb:'Mind the pothole',sub:'CEE 420 · Princeton',bg:'#f2c14e',blk:N,ink:C,acc:'#f2c14e',art:function(){var T='#1f5d63',T2='#3f8a86',Rd='#d8362a',Rdk='#2b3d5c',s='';
 s+=circ(150,118,50,C)+gull(52,50,.9,N)+gull(88,70,.6,N);
 s+='<path d="M0,128Q50,96 104,122T210,112T300,124V276H0Z" fill="'+T2+'"/><path d="M0,150Q70,122 150,140T300,138V276H0Z" fill="'+T+'"/>';
 s+=poly('150,138 20,276 280,276',Rdk)+poly('150,138 20,276 30,276',C)+poly('150,138 280,276 270,276',C);
 [[150,2,8],[162,3,12],[182,4.5,18],[212,7,26]].forEach(function(d){s+=poly((150-d[1]/2)+','+d[0]+' '+(150+d[1]/2)+','+d[0]+' '+(150+d[1]*.8)+','+(d[0]+d[2])+' '+(150-d[1]*.8)+','+(d[0]+d[2]),C)});
 [[84,36],[118,60],[152,84]].forEach(function(a){s+='<path d="M'+(150-a[1])+','+(268-a[0])+'Q150,'+(268-a[0]-a[1]*.5)+' '+(150+a[1])+','+(268-a[0])+'" fill="none" stroke="#f2c14e" stroke-width="3" stroke-dasharray="7 5"/>'});
 [[112,200,16,6],[186,178,12,4.5],[170,226,20,7]].forEach(function(p){var x=p[0],y=p[1],w=p[2],h=p[3];s+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+N+'"/><path d="M'+(x-w*.6)+','+y+'l'+w*.4+','+(-h*.4)+'l'+w*.3+','+h*.6+'l'+w*.5+','+(-h*.5)+'" fill="none" stroke="'+Rdk+'" stroke-width="1.5"/>';
  var a=w+6,b=h+7,c=6;s+='<path d="M'+(x-a)+','+(y-b+c)+'v'+(-c)+'h'+c+'M'+(x+a-c)+','+(y-b)+'h'+c+'v'+c+'M'+(x+a)+','+(y+b-c)+'v'+c+'h'+(-c)+'M'+(x-a+c)+','+(y+b)+'h'+(-c)+'v'+(-c)+'" fill="none" stroke="'+Rd+'" stroke-width="2.6"/>'});
 s+='<path d="M0,276V252Q150,236 300,252V276Z" fill="'+N+'"/><rect x="134" y="222" width="32" height="54" rx="5" fill="'+N+'"/><rect x="138" y="227" width="24" height="42" rx="2" fill="'+C+'"/>'+poly('150,232 141,262 159,262',Rdk)+R(146,248,6,4,Rd)+circ(150,224.5,1.2,C);return s}},
'tower-club':{verb:'Built for',sub:'Website and member tools',bg:'#a9cdc7',blk:'#1f5d63',ink:C,acc:'#f6dc9a',art:function(){var T='#1f5d63',Rd='#c8452c',Y='#f6c544',s='';
 s+='<circle cx="232" cy="60" r="34" fill="'+C+'"/><path d="M0,236Q80,206 160,228T300,214V272H0Z" fill="'+T+'"/>';
 s+='<rect x="40" y="150" width="220" height="100" fill="'+Rd+'" stroke="'+N+'" stroke-width="5"/><path d="M30,150L150,96L270,150Z" fill="'+N+'"/>';
 s+='<rect x="124" y="56" width="52" height="194" fill="'+Rd+'" stroke="'+N+'" stroke-width="5"/><path d="M118,56h64v-14h-12v8h-14v-8h-12v8h-14v-8h-12z" fill="'+N+'"/><rect x="147" y="18" width="4" height="26" fill="'+N+'"/><path d="M151,18l22,8l-22,8z" fill="'+Y+'"/>';
 s+='<rect x="138" y="78" width="24" height="34" rx="12" fill="'+Y+'" stroke="'+N+'" stroke-width="4"/><path d="M136,250v-44q14,-16 28,0v44z" fill="'+N+'"/>';
 [60,92,188,220].forEach(function(x){s+='<rect x="'+x+'" y="172" width="22" height="34" fill="'+Y+'" stroke="'+N+'" stroke-width="4"/>'});
 return s}},
'new':{verb:'Opening soon',sub:'Track under construction',bg:'#a9cdc7',blk:'#c8452c',ink:C,acc:'#f6dc9a',art:function(){var Y='#e9b44c',Y2='#d39a2f',Rd='#c8452c',s='';
 s+=circ(226,70,30,C)+R(40,50,70,10,C,' rx="5"')+R(58,40,36,10,C,' rx="5"')+gull(150,44,.7,N);
 s+='<path d="M0,150Q80,128 160,146T300,140V276H0Z" fill="'+Y+'"/><path d="M0,236Q150,214 300,236V276H0Z" fill="'+Y2+'"/>';
 s+='<path d="M138,150L128,186M162,150L172,186" fill="none" stroke="'+N+'" stroke-width="2.5" stroke-dasharray="5 5"/>';
 [[150,13,2],[160,16,2],[171,20,2.5]].forEach(function(d){s+='<rect x="'+(150-d[1])+'" y="'+d[0]+'" width="'+d[1]*2+'" height="'+d[2]+'" fill="none" stroke="'+N+'" stroke-width="1" stroke-dasharray="3 3"/>'});
 [[214,36,5],[228,43,6],[244,51,7],[262,60,8]].forEach(function(d){s+=R(150-d[1]-8,d[0],(d[1]+8)*2,d[2],'#7a2e2a')});
 s+='<path d="M123,206L98,276M177,206L202,276" fill="none" stroke="'+N+'" stroke-width="5"/>';
 s+=R(76,170,6,44,N)+R(218,170,6,44,N)+R(62,176,176,24,C);for(var i=0;i<7;i++)s+=poly((64+i*24.5)+',200 '+(76+i*24.5)+',176 '+(89+i*24.5)+',176 '+(77+i*24.5)+',200',Rd);s+='<rect x="62" y="176" width="176" height="24" fill="none" stroke="'+N+'" stroke-width="3"/>';
 s+=R(34,112,5,60,N)+R(14,92,46,26,N)+'<rect x="18" y="96" width="38" height="18" fill="none" stroke="'+C+'" stroke-width="1.5"/>';
 s+=R(246,238,44,7,'#7a2e2a')+R(250,230,44,7,'#7a2e2a')+R(244,222,44,7,'#7a2e2a')+'<path d="M24,262L52,214" stroke="'+N+'" stroke-width="3.5"/>'+poly('46,212 60,216 56,228 44,222',N);return s}}
};

/* ---------- shared helpers ---------- */
window.KL=(function(){
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* d: {verb,lines,sub,bg,blk,ink,acc,top,art}; label is the accessible name, omitted for decorative copies */
function draw(d,label){var off=d.top?148:0,ty=d.top?0:272,L=d.lines,t='';
 function line(tx,y,fs){var w=Math.min(250,tx.length*fs*.5);return '<text x="150" y="'+y+'" font-size="'+fs+'" font-weight="900" text-anchor="middle" fill="'+d.ink+'" textLength="'+w.toFixed(0)+'" lengthAdjust="spacingAndGlyphs">'+esc(tx.toUpperCase())+'</text>'}
 var st=d.stop;
 if(L.length==1){var fs=Math.min(st?66:70,250/(L[0].length*.5));t+=line(L[0],ty+(st?56:70)+fs*.36,fs)}
 else{var f1=Math.min(st?47:48,250/(L[0].length*.5)),f2=Math.min(st?47:48,250/(L[1].length*.5));t+=line(L[0],ty+(st?54:70),f1)+line(L[1],ty+(st?54:70)+f2*.92,f2)}
 return '<svg class="psvg" viewBox="0 0 300 420" '+(label?'role="img" aria-label="'+esc(label)+'"':'aria-hidden="true"')+'><rect width="300" height="420" fill="'+d.bg+'"/><g transform="translate(0 '+off+')">'+d.art()+'</g>'+
 R(0,ty,300,148,d.blk)+R(0,d.top?145:272,300,3,C)+
 (st?'':'<text x="150" y="'+(ty+(d.top?30:26))+'" font-size="12.5" font-weight="700" text-anchor="middle" letter-spacing="3.5" fill="'+d.acc+'">'+esc(d.verb.toUpperCase())+'</text>')+t+
 (st?'<text x="150" y="'+(ty+(d.top?126:127))+'" font-size="14.5" font-weight="800" text-anchor="middle" letter-spacing="1.6" fill="#f6c544"'+(st.length>20?' textLength="246" lengthAdjust="spacingAndGlyphs"':'')+'>'+esc(st.toUpperCase())+'</text>':
 '<text x="150" y="'+(ty+(d.top?136:134))+'" font-size="10.5" font-weight="700" text-anchor="middle" letter-spacing="2.2" fill="'+d.acc+'">'+esc(d.sub.toUpperCase())+'</text>')+
 '<rect x="5" y="5" width="290" height="410" fill="none" stroke="'+C+'" stroke-width="10"/></svg>'}
function stopName(st){var s=WORK.STN[st];return s.stop==s.name?s.stop+' \u00b7 NJ Transit':s.stop}
/* PICK: station posters redrawn from the real buildings (assets/alt-*.js); '' keeps the original art */
var PICK={ffm:'print',bx:'print',pr:'print',bal:'print'};
function pick(st){var a=(window.KLALT||{})[st]||[],i;for(i=0;i<a.length;i++)if(a[i].id==PICK[st])return a[i].d;return ART[st]}
function station(st,big,orig){var d=Object.create(orig?ART[st]:pick(st)),s=WORK.STN[st];d.stop=stopName(st);return draw(d,big?'Travel poster: '+s.name+', '+d.stop:'')}
var RE=[['End of the path. ',''],['This site is that ride','This map is every stop since'],['lined up like boats at the pier','one after another'],['Dock the bike and say hello','Last stop. Step off and say hello'],['The long, shady stretch. ',''],['Notes from under the great gray bridge. ','']];
function page(sec){var s=SITE.stops.filter(function(x){return x.sec==sec})[0];return RE.reduce(function(t,r){return t.split(r[0]).join(r[1])},s.html)}
/* the four projects, read from SITE's Projects page */
function projects(){var t=document.createElement('div');t.innerHTML=page('Projects');var lead=t.querySelector('p');
 var list=[].map.call(t.querySelectorAll('.cards>div'),function(c){var g=function(q){var e=c.querySelector(q);return e?e.textContent.trim():''},b=g('b'),id=b.toLowerCase();
  id=id.replace(/[^a-z0-9]+/g,'-');var lk=c.querySelector('a');var name=id=='new'?'New':id=='comida'?'Comida':id=='kinvoice'?'KinVoice':id=='tower-club'?'Tower Club Website':b,d=Object.create(PART[id]||PART['new']);d.lines=id=='tower-club'?['Tower Club']:[name];
  return {id:id,name:name,text:g('span'),tag:g('em'),link:lk?lk.getAttribute('href'):'',linkText:lk?lk.textContent:'',open:id!='new',d:d,svg:function(big){return draw(d,big?'Poster: '+name+', '+d.sub:'')}}});
 list.lead=lead?lead.textContent:'';return list}
/* one shared dialog */
var D,body,nav=null,onclose=null;
function dialog(){if(D)return D;D=document.createElement('dialog');D.id='dlg';D.innerHTML='<button class="dx" aria-label="Close">Close &#10005;</button><div id="dbody"></div>';document.body.appendChild(D);body=D.querySelector('#dbody');
 D.querySelector('.dx').onclick=function(){D.close()};D.addEventListener('click',function(e){if(e.target==D)D.close()});
 D.addEventListener('close',function(){history.replaceState(null,'',location.pathname+location.search);nav=null;if(onclose)onclose()});
 D.addEventListener('keydown',function(e){if(!nav)return;if(e.key=='ArrowRight')nav.next();if(e.key=='ArrowLeft')nav.prev()});
 D.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-go]');if(b&&nav)nav.go(b.dataset.go)});return D}
/* show(html,label,hash,n): n = {prev,next,go} for poster paging, or null */
function show(html,label,hash,n){dialog();body.innerHTML=html;D.setAttribute('aria-label',label);nav=n||null;if(!D.open)D.showModal();D.scrollTop=0;if(hash)history.replaceState(null,'',hash)}
var FINE='A personal site, not an official transit map. Shapes: US Census Bureau and &copy; OpenStreetMap contributors.';
function foot(){[].forEach.call(document.querySelectorAll('.fine'),function(e){e.innerHTML=FINE})}
return {esc:esc,draw:draw,station:station,stopName:stopName,page:page,projects:projects,show:show,foot:foot,FINE:FINE,set onclose(f){onclose=f}}})();
