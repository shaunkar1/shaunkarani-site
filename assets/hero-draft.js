/* DRAFT: options for the hero poster. A faint real subway map under the Karani Line,
   and different markers where the W and S bullets used to be. Remove once one is chosen:
   keep the chosen entry of OPTS as the only behaviour and delete the switcher. */
window.heroDraft=function(M,W){
'use strict';
var OPTS=[
 ['0','Current'],
 ['1','Ghost map, no markers'],
 ['2','Faint colours, K bullets'],
 ['3','Etched map, diamonds'],
 ['4','Ghost map, real trains'],
 ['5','Dotted map, icons'],
 ['6','Gold threads, stars']];
var q=new URLSearchParams(location.search),id=q.get('hero');
if(!OPTS.some(function(o){return o[0]==id})){try{id=sessionStorage.getItem('kl-hero')}catch(e){}}
if(!OPTS.some(function(o){return o[0]==id}))id='0';
try{sessionStorage.setItem('kl-hero',id)}catch(e){}
var NS='http://www.w3.org/2000/svg',N='#1b2a41',svg=M.svg;
function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}

/* ---- the subway web ---- */
var WEB={ /* stroke(colour of the route)->paint, width, opacity, dash */
 '1':{c:function(){return N},w:1.5,o:.2},
 '2':{c:function(c){return c},w:2,o:.32},
 '3':{c:function(){return '#fff8e6'},w:2.2,o:.75,under:N,uo:.10},
 '4':{c:function(){return N},w:1.5,o:.2},
 '5':{c:function(){return N},w:1.8,o:.32,dash:'1 4.2',cap:'round'},
 '6':{c:function(){return '#b8862b'},w:1.4,o:.5}}[id];
if(WEB&&window.SUBWAY){var g=el('g',{class:'subweb','aria-hidden':'true','pointer-events':'none'});
 svg.insertBefore(g,svg.children[1]||null);
 window.SUBWAY.forEach(function(r){
  if(WEB.under)el('path',{d:r[1],fill:'none',stroke:WEB.under,'stroke-width':WEB.w+1.6,opacity:WEB.uo,'stroke-linejoin':'round','stroke-linecap':'round'},g);
  var a={d:r[1],fill:'none',stroke:WEB.c(r[0]),'stroke-width':WEB.w,opacity:WEB.o,'stroke-linejoin':'round','stroke-linecap':WEB.cap||'round'};
  if(WEB.dash)a['stroke-dasharray']=WEB.dash;el('path',a,g)})}

/* ---- markers at the four line ends ---- */
if(id!='0'){
 [].forEach.call(svg.querySelectorAll('.bul'),function(b){b.remove()});
 var G=W.G,Y='#fccc0a',O='#ff6319';
 var ENDS=[['ffm',0,-24,Y,'7','#b933ad','#fff'],['u3',0,26,Y,'R','#fccc0a','#000'],['bx',22,-22,O,'4','#00933c','#fff'],['pr',0,-26,O,'NJT',N,'#fff']];
 ENDS.forEach(function(e,i){var p=G[e[0]],x=p[0]+e[1],y=p[1]+e[2],g=el('g',{class:'bul','aria-hidden':'true'},svg);
  if(id=='2'){el('circle',{cx:x,cy:y,r:10.5,fill:N,stroke:'#f3e6c8','stroke-width':1.6},g);
   el('text',{x:x,y:y+4.7,'text-anchor':'middle',fill:Y,style:'font:900 13px var(--disp)'},g).textContent='K'}
  else if(id=='3'){el('rect',{x:x-7,y:y-7,width:14,height:14,transform:'rotate(45 '+x+' '+y+')',fill:e[3],stroke:N,'stroke-width':2.4},g)}
  else if(id=='4'){if(e[4]=='NJT'){el('rect',{x:x-15,y:y-9,width:30,height:18,rx:9,fill:e[5]},g);
    el('text',{x:x,y:y+3.8,'text-anchor':'middle',fill:e[6],style:'font:800 10px Helvetica,Arial,sans-serif;letter-spacing:.04em'},g).textContent='NJT'}
   else{el('circle',{cx:x,cy:y,r:10.5,fill:e[5]},g);
    el('text',{x:x,y:y+4.6,'text-anchor':'middle',fill:e[6],style:'font:700 13px Helvetica,Arial,sans-serif'},g).textContent=e[4]}}
  else if(id=='5'){el('circle',{cx:x,cy:y,r:12,fill:'#f3e6c8',stroke:N,'stroke-width':2.2},g);
   if(i<2){/* briefcase */
    el('rect',{x:x-6.5,y:y-3.5,width:13,height:9,rx:1.3,fill:N},g);
    el('path',{d:'M'+(x-2.6)+','+(y-3.5)+'v-2.4h5.2v2.4',fill:'none',stroke:N,'stroke-width':1.7},g);
    el('path',{d:'M'+(x-6.5)+','+(y+.6)+'h13',stroke:'#f3e6c8','stroke-width':1.1},g)}
   else{/* mortarboard */
    el('path',{d:'M'+(x-8)+','+(y-1.6)+'L'+x+','+(y-6)+'L'+(x+8)+','+(y-1.6)+'L'+x+','+(y+2.6)+'Z',fill:N},g);
    el('path',{d:'M'+(x-4.4)+','+(y+1.6)+'v3.4q4.4,2.6 8.8,0v-3.4',fill:'none',stroke:N,'stroke-width':1.7},g);
    el('path',{d:'M'+(x+8)+','+(y-1.6)+'v5',stroke:N,'stroke-width':1.3},g)}}
  else if(id=='6'){var s=[];for(var k=0;k<10;k++){var r=k%2?4.4:10.5,a=-Math.PI/2+k*Math.PI/5;s.push((x+r*Math.cos(a)).toFixed(1)+','+(y+r*Math.sin(a)).toFixed(1))}
   el('polygon',{points:s.join(' '),fill:e[3],stroke:N,'stroke-width':1.8,'stroke-linejoin':'round'},g)}
  /* id 1: nothing */
 })}

/* ---- the draft switcher ---- */
function ui(){var box=document.createElement('div');box.setAttribute('role','group');box.setAttribute('aria-label','Hero poster options, draft tool');
 box.style.cssText='position:fixed;left:10px;bottom:10px;z-index:2147482000;display:flex;gap:4px;align-items:center;padding:5px 8px;border-radius:999px;background:#fff;color:#111;border:1px solid #1118;box-shadow:0 2px 8px #0003;font:600 12px/1 system-ui,sans-serif';
 var t=document.createElement('span');t.textContent='Poster · draft';t.style.marginRight='4px';box.appendChild(t);
 OPTS.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=o[0];b.title=o[1];
  b.setAttribute('aria-label','Poster option '+o[0]+': '+o[1]);if(o[0]==id)b.setAttribute('aria-pressed','true');
  b.style.cssText='font:inherit;width:24px;height:24px;border-radius:50%;cursor:pointer;border:1px solid #111;background:'+(o[0]==id?'#111':'#fff')+';color:'+(o[0]==id?'#fff':'#111');
  b.onclick=function(){var p=new URLSearchParams(location.search);p.set('hero',o[0]);p.set('nointro','');location.href=location.pathname+'?'+p.toString()};
  box.appendChild(b)});
 var n=document.createElement('span');n.textContent=OPTS.filter(function(o){return o[0]==id})[0][1];n.style.cssText='margin-left:6px;font-weight:500';box.appendChild(n);
 document.body.appendChild(box)}
ui();
};
