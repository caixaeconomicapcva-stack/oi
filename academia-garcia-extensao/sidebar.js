(()=>{
 if(document.getElementById('academia-dg-rail'))return;
 const host=document.createElement('div');host.id='academia-dg-rail';
 const shadow=host.attachShadow({mode:'open'});
 shadow.innerHTML=`<style>.rail{position:fixed;z-index:2147483647;top:50%;left:0;transform:translateY(-50%);background:#101012;border:1px solid #b18a40;border-left:0;border-radius:0 12px 12px 0;display:flex;flex-direction:column;gap:7px;padding:9px 6px;font-family:Arial,sans-serif;box-shadow:0 8px 20px #0005}.brand{text-align:center;color:#ddba6a;font-weight:900;font-size:16px}button{width:46px;height:43px;border:0;border-radius:8px;background:#222126;color:#f6f1e6;cursor:pointer;font-size:10px}button:hover{background:#554226}</style>
 <div class="rail"><div class="brand">DG</div><button data-view="crm">▦<br>CRM</button><button data-view="agenda">▣<br>Agenda</button><button data-view="funil">▽<br>Funil</button><button data-view="ajustes">⚙<br>Ajustes</button></div>`;
 shadow.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>chrome.runtime.sendMessage({type:'OPEN_CRM',view:b.dataset.view})));
 document.documentElement.append(host);
})();