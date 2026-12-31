/* The Karani Line: Campus hero option "map" (illustrated campus map).
   A flat illustrated park map: lawns, walks, trees, three generic buildings and a lake, with one route
   winding through it from the Main line interchange at the top edge. Ten numbered stations with name plates.
   Usage: add class "chero-map" to .chero, append CHERO.map.css in a <style>, set #cm.innerHTML = CHERO.map.render(ROLES). */
window.CHERO = window.CHERO || {};
window.CHERO['map'] = (function(){
var H=700;
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
/* station x, y, which side the name plate sits on (r l a b), optional plate nudge dx, dy */
var ST=[[92,122,'r'],[205,214,'a',8,0],[410,182,'b',6,0],[536,278,'l'],[400,368,'b',-4,0],
        [205,342,'b',-4,0],[64,440,'r'],[200,532,'b',4,0],[400,502,'b',-4,0],[536,602,'l']];
var ROUTE='M92,46V122C92,188 130,214 205,214C290,214 330,182 410,182C490,182 536,208 536,278C536,346 480,368 400,368'+
 'C320,368 290,342 205,342C120,342 64,378 64,440C64,502 120,532 200,532C290,532 320,502 400,502C480,502 536,530 536,602';

function tree(x,y,r,k){return '<rect class="mtk" x="'+(x-1.6)+'" y="'+y+'" width="3.2" height="'+(r+7)+'"/><circle class="mt'+(k||1)+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>'}
function pine(x,y,h){var w=h*.56,s='<rect class="mtk" x="'+(x-1.6)+'" y="'+(y-2)+'" width="3.2" height="8"/>';
 for(var i=0;i<3;i++){var b=y-i*h*.27,ww=w*(1-i*.24);s+='<polygon class="mt3" points="'+(x-ww/2)+','+b+' '+(x+ww/2)+','+b+' '+x+','+(b-h*.46)+'"/>'}return s}

function scenery(){var s='',i;
 s+='<rect class="cbg" width="600" height="'+H+'"/>';
 /* lawns: the cream gaps between them are the walks */
 s+='<g class="clawn"><rect x="-30" y="66" width="318" height="126" rx="44"/><rect x="304" y="66" width="330" height="96" rx="40"/>'+
  '<rect x="-30" y="208" width="150" height="124" rx="40"/><rect x="136" y="232" width="214" height="92" rx="38"/>'+
  '<rect x="366" y="178" width="270" height="62" rx="30"/><rect x="484" y="300" width="150" height="196" rx="44"/>'+
  '<rect x="-30" y="350" width="300" height="160" rx="50"/><rect x="286" y="386" width="182" height="100" rx="40"/>'+
  '<rect x="-30" y="526" width="390" height="150" rx="46"/><rect x="376" y="512" width="260" height="160" rx="46"/></g>';
 /* footpaths */
 s+='<g class="mpath"><path d="M0,128Q60,150 84,196"/><path d="M506,162Q560,176 600,214"/><path d="M150,308Q230,330 330,296"/><path d="M0,476Q120,470 250,404"/><path d="M498,330Q560,400 600,470"/><path d="M240,676Q300,600 352,536"/><path d="M300,440Q340,450 364,460"/><path d="M400,462Q440,470 468,440"/></g>';
 /* lake along the bottom edge */
 s+='<path class="mlake" d="M0,630C50,620 96,640 150,648S290,668 372,656S520,640 600,650V'+H+'H0Z"/>';
 s+='<g class="mwave"><path d="M28,664q8,-6 16,0t16,0 16,0"/><path d="M196,682q8,-6 16,0t16,0 16,0"/><path d="M420,676q8,-6 16,0t16,0 16,0"/><path d="M520,688q8,-6 16,0t16,0"/></g>';
 s+='<g transform="translate(316,674)"><polygon class="msail" points="0,-26 0,-3 16,-3"/><polygon class="msail2" points="-3,-20 -3,-3 -13,-3"/><path class="mhull" d="M-17,0H19L13,7H-11Z"/></g>';
 s+='<g transform="translate(100,680) scale(.7)"><polygon class="msail" points="0,-26 0,-3 16,-3"/><path class="mhull" d="M-15,0H19L13,7H-9Z"/></g>';
 /* fountain court */
 s+='<circle class="mfc" cx="382" cy="462" r="17"/><circle class="mlake" cx="382" cy="462" r="11"/><circle class="mfd" cx="382" cy="462" r="3"/>';
 return s}

function buildings(){var s='',i,x;
 /* arched hall with a cupola (top right) */
 s+='<g><polygon class="mroof" points="430,122 584,122 568,104 446,104"/><rect class="mwall" x="438" y="122" width="138" height="40"/>';
 for(i=0;i<5;i++){x=450+i*24.5;s+='<path class="mink" d="M'+x+',162V140a8,8 0 0 1 16,0V162Z"/>'}
 s+='<rect class="mwall" x="498" y="88" width="18" height="16"/><rect class="mink" x="504.500" y="92" width="5" height="9"/><path class="mgold" d="M494,88a13,13 0 0 1 26,0Z"/><rect class="mink" x="506" y="65" width="2" height="11"/><rect class="mink" x="432" y="160" width="150" height="4"/></g>';
 /* gothic tower with a low hall (left) */
 s+='<g><rect class="mwall" x="26" y="240" width="36" height="84"/><polygon class="mwall" points="26,240 26,222 31,214 36,222 36,232 52,232 52,222 57,214 62,222 62,240"/>'+
  '<polygon class="mwall" points="40,232 44,220 48,232"/><path class="mink" d="M38,304V272L44,262L50,272V304Z"/><rect class="mink" x="33" y="244" width="5" height="13"/><rect class="mink" x="50" y="244" width="5" height="13"/>'+
  '<polygon class="mroof2" points="62,292 108,292 100,276 62,276"/><rect class="mwall" x="62" y="292" width="42" height="32"/>';
 for(i=0;i<3;i++){x=68+i*12;s+='<path class="mink" d="M'+x+',318V304l3.500,-5 3.500,5V318Z"/>'}
 s+='<rect class="mink" x="20" y="322" width="90" height="4"/></g>';
 /* low modern block (centre) */
 s+='<g><rect class="mgold" x="258" y="252" width="40" height="22"/><rect class="mink" x="264" y="258" width="28" height="5"/><rect class="mwall" x="166" y="274" width="140" height="34"/><rect class="mink" x="160" y="268" width="152" height="7"/>'+
  '<rect class="mglass" x="174" y="283" width="92" height="12"/>';
 for(i=1;i<6;i++)s+='<rect class="mwall" x="'+(173+i*15.300)+'" y="283" width="2.400" height="12"/>';
 s+='<rect class="mroof" x="276" y="283" width="18" height="25"/><rect class="mink" x="160" y="306" width="152" height="4"/></g>';
 return s}

function trees(){var s='';
 [[30,92,13,1],[54,150,14,2],[22,170,11,1],[300,96,13,2],[326,128,12,1],[352,92,11,1],[384,118,13,2],[412,88,10,1],[590,146,11,2],
  [584,222,11,1],[566,334,14,1],[586,372,11,2],[548,398,12,1],[576,430,14,2],[552,464,11,1],[590,480,10,1],
  [126,262,12,2],[142,300,10,1],[328,262,11,1],[332,302,12,2],[20,372,11,2],[268,446,13,1],[276,482,10,2],[318,446,12,2],[440,466,12,1],[330,476,9,1],[458,440,10,2],
  [28,548,13,1],[58,584,11,2],[96,566,12,1],[292,574,13,2],[324,612,10,1],[340,590,10,1],[584,552,10,2],[220,622,11,1],[440,640,10,2]
 ].forEach(function(t){s+=tree(t[0],t[1],t[2],t[3])});
 [[80,98,30],[14,304,26],[520,336,28],[508,470,26],[250,476,24],[22,470,28],[128,610,28],[276,628,24],[578,640,24],[384,150,24]].forEach(function(t){s+=pine(t[0],t[1],t[2])});
 return s}

function render(P){var s='',i;
 s+='<svg viewBox="0 0 600 '+H+'" role="group" aria-label="Illustrated map of the campus: one route from the main line winds past ten numbered stops to the lake"><g class="mmap">';
 s+=scenery()+buildings()+trees();
 /* main line along the top edge, and the route */
 s+='<path class="ccase" d="M-10,46H610"/><path class="cseg cmain" d="M-10,46H610"/>';
 s+='<path class="ccase mrc" d="'+ROUTE+'"/><path class="cseg mrt" d="'+ROUTE+'"/>';
 s+='<a href="index.html" aria-label="Main line: back to the Karani Line"><rect x="70" y="6" width="190" height="60" fill="transparent"/><circle class="cjn" cx="92" cy="46" r="14"/><text class="cink chalo" x="116" y="29" font-size="20" font-weight="900" letter-spacing="1.5">MAIN LINE</text><text class="cmut chalo mchg" x="116" y="74" font-size="11" font-weight="700" letter-spacing="2">CHANGE HERE FOR THE CAMPUS</text></a>';
 s+='<a href="projects.html" aria-label="Projects branch"><rect x="420" y="6" width="180" height="56" fill="transparent"/><circle class="cbul" cx="568" cy="46" r="13" style="fill:var(--cS)"/><text class="cbult" x="568" y="52.500" style="font-size:17px">P</text><text class="cink chalo" x="548" y="29" font-size="12.500" font-weight="700" letter-spacing="2.500" text-anchor="end">PROJECTS BRANCH</text></a>';
 /* stations */
 P.forEach(function(p,i){var t=ST[i%ST.length],x=t[0],y=t[1],side=t[2],nm=p.short.toUpperCase(),sb=((p.d&&p.d.sub)||p.role||'').toUpperCase(),
   w=Math.round(Math.max(nm.length*10.300,sb.length*6.500)+24),h=42,px,py;
  if(side=='r'){px=x+22;py=y-h/2}else if(side=='l'){px=x-22-w;py=y-h/2}else if(side=='a'){px=x-w/2;py=y-21-h}else{px=x-w/2;py=y+21}
  px+=t[3]||0;py+=t[4]||0;px=Math.max(6,Math.min(594-w,px));
  var hx=Math.min(px,x-18),hy=Math.min(py,y-18),hx2=Math.max(px+w,x+18),hy2=Math.max(py+h,y+18),n=p.n||i+1;
  s+='<g class="cst" tabindex="0" role="button" data-id="'+esc(p.id)+'" aria-label="Stop '+n+', '+esc(p.org)+': open the poster">'+
   '<rect x="'+hx+'" y="'+hy+'" width="'+(hx2-hx)+'" height="'+(hy2-hy)+'" fill="transparent"/>'+
   '<rect class="mpls" x="'+(px+3)+'" y="'+(py+4)+'" width="'+w+'" height="'+h+'" rx="5"/><rect class="mpl" x="'+px+'" y="'+py+'" width="'+w+'" height="'+h+'" rx="5"/>'+
   '<text class="mnm" x="'+(px+w/2)+'" y="'+(py+20)+'">'+esc(nm)+'</text><text class="msub" x="'+(px+w/2)+'" y="'+(py+34.500)+'">'+esc(sb)+'</text>'+
   '<circle class="ring" cx="'+x+'" cy="'+y+'" r="13.500"/><text class="num" x="'+x+'" y="'+(y+4.600)+'">'+n+'</text></g>'});
 return s+'</g></svg>'}

var css=[
'.chero-map{--mtr1:color-mix(in srgb,var(--park) 46%,var(--teal));--mtr2:color-mix(in srgb,var(--park) 68%,var(--teal));--mtr3:color-mix(in srgb,var(--park) 30%,var(--lab))}',
/* the art is taller than the old diagram, so the poster is a little narrower on wide screens to stay on one screen */
'.chero-map #cm{aspect-ratio:600/'+H+'}',
'@media(min-width:1001px){.chero-map{width:min(46vw,calc((100vh - 270px)*.857))}}',
'@supports(color:oklch(from red l c h)){.chero-map{--mtr1:oklch(from var(--park) calc(l - .2) calc(c + .05) h);--mtr2:oklch(from var(--park) calc(l - .11) calc(c + .04) h);--mtr3:oklch(from var(--park) calc(l - .36) calc(c + .03) h)}}',
'.chero-map #cm .mt1{fill:var(--mtr1)}.chero-map #cm .mt2{fill:var(--mtr2)}.chero-map #cm .mt3{fill:var(--mtr3)}.chero-map #cm .mtk{fill:var(--lab)}',
'.chero-map #cm .mpath{fill:none;stroke:var(--land);stroke-width:4;stroke-dasharray:2 7;stroke-linecap:round}',
'.chero-map #cm .mlake{fill:var(--water)}.chero-map #cm .mwave{fill:none;stroke:var(--land);stroke-width:2;stroke-linecap:round;opacity:.6}',
'.chero-map #cm .msail{fill:var(--land)}.chero-map #cm .msail2{fill:var(--must)}.chero-map #cm .mhull{fill:var(--red)}',
'.chero-map #cm .mfc{fill:var(--land)}.chero-map #cm .mfd{fill:var(--land)}',
'.chero-map #cm .mwall{fill:var(--paper2)}.chero-map #cm .mink{fill:var(--lab)}.chero-map #cm .mroof{fill:var(--red)}.chero-map #cm .mroof2{fill:var(--teal)}.chero-map #cm .mgold{fill:var(--must)}.chero-map #cm .mglass{fill:var(--teal)}',
'.chero-map #cm .mrc{stroke-width:21;stroke-linejoin:round}.chero-map #cm .mrt{stroke:var(--cS);stroke-width:13;stroke-linecap:round;stroke-linejoin:round}',
'.chero-map #cm .mpl{fill:var(--halo);stroke:var(--lab);stroke-width:2.5}.chero-map #cm .mpls{fill:var(--lab);opacity:.22}',
'.chero-map #cm .mnm{fill:var(--lab);font-weight:900;font-size:19px;letter-spacing:.5px;text-anchor:middle}',
'.chero-map #cm .msub{fill:var(--mut);font-weight:700;font-size:10.5px;letter-spacing:1px;text-anchor:middle}',
'.chero-map #cm .cst .ring{stroke-width:4.5}',
'.chero-map #cm .cst:hover .mpl,.chero-map #cm .cst.on .mpl,.chero-map #cm .cst:focus-visible .mpl{fill:var(--must)}',
'.chero-map #cm .cst:hover .msub,.chero-map #cm .cst.on .msub,.chero-map #cm .cst:focus-visible .msub{fill:var(--lab)}',
'.chero-map #cm .cst:focus-visible .mpl{stroke:#0b3fa8;stroke-width:4}',
'html[data-palette="night"] .chero-map #cm .cst:hover :is(.mnm,.msub),html[data-palette="night"] .chero-map #cm .cst.on :is(.mnm,.msub),html[data-palette="night"] .chero-map #cm .cst:focus-visible :is(.mnm,.msub){fill:#131313}',
/* phones: the small role line is too small to read, so drop it and centre the name on its plate */
'@media(max-width:1000px){.chero-map #cm .msub{display:none}.chero-map #cm .mnm{transform:translateY(7.5px)}.chero-map #cm .mchg{display:none}.chero-map #cm .cst .ring{r:16px;stroke-width:5}.chero-map #cm .cst .num{font-size:18px;transform:translateY(1.8px)}}'
].join('\n');

return {name:'Campus map',note:'An illustrated park map of the campus; one route winds from the main line past ten numbered stops to the lake.',
 title:{small:'See the campus by the',big:'Campus Loop',sub:'Ten stops \u00b7 Princeton, N.J.'},css:css,H:H,render:render};
})();
