/* DRAFT: switch between the Projects page options. Remove this file and its script tags once one is chosen. */
(function(){var O=[['projects.html','0','Plain text (current)'],['projects-1.html','1','Train cars'],['projects-2.html','2','Departures board'],['projects-3.html','3','Rail yard'],['projects-4.html','4','Car ad cards'],['projects-5.html','5','Strip map'],['projects-6.html','6','Stations I built']];
function ui(){var here=location.pathname.split('/').pop()||'projects.html',d=document.createElement('div');d.setAttribute('role','group');d.setAttribute('aria-label','Projects page options, draft tool');
 d.style.cssText='position:fixed;left:120px;bottom:10px;z-index:2147482000;display:flex;gap:4px;align-items:center;padding:5px 8px;border-radius:999px;background:#fff;color:#111;border:1px solid #1118;box-shadow:0 2px 8px #0003;font:600 12px/1 system-ui,sans-serif';
 var t=document.createElement('span');t.textContent='Projects \u00b7 draft';t.style.marginRight='4px';d.appendChild(t);
 O.forEach(function(o){var a=document.createElement('a');a.href=o[0];a.textContent=o[1];a.title=o[2];a.setAttribute('aria-label','Projects option '+o[1]+': '+o[2]);var on=o[0]==here;
  a.style.cssText='display:grid;place-items:center;width:24px;height:24px;border-radius:50%;text-decoration:none;border:1px solid #111;background:'+(on?'#111':'#fff')+';color:'+(on?'#fff':'#111');d.appendChild(a)});
 document.body.appendChild(d)}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',ui);else ui()})();
