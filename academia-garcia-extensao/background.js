const WA='https://web.whatsapp.com/';
chrome.action.onClicked.addListener(()=>chrome.tabs.create({url:chrome.runtime.getURL('crm.html')}));
chrome.runtime.onMessage.addListener((msg,sender,respond)=>{
  (async()=>{
    if(msg.type==='OPEN_CRM'){
      const path=chrome.runtime.getURL('crm.html')+'?view='+encodeURIComponent(msg.view||'crm');
      const existing=await chrome.tabs.query({url:chrome.runtime.getURL('crm.html')+'*'});
      if(existing.length){await chrome.tabs.update(existing[0].id,{active:true,url:path});await chrome.windows.update(existing[0].windowId,{focused:true})}
      else await chrome.tabs.create({url:path}); return {ok:true};
    }
    if(msg.type==='OPEN_CHAT'){
      const phone=String(msg.phone||'').replace(/\D/g,'');
      if(!/^\d{10,15}$/.test(phone))return {ok:false,error:'Telefone inválido'};
      const tabs=await chrome.tabs.query({url:WA+'*'});
      if(!tabs.length)return {ok:false,error:'Abra o WhatsApp Web antes de usar o botão'};
      const tab=tabs.find(t=>t.active)||tabs[0];
      await chrome.tabs.update(tab.id,{url:WA+'send?phone='+encodeURIComponent(phone),active:true});
      await chrome.windows.update(tab.windowId,{focused:true});return {ok:true};
    }
    return {ok:false,error:'Ação não reconhecida'};
  })().then(respond).catch(e=>respond({ok:false,error:e.message}));
  return true;
});