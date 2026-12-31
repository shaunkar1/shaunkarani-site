/* Welcome-animation loader + DRAFT chooser.
   Picks one of the intro options (assets/intro-<id>.js/.css), plays it once per
   browser session, and adds "Replay intro" to the footer.
   When one option is chosen for good: set DEFAULT, delete the others and the chooser. */
(function(){
'use strict';
var OPTS=[['a','Platform'],['b','The Map'],['c','The Ride'],['d','Signage'],['e','Map + real map'],['f','Map + train'],['g','Ride into map'],['h','F + skyline ride'],['j','Skyline into station']],DEFAULT='a',DRAFT=false; /* DRAFT: play on every visit while options are being compared */
var q=new URLSearchParams(location.search),ids=OPTS.map(function(o){return o[0]});
var forced=q.get('intro'),id=forced;
try{if(ids.indexOf(id)<0)id=localStorage.getItem('kl-intro-variant')}catch(e){}
if(ids.indexOf(id)<0)id=DEFAULT;
if(ids.indexOf(forced)>=0){try{localStorage.setItem('kl-intro-variant',id)}catch(e){}}else forced=null;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var seen=false;try{seen=!!sessionStorage.getItem('kl-intro-seen')}catch(e){}
var auto=!reduce&&!q.has('nointro')&&!q.has('introAt')&&(forced||(!location.hash&&(DRAFT||!seen)));
function play(){try{sessionStorage.setItem('kl-intro-seen','1')}catch(e){}
  try{window.KLIntro&&window.KLIntro.play()}catch(e){}
  if(window.__klUnhide)window.__klUnhide()}
var l=document.createElement('link');l.rel='stylesheet';l.href='assets/intro-'+id+'.css?v=4';document.head.appendChild(l);
var s=document.createElement('script');s.src='assets/intro-'+id+'.js?v=4';
function unhide(){if(window.__klUnhide)window.__klUnhide()}
s.onerror=unhide;
s.onload=function(){if(!auto)return unhide();
  var done=false,go=function(){if(done)return;if(!document.body)return document.addEventListener('DOMContentLoaded',go);done=true;play()};
  if(l.sheet)go();else{l.onload=go;l.onerror=go;setTimeout(go,1200)}};
document.head.appendChild(s);
function ui(){
  var f=document.querySelector('footer.end');
  if(f&&!f.querySelector('.kl-replay')){var b=document.createElement('button');b.type='button';b.className='kl-replay';
    b.textContent='Replay intro';
    b.style.cssText='font:inherit;color:inherit;background:none;border:0;padding:4px 0;margin:6px 0;cursor:pointer;text-decoration:underline;text-underline-offset:3px';
    b.onclick=play;f.insertBefore(b,f.querySelector('.fine'))}
  var box=document.createElement('div');box.setAttribute('role','group');box.setAttribute('aria-label','Intro options, draft tool');
  box.style.cssText='position:fixed;left:10px;bottom:46px;z-index:2147482000;display:flex;gap:4px;align-items:center;padding:5px 8px;border-radius:999px;background:#fff;color:#111;border:1px solid #1118;box-shadow:0 2px 8px #0003;font:600 12px/1 system-ui,sans-serif';
  var t=document.createElement('span');t.textContent='Intro · draft';t.style.marginRight='4px';box.appendChild(t);
  OPTS.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=o[0].toUpperCase();b.title=o[1];
    b.setAttribute('aria-label','Play intro option '+o[0].toUpperCase()+': '+o[1]);
    if(o[0]==id)b.setAttribute('aria-pressed','true');
    b.style.cssText='font:inherit;width:24px;height:24px;border-radius:50%;cursor:pointer;border:1px solid #111;background:'+(o[0]==id?'#111':'#fff')+';color:'+(o[0]==id?'#fff':'#111');
    b.onclick=function(){var p=new URLSearchParams(location.search);p.set('intro',o[0]);p.delete('nointro');location.href=location.pathname+'?'+p.toString()};
    box.appendChild(b)});
  document.body.appendChild(box)}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',ui);else ui();
})();
