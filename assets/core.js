/* Work map: only the places Shaun worked, plus Bronx Science and Princeton. Needs content.js (SITE), ../maps/map.js (MAP), geo.js (GEO). */
window.WORK=(function(){
const {by}=MAP,G=GEO.pt;G.fh=[937.2,472.7];G.L_qn3=[872,522];
const HOME={p:'fh',name:'Forest Hills',stop:'Forest Hills–71 Av',tr:'F M R E',note:'Born and raised in NYC'};
const LN={W:{name:'Work',c:'#fccc0a',ink:'#000',b:'W'},S:{name:'School',c:'#ff6319',ink:'#fff',b:'S'}};
const RT={dx:12,dy:1,a:'start'},LT={dx:-12,dy:1,a:'end'},DN={dx:0,dy:21,a:'middle'};
const STN={bx:{ln:'S',name:'Bronx Science',stop:'Bedford Park Blvd',tr:'4 D',p:'bx',lab:RT},
 pr:{ln:'S',name:'Princeton',stop:'Princeton',tr:'NJT',p:'pr',lab:LT},
 ffm:{ln:'W',name:'Flushing Food Mart',stop:'Flushing–Main St',tr:'7',p:'ffm',lab:DN},
 bal:{ln:'W',name:'Balyasny',stop:'5 Av/59 St',tr:'N R W',p:'bal',lab:RT},
 nbc:{ln:'W',name:'NBCUniversal',stop:'47–50 Sts–Rockefeller Ctr',tr:'B D F M N Q R W',p:'nbc',lab:RT},
 li:{ln:'W',name:'LinkedIn',stop:'34 St–Herald Sq',tr:'B D F M N Q R W',p:'li',lab:RT},
 dot:{ln:'W',name:'NYC DOT',stop:'City Hall',tr:'N Q R W',p:'u3',lab:RT}};
const LINE={S:['bx','pr'],W:['ffm','bal','nbc','li','dot']};
const ROUTE={W:['ffm','w0','w1b','w1','w2','bal','nbc','li','u1','u2','u3'],S:['bx','s1','s2','s3','s4','penn','s5','sec','nwk','eliz','rah','metro','nb','pr']};
const RAIL=['penn','s5','sec','nwk','eliz','rah','metro','nb','pj','ham','tre'];
const RST=[['penn','Penn Station',-9,-7,'end'],['sec','Secaucus',0,-10,'middle'],['nwk','Newark Penn',10,13,'start'],['metro','Metropark',10,13,'start'],['nb','New Brunswick',10,13,'start'],['pj','Princeton Jct',8,14,'start'],['tre','Trenton',10,4,'start']];
const BUL=[['W','ffm',0,-24],['W','u3',0,26],['S','bx',22,-22],['S','pr',0,-26]];
const GEOTX=[['boro sm','MANHATTAN','L_man2',-62],['boro','THE BRONX','L_bx',0],['boro','QUEENS','L_qn3',0],['boro','BROOKLYN','L_bk',0],['boro','STATEN ISLAND','L_si',0],['boro','NEW JERSEY','L_nj',0],
 ['wtr','Hudson River','L_hud',-62],['wtr','Upper Bay','L_bay',0],['wtr','Atlantic Ocean','L_atl',0],['wtr','Raritan Bay','L_rar',0],['wtr','Long Island Sound','L_lis',-28],['wtr','Jamaica Bay','L_jam',0]];
const TC={B:'#ff6319',D:'#ff6319',F:'#ff6319',M:'#ff6319',N:'#fccc0a',Q:'#fccc0a',R:'#fccc0a',W:'#fccc0a','7':'#b933ad','4':'#00933c',E:'#0039a6'};
const mk=(id,st,org,y0,y1,tags,o)=>Object.assign({id,st,ln:STN[st].ln,org,role:by[id].role.replace(/\.$/,''),what:by[id].what,when:by[id].when,yr:by[id].yr,y0,y1,tags},o||{});
const ITEMS=[mk('ffm','ffm','Flushing Food Mart',2018,2022,['Retail','Four years'],{role:'Cashier'}),
 mk('bx','bx','The Bronx High School of Science',2019,2023,['Math Bulletin','Cybersecurity Club','Congressional Debate'],{role:'Editor-in-Chief of the Math Bulletin',when:'High school'}),
 mk('dot','dot','NYC Department of Transportation',2022,2022,['Data science','Vision Zero']),
 mk('bpe','bal','Balyasny Asset Management',2023,2023,['Private equity','Cybersecurity','LLMs']),
 mk('pr','pr','Princeton University',2023,2027,['Computer Science','Tower Club','Daily Princetonian'],{role:'B.S.E. in Computer Science'}),
 mk('bq','bal','Balyasny Asset Management',2024,2024,['Quant research','Leveraged ETFs','Semiconductors']),
 mk('nbc','nbc','NBCUniversal',2025,2025,['Peacock','ML recommendations','AI search']),
 mk('li','li','LinkedIn',2026,2026,['Feed Recommendations','Software engineering'])].sort((a,b)=>a.yr-b.yr);
ITEMS.forEach((x,i)=>x.i=i);
const NS='http://www.w3.org/2000/svg',el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
function path(p,r){let d='M'+p[0];for(let i=1;i<p.length-1;i++){const a=p[i-1],b=p[i],c=p[i+1],la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),u=[(a[0]-b[0])/la,(a[1]-b[1])/la],v=[(c[0]-b[0])/lc,(c[1]-b[1])/lc];
  if(Math.abs(u[0]*v[1]-u[1]*v[0])<.02||!r){d+='L'+b;continue}const k=Math.min(r,la/2),m=Math.min(r,lc/2);d+=`L${b[0]+u[0]*k},${b[1]+u[1]*k}Q${b},${b[0]+v[0]*m},${b[1]+v[1]*m}`}return d+'L'+p[p.length-1]}
const col=k=>`var(--c${k},${LN[k].c})`,bul=k=>`<i class="b" style="background:${col(k)};color:${LN[k].ink}">${LN[k].b}</i>`;
const trains=st=>STN[st].tr=='NJT'?'<span class="njt">NJT</span>':STN[st].tr.split(' ').map(t=>`<i class="b t" style="background:${TC[t]};color:${TC[t]=='#fccc0a'?'#000':'#fff'}">${t}</i>`).join('');
function map(host,o={}){host.insertAdjacentHTML('afterbegin','<svg class="map" role="group" aria-label="Subway-style map of the places Shaun has worked and studied, drawn over New York and New Jersey"></svg>');
  const svg=host.querySelector('svg.map');svg.setAttribute('viewBox',(o.vbox||[0,0,...GEO.vb]).join(' '));svg.setAttribute('preserveAspectRatio',o.par||'xMidYMid meet');
  const g0=el('g',{},svg);el('rect',{x:-900,y:-900,width:GEO.vb[0]+1800,height:GEO.vb[1]+1800,style:'fill:var(--water)'},g0);
  el('path',{class:'land',d:GEO.land},g0);el('path',{class:'water wt',d:GEO.water,'fill-rule':'evenodd'},g0);el('path',{class:'park',d:GEO.parks},g0);el('path',{class:'water',d:GEO.lakes},g0);
  GEOTX.forEach(([c,t,k,r])=>{const [x,y]=G[k];el('text',{class:c,x,y,'text-anchor':'middle',transform:`rotate(${r} ${x} ${y})`},g0).textContent=t});
  const pts=a=>a.map(k=>G[k]),R=o.radius==null?26:o.radius,P={};
  el('path',{class:'rail',d:path(pts(RAIL),18)},svg);el('path',{class:'rail',d:path(pts(['pj','pr']),0)},svg);
  for(const k in LN){const d=path(pts(ROUTE[k]),R);if(o.casing)el('path',{class:'case',d},svg);P[k]=el('path',{class:'ln','data-ln':k,d,style:`stroke:${col(k)}`},svg)}
  RST.forEach(([k,n,dx,dy,a])=>{const [x,y]=G[k];el('rect',{class:'railst',x:x-3.6,y:y-3.6,width:7.2,height:7.2},svg);el('text',{class:'railtx',x:x+dx,y:y+dy,'text-anchor':a},svg).textContent=n});
  BUL.forEach(([k,id,dx,dy])=>{const [x0,y0]=G[id],x=x0+dx,y=y0+dy,g=el('g',{class:'bul'},svg);el('rect',{x:x-10,y:y-10,width:20,height:20,rx:o.roundBul?10:2,style:`fill:${col(k)}`},g);el('text',{x,y:y+4.6,'text-anchor':'middle',style:`fill:${LN[k].ink}`},g).textContent=LN[k].b});
  const extra=el('g',{class:'extra'},svg),nodes={},api={svg,nodes,extra,sel:null,cbs:[],el,pt:st=>G[STN[st].p],on(f){api.cbs.push(f)},
    pick(st,src){api.sel=st;for(const k in nodes)nodes[k].classList.toggle('on',k==st);api.cbs.forEach(f=>f(st,src))}};
  for(const st in STN){const s=STN[st],[x,y]=G[s.p],lb=(o.lab&&o.lab[st])||s.lab,g=nodes[st]=el('g',{class:'st ring',tabindex:0,role:'button','aria-label':`${s.name}, ${s.stop} station, ${LN[s.ln].name} line`},svg);
    el('circle',{class:'hit',cx:x,cy:y,r:14},g);el('circle',{class:'mk',cx:x,cy:y,r:6.2},g);
    if(!o.nolabels){const t=el('text',{x:x+lb.dx,y:y+lb.dy,'text-anchor':lb.a},g);el('tspan',{class:'nm'},t).textContent=s.name;el('tspan',{class:'sv',x:x+lb.dx,dy:10},t).textContent=s.stop==s.name?'NJ Transit':s.stop}
    g.addEventListener('click',()=>api.pick(st,'map'));g.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();api.pick(st,'map')}})}
  if(o.train){const wp=P.W,tot=wp.getTotalLength(),LEN={};for(const st of LINE.W){const [x,y]=G[STN[st].p];let b=0,bd=1e9;for(let l=0;l<=tot;l+=2){const q=wp.getPointAtLength(l),d=(q.x-x)**2+(q.y-y)**2;if(d<bd){bd=d;b=l}}LEN[st]=b}
    const tr=el('g',{class:'train'},svg);el('rect',{x:-11,y:-7,width:22,height:14,rx:4},tr);el('rect',{class:'win',x:-7,y:-4,width:14,height:5,rx:1},tr);let at=null,raf=0;
    const put=(x,y)=>tr.setAttribute('transform',`translate(${x} ${y})`);
    api.ride=(st,ms=1400)=>{cancelAnimationFrame(raf);const [x,y]=G[STN[st].p];if(at==null||!(st in LEN)||!(at in LEN)||matchMedia('(prefers-reduced-motion:reduce)').matches){put(x,y);at=st;return}
      const a=LEN[at],b=LEN[st],t0=performance.now();at=st;(function f(t){const u=Math.min(1,(t-t0)/ms),e=u<.5?2*u*u:1-2*(1-u)*(1-u),q=wp.getPointAtLength(a+(b-a)*e);put(q.x,q.y);if(u<1)raf=requestAnimationFrame(f)})(t0)}}
  return api}
const roleHTML=(it,h='h3')=>`<article class="role" data-id="${it.id}"><span class="yr">${it.when}</span><${h}>${it.org}</${h}><p class="rl">${it.role}</p><p>${it.what}</p><p class="tags">${it.tags.map(t=>`<span>${t}</span>`).join('')}</p><p class="at">${bul(it.ln)}${STN[it.st].stop} ${trains(it.st)}</p></article>`;
const at=st=>ITEMS.filter(x=>x.st==st);
const esc=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const RE=[['End of the path. ',''],['This site is that ride','This map is every stop since'],['lined up like boats at the pier','one after another'],['Dock the bike and say hello','Last stop. Step off and say hello'],['The long, shady stretch. ','']];
function pages(host,label){const want=['About','Projects','Campus','Writing','Contact'],P=SITE.stops.filter(s=>want.includes(s.sec)).map(s=>({sec:s.sec,html:RE.reduce((t,[x,y])=>t.split(x).join(y),s.html)}));
  if(SITE.resume)P.push({sec:'Resume',html:'<pre>'+esc(SITE.resume)+'</pre>'});
  let d=document.querySelector('dialog.pgd');if(!d){d=document.createElement('dialog');d.className='pgd';d.innerHTML='<header><b></b><button aria-label="Close">Close ✕</button></header><div class="pg"></div>';document.body.append(d);
    d.querySelector('button').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target==d)d.close()})}
  const open=(t,h)=>{d.querySelector('b').textContent=t;d.querySelector('.pg').innerHTML=h;d.showModal();d.querySelector('.pg').scrollTop=0};
  if(host){host.classList.add('pgnav');host.innerHTML=(label?`<small>${label}</small>`:'')+P.map((p,i)=>`<button data-i="${i}">${p.sec}</button>`).join('');host.querySelectorAll('button').forEach(b=>b.onclick=()=>open(P[b.dataset.i].sec,P[b.dataset.i].html))}
  return open}
const FINE='A personal site, not an official transit map. Shapes: US Census Bureau and &copy; OpenStreetMap contributors.';
return {HOME,LN,STN,LINE,ITEMS,TC,map,bul,trains,roleHTML,at,pages,FINE,G}})();
