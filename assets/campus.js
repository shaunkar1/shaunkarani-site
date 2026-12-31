/* The Karani Line: Campus Loop (campus.html). Needs poster.js for KL.draw (poster frame and lettering) and KL.show (the shared dialog).
   Copy rules: "about" is general fact about the organisation (sources in the comments); "mine" is only what Shaun's own profile says he did. */
(function(){
var C='#f3e6c8',N='#1b2a41';
function R(x,y,w,h,f,x2){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(x2||'')+'/>'}
function grid(x,y,c,r,w,h,gx,gy,f){var s='';for(var j=0;j<r;j++)for(var i=0;i<c;i++)s+=R(x+i*(w+gx),y+j*(h+gy),w,h,f);return s}
function circ(x,y,r,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'}
function ell(x,y,rx,ry,f){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"/>'}
function poly(p,f,x2){return '<polygon points="'+p+'" fill="'+f+'"'+(x2||'')+'/>'}
function line(d,c,w,x2){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(x2||'')+'/>'}
function gull(x,y,s,c){return line('M'+x+','+y+' q'+6*s+','+(-7*s)+' '+12*s+',0 q'+6*s+','+(-7*s)+' '+12*s+',0',c,2.4,' stroke-linecap="round"')}
function wave(y,c,w){var d='M-10,'+y;for(var i=0;i<11;i++)d+=' q8,-6 16,0 t16,0';return line(d,c,w||3)}
function tree(x,y,r,f,t){return R(x-2.5,y,5,r+26,t)+circ(x,y,r,f)}
function pine(x,y,h,f){var w=h*.5,s=R(x-2,y-4,4,10,N);for(var i=0;i<3;i++){var b=y-i*h*.26,ww=w*(1-i*.22);s+=poly((x-ww/2)+','+b+' '+(x+ww/2)+','+b+' '+x+','+(b-h*.46),f)}return s}
function star(x,y,r,f){var k=r*.28;return '<path d="M'+x+','+(y-r)+'l'+k+','+(r-k)+' '+(r-k)+','+k+' '+(-(r-k))+','+k+' '+(-k)+','+(r-k)+' '+(-k)+','+(-(r-k))+' '+(-(r-k))+','+(-k)+' '+(r-k)+','+(-k)+'Z" fill="'+f+'"/>'}
function gear(cx,cy,r,n,f,hole){var s='';for(var i=0;i<n;i++)s+='<rect x="'+(cx-r*.17)+'" y="'+(cy-r*1.24)+'" width="'+r*.34+'" height="'+r*.5+'" fill="'+f+'" transform="rotate('+(360/n*i)+' '+cx+' '+cy+')"/>';return s+circ(cx,cy,r,f)+circ(cx,cy,r*.36,hole)}

/* ---------- ten posters: generic scenes, no logos, crests or building likenesses ---------- */
var ROLES=[
{id:'private-equity',g:0,org:'Princeton Private Equity',short:'Private Equity',role:'Co-Founder and Director',
 about:'A private equity club for Princeton students.',
 mine:'',
 d:{verb:'Founded at',lines:['Princeton','Private Equity'],sub:'Co-Founder and Director',bg:'#a9cdc7',blk:'#c8452c',ink:C,acc:'#f6dc9a',art:function(){var T='#1f5d63',Y='#f6c544',Rd='#c8452c',s='';
  s+=circ(60,64,30,C)+gull(196,40,.8,N)+gull(226,60,.6,N);
  s+='<path d="M0,214Q80,190 160,206T300,196V272H0Z" fill="#6b9a6a"/>';
  [[34,52],[82,84],[130,118],[178,156],[226,196]].forEach(function(c,i){var x=c[0],h=c[1],f=i%2?N:T;s+=R(x,272-h,40,h,f)+R(x-3,268-h,46,6,i%2?T:N)+grid(x+8,286-h,2,Math.floor((h-18)/17),9,9,6,8,i%2?Y:C)});
  s+=line('M20,196L62,170L106,180L154,116L198,128L257.3,68.9',Rd,5.5,' stroke-linejoin="round" stroke-linecap="round"')+poly('268,52 264.9,73.7 249.7,64.1',Rd);return s}}},
{id:'claude-builder-club',g:0,org:'Claude Builder Club @ Princeton',short:'Claude Builder Club',role:'President',
 about:'Claude Builder Clubs are student-led clubs for AI builders, set up on campus in collaboration with Anthropic. The students who lead them organize workshops, hackathons and demo nights.',
 mine:'',
 d:{verb:'Build something at the',lines:['Claude','Builder Club'],sub:'President',bg:'#f2c9a0',blk:N,ink:C,acc:'#f6c544',art:function(){var T='#1f5d63',Y='#e9b44c',Rd='#c8452c',s='';
  s+=circ(150,116,98,'#f6dc9a')+star(52,52,11,C)+star(96,30,7,C);
  s+=R(239,0,2.5,50,N)+line('M240,50v6a6,6 0 1 1 -6,6',N,2.5)+R(222,64,36,28,Rd)+R(222,64,36,5,N);
  s+=R(16,172,42,42,T)+R(22,136,34,36,Y)+R(20,106,28,30,Rd)+R(236,176,44,38,Y)+R(242,146,34,30,T);
  s+='<rect x="88" y="104" width="124" height="88" rx="7" fill="'+N+'"/>'+R(96,112,108,70,'#17494d');
  s+=R(104,122,40,5,'#f6c544',' rx="2.5"')+R(104,134,72,5,C,' rx="2.5"')+R(114,146,52,5,'#8fc2b4',' rx="2.5"')+R(114,158,30,5,C,' rx="2.5"')+R(104,170,22,5,'#e8684a',' rx="2.5"')+R(130,170,4,5,C);
  s+=poly('74,192 226,192 240,208 60,208','#2b3d5c')+R(126,197,48,5,'#5b6f94',' rx="2.5"');
  s+=R(0,208,300,10,N)+R(0,218,300,54,T);for(var i=0;i<8;i++)s+=poly((20+i*36)+',230 '+(34+i*36)+',230 '+(27+i*36)+',250',i%2?Y:C);return s}}},
{id:'business-today',g:1,org:'Business Today',short:'Business Today',role:'Asst. Director of 50th International Conference',
 about:'Business Today is a non-profit run by Princeton undergraduates, founded in 1968. Its International Conference is one of its signature events: about 150 students come together with business executives for keynotes and small-group sessions.',
 mine:'I ran the 50th International Conference: 150 student leaders, picked from tens of thousands of applicants, with business executives for three days.',
 d:{verb:'Take your seat at',lines:['Business','Today'],sub:'50th International Conference',bg:'#14213d',blk:'#c8362a',ink:C,acc:'#f0c96a',top:1,art:function(){var B2='#223a66',B3='#2f4f8c',Y='#f0c96a',Rd='#c8362a',D='#7a2e2a',s='';
  s+=poly('150,150 58,0 112,0',B2)+poly('150,150 188,0 242,0',B2);
  s+=circ(150,82,52,Y)+'<g fill="none" stroke="#14213d" stroke-width="2.4"><ellipse cx="150" cy="82" rx="22" ry="52"/><ellipse cx="150" cy="82" rx="52" ry="19"/><path d="M150,30V134M98,82H202"/></g>';
  s+='<path d="M0,0H46Q30,110 48,206H0Z" fill="'+Rd+'"/><path d="M300,0H254Q270,110 252,206H300Z" fill="'+Rd+'"/>'+R(14,0,4,206,D)+R(28,0,4,198,D)+R(282,0,4,206,D)+R(268,0,4,198,D);
  s+=R(84,150,2.5,56,C)+poly('86.5,152 110,159 86.5,166',Y)+R(213.5,150,2.5,56,C)+poly('213.5,152 190,159 213.5,166',Y);
  s+=line('M150,146V128',C,2.2)+circ(150,125,4.5,C)+poly('128,152 172,152 166,206 134,206',C)+R(122,146,56,8,Y)+circ(150,178,7,Rd);
  s+=R(0,206,300,8,Y)+R(0,214,300,58,'#0d1730');
  for(var i=0;i<8;i++){var x=20+i*37;s+=ell(x,262,17,16,B2)+circ(x,238,11,B2)}
  for(i=0;i<8;i++){x=2+i*42;s+=ell(x,286,22,20,B3)+circ(x,258,14,B3)}return s}}},
{id:'hackprinceton',g:1,org:'HackPrinceton',short:'HackPrinceton',role:'Director of Partnerships, Fall 2023 and Spring 2024',
 about:'HackPrinceton is Princeton\u2019s 36-hour hackathon, held every fall and spring. Students from across the country come to build software and hardware projects from scratch.',
 mine:'I started in operations, then became Director of Partnerships. I raised over $80,000 from partners like Capital One, D. E. Shaw and Google Cloud Security, and helped build New to Tech for first-time hackers.',
 d:{verb:'Thirty-six hours at',lines:['HackPrinceton'],sub:'Director of Partnerships',bg:N,blk:'#e2622b',ink:C,acc:N,top:1,art:function(){var B2='#223a66',Y='#f0c96a',Rd='#c8362a',T='#1f7a7a',s='';
  s+=R(22,44,256,130,B2)+R(106,44,4,130,N)+R(190,44,4,130,N)+R(22,104,256,4,N);
  s+=circ(236,76,20,C)+circ(245,70,18,B2)+star(60,72,7,C)+star(140,62,5,C)+star(168,90,4,C)+star(84,128,4,C);
  s+=line('M0,12Q75,48 150,16Q225,48 300,12',C,1.6);
  [[30,25.7],[60,31.9],[90,32.7],[120,28.1],[180,28.1],[210,32.7],[240,31.9],[270,25.7]].forEach(function(p,i){s+=circ(p[0],p[1]+5,4.5,i%2?Rd:Y)});
  [[56,'#2f4f8c'],[150,Rd],[244,T]].forEach(function(p,i){var x=p[0];s+='<path d="M'+(x-32)+',216Q'+(x-32)+',170 '+x+',170Q'+(x+32)+',170 '+(x+32)+',216Z" fill="'+p[1]+'"/>'+circ(x,150,17,Y);
   if(i==1)s+=line('M'+(x-18)+',150a18,18 0 0 1 36,0',C,3.5)+R(x-22,146,7,13,C,' rx="3"')+R(x+15,146,7,13,C,' rx="3"');
   s+='<rect x="'+(x-33)+'" y="176" width="66" height="40" rx="4" fill="#b9cfc9"/>'+R(x-6,190,12,12,i==1?N:Rd)});
  [103,197].forEach(function(x){s+=R(x-6,198,12,16,C)+line('M'+x+',194q-4,-5 0,-10t0,-10',C,1.8,' stroke-linecap="round"')});
  s+=R(0,214,300,10,Y)+R(0,224,300,48,'#0d1730')+line('M0,246q20,-12 40,0t40,0 40,0 40,0 40,0 40,0 40,0 40,0',Y,2);return s}}},
{id:'career-development',g:2,org:'Princeton Center for Career Development',short:'Career Development',role:'Peer Career Advisor',
 about:'Peer Career Advisors are fellow students, trained by Princeton\u2019s Center for Career Development, who give undergraduates input on career ideas and planning.',
 mine:'I ran workshops on resumes, networking, and breaking into tech and finance.',
 d:{verb:'Ask for directions at',lines:['Career','Development'],sub:'Peer Career Advisor',bg:'#bfdcd2',blk:'#1f5d63',ink:C,acc:'#f6c544',art:function(){var Rd='#c8452c',Y='#f6c544',G='#2f6b4f',s='',o=' stroke="'+N+'" stroke-width="2.5" stroke-linejoin="round"';
  s+=circ(62,62,30,'#e2622b')+gull(204,44,.8,N)+gull(236,64,.6,N);
  s+='<path d="M0,192Q70,152 150,180T300,160V272H0Z" fill="#6b9a6a"/><path d="M0,230Q90,198 170,224T300,214V272H0Z" fill="'+G+'"/>';
  s+=poly('138,232 162,232 74,186 64,189',C)+poly('140,232 164,232 254,172 244,170',C)+poly('124,272 180,272 164,230 138,230',C);
  s+=tree(30,190,20,G,N)+tree(276,176,22,G,N);
  s+=R(146,62,8,176,N)+circ(150,60,7,N);
  s+=poly('154,76 216,76 231,90 216,104 154,104',Rd,o)+poly('146,112 84,112 69,126 84,140 146,140',Y,o)+poly('154,148 206,148 221,162 206,176 154,176',C,o);
  s+=R(164,87,42,6,C,' rx="3"')+R(94,123,42,6,N,' rx="3"')+R(164,159,34,6,N,' rx="3"');return s}}},
{id:'bse-interactors',g:2,org:'BSE Interactor Program',short:'BSE Interactors',role:'Engineering Adviser',
 about:'The engineering school\u2019s peer mentor program for first-year B.S.E. students. Interactors are juniors and seniors who volunteer alongside the faculty advisers, share what they know about courses and course load, and check in with their advisees through the year.',
 mine:'',
 d:{verb:'First year with the',lines:['BSE Interactor','Program'],sub:'Engineering Adviser',bg:'#f2c14e',blk:N,ink:C,acc:'#f2c14e',art:function(){var T='#1f5d63',Rd='#c8452c',s='';
  s+=gear(214,72,36,10,C,'#f2c14e')+gear(158,114,20,8,Rd,'#f2c14e')+gull(40,56,.9,N)+gull(76,78,.6,N);
  s+='<path d="M0,190Q60,158 130,180T300,164V240H0Z" fill="#3f8a86"/>';
  s+=R(0,226,300,46,T)+wave(244,'#5fa8b8',2.5)+wave(260,'#5fa8b8',2.5);
  s+=R(52,198,16,74,'#7a2e2a')+R(232,198,16,74,'#7a2e2a');
  s+='<rect x="96" y="170" width="108" height="20" rx="4" fill="'+Rd+'"/>'+grid(104,175,7,1,9,8,5,0,C);
  s+=line('M60,190L90,136L120,190L150,136L180,190L210,136L240,190M90,136V190M150,136V190M210,136V190',N,3.5,' stroke-linejoin="round"');
  s+=line('M30,192L60,136H240L270,192',N,6,' stroke-linejoin="round"')+R(0,190,300,9,N);return s}}},
{id:'outdoor-action',g:2,org:'Outdoor Action',short:'Outdoor Action',role:'OA Leader',
 about:'Outdoor Action is Princeton\u2019s outdoor education and leadership program, running since 1974 and best known for its trips for incoming first-year students. Its trips are led by students who have been through OA\u2019s leader training.',
 mine:'',
 d:{verb:'Into the woods with',lines:['Outdoor','Action'],sub:'OA Leader',bg:'#f6dc9a',blk:'#2f6b4f',ink:C,acc:'#f6c544',art:function(){var P='#17494d',Rd='#c8452c',s='';
  s+=circ(150,92,46,'#e2622b')+gull(36,50,.9,N)+gull(248,44,.7,N);
  s+=poly('0,200 70,96 122,170 176,84 236,168 268,128 300,170 300,236 0,236','#3f8a86')+poly('70,96 53,121 65,115 73,126 87,118',C)+poly('176,84 159,110 171,104 180,116 193,108',C);
  s+='<path d="M0,214Q80,182 150,206T300,196V272H0Z" fill="#2f6b4f"/><path d="M0,246Q150,228 300,246V272H0Z" fill="#4d9a6a"/>';
  s+=pine(30,240,74,P)+pine(66,248,50,P)+pine(264,242,80,P)+pine(232,250,48,P);
  s+=line('M92,272Q118,258 146,250',C,3.5,' stroke-dasharray="7 6" stroke-linecap="round"');
  s+=R(149,162,2.5,12,N)+poly('150,170 100,248 200,248',Rd)+poly('150,170 150,248 200,248','#7a2e2a')+poly('150,198 137,248 163,248',N);
  s+=R(196,258,22,3.5,N)+poly('199,258 207,238 215,258','#e2622b')+poly('203,258 207,247 211,258','#f6c544');return s}}},
{id:'tower-club',g:3,org:'Tower Club',short:'Tower Club',role:'Technology Chair',
 about:'Tower Club is one of Princeton\u2019s eleven eating clubs, on Prospect Avenue, with about 220 members.',
 mine:'I built and maintain the club\u2019s website and member tools.',
 d:{verb:'Dinner is served at',lines:['Tower Club'],sub:'Technology Chair',bg:'#2f6b4f',blk:'#e9a93a',ink:N,acc:N,art:function(){var Y='#e9a93a',Rd='#c8452c',s='';
  s+=R(0,152,300,120,'#234f3b')+R(0,150,300,4,N);
  s+='<path d="M108,152V72Q108,30 150,30Q192,30 192,72V152Z" fill="#f2b5a7"/>'+circ(150,118,20,'#e2622b')+R(108,134,84,18,'#3f8a86')+R(148.5,30,3,122,N)+R(108,92,84,3,N)+'<path d="M108,152V72Q108,30 150,30Q192,30 192,72V152" fill="none" stroke="'+C+'" stroke-width="5"/>'+R(100,150,100,7,C);
  [56,244].forEach(function(x){s+=R(x-1,0,2,42,N)+poly((x-17)+',64 '+(x+17)+',64 '+(x+8)+',42 '+(x-8)+',42',Y)+circ(x,66,5,C)});
  s+='<rect x="48" y="156" width="20" height="40" rx="5" fill="'+N+'"/><rect x="232" y="156" width="20" height="40" rx="5" fill="'+N+'"/>';
  s+=poly('70,186 230,186 294,272 6,272',C);
  s+='<rect x="134" y="160" width="32" height="24" rx="3" fill="'+N+'"/>'+R(137,163,26,18,'#8fc2b4')+R(141,167,12,2.5,N)+R(141,172,18,2.5,N)+poly('130,184 170,184 175,191 125,191',N);
  [[86,208,12,5],[66,234,15,6],[42,262,18,7]].forEach(function(p){[p[0],300-p[0]].forEach(function(x){s+=ell(x,p[1],p[2],p[3],Y)+ell(x,p[1],p[2]*.55,p[3]*.55,C)})});
  [[150,218,1],[150,256,1.3]].forEach(function(p){var k=p[2];s+=R(150-2.5*k,p[1]-18*k,5*k,18*k,Rd)+ell(150,p[1]-23*k,3*k,5*k,'#f6c544')+ell(150,p[1],8*k,2.6*k,N)});return s}}},
{id:'daily-princetonian',g:3,org:'The Daily Princetonian',short:'Daily Princetonian',role:'Writer',
 about:'The Daily Princetonian is Princeton\u2019s daily student newspaper, published since 1876. It is run by students, not-for-profit, and financially independent of the University.',
 mine:'',
 d:{verb:'Read all about it in',lines:['The Daily','Princetonian'],sub:'Writer',bg:'#e9d7ad',blk:N,ink:C,acc:'#e9a93a',art:function(){var Rd='#c8452c',M='#4b4636',s='',j;
  s+=circ(236,60,40,'#e2622b')+R(0,236,300,36,'#1f5d63')+R(0,236,300,4,N);
  s+='<g transform="rotate(-7 140 140)">'+R(60,38,176,218,'#00000022')+R(56,32,176,218,'#fbf3df',' stroke="'+N+'" stroke-width="2"')+R(68,44,152,18,N)+R(76,51,136,3,C)+R(68,68,152,2,N)+R(68,78,116,9,N)+R(68,92,86,9,N);
  s+=R(68,110,72,58,Rd)+circ(120,128,9,'#f6c544')+poly('68,168 94,138 114,158 126,148 140,168',N);
  for(j=0;j<7;j++)s+=R(148,110+j*8.6,j==6?44:72,3,M);
  for(j=0;j<7;j++)s+=R(68,180+j*8.6,j==6?50:72,3,M)+R(148,180+j*8.6,j==6?30:72,3,M);
  s+='</g><g transform="rotate(-32 236 214)">'+R(196,208,72,12,'#e9a93a')+R(196,212,72,2,'#b8842f')+poly('196,208 196,220 179,214',C)+poly('186,211.5 186,216.5 179,214',N)+R(268,208,6,12,'#b9cfc9')+R(274,208,9,12,Rd)+'</g>';return s}}},
{id:'u-store',g:3,org:'University Store Board of Trustees',short:'U-Store Board',role:'Student Trustee',
 about:'The Princeton University Store is a not-for-profit cooperative, organized in 1905 after starting out as a student enterprise in a single dorm room. It is governed by a Board of Trustees made up of students, faculty, administrators and alumni.',
 mine:'',
 d:{verb:'The shop on the corner',lines:['University Store','Board of Trustees'],sub:'Student Trustee',bg:'#f2b5a7',blk:N,ink:C,acc:'#f6c544',art:function(){var T='#1f5d63',Rd='#c8452c',Y='#f6c544',s='',i;
  s+=circ(248,46,26,C)+gull(34,36,.8,N)+gull(66,54,.6,N);
  s+=R(26,66,248,206,C)+R(20,58,260,10,N)+grid(44,78,6,1,24,18,14,0,T)+R(26,104,248,16,N)+grid(98,110,5,1,16,4,6,0,C);
  for(i=0;i<12;i++){var x=26+i*20.667,f=i%2?C:Rd;s+=R(x,120,20.667,24,f)+'<path d="M'+x+',144a10.33,10.33 0 0 0 20.667,0Z" fill="'+f+'"/>'}
  s+=R(40,164,80,72,T)+R(180,164,80,72,T)+R(36,236,88,6,N)+R(176,236,88,6,N);
  s+=R(48,220,32,8,Rd)+R(51,212,27,8,Y)+R(47,204,31,8,C)+R(90,176,2.5,60,C)+poly('92.5,178 116,186 92.5,194','#e2622b');
  s+=line('M184,172Q220,182 256,172',C,1.5)+poly('190,174 202,176 195,190',Y)+poly('214,178 226,178 220,192',Rd)+poly('238,176 250,174 245,190',C);
  s+=R(190,214,16,22,C)+line('M206,219h5v10h-5',C,2.5)+R(218,206,30,30,'#e9a93a')+R(218,206,6,30,N);
  s+=R(132,160,36,90,N)+R(137,166,26,48,'#8fc2b4')+R(137,220,26,24,T)+circ(162,217,2.2,C);
  s+=R(0,250,300,22,'#e9d7ad')+R(0,250,300,3,N);return s}}}
];
/* ---------- Bronx Science: nine posters. About lines draw on The Science Survey (thesciencesurvey.com) for the League of Presidents, Senate, Advisory Board and Big Sibs. Facts are from Shaun's own profile; pictures are generic scenes. ---------- */
var HS=[
{id:'league-of-presidents',org:'League of Presidents',short:'League of Presidents',role:'Director',
 about:'The League of Presidents is the student body in charge of clubs at Bronx Science, more than 80 of them. Its directors run the club fairs, meet with the club presidents and help students start new clubs.',mine:'',
 d:{verb:'Bronx Science',lines:['League of','Presidents'],sub:'Director',bg:'#a9cdc7',blk:'#c8452c',ink:C,acc:'#f6dc9a',art:function(){var T='#1f5d63',Y='#f6c544',Rd='#c8452c',s='',K=[Rd,Y,T,N,'#e8684a'];
  s+=circ(236,56,34,C)+line('M10,30Q150,74 290,30',N,3);
  for(var i=0;i<8;i++){var x=24+i*36,y=36+Math.sin((i+.5)/8*Math.PI)*20;s+=poly(x+','+y+' '+(x+26)+','+y+' '+(x+13)+','+(y+30),K[i%5])}
  for(i=0;i<5;i++){var x2=18+i*56;s+=R(x2,150+(i%2)*14,44,96,K[(i+2)%5])+R(x2+6,160+(i%2)*14,32,22,C)+R(x2+20,116+(i%2)*14,4,36,N)+poly((x2+24)+','+(116+(i%2)*14)+' '+(x2+46)+','+(124+(i%2)*14)+' '+(x2+24)+','+(132+(i%2)*14),K[i%5])}
  s+=R(0,244,300,28,N);return s}}},
{id:'math-bulletin',org:'Math Bulletin',short:'Math Bulletin',role:'Editor-in-Chief',
 about:'The student math publication at Bronx Science: articles, problems and puzzles written by students.',mine:'',
 d:{verb:'Bronx Science',lines:['Math','Bulletin'],sub:'Editor-in-Chief',bg:'#f1c453',blk:N,ink:C,acc:'#f6c544',art:function(){var T='#1f5d63',Rd='#c8452c',s='';
  s+=circ(236,58,34,C)+R(40,44,170,200,C)+R(40,44,170,200,'none',' stroke="'+N+'" stroke-width="4"')+R(40,44,170,30,N);
  for(var i=1;i<7;i++)s+=R(52+i*22,84,1.5,150,'#d9c9a0')+R(52,84+i*22,146,1.5,'#d9c9a0');
  s+=R(52,84,3,150,N)+R(52,231,146,3,N)+line('M58,222Q118,60 192,96',Rd,5,' stroke-linecap="round"')+circ(118,146,6,T)+circ(170,100,6,T);
  s+=poly('226,236 286,236 226,150',T)+R(226,222,14,14,'none',' stroke="'+C+'" stroke-width="2.5"')+R(222,112,60,8,N)+R(232,120,7,26,N)+R(264,120,7,26,N)+R(0,246,300,26,N);return s}}},
{id:'senate',org:'Student Organization Senate',short:'Senate',role:'Senate Leader',
 about:'The Senate is part of the Student Organization, Bronx Science\u2019s student government. Senators from every homeroom vote on amendments and elect leaders, and the Senate Leader runs the meetings.',mine:'',
 d:{verb:'Bronx Science',lines:['Senate'],sub:'Senate Leader',bg:'#f1c453',blk:N,ink:C,acc:'#f6c544',art:function(){var T='#1f5d63',Rd='#c8452c',s='';
  s+=circ(150,70,52,C);
  s+='<g transform="rotate(-32 150 96)">'+R(104,74,92,40,Rd,' rx="6"')+R(98,70,14,48,N,' rx="3"')+R(188,70,14,48,N,' rx="3"')+R(143,112,14,92,N,' rx="5"')+'</g>';
  s+=R(150,196,96,12,N,' rx="4"')+R(140,208,116,10,T,' rx="3"');
  for(var j=0;j<2;j++)for(var i=0;i<8;i++)s+=circ(22+i*37+(j?18:0),232+j*18,11,j?T:N);
  s+=R(0,252,300,20,N);return s}}},
{id:'cybersecurity-club',org:'Cybersecurity and Ethical Hacking Club',short:'Cybersecurity Club',role:'President',
 about:'A student club for cybersecurity and ethical hacking at Bronx Science.',
 mine:'National Cybersecurity Scholarship Foundation Scholar, twice. Top 5% of 50,000 in CyberStart.',
 d:{verb:'Bronx Science',lines:['Cybersecurity','Club'],sub:'President',bg:'#16303a',blk:'#c8452c',ink:C,acc:'#f6dc9a',art:function(){var T='#2f8f83',Y='#f6c544',s='';
  for(var j=0;j<9;j++)for(var i=0;i<12;i++)if((i*7+j*5)%3)s+=R(14+i*24,16+j*28,(i+j)%2?10:4,5,'#24505c');
  s+='<path d="M150,36L232,64V140Q232,206 150,244Q68,206 68,140V64Z" fill="'+T+'" stroke="'+C+'" stroke-width="5"/>';
  s+='<path d="M124,128V104a26,26 0 0 1 52,0V128" fill="none" stroke="'+C+'" stroke-width="11"/>'+R(108,126,84,66,Y,' rx="8"')+circ(150,152,9,N)+R(146.5,154,7,20,N);
  s+=R(0,252,300,20,'#0e2028');return s}}},
{id:'advisory-board',org:'Principal\u2019s Advisory Board',short:'Advisory Board',role:'Member',
 about:'A board of students that meets with the principal and other school officials, about once a month, to raise student concerns.',mine:'',
 d:{verb:'Bronx Science',lines:['Principal\u2019s','Advisory Board'],sub:'Member',bg:'#f2c9a0',blk:'#1f5d63',ink:C,acc:'#f6c544',art:function(){var T='#1f5d63',Rd='#c8452c',Y='#e9b44c',s='',K=[Rd,T,N,Y,Rd,T,N];
  s+=R(96,18,108,70,C)+R(96,18,108,70,'none',' stroke="'+N+'" stroke-width="4"')+R(108,32,60,5,N)+R(108,44,84,5,T)+R(108,56,48,5,Rd)+R(148,88,4,22,N);
  for(var i=0;i<7;i++){var a=Math.PI*(i/6),x=150-Math.cos(a)*112,y=186-Math.sin(a)*62;s+=circ(x,y-22,13,K[i])+R(x-15,y-8,30,34,K[i],' rx="9"')}
  s+=ell(150,206,118,38,N)+ell(150,200,118,38,'#8a5a36')+ell(150,198,96,26,'#a8713f');
  s+=R(0,250,300,22,T);return s}}},
{id:'big-sibs',org:'Big Sibs',short:'Big Sibs',role:'Big Sib',
 about:'Big Sibs are seniors assigned to ninth-grade homerooms. They meet their Little Sibs at orientation and help them settle in through the first year.',mine:'',
 d:{verb:'Bronx Science',lines:['Big Sibs'],sub:'Big Sib',bg:'#e8684a',blk:N,ink:C,acc:'#f6c544',art:function(){var T='#1f5d63',Y='#f6c544',s='';
  s+=circ(214,74,50,Y)+gull(40,44,.8,N)+gull(74,66,.6,N);
  s+='<path d="M0,196Q90,160 170,188T300,176V272H0Z" fill="'+T+'"/>';
  s+=circ(118,96,22,N)+R(94,122,48,92,N,' rx="16"')+R(100,206,16,48,N)+R(120,206,16,48,N);
  s+=circ(188,140,16,C)+R(171,160,34,58,C,' rx="12"')+R(175,212,11,42,C)+R(190,212,11,42,C);
  s+=line('M142,150L172,172',N,9,' stroke-linecap="round"')+R(196,166,20,24,Y,' rx="4"');
  s+=R(0,250,300,22,N);return s}}},
{id:'national-honor-society',org:'National Honor Society',short:'National Honor Society',role:'Member',
 about:'The National Honor Society recognizes high school students for scholarship, service, leadership and character.',mine:'',
 d:{verb:'Bronx Science',lines:['National','Honor Society'],sub:'Member',bg:'#1f5d63',blk:'#c8452c',ink:C,acc:'#f6dc9a',art:function(){var Y='#f6c544',Rd='#c8452c',s='';
  for(var i=0;i<12;i++){var a=i/12*Math.PI*2;s+=line('M'+(150+Math.cos(a)*92)+','+(118+Math.sin(a)*92)+'L'+(150+Math.cos(a)*118)+','+(118+Math.sin(a)*118),'#2f7a80',7,' stroke-linecap="round"')}
  s+=poly('112,150 150,196 132,262 100,236 76,252',Rd)+poly('188,150 150,196 168,262 200,236 224,252',N);
  s+=circ(150,118,66,Y)+circ(150,118,52,C)+star(150,118,34,Rd);return s}}},
{id:'congressional-debate',org:'Congressional Debate',short:'Congressional Debate',role:'Debater',
 about:'A speech and debate event modelled on a legislature: students write bills, give speeches for and against them, and question each other on the floor.',
 mine:'3\u00d7 national and 6\u00d7 regional finalist, 2\u00d7 Tournament of Champions qualifier.',
 d:{verb:'Bronx Science',lines:['Congressional','Debate'],sub:'Debater',bg:'#a9cdc7',blk:N,ink:C,acc:'#f6c544',art:function(){var T='#1f5d63',Rd='#c8452c',s='';
  s+=circ(150,96,84,'#f6dc9a')+'<path d="M96,150a54,62 0 0 1 108,0Z" fill="'+C+'"/>'+R(145,62,10,30,C)+circ(150,60,7,Rd)+R(88,148,124,10,N);
  for(var i=0;i<7;i++)s+=R(96+i*17.5,158,8,52,C);
  s+=R(60,208,180,10,N)+R(44,218,212,16,C)+R(30,234,240,38,T);
  s+=R(132,196,36,62,Rd)+R(126,190,48,8,N)+R(148.5,160,3,32,N)+circ(150,158,6,N);return s}}},
{id:'research-program',org:'Math and Computer Science Research',short:'Math and CS Research',role:'Student researcher',
 about:'Bronx Science runs a multi-year research program with a track for mathematics alongside biology, physical science and social science. Students work on an independent project.',mine:'',
 d:{verb:'Bronx Science',lines:['Math and CS','Research'],sub:'Student researcher',bg:'#f2c9a0',blk:'#1f5d63',ink:C,acc:'#f6c544',art:function(){var T='#1f5d63',Rd='#c8452c',Y='#e9b44c',s='';
  s+=circ(70,62,36,C);
  var P=[[150,60],[86,128],[214,128],[54,206],[122,206],[182,206],[250,206]];
  [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]].forEach(function(e){s+=line('M'+P[e[0]]+'L'+P[e[1]],N,5)});
  P.forEach(function(q,i){s+=circ(q[0],q[1],i?18:22,i%3==0?Rd:i%3==1?T:Y)+circ(q[0],q[1],i?7:9,C)});
  s+=R(0,240,300,32,N)+gear(262,60,20,8,T,C);return s}}}
];
/* Where the "about" lines come from (general facts about each organisation, read Dec 2026):
   Business Today: businesstoday.org/international-conference; en.wikipedia.org/wiki/Business_Today_(student_magazine)
   HackPrinceton: admission.princeton.edu/blogs/36-hours-hackprinceton; princeton.edu/news/2016/04/26/build-and-play-hackprinceton-draws-college-participants-nationwide
   Career Development: princeton.edu/academics/career-development
   BSE Interactors: engineering.princeton.edu/undergraduate-studies/undergraduate-affairs-office/faculty-advisers-and-interactors
   Outdoor Action: paw.princeton.edu/article/more-backpacking-trip-outdoor-action-celebrates-50-years
   Tower Club: en.wikipedia.org/wiki/Tower_Club
   Daily Princetonian: dailyprincetonian.com/page/about
   University Store: pustore.com/about
   Claude Builder Clubs: claude.com/programs/campus
   Princeton Private Equity: no public source found; the line says only what the home page already says. */

/* draft: ?cards=logos swaps each poster for the organisation's own logo where one was found on its site */
var LOGOMODE=/[?&]cards=logos/.test(location.search);
var TEXTMODE=!/[?&]cards=(posters|logos)/.test(location.search),TBD='Impact to add';
/* option C bullets: real lines where known, placeholders (TBD) for Shaun to fill in. Two bullets for the bigger roles. */
var BUL={'private-equity':['Built partnerships with private equity firms.','Led sessions for Princeton students on recapitalizations, leveraged buyouts, deal structures and value creation.'],'claude-builder-club':['Introduced over 1,000 students to AI and Claude, teaching them to use it in their coursework, research and projects.','Hosted workshops on Claude Code, Agent Skills, MCP, artifacts, prompt engineering and multi-agent teams, plus sessions for other campus clubs.','Hosted a 100-person hackathon with $5,000 in prizes.'],
 'business-today':['Helped lead the largest undergraduate business conference in North America, selecting 150 students from a pool of 10,000.','Directed marketing to over 1 million students; the team secured over $500,000 in funding.'],
 'hackprinceton':['Led a 500-person international hackathon: schedules, spaces and resources.','Raised over $100,000 from corporate sponsors, funding early-career and CodeForAll initiatives.'],
 'career-development':['Hosted over 200 coffee chats for first- and second-year students, teaching them about internships, LinkedIn and networking.','Ran workshops on resumes, networking, and breaking into tech and finance.'],
 'bse-interactors':[TBD],'outdoor-action':[TBD],'tower-club':['Built and maintain the club\u2019s website and member tools.'],
 'daily-princetonian':[TBD],'u-store':[TBD],
 'league-of-presidents':['Directed the school\u2019s 120 clubs and organizations, overseeing new club charters, elections and funding requests.','Ran the biannual club fair and new student orientation fairs, drawing over 2,000 attendees.'],'math-bulletin':[TBD,TBD],'senate':[TBD,TBD],
 'cybersecurity-club':['Founded the school\u2019s largest programming club, with 50+ members.','Designed and taught sessions on cryptography and social engineering.','Top 5% of 50,000 in the CyberStart competition.'],
 'advisory-board':[TBD],'big-sibs':[TBD],'national-honor-society':[TBD],
 'congressional-debate':['3\u00d7 national and 6\u00d7 regional finalist.','2\u00d7 Tournament of Champions qualifier.'],'research-program':[TBD]};

var TOP={princeton:['claude-builder-club','hackprinceton','business-today','career-development'],'bronx-science':['congressional-debate','cybersecurity-club','league-of-presidents']},ROLEFIX={'claude-builder-club':'President'};
var LOGOS={'private-equity':'https://princeton-private-equity.github.io/logo.jpeg',
 'business-today':'https://images.squarespace-cdn.com/content/v1/5c871bd3840b16e2cb2b67ec/1552359707069-PTIEHARKP7K4IATETZHQ/business_today.png',
 'daily-princetonian':'https://dirgyzwl2hnqq.cloudfront.net/d838e2d2d4559874bae65af2456fbce0/dist/img/prince_logo_6-20-2020.svg'};
window.campusStart=function(){
 var esc=KL.esc,$=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
 var COLS=[['princeton','Princeton',ROLES],['bronx-science','Bronx Science',HS.filter(function(p){return p.id!='senate'})]],P=ROLES.concat(HS),n=P.length;
 COLS.forEach(function(c){c[2].forEach(function(p){p.sch=c[1];p.svg=function(big){return KL.draw(p.d,big?'Poster: '+p.org+', '+p.role:'')}})});
 [].forEach.call(document.querySelectorAll('.fine'),function(e){e.textContent='A personal site. The posters are generic scenes, not the organizations\u2019 own artwork.'});
 $('#ccols').innerHTML=COLS.map(function(c){return '<section class="ccol" id="'+c[0]+'"><h2>'+(c[0]=='princeton'?'<span style="color:#e77500">Princeton</span>':'<span style="color:#00693e">Bronx</span> <span style="color:#c99700">Science</span>')+'</h2><div class="cgrid'+(TEXTMODE?' tx':'')+'">'+(TEXTMODE?(function(){var T=TOP[c[0]]||[],L=c[2],top=T.map(function(id){return L.filter(function(p){return p.id==id})[0]}).filter(Boolean),rest=L.filter(function(p){return T.indexOf(p.id)<0});
   return top.map(function(p,i){return '<article class="crow ctext ctop" id="'+p.id+'" data-n="'+(i+1)+'"><h3>'+esc(p.org)+'</h3><p class="rl">'+esc(ROLEFIX[p.id]||p.role)+'</p><ul>'+(BUL[p.id]||[TBD]).map(function(b){return '<li'+(b==TBD?' class="tbd"':'')+'>'+esc(b)+'</li>'}).join('')+'</ul></article>'}).join('')+
    (rest.length?'<p class="cmore">Additional involvements</p>':'')+rest.map(function(p){return '<article class="crow ctext cmini" id="'+p.id+'"><h3>'+esc(p.org)+'</h3><p class="rl">'+esc(p.role)+'</p></article>'}).join('')})():'')+(TEXTMODE?[]:c[2]).map(function(p){
   return '<article class="crow"><button class="cmini" data-id="'+p.id+'" aria-label="'+esc(p.org)+': open the poster">'+(LOGOMODE?(LOGOS[p.id]?'<span class="lg"><img src="'+LOGOS[p.id]+'" alt="" referrerpolicy="no-referrer"></span>':'<span class="lg none"><b>'+esc(p.short||p.org)+'</b><i>no logo found</i></span>'):'<span class="pw grain">'+p.svg()+'</span>')+'</button><div class="body"><h3>'+esc(p.org)+'</h3><p class="rl">'+esc(p.role)+'</p>'+(p.mine?'<p>'+esc(p.mine)+'</p>':'')+'</div></article>'}).join('')+'</div></section>'}).join('<div class="cbar" aria-hidden="true"></div>');
 function openP(id){var i=P.map(function(p){return p.id}).indexOf(id);if(i<0)return;var p=P[i],pv=P[(i+n-1)%n],nx=P[(i+1)%n];
  KL.show('<div class="big"><span class="pw grain">'+p.svg(1)+'</span><div class="small"><p class="lab k">'+esc(p.sch)+'</p><h2>'+esc(p.org)+'</h2><p class="tagline">'+esc(p.role)+'</p>'+
   (p.mine?'<p class="lead">'+esc(p.mine)+'</p>':'')+
   '<p class="terms">The small print: the picture is a generic scene, not the organization\u2019s own artwork, and this site is not affiliated with the organization.</p>'+
   '<div class="pn"><button data-go="'+pv.id+'">&larr; '+esc(pv.short)+'</button><button data-go="'+nx.id+'">'+esc(nx.short)+' &rarr;</button></div></div></div>','Poster: '+p.org,'#'+p.id,{prev:function(){openP(pv.id)},next:function(){openP(nx.id)},go:openP})}
 /* the line: stops slide in from the side as they scroll into view */
 if(TEXTMODE&&'IntersectionObserver' in window&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
  $$('.cgrid.tx').forEach(function(g){g.classList.add('anim')});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  $$('.cgrid.tx .ctext').forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
  setTimeout(function(){$$('.cgrid.tx').forEach(function(g){g.classList.add('drawn')})},60);
  setTimeout(function(){$$('.cgrid.tx .ctext').forEach(function(el){el.classList.add('in')})},6000)}
 $$('#ccols [data-id]').forEach(function(b){b.addEventListener('click',function(){openP(b.dataset.id)})});
 function route(){var h=location.hash.slice(1);if(!h)return;if(P.some(function(p){return p.id==h}))return openP(h);var el=document.getElementById(h);if(el){var r=document.documentElement.style;r.scrollBehavior='auto';el.scrollIntoView();r.scrollBehavior=''}}
 route();addEventListener('hashchange',route);
};
})();
