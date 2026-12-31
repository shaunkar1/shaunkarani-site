/* The Karani Line: Campus hero option "board" — a station departures board.
   Top: a flat station scene seen from under the platform canopy (clock, short train, trees, big sun).
   Below: an enamel departures board hanging from the canopy, one full-width clickable row per stop.
   render(P) takes the ROLES array (id, n, org, short, role, g, d.sub) and returns one SVG string for #cm. */
window.CHERO=window.CHERO||{};
window.CHERO['board']={
name:'Departures board',
note:'A small station under a canopy; the ten stops are rows on a big enamel departures board.',
title:{small:'Now departing: the',big:'Campus Loop',sub:'Calling at all ten stops \u00b7 Princeton, N.J.'},
css:[
'.chero-board #cm{aspect-ratio:600/740;background:var(--land)}',
/* the poster is taller than the old diagram: narrow it a little on desktop so it still fits the first screen */
'@media(min-width:1001px){.hero.chero-board{width:min(44vw,calc((100vh - 250px)*.81))}}',
'.chero-board #cm .bsky{fill:var(--paper2)}.chero-board #cm .bland{fill:var(--land)}.chero-board #cm .bink{fill:var(--lab)}',
'.chero-board #cm .bsun{fill:var(--cW)}.chero-board #cm .bhill{fill:var(--park)}.chero-board #cm .btree{fill:var(--teal)}',
'.chero-board #cm .btrain{fill:var(--red)}.chero-board #cm .bacc{fill:var(--must)}',
'.chero-board #cm .bstroke{fill:none;stroke:var(--lab);stroke-linecap:round}',
'.chero-board #cm .bsign{fill:var(--land);font-weight:800;font-size:15px;letter-spacing:2.2px}',
'.chero-board #cm a:hover .bsign{text-decoration:underline}',
'.chero-board #cm .bhead{fill:var(--cW);font-weight:700;font-size:11px;letter-spacing:2.6px}',
'.chero-board #cm .brule{stroke:var(--land);stroke-width:1;opacity:.28}',
'.chero-board #cm .bbar{fill:var(--lc);stroke:var(--land);stroke-opacity:.3;stroke-width:1}',
'.chero-board .cst .bhit{fill:var(--land);fill-opacity:0}',
'.chero-board .cst .bring{fill:var(--land);stroke:var(--lc);stroke-width:5}',
'.chero-board .cst .bnum{fill:var(--lab);font-weight:900;font-size:15px;text-anchor:middle;pointer-events:none}',
'.chero-board .cst .bnm{fill:var(--land);font-weight:900;font-size:24px;letter-spacing:.6px;pointer-events:none}',
'.chero-board .cst .brole{fill:var(--land);fill-opacity:.86;font-weight:700;font-size:12px;letter-spacing:1px;pointer-events:none}',
'.chero-board .cst .bgo{fill:none;stroke:var(--land);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;opacity:.45}',
'.chero-board .cst:hover .bhit,.chero-board .cst.on .bhit{fill-opacity:.13}',
'.chero-board .cst:hover .bring,.chero-board .cst.on .bring{fill:var(--cW)}',
'.chero-board .cst:hover .bnm,.chero-board .cst.on .bnm,.chero-board .cst:focus-visible .bnm{text-decoration:underline}',
'.chero-board .cst:hover .bgo,.chero-board .cst.on .bgo{opacity:1}',
'.chero-board .cst:focus-visible .bhit{fill-opacity:.13;stroke:var(--cW);stroke-width:3}',
/* narrow hero (phones): the role drops under the name and both get bigger */
'@container (max-width:480px){',
' .chero-board #cm .bhead.bh3{display:none}',
' .chero-board #cm .bsign{font-size:19px;letter-spacing:1.4px}',
' .chero-board #cm .bhead{font-size:14px}',
' .chero-board .cst .bnm{font-size:24px!important;transform:translate(0,-10.5px)}',
' .chero-board .cst .brole{font-size:15.5px!important;letter-spacing:.9px;transform:translate(-256px,10.5px)}',
' .chero-board .cst .bnum{font-size:17px}',
'}'
].join('\n'),
render:function(P){
 var W=600,H=740,s='';
 function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 /* measure the display font so long names shrink to fit their column instead of clipping */
 var ctx=null,disp='"Avenir Next Condensed","Arial Narrow","Roboto Condensed","Helvetica Neue",Impact,sans-serif';
 try{var v=getComputedStyle(document.documentElement).getPropertyValue('--disp');if(v&&v.trim())disp=v.trim();ctx=document.createElement('canvas').getContext('2d')}catch(e){}
 function wid(t,wt,fs,ls){if(!ctx)return t.length*(fs*.56+ls);ctx.font=wt+' '+fs+'px '+disp;return ctx.measureText(t).width+t.length*ls}

 s+='<svg viewBox="0 0 '+W+' '+H+'" role="group" aria-label="Departures board for the Campus Loop: ten stops, hanging under a station canopy">';
 /* ---- the scene, seen from under the canopy ---- */
 s+='<rect class="bsky" width="600" height="204"/>';
 s+='<circle class="bland" cx="206" cy="146" r="96" opacity=".55"/><circle class="bsun" cx="206" cy="146" r="76"/>';
 s+='<path class="bstroke" stroke-width="2.4" d="M330,78q6,-7 12,0q6,-7 12,0M364,98q4.5,-5 9,0q4.5,-5 9,0"/>';
 s+='<path class="bhill" d="M0,168Q70,132 150,158T330,150T600,128V204H0Z"/>';
 /* trees */
 [[40,128,25],[86,146,19],[124,134,15]].forEach(function(t){s+='<rect class="bink" x="'+(t[0]-2.5)+'" y="'+t[1]+'" width="5" height="'+(200-t[1])+'"/><circle class="btree" cx="'+t[0]+'" cy="'+t[1]+'" r="'+t[2]+'"/>'});
 s+='<rect class="bink" x="571.5" y="108" width="5" height="40"/><circle class="btree" cx="574" cy="106" r="24"/>';
 /* a short train at the platform: two cars, nose to the left */
 s+='<path class="bink" d="M252,196H610"/><rect class="bink" x="236" y="194" width="364" height="4"/>';
 s+='<path class="btrain" d="M610,140H318Q270,140 256,176V186H610Z"/>';
 s+='<path class="bink" d="M610,134H316Q296,134 284,142H610Z"/>';
 s+='<path class="bland" d="M286,150H306V166H270Q276,154 286,150Z"/>';
 for(var i=0;i<8;i++){var wx=322+i*34+(i>3?14:0);s+='<rect class="bland" x="'+wx+'" y="150" width="24" height="16"/>'}
 s+='<rect class="bsky" x="455" y="132" width="5" height="56"/><rect class="bink" x="453" y="150" width="9" height="30"/>';
 s+='<rect class="bacc" x="258" y="173" width="195" height="4"/><rect class="bacc" x="462" y="173" width="148" height="4"/>';
 [296,330,410,440,486,516,580].forEach(function(x){s+='<circle class="bink" cx="'+x+'" cy="189" r="7"/><circle class="bland" cx="'+x+'" cy="189" r="2.4"/>'});
 /* platform edge */
 s+='<rect class="bland" y="204" width="600" height="536"/><rect class="bink" y="198" width="600" height="6"/><rect class="bsun" y="204" width="600" height="5"/>';
 /* canopy: fascia with the two way-out signs, valance, posts and braces */
 s+='<rect class="bink" width="600" height="38"/>';
 for(i=0;i<25;i++)s+='<path class="'+(i%2?'bacc':'btrain')+'" d="M'+(i*24)+',38h24l-12,13Z"/>';
 s+='<rect class="bink" x="6" y="38" width="11" height="702"/><rect class="bink" x="583" y="38" width="11" height="702"/>';
 s+='<path class="bstroke" stroke-width="6" stroke-linecap="butt" d="M14,96L58,40M586,96L542,40"/>';
 s+='<rect class="bink" x="1" y="726" width="21" height="14"/><rect class="bink" x="578" y="726" width="21" height="14"/>';
 s+='<a href="index.html" aria-label="Main line: back to the Karani Line"><rect x="18" y="2" width="180" height="34" fill="transparent"/><text class="bsign" x="28" y="25">\u2190 MAIN LINE</text></a>';
 s+='<a href="projects.html" aria-label="Projects branch"><rect x="372" y="2" width="210" height="34" fill="transparent"/><text class="bsign" x="572" y="25" text-anchor="end">PROJECTS BRANCH \u2192</text></a>';
 /* hanging clock */
 s+='<rect class="bink" x="441" y="38" width="5" height="22"/><circle class="bink" cx="443.5" cy="88" r="31"/><circle class="bland" cx="443.5" cy="88" r="24.5"/>';
 for(i=0;i<12;i++)s+='<rect class="bink" x="442.5" y="'+(i%3?66.5:66)+'" width="2" height="'+(i%3?3.5:6)+'" transform="rotate('+(i*30)+' 443.5 88)"/>';
 s+='<path class="bstroke" stroke-width="3.2" d="M443.5,88L433,77"/><path class="bstroke" stroke-width="2.4" d="M443.5,88L459,79"/><circle class="btrain" cx="443.5" cy="88" r="3.2"/>';
 /* ---- the board ---- */
 var BX=30,BY=214,BW=540,RH=46,HH=30,R0=BY+8+HH,BH=8+HH+RH*P.length+10;
 s+='<rect class="bink" x="88" y="38" width="5" height="'+(BY-34)+'"/><rect class="bink" x="507" y="38" width="5" height="'+(BY-34)+'"/>';
 s+='<rect class="bink" x="'+(BX+5)+'" y="'+(BY+6)+'" width="'+BW+'" height="'+BH+'" rx="9" opacity=".22"/>';
 s+='<rect class="bink" x="'+BX+'" y="'+BY+'" width="'+BW+'" height="'+BH+'" rx="9"/>';
 s+='<rect class="bink" x="80" y="'+(BY-7)+'" width="21" height="9" rx="2"/><rect class="bink" x="499" y="'+(BY-7)+'" width="21" height="9" rx="2"/>';
 s+='<rect x="'+(BX+4.5)+'" y="'+(BY+4.5)+'" width="'+(BW-9)+'" height="'+(BH-9)+'" rx="5.5" fill="none" stroke="var(--land)" stroke-width="1.5" opacity=".7"/>';
 var XN=BX+72,XR=BX+328,XE=BX+BW-18;
 s+='<text class="bhead" x="'+(BX+26)+'" y="'+(BY+28)+'">STOP</text><text class="bhead" x="'+XN+'" y="'+(BY+28)+'">DESTINATION</text><text class="bhead bh3" x="'+XR+'" y="'+(BY+28)+'">ROLE</text>';
 s+='<path d="M'+(BX+12)+','+R0+'H'+(BX+BW-12)+'" stroke="var(--cW)" stroke-width="2" fill="none"/>';
 P.forEach(function(p,i){var y=R0+i*RH,n=p.n||i+1,nm=p.short.toUpperCase(),rl=((p.d&&p.d.sub)||p.role).toUpperCase(),
   first=!i||P[i-1].g!=p.g,last=i==P.length-1||P[i+1].g!=p.g,
   fs=Math.min(24,24*(XR-XN-14)/wid(nm,900,24,.6)),rs=Math.min(12,12*(XE-22-XR)/wid(rl,700,12,1));
  s+='<g class="cst g'+(p.g+1)+'" tabindex="0" role="button" data-id="'+p.id+'" aria-label="Stop '+n+', '+esc(p.org)+': open the poster">';
  s+='<rect class="bhit" x="'+(BX+8)+'" y="'+(y+1.5)+'" width="'+(BW-16)+'" height="'+(RH-2)+'" rx="3"/>';
  s+='<rect class="bbar" x="'+(BX+11)+'" y="'+(y+(first?5:0))+'" width="7" height="'+(RH-(first?5:0)-(last?5:0))+'"/>';
  s+='<circle class="bring" cx="'+(BX+44)+'" cy="'+(y+RH/2)+'" r="14"/><text class="bnum" x="'+(BX+44)+'" y="'+(y+RH/2+5.3)+'">'+n+'</text>';
  s+='<text class="bnm" x="'+XN+'" y="'+(y+31.5)+'" style="font-size:'+fs.toFixed(2)+'px">'+esc(nm)+'</text>';
  s+='<text class="brole" x="'+XR+'" y="'+(y+29.5)+'"'+(rs<12?' style="font-size:'+rs.toFixed(2)+'px"':'')+'>'+esc(rl)+'</text>';
  s+='<path class="bgo" d="M'+(XE-5)+','+(y+RH/2-6)+'l6,6l-6,6"/>';
  s+='</g>';
  if(i)s+='<path class="brule" d="M'+(BX+26)+','+y+'H'+(BX+BW-12)+'"/>'});
 return s+'</svg>';
}};
