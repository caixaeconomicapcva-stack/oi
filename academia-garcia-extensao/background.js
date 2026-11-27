const WA='https://web.whatsapp.com/';
async function waTab(){const tabs=await chrome.tabs.query({url:WA+'*'});return tabs.find(t=>t.active)||tabs[0]||null}
chrome.action.onClicked.addListener(()=>chrome.tabs.create({url:chrome.runtime.getURL('crm.html')}));
chrome.runtime.onMessage.addListener((msg,sender,respond)=>{
  (async()=>{
    if(msg?.type==='OPEN_CRM'||msg?.type==='DG_OPEN_CRM'){
      const view=['crm','agenda','funil','ajustes'].includes(msg.view)?msg.view:'crm';
      const url=chrome.runtime.getURL('crm.html')+'?view='+encodeURIComponent(view);
      const existing=await chrome.tabs.query({url:chrome.runtime.getURL('crm.html')+'*'});
      if(existing.length){const tab=existing[0];await chrome.tabs.update(tab.id,{active:true,url});await chrome.windows.update(tab.windowId,{focused:true})}
      else await chrome.tabs.create({url,active:true});
      return {ok:true};
    }
    if(msg?.type==='OPEN_CHAT'||msg?.type==='DG_OPEN_EXISTING_WHATSAPP'){
      const phone=String(msg.phone||'').replace(/\D/g,'');
      if(!/^\d{10,15}$/.test(phone))return {ok:false,error:'Telefone inválido'};
      const tab=await waTab();
      if(!tab)return {ok:false,error:'Abra o WhatsApp Web antes de usar o botão'};
      await chrome.tabs.update(tab.id,{url:WA+'send?phone='+encodeURIComponent(phone),active:true});
      await chrome.windows.update(tab.windowId,{focused:true});
      return {ok:true};
    }
    if(msg?.type==='DG_ACTIVATE_WHATSAPP'){
      const tab=await waTab();if(!tab)return {ok:false,error:'WhatsApp não está aberto'};
      await chrome.tabs.update(tab.id,{active:true});await chrome.windows.update(tab.windowId,{focused:true});
      return {ok:true};
    }
    return {ok:false,error:'Ação não reconhecida'};
  })().then(respond).catch(e=>respond({ok:false,error:String(e?.message||e)}));
  return true;
});