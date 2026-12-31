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
{id:'claude-builder-club',g:0,org:'Claude Builder Club @ Princeton',short:'Claude Builder Club',role:'Founder and President',
 about:'Claude Builder Clubs are student-led clubs for AI builders, set up on campus in collaboration with Anthropic. The students who lead them organize workshops, hackathons and demo nights.',
 mine:'',
 d:{verb:'Build something at the',lines:['Claude','Builder Club'],sub:'Founder and President',bg:'#f2c9a0',blk:N,ink:C,acc:'#f6c544',art:function(){var T='#1f5d63',Y='#e9b44c',Rd='#c8452c',s='';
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
var GROUPS=['Founded','Conferences and hackathons','Advising and leading','Club, paper and store'];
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

window.campusStart=function(){
 var esc=KL.esc,$=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))},P=ROLES,n=P.length;
 P.forEach(function(p,i){p.n=i+1;p.svg=function(big){return KL.draw(p.d,big?'Poster: '+p.org+', '+p.role:'')}});
 [].forEach.call(document.querySelectorAll('.fine'),function(e){e.textContent='A personal site, not an official transit map. The posters are generic scenes, not the organizations\u2019 own artwork.'});

 /* ---- hero: the loop. Stops 1-5 run down the right side, 6-10 back up the left. ---- */
 var YS=[215,285,355,425,495],s='';
 P.forEach(function(p,i){p.x=i<5?344:256;p.y=i<5?YS[i]:YS[9-i]});
 s+='<svg viewBox="0 0 600 574" role="group" aria-label="Diagram of the Campus Loop: ten stops on a loop off the main line"><rect class="cbg" width="600" height="574"/>';
 s+='<circle class="cglow" cx="300" cy="356" r="168"/><path class="clawn" d="M0,574V548Q150,520 300,542T600,534V574Z"/>';
 s+='<path class="ccase" d="M-10,84H610"/><path class="cseg cmain" d="M-10,84H610"/>';
 s+='<path class="ccase" d="M430,84Q430,136 500,136H610"/><path class="cseg" style="stroke:var(--cS)" d="M430,84Q430,136 500,136H610"/>';
 s+='<path class="ccase" style="stroke-width:16" d="M300,84V156"/><path class="cwalk" d="M300,96V150"/>';
 s+='<path class="ccase" style="stroke-linecap:butt" d="M256,200V510A44,44 0 0 0 344,510V200A44,44 0 0 0 256,200Z"/>';
 s+='<path class="cseg g1" d="M300,156A44,44 0 0 1 344,200V320"/><path class="cseg g2" d="M344,320V460"/><path class="cseg g3" d="M344,460V510A44,44 0 0 1 256,510V390"/><path class="cseg g4" d="M256,390V200A44,44 0 0 1 300,156"/>';
 s+='<a href="index.html" aria-label="Main line: back to the Karani Line"><circle class="cjn" cx="300" cy="84" r="15"/><text class="cink" x="34" y="54" font-size="26" font-weight="900" letter-spacing="1.5">MAIN LINE</text><text class="cmut" x="34" y="122" font-size="12.5" font-weight="700" letter-spacing="2.5">CHANGE FOR THE STATIONS</text></a>';
 s+='<a href="projects.html" aria-label="Projects branch"><circle class="cbul" cx="470" cy="136" r="15" style="fill:var(--cS)"/><text class="cbult" x="470" y="143">P</text><text class="cmut" x="578" y="170" font-size="12.5" font-weight="700" letter-spacing="2.5" text-anchor="end">PROJECTS BRANCH</text></a>';
 s+='<circle class="cbul" cx="340" cy="124" r="15" style="fill:var(--teal)"/><text class="cbult" x="340" y="131">C</text>';
 P.forEach(function(p,i){var r=i<5,tx=r?p.x+26:p.x-26,an=r?'start':'end';
  s+='<g class="cst" tabindex="0" role="button" data-id="'+p.id+'" aria-label="Stop '+p.n+', '+esc(p.org)+': open the poster"><rect x="'+(r?p.x-22:20)+'" y="'+(p.y-30)+'" width="'+(r?258:258)+'" height="60" fill="transparent"/>'+
   '<circle class="ring" cx="'+p.x+'" cy="'+p.y+'" r="14"/><text class="num" x="'+p.x+'" y="'+(p.y+4.6)+'">'+p.n+'</text>'+
   '<text class="cnm cink chalo" x="'+tx+'" y="'+(p.y-1)+'" text-anchor="'+an+'">'+esc(p.short.toUpperCase())+'</text>'+
   '<text class="csub cmut chalo" x="'+tx+'" y="'+(p.y+15)+'" text-anchor="'+an+'">'+esc(p.d.sub.toUpperCase())+'</text></g>'});
 $('#cm').innerHTML=s+'</svg>';
 /* draft: alternative hero posters, chosen with ?hero=<id> (assets/chero-*.js) */
 (function(){var C=window.CHERO||{},ids=['map','ring','board','strip'].filter(function(k){return C[k]}),q=new URLSearchParams(location.search).get('hero'),h=C[q];
  if(h){var H=$('.chero');H.classList.add('chero-'+q);if(h.css){var st=document.createElement('style');st.textContent=h.css;document.head.appendChild(st)}
   $('#cm').innerHTML=h.render(P);var t=h.title||{},h1=H.querySelector('header h1'),sp=H.querySelector('header p');
   if(t.big)h1.innerHTML=(t.small?'<small>'+esc(t.small)+'</small>':'')+esc(t.big);if(t.sub&&sp)sp.textContent=t.sub}
  if(ids.length){var b=document.createElement('div');b.style.cssText='position:fixed;left:8px;bottom:44px;z-index:50;background:#fff;border:1.5px solid #111;border-radius:99px;padding:5px 10px;font:700 12px Helvetica,Arial,sans-serif;display:flex;gap:8px;align-items:center';
   b.innerHTML='Poster &middot; draft '+[['','Current']].concat(ids.map(function(k){return [k,C[k].name||k]})).map(function(x){return '<a href="campus.html'+(x[0]?'?hero='+x[0]:'')+'" style="color:#111;padding:2px 7px;border-radius:99px;text-decoration:none;border:1px solid #111;'+((q||'')==x[0]||(!h&&!x[0])?'background:#111;color:#fff':'')+'">'+esc(x[1])+'</a>'}).join('');document.body.appendChild(b)}})();

 /* ---- wall of ten ---- */
 $('#cwall').innerHTML=P.map(function(p){return '<button class="po" data-id="'+p.id+'" aria-label="Stop '+p.n+', '+esc(p.org)+': open the poster"><span class="pw grain">'+p.svg()+'</span><span class="cap"><span>'+esc(p.org)+'<small>'+esc(p.role)+'</small></span></span></button>'}).join('');

 /* ---- stop by stop ---- */
 $('#clist').innerHTML=GROUPS.map(function(g,gi){var L=P.filter(function(p){return p.g==gi});
  return '<h3 class="cgrp g'+(gi+1)+'" id="part-'+(gi+1)+'"><span>'+esc(g)+' <small>'+(L.length>1?'Stops '+L[0].n+' to '+L[L.length-1].n:'Stop '+L[0].n)+'</small></span></h3><ol class="cstops g'+(gi+1)+'" start="'+L[0].n+'">'+L.map(function(p){
   return '<li><span class="dot" aria-hidden="true">'+p.n+'</span><div class="body"><h3>'+esc(p.org)+'</h3><p class="rl">'+esc(p.role)+'</p><p>'+esc(p.about)+'</p>'+(p.mine?'<p class="mine"><b>What I did</b>'+esc(p.mine)+'</p>':'')+
    '<button class="cmore" data-id="'+p.id+'" aria-label="'+esc(p.org)+': read the small print">Read the small print</button></div>'+
    '<button class="cmini" data-id="'+p.id+'" tabindex="-1" aria-hidden="true"><span class="pw grain">'+p.svg()+'</span></button></li>'}).join('')+'</ol>'}).join('');

 /* ---- detail dialog ---- */
 function openP(id){var i=P.map(function(p){return p.id}).indexOf(id);if(i<0)return;var p=P[i],pv=P[(i+n-1)%n],nx=P[(i+1)%n];
  $$('.cst,.cwall .po').forEach(function(g){g.classList.toggle('on',g.dataset.id==id)});
  KL.show('<div class="big"><span class="pw grain">'+p.svg(1)+'</span><div class="small"><p class="lab k">Stop '+p.n+' of '+n+' &middot; Campus Loop &middot; '+esc(GROUPS[p.g])+'</p><h2>'+esc(p.org)+'</h2><p class="tagline">'+esc(p.role)+'</p>'+
   '<p class="csec">About the stop</p><p class="lead">'+esc(p.about)+'</p>'+(p.mine?'<p class="csec">What I did</p><p class="lead">'+esc(p.mine)+'</p>':'')+
   '<p class="terms">The small print: this poster is one of '+n+' on the Campus Loop of the Karani Line, a personal site and not a real railway. The picture is a generic scene, not the organization\u2019s own artwork, and this site is not affiliated with the organization. No ticket required.</p>'+
   '<div class="pn"><button data-go="'+pv.id+'">&larr; '+esc(pv.short)+'</button><button data-go="'+nx.id+'">'+esc(nx.short)+' &rarr;</button></div></div></div>','Poster: '+p.org,'#'+p.id,{prev:function(){openP(pv.id)},next:function(){openP(nx.id)},go:openP})}
 KL.onclose=function(){$$('.cst,.cwall .po').forEach(function(g){g.classList.remove('on')})};
 $$('[data-id]').forEach(function(b){b.addEventListener('click',function(){openP(b.dataset.id)});if(b.classList.contains('cst'))b.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();openP(b.dataset.id)}})});
 function route(){var h=location.hash.slice(1);if(!h)return;if(P.some(function(p){return p.id==h}))return openP(h);var el=document.getElementById(h);if(el){var r=document.documentElement.style;r.scrollBehavior='auto';el.scrollIntoView();r.scrollBehavior=''}}
 route();addEventListener('hashchange',route);
};
})();
