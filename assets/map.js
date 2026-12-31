/* Shared data + drawing engine for the eight maps. Needs content.js (window.SITE) loaded first. */
window.MAP=(function(){
const LINES={W:{name:'Work',c:'#0039a6'},S:{name:'School',c:'#ff6319'},P:{name:'Projects',c:'#00933c'},C:{name:'Campus & community',c:'#b933ad'}};
const ST=[
 {id:'ffm',ln:'W',name:'Flushing Food Mart',when:'2018 – 2022',yr:2018,role:'Cashier, stocker, attendant.',what:'Four years behind the register in Flushing. Where everything else started.'},
 {id:'dot',ln:'W',name:'NYC DOT',when:'Summer 2022',yr:2022.5,role:'Data Science Intern, Transportation Bureau.',what:"Worked on hit-and-run data for Vision Zero, the city's program to end traffic deaths."},
 {id:'bpe',ln:'W',name:'Balyasny · Private Equity',when:'Summer 2023',yr:2023.5,role:'Private Equity Summer Associate.',what:'Researched cybersecurity and large language models at Balyasny Asset Management.'},
 {id:'cip',ln:'W',name:'Code in Place',when:'Spring 2024',yr:2024.2,role:'Student Instructor.',what:"Taught a section of Stanford's CS106A through Code in Place."},
 {id:'bq',ln:'W',name:'Balyasny · Quant',when:'Summer 2024',yr:2024.55,role:'Quantitative Research Summer Associate.',what:'Back at Balyasny, this time on leveraged ETFs and semiconductors.'},
 {id:'nbc',ln:'W',name:'NBCUniversal',when:'Summer 2025',yr:2025.5,role:'Technology Intern, Peacock.',what:'ML content recommendation algorithms and AI search, plus NBA on Peacock.'},
 {id:'ant',ln:'W',name:'Anthropic',when:'2026',yr:2026.12,role:'Campus Growth.',what:'Scaling Claude at Princeton across spring and fall 2026.'},
 {id:'li',ln:'W',name:'LinkedIn',when:'Summer 2026',yr:2026.5,role:'Software Engineer Intern.',what:'Feed Recommendations, in the New York office.'},
 {id:'bx',ln:'S',name:'Bedford Park Blvd',sub:'Bronx Science',when:'High school',yr:2019.7,hub:'subway',role:'The Bronx High School of Science.',what:'Bedford Park Blvd is the stop for Bronx Science: the B and D on the Grand Concourse, with the 4 a short walk away. Editor-in-Chief of the Math Bulletin, president of the Cybersecurity and Ethical Hacking Club, Congressional Debate, and the Math and Computer Science Research Program.'},
 {id:'pr',ln:'S',name:'Princeton',sub:'NJ Transit',when:'2023 – 2027',yr:2023.7,hub:'rail',role:'B.S.E. in Computer Science, Princeton University.',what:'Princeton station is the end of the Dinky, the short NJ Transit shuttle from Princeton Junction on the Northeast Corridor. Arrived in 2023. Tower Club, Outdoor Action, the Daily Princetonian, and the University Store Board of Trustees along the way.'},
 {id:'cs',ln:'S',name:'Declared CS',when:'Spring 2025',yr:2025.3,role:'Six major switches later.',what:'Officially declared Computer Science at the end of sophomore year, and found a strong sense of direction with it.'},
 {id:'grad',ln:'S',name:'Class of 2027',when:'May 2027',yr:2027.4,role:'Last stop on this line.',what:'Graduation. This is a terminal station; all passengers must leave the train.'},
 {id:'kin',ln:'P',name:'KinVoice',when:'2026',yr:2026.1,role:'Winner, Emory Hacks.',what:'For people whose way of speaking is only understood by those closest to them. A caregiver records one short conversation and does a little labeling, and KinVoice turns that into something a teacher, doctor or new caregiver can understand.'},
 {id:'rad',ln:'P',name:'RADAR',when:'2026',yr:2026.42,role:'CEE 420, Princeton.',what:"Road Assessment and Damage Analysis for Repairs: computer vision that spots cracks and potholes from a phone on the dashboard, and a map that ranks Princeton's roads by the damage it found."},
 {id:'com',ln:'P',name:'Comida',when:'',yr:2025.6,role:'Community.',what:'Helping people facing food insecurity find food near them.'},
 {id:'new',ln:'P',name:'New',when:'',yr:2026.9,open:1,role:'',what:''},
 {id:'clash',ln:'C',name:'Congressional Clash',when:'2021 – now',yr:2021.5,role:'Director.',what:'Debate tournaments for high-schoolers where every registration dollar goes to Doctors Without Borders.'},
 {id:'sh',ln:'C',name:'Schoolhouse.world',when:'2022 – now',yr:2022.6,role:'Volunteer SAT tutor.',what:'Free group tutoring for more than 200 students in 14 countries.'},
 {id:'hack',ln:'C',name:'HackPrinceton',when:'2023 – 24',yr:2023.9,role:'Operations, then Director of Partnerships.',what:'Raised over $80,000 from partners like Capital One, D. E. Shaw and Google Cloud Security, and helped build New to Tech for first-time hackers.'},
 {id:'yc',ln:'C',name:'Startup School East',when:'2024',yr:2024.6,role:'Built the Princeton link to Y Combinator.',what:'Led 50 students to Startup School East in Boston.'},
 {id:'bt',ln:'C',name:'Business Today',when:'2025',yr:2025.15,role:'Assistant Director of Student Relations.',what:'Ran the 50th International Conference: 150 student leaders, picked from tens of thousands of applicants, with business executives for three days.'},
 {id:'ppe',ln:'C',name:'Princeton Private Equity',when:'2025',yr:2025.55,role:'Co-founder.',what:'A club to open up private markets: sessions on LBOs, recapitalizations, deal structures and value creation, with guest speakers from the industry.'},
 {id:'career',ln:'C',name:'Career Development',when:'2025',yr:2025.95,role:'Peer Career Adviser.',what:'Workshops on resumes, networking, and breaking into tech and finance.'}];
ST.forEach((s,i)=>s.i=i);const by=Object.fromEntries(ST.map(s=>[s.id,s]));
const ORDER={W:['ffm','dot','bpe','cip','bq','nbc','ant','li'],S:['bx','pr','cs','grad'],P:['pr','kin','rad','com','new'],C:['bx','clash','sh','hack','yc','bt','ppe','career']};
const NS='http://www.w3.org/2000/svg',el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
function path(p,r=16){let d='M'+p[0];for(let i=1;i<p.length-1;i++){const a=p[i-1],b=p[i],c=p[i+1],la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),u=[(a[0]-b[0])/la,(a[1]-b[1])/la],v=[(c[0]-b[0])/lc,(c[1]-b[1])/lc];
  if(Math.abs(u[0]*v[1]-u[1]*v[0])<.01){d+='L'+b;continue}const k=Math.min(r,la/2),m=Math.min(r,lc/2);d+=`L${b[0]+u[0]*k},${b[1]+u[1]*k}Q${b},${b[0]+v[0]*m},${b[1]+v[1]*m}`}return d+'L'+p[p.length-1]}
const row=(ids,x0,y,dx)=>Object.fromEntries(ids.map((id,i)=>[id,[x0+i*dx,y]])),col=(ids,x,y0,dy)=>Object.fromEntries(ids.map((id,i)=>[id,[x,y0+i*dy]]));
const UP={rot:-38,dx:10,dy:-13,anchor:'start'},RT={rot:0,dx:17,dy:4,anchor:'start'},LT={rot:0,dx:-17,dy:4,anchor:'end'},DN={rot:0,dx:0,dy:28,anchor:'middle'};
const LAYOUTS={
 diagram:()=>({vb:[1000,590],lab:UP,pos:{...row(ORDER.W,90,170,110),bx:[150,300],pr:[420,300],cs:[640,300],grad:[900,300],kin:[560,400],rad:[680,400],com:[790,400],new:[900,400],...row(ORDER.C.slice(1),180,510,110)},
   route:{P:['pr',[520,400],'kin','rad','com','new'],C:['bx',[90,360],[90,470],[130,510],...ORDER.C.slice(1)]},walk:[['cip','pr']],
   bg(g){el('path',{class:'water',d:'M0,0 H40 C70,150 20,260 50,380 S30,520 60,590 H0 Z'},g);el('path',{class:'water',d:'M1000,430 C960,470 975,540 940,590 H1000 Z'},g)}}),
 vertical:()=>({vb:[1000,700],lab:RT,labs:{...Object.fromEntries(ORDER.W.map(id=>[id,LT])),pr:{...RT,dy:-22},bx:{...RT,dy:-30}},
   pos:{...col(ORDER.W,230,70,80),bx:[430,70],pr:[430,310],cs:[430,470],grad:[430,630],...col(ORDER.P.slice(1),590,390,80),...col(ORDER.C.slice(1),800,150,80)},
   route:{P:['pr',[590,310],'kin','rad','com','new'],C:['bx',[800,70],...ORDER.C.slice(1)]},walk:[['cip','pr']]}),
 poster:()=>({vb:[1250,660],lab:RT,labs:{pr:{...LT,dy:-6},kin:UP,rad:UP,com:UP,new:UP,clash:UP,sh:UP},
   pos:{...col(ORDER.W,960,70,76),bx:[520,120],pr:[520,330],cs:[520,460],grad:[520,590],...row(ORDER.P.slice(1),620,330,86),clash:[410,120],sh:[300,120],...col(['hack','yc','bt','ppe','career'],150,230,82)},
   route:{C:['bx','clash','sh',[150,120],'hack','yc','bt','ppe','career']},walk:[]}),
 geo:()=>({vb:[1000,660],lab:RT,labs:{ffm:UP,dot:UP,bpe:UP,clash:UP,sh:UP,pr:DN,cs:DN,grad:DN},
   pos:{ffm:[900,270],dot:[790,270],bpe:[680,270],...col(['cip','bq','nbc','ant','li'],550,330,60),bx:[650,130],pr:[330,520],cs:[220,520],grad:[110,520],kin:[330,440],rad:[330,360],com:[330,280],new:[330,200],clash:[400,80],sh:[290,80],...col(['hack','yc','bt','ppe','career'],80,190,68)},
   route:{W:['ffm','dot','bpe',[550,270],'cip','bq','nbc','ant','li'],S:['bx',[510,130],[510,430],[420,520],'pr','cs','grad'],C:['bx',[600,80],'clash','sh',[80,80],'hack','yc','bt','ppe','career']},walk:[],
   bg(g){el('rect',{class:'water',width:1000,height:660},g);el('path',{class:'land',d:'M0,0 H430 C400,200 445,420 420,660 H0Z'},g);el('rect',{class:'land',x:478,y:40,width:104,height:590,rx:44},g);
     el('path',{class:'land',d:'M610,0 H1000 V180 C860,205 700,190 610,160Z'},g);el('path',{class:'land',d:'M640,215 C760,198 900,205 1000,222 V660 H622 C602,500 612,330 640,215Z'},g);
     [['NEW JERSEY',170,630,0],['Hudson River',452,340,-90],['THE BRONX',850,50,0],['QUEENS',860,430,0],['Not to scale. Stops are in order of time, not place.',640,646,0]].forEach(([t,x,y,r])=>{el('text',{class:'geo',x,y,transform:`rotate(${r} ${x} ${y})`},g).textContent=t})}}),
 time:()=>{const X=y=>70+(y-2018)*96,Y={W:150,S:270,P:380,C:540},pos=Object.fromEntries(ST.map(s=>[s.id,[X(s.yr),Y[s.ln]]]));
   return {vb:[1070,620],lab:UP,pos,route:{P:['pr',[pos.pr[0],380],'com','kin','rad','new'],C:['bx',[pos.bx[0],540],...ORDER.C.slice(1)]},walk:[],
   bg(g){for(let y=2018;y<=2027;y++){el('line',{class:'grid',x1:X(y),x2:X(y),y1:34,y2:600},g);el('text',{class:'yr',x:X(y)+4,y:28},g).textContent=y}}}}};
function draw(svg,name,o={}){const L=LAYOUTS[name](),g0=el('g',{},svg);svg.setAttribute('viewBox',`0 0 ${L.vb}`);L.bg&&L.bg(g0);o.bg&&o.bg(g0,el);
  const pt=x=>typeof x=='string'?L.pos[x]:x;
  for(const k in LINES)el('path',{class:'ln','data-ln':k,d:path((L.route&&L.route[k]||ORDER[k]).map(pt),o.radius),style:`stroke:var(--c${k},${LINES[k].c})`},svg);
  (L.walk||[]).forEach(([a,b])=>el('path',{class:'walk',d:`M${L.pos[a]}L${L.pos[b]}`},svg));
  return ST.map(s=>{const [x,y]=L.pos[s.id],g=el('g',{class:'st'+(s.hub?' hub '+s.hub:'')+(s.open?' open':''),'data-ln':s.hub?'':s.ln,tabindex:0,role:'button','aria-label':`${s.name}${s.sub?', '+s.sub:''}, ${LINES[s.ln].name} line`},svg);
    if(s.hub=='rail'||o.square){const r=s.hub?11:7.5;el('rect',{class:'mk',x:x-r,y:y-r,width:2*r,height:2*r,rx:o.square?0:3},g)}else el('circle',{class:'mk',cx:x,cy:y,r:s.hub?11:8},g);
    const lb=(L.labs&&L.labs[s.id])||L.lab,tx=x+lb.dx,ty=y+lb.dy,t=el('text',{x:tx,y:ty,'text-anchor':lb.anchor,transform:lb.rot?`rotate(${lb.rot} ${tx} ${ty})`:''},g);
    el('tspan',{},t).textContent=s.name;if(s.sub){el('tspan',{class:'sub',x:tx,dy:13},t).textContent=s.sub}return g})}
/* Builds the whole page: map on the left, sign + reader on the right. */
function site(o){const $=s=>document.querySelector(s);
  document.body.insertAdjacentHTML('afterbegin',`<div class="mapwrap"><div class="head"><div><h1>${SITE.name}</h1><p>${o.tag||SITE.tagline+' · every stop so far, on one map'}</p></div><a href="index.html">All eight maps</a></div>${o.custom?'<div id="map"></div>':'<svg id="map" role="group" aria-label="Map of Shaun\'s work, school, projects and campus life"></svg>'}<div class="legend"></div></div>
   <aside><div class="sign"></div><main id="info" class="pg" tabindex="0" aria-live="polite"></main><div class="full"><small>FULL PAGES</small><div></div></div></aside>`);
  let cur=0;const fullB=[];
  const nodes=(o.custom?o.custom($('#map'),i=>pick(i)):draw($('#map'),o.layout,o)).map(n=>[].concat(n));
  nodes.forEach((ns,i)=>ns.forEach(n=>{n.addEventListener('click',()=>pick(i));n.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();pick(i)}})}));
  function pick(i){cur=(i+ST.length)%ST.length;const s=ST[cur],l=LINES[s.ln];nodes.forEach((ns,k)=>ns.forEach(n=>n.classList.toggle('on',k==cur)));fullB.forEach(b=>b.classList.remove('on'));
    const mode=s.hub=='subway'?'<em>Subway · B D 4</em>':s.hub=='rail'?'<em>Rail · the Dinky</em>':'';
    $('.sign').innerHTML=`<small>THIS IS</small><b>${s.name}</b>${s.sub?`<u>${s.sub}</u>`:''}<span><i style="background:var(--c${s.ln},${l.c})">${s.ln}</i>${l.name} line${s.when?' · '+s.when:''}</span>${mode}`;
    $('#info').innerHTML=(s.open?'<p class="lead">This station is still being built.</p><p>Check back soon.</p>':`<p class="lead"><b>${s.role}</b></p><p>${s.what}</p>`)+'<div class="np"><button id="pv">&larr; Previous stop</button><button id="nx">Next stop &rarr;</button></div>';
    $('#pv').onclick=()=>pick(cur-1);$('#nx').onclick=()=>pick(cur+1);$('#info').scrollTop=0}
  for(const k in LINES){const b=document.createElement('button');b.setAttribute('aria-pressed','true');b.innerHTML=`<i style="background:var(--c${k},${LINES[k].c})">${k}</i>${LINES[k].name}`;
    b.onclick=()=>{const on=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',on);document.querySelectorAll(`#map [data-ln="${k}"]`).forEach(e=>e.classList.toggle('dim',!on))};$('.legend').append(b)}
  SITE.stops.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s.sec;fullB.push(b);b.onclick=()=>{nodes.forEach(ns=>ns.forEach(n=>n.classList.remove('on')));fullB.forEach((x,k)=>x.classList.toggle('on',k==i));
    $('.sign').innerHTML=`<small>FULL PAGE</small><b>${s.sec}</b><span>${SITE.name}</span>`;$('#info').innerHTML=s.html;$('#info').scrollTop=0};$('.full div').append(b)});
  document.addEventListener('keydown',e=>{if(e.target.closest('#info'))return;if(e.key=='ArrowRight')pick(cur+1);else if(e.key=='ArrowLeft')pick(cur-1)});
  pick(by.pr.i);return window.__map={pick,get cur(){return cur},nodes}}
return {LINES,ST,ORDER,by,LAYOUTS,draw,site,el}})();
