/* The Karani Line: DRAFT colour picker. Temporary: delete this file, assets/palettes.css and their two tags to remove it.
   - ?palette=NAME in the URL picks a palette and stores it.
   - Otherwise the stored choice (localStorage "kl-palette") is used, so it carries between pages.
   - "classic" is the site as designed, with no overrides. */
(function(){
var KEY='kl-palette2',root=document.documentElement;
var LIST=[['classic','Classic',['#1b2a41','#f3e6c8','#e9a93a','#c8452c','#1f5d63']],
 ['letterpress','Letterpress',['#c22f18','#f2ead8','#1a1613','#e6b948']],
 ['parkway','Parkway',['#1d3b2a','#f0e8d0','#e9b530','#a8451f','#b9c688']],
 ['dusk','Dusk',['#35203f','#f3e3cc','#f58a70','#f6b651','#7a4a76']],
 ['seaside','Seaside',['#fdfbf3','#6fb0d2','#12305a','#f15a22','#ffcf3f']],
 ['night','Night edition',['#131313','#fccc0a','#f1e9d2','#ff6319']]];
function ok(n){return LIST.some(function(p){return p[0]==n})}
function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function put(n){try{localStorage.setItem(KEY,n)}catch(e){}}
function apply(n){if(n=='classic')root.removeAttribute('data-palette');else root.setAttribute('data-palette',n)}

/* apply as early as this script runs */
var q=null;try{q=new URLSearchParams(location.search).get('palette')}catch(e){}
if(q)q=q.toLowerCase();
var cur=ok(q)?q:ok(get())?get():'seaside';
if(ok(q))put(q);
apply(cur);

function build(){
 if(document.querySelector('.kpal'))return;
 var box=document.createElement('aside');box.className='kpal';box.setAttribute('aria-label','Draft colour options');
 box.innerHTML='<div class="kpal-panel" id="kpal-panel" hidden><p class="kpal-head"><b>Colour options <span>draft tool, not part of the site</span></b><button type="button" class="kpal-x">Close</button></p><div class="kpal-list" role="group" aria-label="Palette">'+
  LIST.map(function(p){return '<button type="button" class="kpal-sw" data-p="'+p[0]+'" aria-pressed="'+(p[0]==cur)+'"><span class="chips" aria-hidden="true">'+p[2].map(function(c){return '<i style="background:'+c+'"></i>'}).join('')+'</span><span class="nm">'+p[1]+'</span></button>'}).join('')+
  '</div></div><button type="button" class="kpal-tab" aria-expanded="false" aria-controls="kpal-panel"><i aria-hidden="true"></i>Colours <small>draft</small></button>';
 document.body.appendChild(box);
 var tab=box.querySelector('.kpal-tab'),panel=box.querySelector('.kpal-panel'),sws=[].slice.call(box.querySelectorAll('.kpal-sw'));
 function open(on,focus){panel.hidden=!on;tab.setAttribute('aria-expanded',on?'true':'false');
  if(on&&focus){var s=box.querySelector('.kpal-sw[aria-pressed="true"]')||sws[0];s.focus()}if(!on&&focus)tab.focus()}
 function choose(n){cur=n;put(n);apply(n);sws.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.p==n?'true':'false')})}
 tab.onclick=function(){open(panel.hidden,true)};
 box.querySelector('.kpal-x').onclick=function(){open(false,true)};
 sws.forEach(function(b,i){b.onclick=function(){choose(b.dataset.p)};
  b.onkeydown=function(e){var d=e.key=='ArrowRight'||e.key=='ArrowDown'?1:e.key=='ArrowLeft'||e.key=='ArrowUp'?-1:0;if(!d)return;e.preventDefault();e.stopPropagation();var t=sws[(i+d+sws.length)%sws.length];t.focus();choose(t.dataset.p)}});
 box.addEventListener('keydown',function(e){if(e.key=='Escape'&&!panel.hidden){e.stopPropagation();open(false,true)}});
 /* another tab or the other page changed it */
 addEventListener('storage',function(e){if(e.key==KEY&&ok(e.newValue))choose(e.newValue)});
 if(/[?&]palettes?=open\b/.test(location.search)||/[?&]picker=open\b/.test(location.search))open(true,false);
}
if(document.body)build();else document.addEventListener('DOMContentLoaded',build);
})();
