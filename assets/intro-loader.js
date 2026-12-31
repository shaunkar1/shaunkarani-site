/* Welcome-animation loader + DRAFT chooser.
   Picks one of the intro options (assets/intro-<id>.js/.css), plays it once per
   browser session, and adds "Replay intro" to the footer.
   When one option is chosen for good: set DEFAULT, delete the others and the chooser. */
(function(){
'use strict';
var OPTS=[['a','Platform'],['b','The Map'],['c','The Ride'],['d','Signage'],['e','Map + real map'],['f','Map + train'],['g','Ride into map'],['h','F + skyline ride'],['j','Skyline into station']],DEFAULT='j',DRAFT=false; /* DRAFT: play on every visit while options are being compared */
var q=new URLSearchParams(location.search),ids=OPTS.map(function(o){return o[0]});
var forced=q.get('intro'),id=forced;
if(ids.indexOf(id)<0)id=DEFAULT;
if(ids.indexOf(forced)<0)forced=null;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* plays on every visit to The Line, except when arriving from another page of this site */
var seen=false;try{var r=document.referrer?new URL(document.referrer):null;seen=!!r&&r.origin==location.origin&&/\/(campus|projects|contact)[^\/]*\.html$/.test(r.pathname)}catch(e){}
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
}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',ui);else ui();
})();
