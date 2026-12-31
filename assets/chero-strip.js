/* Campus hero option "strip": the scenic zig-zag route. One thick line switchbacks down a layered landscape in four sweeps,
   one per group, from a Main line interchange at the top to a lakeside terminus at the bottom.
   render(P) returns one SVG string for #cm; needs class "chero-strip" on .chero for the css below. */
window.CHERO=window.CHERO||{};
window.CHERO['strip']={
name:'Scenic route',
note:'A tall poster: one fat line zig-zags down past sun, trees, lawns and a lake, one sweep per group, ending at a lakeside terminus.',
title:{small:'The Campus Loop by',big:'The Scenic Route',sub:'Ten stops \u00b7 Princeton, N.J.'},
css:'.chero-strip #cm{aspect-ratio:600/740;background:var(--paper2)}'+
 '.hero.chero-strip{width:min(46vw,calc((100vh - 270px)*.81))}'+
 '.chero-strip #cm .zsky{fill:var(--paper2)}.chero-strip #cm .zsun{fill:var(--k-sun,var(--must))}'+
 '.chero-strip #cm .zhill{fill:var(--teal);opacity:.3}.chero-strip #cm .zpark{fill:var(--park)}.chero-strip #cm .zland{fill:var(--land)}'+
 '.chero-strip #cm .zlake{fill:var(--water)}.chero-strip #cm .zwave{fill:none;stroke:var(--land);stroke-width:2.5;stroke-linecap:round;opacity:.8}'+
 '.chero-strip #cm .ztree{fill:var(--teal)}.chero-strip #cm .zlab{fill:var(--lab)}.chero-strip #cm .zpap{fill:var(--paper)}'+
 '.chero-strip #cm .zo{stroke:var(--lab);stroke-width:2;stroke-linejoin:round}'+
 '.chero-strip #cm .zcase{fill:none;stroke:var(--lab);stroke-width:23;stroke-linecap:round}'+
 '.chero-strip #cm .zseg{fill:none;stroke:var(--lc);stroke-width:15;stroke-linecap:butt}'+
 '.chero-strip #cm .ztie{fill:none;stroke:var(--lab);stroke-width:1.6;stroke-dasharray:1.6 12;opacity:.45}'+
 '.chero-strip .cst .ring{stroke-width:5.5}.chero-strip .cst .num{font-size:19px}'+
 '.chero-strip .cst .cnm{font-size:21px;letter-spacing:.4px}.chero-strip .cst .csub{font-size:11px;letter-spacing:.9px}'+
 '.chero-strip #cm .zgull{fill:none;stroke:var(--lab);stroke-width:2.2;stroke-linecap:round}'+
 '@media(max-width:1000px){.chero-strip .cst .cnm{font-size:23px;letter-spacing:.2px}.hero.chero-strip{width:auto}.chero-strip #cm .zfine{display:none}.chero-strip #cm .zproj{font-size:15px;letter-spacing:1.5px}.chero-strip #cm .zterm{transform:translateY(7px)}}',
render:function(P){
 function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
 var W=600,H=740,YS=[196,322,448,574],R=63,XL=90,XR=510,s='';
 /* which stops sit on which sweep, in travel order; sweeps 1 and 3 run left to right, 2 and 4 right to left */
 var XS={1:[430],2:[205,425],3:[120,300,480],4:[130,250,370,490]},rows=[[],[],[],[]];
 P.forEach(function(p){rows[Math.max(0,Math.min(3,p.g))].push(p)});
 function pine(x,y,h){var w=h*.56,t='<rect class="zlab" x="'+(x-1.5)+'" y="'+(y-3)+'" width="3" height="7"/>';for(var i=0;i<3;i++){var b=y-i*h*.26,ww=w*(1-i*.22);t+='<polygon class="ztree" points="'+(x-ww/2)+','+b+' '+(x+ww/2)+','+b+' '+x+','+(b-h*.46)+'"/>'}return t}
 function tree(x,y,r){return '<rect class="zlab" x="'+(x-1.5)+'" y="'+y+'" width="3" height="'+(r+7)+'"/><circle class="ztree" cx="'+x+'" cy="'+y+'" r="'+r+'"/>'}
 function gull(x,y,k){return '<path class="zgull" d="M'+x+','+y+' q'+6*k+','+(-7*k)+' '+12*k+',0 q'+6*k+','+(-7*k)+' '+12*k+',0"/>'}

 s+='<svg viewBox="0 0 '+W+' '+H+'" role="group" aria-label="Poster of the Campus Loop as a scenic route: ten stops on one line that zig-zags from the main line down to a lake"><rect class="zsky" width="'+W+'" height="'+H+'"/>';
 /* sky, sun, far hills, tree line */
 s+='<circle class="zsun" cx="346" cy="142" r="84" opacity=".28"/><circle class="zsun" cx="346" cy="142" r="64"/>';
 s+=gull(196,92,.8)+gull(228,108,.55)+gull(470,96,.7);
 s+='<path class="zhill" d="M0,146Q110,92 236,136Q330,160 430,118Q520,88 600,124V220H0Z"/>';
 s+='<path class="zpark" d="M0,160Q100,136 220,154T420,148T600,140V'+H+'H0Z"/>';
 [[104,152,30],[128,154,40],[152,153,28],[468,146,34],[492,147,44],[518,146,30],[556,144,38],[580,145,26]].forEach(function(t){s+=pine(t[0],t[1],t[2])});
 s+=tree(182,140,11)+tree(440,134,10);
 /* lawns and lake */
 s+='<path class="zland" d="M0,264Q150,246 300,262T600,256V'+H+'H0Z"/>';
 s+='<path class="zpark" d="M0,390Q150,372 300,388T600,384V'+H+'H0Z"/>';
 s+='<path class="zland" d="M0,514Q150,500 300,516T600,508V'+H+'H0Z"/>';
 s+='<path class="zlake" d="M0,654Q80,640 170,650T340,648T500,654T600,646V'+H+'H0Z"/>';
 s+='<path class="zwave" d="M150,684q8,-6 16,0t16,0 16,0 16,0M300,712q8,-6 16,0t16,0 16,0M470,676q8,-6 16,0t16,0 16,0 16,0M214,722q8,-6 16,0t16,0"/>';
 /* sailboat */
 s+='<g transform="translate(428,706)"><polygon class="zpap zo" points="0,-4 0,-46 -24,-4"/><polygon class="zo" style="fill:var(--red)" points="5,-4 5,-36 24,-4"/><path class="zlab" d="M-30,0H32L24,12H-22Z"/></g>';
 /* tree clumps in the corners the line leaves empty */
 s+=tree(30,262,12)+pine(54,286,38)+tree(72,256,9);
 s+=pine(558,380,40)+tree(582,352,10);
 s+=tree(28,516,11)+pine(52,540,34);
 s+=pine(566,628,36)+tree(540,618,10);
 /* pier under the terminus */
 s+='<rect class="zpap zo" x="38" y="642" width="40" height="58"/><path class="zo" fill="none" d="M38,656H78M38,670H78M38,684H78"/><rect class="zlab" x="34" y="696" width="6" height="18"/><rect class="zlab" x="76" y="696" width="6" height="18"/>';

 /* main line across the top, with the Projects branch peeling off to the right */
 s+='<path class="ccase" d="M-12,54H612"/><path class="cseg cmain" d="M-12,54H612"/>';
 /* the route: one casing, four coloured sweeps that meet halfway round each turn */
 var y1=YS[0],y2=YS[1],y3=YS[2],y4=YS[3];
 var A=' A'+R+','+R+' 0 0 ';
 var seg=[
  'M58,54V'+(y1-62)+'Q58,'+y1+' 120,'+y1+'H'+XR+A+'1 '+(XR+R)+','+(y1+R),
  'M'+(XR+R)+','+(y1+R)+A+'1 '+XR+','+y2+'H'+XL+A+'0 '+(XL-R)+','+(y2+R),
  'M'+(XL-R)+','+(y2+R)+A+'0 '+XL+','+y3+'H'+XR+A+'1 '+(XR+R)+','+(y3+R),
  'M'+(XR+R)+','+(y3+R)+A+'1 '+XR+','+y4+'H120Q58,'+y4+' 58,'+(y4+62)+'V676'];
 var whole=seg[0]+seg.slice(1).map(function(d){return d.replace(/^M[\d.]+,[\d.]+/,'')}).join('');
 s+='<path class="zcase" d="'+whole+'"/>';
 seg.forEach(function(d,i){s+='<path class="zseg g'+(i+1)+'" d="'+d+'"/>'});
 s+='<path class="ztie" style="stroke-width:9" d="'+whole+'"/>';

 /* scene props: laptop, tower, tent, newspaper (generic shapes) */
 s+='<g transform="translate(531,'+(y1+R)+')"><rect class="zlab" x="-17" y="-16" width="34" height="24" rx="3"/><rect x="-13" y="-12" width="26" height="16" style="fill:var(--teal)"/><rect class="zpap" x="-9" y="-8" width="12" height="2.5"/><rect class="zpap" x="-9" y="-3" width="17" height="2.5"/><polygon class="zlab" points="-17,8 17,8 23,15 -23,15"/></g>';
 s+='<g transform="translate(537,'+(y3+R+16)+')"><rect class="zpap zo" x="-10" y="-40" width="20" height="40"/><path class="zlab" d="M-13,-40V-50H-7V-45H-3V-50H3V-45H7V-50H13V-40Z"/><path class="zlab" d="M-4,0V-12A4,4 0 0 1 4,-12V0Z"/><rect class="zlab" x="-2" y="-32" width="4" height="9"/><rect class="zlab" x="-.8" y="-64" width="1.6" height="14"/><polygon style="fill:var(--red)" points="1,-64 13,-60 1,-56"/></g>';
 s+='<g transform="translate(391,'+(y3+50)+')"><polygon class="zo" style="fill:var(--red)" points="0,-34 -24,0 24,0"/><polygon class="zlab" points="0,-22 -7,0 7,0"/><rect class="zlab" x="-1" y="-40" width="2" height="8"/></g>';
 s+='<g transform="translate(398,'+(y4+40)+') rotate(-9)"><rect class="zpap zo" x="-17" y="-21" width="34" height="42"/><rect class="zlab" x="-13" y="-17" width="26" height="6"/><rect x="-13" y="-7" width="11" height="10" style="fill:var(--red)"/><path d="M1,-6H13M1,-1H13M-13,7H13M-13,12H13M-13,17H5" fill="none" stroke="var(--mut)" stroke-width="2"/></g>';

 /* top labels and links */
 s+='<a href="index.html" aria-label="Main line: back to the Karani Line"><rect x="10" y="8" width="300" height="80" fill="transparent"/><circle class="cjn" cx="58" cy="54" r="15"/><text class="cink chalo" x="84" y="35" font-size="24" font-weight="900" letter-spacing="1.5">MAIN LINE</text><text class="cmut chalo zfine" x="84" y="84" font-size="11.5" font-weight="700" letter-spacing="2.2">CHANGE HERE FOR THE SCENIC ROUTE</text></a>';
 s+='<a href="projects.html" aria-label="Projects branch"><rect x="400" y="8" width="192" height="76" fill="transparent"/><circle class="cbul" cx="566" cy="54" r="15" style="fill:var(--cS)"/><text class="cbult" x="566" y="61">P</text><text class="cmut chalo zproj" x="542" y="35" font-size="11.5" font-weight="700" letter-spacing="2.2" text-anchor="end">PROJECTS BRANCH \u2192</text></a>';

 /* stops */
 rows.forEach(function(L,ri){var xs=(XS[L.length]||XS[4]).slice(0,L.length),y=YS[ri],ltr=ri%2==0,m=L.length;
  if(!ltr)xs=xs.slice().reverse();
  if(ri==3&&m==3)xs=[470,325,180];/* keep clear of the last bend down to the terminus */
  var gap=m>1?Math.abs(xs[1]-xs[0]):260;
  L.forEach(function(p,k){var x=xs[k],nm=p.short.toUpperCase(),two=null;
   if(m>2&&nm.indexOf(' ')>0){var mid=nm.length/2,best=-1;nm.split('').forEach(function(c,ci){if(c==' '&&(best<0||Math.abs(ci-mid)<Math.abs(best-mid)))best=ci});two=[nm.slice(0,best),nm.slice(best+1)]}
   var hw=Math.min(gap/2-2,130);
   s+='<g class="cst g'+(ri+1)+'" tabindex="0" role="button" data-id="'+esc(p.id)+'" aria-label="Stop '+p.n+', '+esc(p.org)+': open the poster"><rect x="'+(x-hw)+'" y="'+(y-(two?74:52))+'" width="'+(hw*2)+'" height="'+((two?74:52)+42)+'" fill="transparent"/>'+
    '<circle class="ring" cx="'+x+'" cy="'+y+'" r="19"/><text class="num" x="'+x+'" y="'+(y+6.6)+'">'+p.n+'</text>'+
    (two?'<text class="cnm cink chalo" text-anchor="middle"><tspan x="'+x+'" y="'+(y-51)+'">'+esc(two[0])+'</tspan><tspan x="'+x+'" y="'+(y-30)+'">'+esc(two[1])+'</tspan></text>':
     '<text class="cnm cink chalo" x="'+x+'" y="'+(y-30)+'" text-anchor="middle">'+esc(nm)+'</text>')+
    '<text class="csub cmut chalo" x="'+x+'" y="'+(y+37)+'" text-anchor="middle">'+esc(((p.d&&p.d.sub)||p.role||'').toUpperCase())+'</text></g>'})});

 /* terminus */
 s+='<circle class="zlab" cx="58" cy="676" r="21"/><circle class="zpap" cx="58" cy="676" r="13"/><circle class="zlab" cx="58" cy="676" r="6.5"/>';
 s+='<rect class="zpap zo" x="86" y="653" width="136" height="46" rx="3"/><text class="cink zterm" x="97" y="677" font-size="22" font-weight="900" letter-spacing="1.5">TERMINUS</text><text class="cmut zfine" x="97" y="692" font-size="11" font-weight="700" letter-spacing="2">END OF THE LINE</text>';
 return s+'</svg>'}
};
