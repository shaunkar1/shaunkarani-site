/* The Karani Line: Campus hero option "ring" (The big loop). One thick circle line in four group colours, ten roundels
   evenly spaced, names lettered around the outside, a flat-colour gateway scene in the middle. Generic scene, no crests. */
window.CHERO=window.CHERO||{};
window.CHERO['ring']=(function(){
var W=600,H=626,CX=300,CY=336,R=196,D=Math.PI/180;
function f(v){return Math.round(v*10)/10}
function pt(a,r){return f(CX+r*Math.sin(a*D))+','+f(CY-r*Math.cos(a*D))}
function arc(a1,a2,r){return 'M'+pt(a1,r)+'A'+r+','+r+' 0 0 '+(a2>a1?1:0)+' '+pt(a2,r)}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
/* break a label into at most two lines at the space nearest the middle */
function two(t,max){t=String(t).toUpperCase();if(t.length<=max||t.indexOf(' ')<0)return [t];var m=t.length/2,b=-1;
 for(var i=0;i<t.length;i++)if(t[i]==' '&&(b<0||Math.abs(i-m)<Math.abs(b-m)))b=i;return [t.slice(0,b),t.slice(b+1)]}
function S(st,d){return '<path style="'+st+'" d="'+d+'"/>'}
function C(st,x,y,r){return '<circle style="'+st+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>'}
function tree(x,y,r){return '<rect style="fill:var(--navy)" x="'+(x-3)+'" y="'+y+'" width="6" height="'+(r+34)+'"/>'+C('fill:var(--teal)',x,y,r)}
function pine(x,y,h){var w=h*.52,s='<rect style="fill:var(--navy)" x="'+(x-2.5)+'" y="'+(y-4)+'" width="5" height="12"/>';
 for(var i=0;i<3;i++){var b=y-i*h*.26,ww=w*(1-i*.22);s+='<polygon style="fill:var(--teal)" points="'+f(x-ww/2)+','+f(b)+' '+f(x+ww/2)+','+f(b)+' '+x+','+f(b-h*.46)+'"/>'}return s}
function gull(x,y,k){return S('fill:none;stroke:var(--navy);stroke-width:2.6;stroke-linecap:round','M'+x+','+y+' q'+6*k+','+(-7*k)+' '+12*k+',0 q'+6*k+','+(-7*k)+' '+12*k+',0')}
function tower(x){var s='<rect style="fill:var(--navy)" x="'+(x-19)+'" y="-66" width="38" height="150"/>';
 [-19,-5,9].forEach(function(o){s+='<rect style="fill:var(--navy)" x="'+(x+o)+'" y="-78" width="10" height="14"/>'});
 s+='<rect style="fill:var(--paper)" x="'+(x-19)+'" y="-50" width="38" height="4"/>';
 s+='<path style="fill:var(--must)" d="M'+(x-5)+',-14v-16a5,5 0 0 1 10,0v16Z"/><path style="fill:var(--must)" d="M'+(x-5)+',36v-16a5,5 0 0 1 10,0v16Z"/>';return s}
/* the picture in the middle: sun, trees, an arched gateway and the path through it (drawn around 0,0, clipped to the ring) */
function scene(){var s='<g transform="translate('+CX+','+CY+')" clip-path="url(#chr-clip)" aria-hidden="true">';
 s+=C('fill:var(--paper2)',0,0,R);
 s+=C('fill:var(--must)',0,-52,104)+C('fill:none;stroke:var(--must);stroke-width:5',0,-52,120)+C('fill:none;stroke:var(--must);stroke-width:2.5',0,-52,134);
 s+=gull(-128,-74,1)+gull(-96,-52,.7)+gull(104,-98,.8);
 s+=S('fill:var(--park)','M-200,60Q-120,18 -40,50T200,34V200H-200Z');
 s+=tree(-136,6,40)+tree(134,14,34)+tree(-92,34,24)+pine(98,84,74)+pine(-172,84,60)+pine(170,84,56);
 s+='<rect style="fill:var(--teal)" x="-200" y="56" width="400" height="28"/>'+'<rect style="fill:var(--navy)" x="-200" y="52" width="400" height="5"/>';
 s+=tower(-66)+tower(66);
 s+=S('fill:var(--red)','M-48,84V-40L0,-84L48,-40V84Z')+S('fill:none;stroke:var(--navy);stroke-width:5;stroke-linejoin:miter','M-50,-38L0,-84L50,-38');
 s+=C('fill:var(--paper)',0,-44,9)+C('fill:var(--navy)',0,-44,4);
 s+=S('fill:var(--must);stroke:var(--paper);stroke-width:5;stroke-linejoin:round','M-28,84V22Q-28,-6 0,-22Q28,-6 28,22V84Z');
 s+=S('fill:var(--park)','M-200,84H200V200H-200Z')+'<rect style="fill:var(--navy)" x="-200" y="82" width="400" height="4"/>';
 s+=S('fill:var(--paper)','M-28,86H28L104,200H-104Z')+S('fill:none;stroke:var(--navy);stroke-width:2.5;stroke-dasharray:9 8','M0,96V200');
 s+=S('fill:var(--teal)','M-200,200V150Q-150,118 -108,150T-60,200Z')+S('fill:var(--teal)','M200,200V140Q150,112 112,146T64,200Z');
 return s+'</g>'}

function render(P){var n=P.length,step=360/n,defs='',lab='',s='',i;
 /* arcs: one colour per group, changing half way between the last stop of one group and the first of the next */
 var ang=P.map(function(p,i){return step/2+i*step}),segs='',a0=0;
 for(i=0;i<n;i++){var last=i==n-1||P[i+1].g!=P[i].g;if(!last)continue;var a1=i==n-1?360:ang[i]+step/2;
  for(var a=a0;a<a1-.01;a+=90){var b=Math.min(a+90,a1);segs+='<path class="cseg g'+(P[i].g+1)+'" d="'+arc(a,b+(b<a1?.4:0),R)+'"/>'}a0=a1}
 P.forEach(function(p,i){var a=ang[i],top=a<=90||a>=270,nm=two(p.short,12),rl=two((p.d&&p.d.sub)||p.role||'',19),id='chr-'+i+'-',k=0;
  /* lines stack outward from the ring: top half reads name over role, so the role sits nearest the line; bottom half the name does */
  function stack(L,m){var r=R+25.5,t='';if(top)L=L.slice().reverse();
   L.forEach(function(w,j){if(j&&L[j-1].h!=w.h)r+=2.5;var br=top?r:r+w.h;defs+='<path id="'+id+m+k+'" d="'+(top?arc(a-44,a+44,f(br)):arc(a+44,a-44,f(br)))+'"/>';
    t+='<text class="'+w.c+'" text-anchor="middle"><textPath href="#'+id+m+k+'" startOffset="50%">'+esc(w.t)+'</textPath></text>';k++;r+=w.h+w.g});return t}
  /* two letterings: names with roles for the full-size poster, larger names alone for a phone (the CSS shows one of them) */
  var tx='<g class="chr-d">'+stack(nm.map(function(t){return {t:t,c:'cnm cink chalo',h:14.5,g:5}}).concat(rl.map(function(t){return {t:t,c:'csub cmut chalo',h:7.2,g:4.2}})),'d')+'</g>'+
   '<g class="chr-m">'+stack(nm.map(function(t){return {t:t,c:'cnm cink chalo',h:16,g:5.5}}),'m')+'</g>';
  var pp=pt(a,R).split(',');
  lab+='<g class="cst" tabindex="0" role="button" data-id="'+esc(p.id)+'" aria-label="Stop '+p.n+', '+esc(p.org)+': open the poster">'+
   '<rect x="'+(CX-52)+'" y="'+(CY-R-96)+'" width="104" height="124" fill="transparent" transform="rotate('+a+' '+CX+' '+CY+')"/>'+
   '<path fill="transparent" d="M'+pt(a-17,R-26)+'L'+pt(a-17,R+96)+'A'+(R+96)+','+(R+96)+' 0 0 1 '+pt(a+17,R+96)+'L'+pt(a+17,R-26)+'Z"/>'+
   '<circle class="ring" cx="'+pp[0]+'" cy="'+pp[1]+'" r="19.5"/><text class="num" x="'+pp[0]+'" y="'+f(+pp[1]+7)+'">'+p.n+'</text>'+tx+'</g>'});
 s+='<svg viewBox="0 0 '+W+' '+H+'" role="group" aria-label="Diagram of the Campus Loop: ten stops on one big loop off the main line"><defs><clipPath id="chr-clip"><circle r="'+(R-4)+'"/></clipPath>'+defs+'</defs>';
 s+='<rect class="cbg" width="'+W+'" height="'+H+'"/>';
 /* main line across the top, the Projects branch, and the short connector down to the loop */
 s+='<path class="ccase" d="M-10,30H610"/><path class="cseg cmain" d="M-10,30H610"/>';
 s+='<path class="ccase" d="M470,30Q470,76 530,76H610"/><path class="cseg" style="stroke:var(--cS)" d="M470,30Q470,76 530,76H610"/>';
 s+='<path class="ccase" style="stroke-width:18" d="M300,30V'+(CY-R)+'"/><path class="cwalk" d="M300,46V'+(CY-R-18)+'"/>';
 s+=scene();
 s+='<circle class="ccase" style="stroke-width:32;stroke-linecap:butt" cx="'+CX+'" cy="'+CY+'" r="'+R+'"/>'+segs;
 s+='<a href="index.html" aria-label="Main line: back to the Karani Line"><rect x="0" y="6" width="330" height="70" fill="transparent"/><circle class="cjn" cx="300" cy="30" r="15"/><text class="cink" x="22" y="68" font-size="24" font-weight="900" letter-spacing="1.5">MAIN LINE</text><text class="cmut" x="22" y="85" font-size="11" font-weight="700" letter-spacing="2">CHANGE HERE</text></a>';
 s+='<a href="projects.html" aria-label="Projects branch"><rect x="440" y="6" width="160" height="112" fill="transparent"/><circle class="cbul" cx="548" cy="76" r="15" style="fill:var(--cS)"/><text class="cbult" x="548" y="83">P</text><text class="cmut" x="580" y="109" font-size="11" font-weight="700" letter-spacing="2" text-anchor="end">PROJECTS BRANCH</text></a>';
 s+='<circle class="cbul" cx="300" cy="80" r="14" style="fill:var(--teal)"/><text class="cbult" x="300" y="86.5" style="font-size:18px">C</text>';
 return s+lab+'</svg>'}

return {name:'The big loop',note:'One thick circle line in four colours, ten roundels, names lettered around it, a gateway scene in the middle.',
 title:{small:'Go round on the',big:'Campus Loop',sub:'Ten stops \u00b7 Princeton, N.J.'},
 css:'.chero-ring #cm{aspect-ratio:600/626}'+
  '@media(min-width:1001px){.hero.chero-ring{width:min(46vw,calc((100vh - 304px)*.9))}}'+
  '.chero-ring .cst .ring{stroke-width:5.5}'+
  '.chero-ring .cst .num{font-size:20px}'+
  '.chero-ring .cst .cnm{font-size:19.5px;letter-spacing:.6px}'+
  '.chero-ring .cst .csub{display:inline;font-size:9.6px;letter-spacing:1px}'+
  '.chero-ring #cm .chalo{stroke-width:4px}'+
  '.chero-ring .chr-m{display:none}'+
  '@media(max-width:560px){.chero-ring .chr-d{display:none}.chero-ring .chr-m{display:inline}.chero-ring .chr-m .cnm{font-size:20.25px;letter-spacing:.4px}}',
 render:render};
})();
