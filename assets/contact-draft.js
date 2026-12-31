/* DRAFT: switch between the Contact page options. Remove this file and its script tags once one is chosen. */
(function(){var O=[['contact.html','A','Mail train'],['contact-b.html','B','Split-flap board'],['contact-c.html','C','Station wall'],['contact-d.html','D','Payphone'],['contact-e.html','E','Ticket printer']];
function ui(){var here=location.pathname.split('/').pop()||'contact.html',d=document.createElement('div');d.setAttribute('role','group');d.setAttribute('aria-label','Contact page options, draft tool');
 d.style.cssText='position:fixed;left:120px;bottom:10px;z-index:2147482000;display:flex;gap:4px;align-items:center;padding:5px 8px;border-radius:999px;background:#fff;color:#111;border:1px solid #1118;box-shadow:0 2px 8px #0003;font:600 12px/1 system-ui,sans-serif';
 var t=document.createElement('span');t.textContent='Contact \u00b7 draft';t.style.marginRight='4px';d.appendChild(t);
 O.forEach(function(o){var a=document.createElement('a');a.href=o[0];a.textContent=o[1];a.title=o[2];a.setAttribute('aria-label','Contact option '+o[1]+': '+o[2]);var on=o[0]==here;
  a.style.cssText='display:grid;place-items:center;width:24px;height:24px;border-radius:50%;text-decoration:none;border:1px solid #111;background:'+(on?'#111':'#fff')+';color:'+(on?'#fff':'#111');d.appendChild(a)});
 document.body.appendChild(d)}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',ui);else ui()})();
