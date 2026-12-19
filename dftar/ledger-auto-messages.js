/* Debt-ledger messaging: pure accounting helpers and optional browser hand-off. */
(function(root){
  'use strict';
  const moneyCents = value => Math.round((Number(value)||0)*100);
  const amountText = cents => (Math.abs(cents)/100).toFixed(2).replace(/\.00$/,'').replace(/(\.\d)0$/,'$1');
  const isSupplier = type => type==='suppliers'||type==='supplier';
  // The book is written from the store's side. Credit = gave; debit = took.
  // For a customer "gave" increases their debt; for a supplier "took" increases the store's debt.
  const debtDelta = (record,type=record?.type) =>
    (isSupplier(type)?-1:1)*(moneyCents(record?.credit)-moneyCents(record?.debit));
  const sumDebt = (records,name,type) => (records||[]).reduce((sum,r)=>
    r.name===name&&r.type===type?sum+debtDelta(r,type):sum,0);
  const operationLabel = (delta,type) => delta>0?(isSupplier(type)?'دين':'دين'):'سداد';
  const balanceLabel = (cents,type) => cents===0?'مسدد':isSupplier(type)?(cents>0?'مستحق لك':'دفعة مقدّمة لك'):(cents>0?'دين':'رصيد لصالحك');
  const portalBalanceLabel = (cents,type) => cents===0?'مسدد بالكامل':isSupplier(type)?(cents>0?'دين لك':'دفعة مقدّمة لك'):(cents>0?'دين عليك':'رصيد لصالحك');
  function normalizePhone(value){
    let p=String(value||'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/\D/g,'');
    if(p.startsWith('00'))p=p.slice(2);
    if(/^0[5][69]\d{7}$/.test(p))p='970'+p.slice(1);
    else if(/^05\d{8}$/.test(p))p='972'+p.slice(1);
    else if(/^0[2-9]\d{7}$/.test(p))p='970'+p.slice(1);
    return /^[1-9]\d{7,14}$/.test(p)?p:'';
  }
  function settings(profile){return {enabled:profile?.autoTransactionMessages===true,channel:profile?.transactionMessageChannel==='sms'?'sms':'whatsapp'};}
  const field=id=>document.getElementById(id);
  function readSettings(){
    const sms=field('ct-auto-msg-channel').value==='sms';
    return {waMode:field('ct-wa-mode').value,autoTransactionMessages:sms?field('ct-auto-msg-enabled').checked:field('ct-wa-mode').value==='auto',transactionMessageChannel:sms?'sms':'whatsapp'};
  }
  function toggleChannel(){
    const sms=field('ct-auto-msg-channel').value==='sms';
    field('ct-wa-options').hidden=sms;
    field('ct-sms-options').hidden=!sms;
    field('ct-wa-guide').textContent=field('ct-wa-mode').value==='auto'?'يرسل إشعار الحركة بعد حفظ الدين أو السداد من حسابك المرتبط.':field('ct-wa-mode').value==='manual'?'بعد الحفظ تفتح محادثة الرقم والرسالة جاهزة. اضغط إرسال في واتساب.':'لن تفتح رسالة عند الحفظ.';
  }
  function loadSettings(profile){
    const s=settings(profile);
    field('ct-auto-msg-channel').value=s.channel;
    field('ct-auto-msg-enabled').checked=s.channel==='sms'&&s.enabled;
    field('ct-wa-mode').value=s.channel==='whatsapp'&&s.enabled&&root.WA?.isActive?.()?'auto':profile?.waMode==='manual'?'manual':'off';
    toggleChannel();
  }
  function calendar(stamp){
    const date=new Date(stamp??Date.now())
    return {اليوم:date.toLocaleDateString('ar-EG',{weekday:'long'}),التاريخ:[date.getDate(),date.getMonth()+1,date.getFullYear()].map(n=>String(n).padStart(2,'0')).join('/')}
  }
  function buildMessage({record,records,companyName}){
    const d=debtDelta(record),total=sumDebt(records,record.name,record.type);
    const company=String(companyName||'دفتر كاش توب').trim().replace(/\s+/g,' ');
    const note=String(record.note||'').trim().replace(/\s+/g,' ');
    const date=calendar(record.timestamp);return date.اليوم+' • '+date.التاريخ+'\nإشعار من '+company+':\n'+operationLabel(d,record.type)+' '+amountText(d)+' شيقل'+(note?' '+note:'')+'\nالإجمالي - '+balanceLabel(total,record.type)+' '+amountText(total)+' شيقل';
  }
  function createDraft({record,records,profile,contact,companyName,userAgent}){
    const s=settings(profile);
    const manual=s.channel==="whatsapp"&&profile?.waMode==="manual"&&!s.enabled;
    if((!s.enabled&&!manual)||!['customers','suppliers'].includes(record?.type)||!debtDelta(record))return null;
    const phone=normalizePhone(contact?.phone);
    if(!phone)return {missingPhone:true};
    const message=(s.channel==="whatsapp"&&root.WA?.transaction(record,records,companyName))||buildMessage({record,records,companyName});
    const body=encodeURIComponent(message),ios=/iPhone|iPad|iPod/i.test(userAgent||'');
    return {phone,message,manual,channel:s.channel,url:s.channel==='sms'?'sms:+'+phone+(ios?'&':'?')+'body='+body:'https://wa.me/'+phone+'?text='+body};
  }
  function clearReceipt(){const box=document.getElementById('ct-auto-msg-receipt'),link=document.getElementById('ct-auto-msg-open');if(box)box.hidden=true;if(link)link.removeAttribute('href');}
  function presentDraft(draft,toast){
    if(draft?.channel==="whatsapp"&&!draft.manual&&draft.phone&&root.WA)return root.WA.auto(draft);
    if(!draft)return;
    if(draft.missingPhone){toast?.('تم حفظ المعاملة. أضف رقم الهاتف لإرسال الإشعار.','info');return;}
    const box=document.getElementById('ct-auto-msg-receipt'),link=document.getElementById('ct-auto-msg-open'),copy=document.getElementById('ct-auto-msg-copy');
    if(!box||!link)return;
    box.hidden=false;
    link.href=draft.url;
    link.textContent=draft.channel==='sms'?'فتح الرسالة SMS':'فتح الرسالة في واتساب';
    if(draft.channel==='whatsapp'){link.target='_blank';link.rel='noopener noreferrer';}else{link.removeAttribute('target');link.removeAttribute('rel');}
    if(copy)copy.onclick=async()=>{try{await navigator.clipboard.writeText(draft.message);toast?.('تم نسخ نص الإشعار');}catch(_){window.prompt('انسخ نص الإشعار',draft.message);}};
    // Trigger exactly once for a new locally saved operation. The send button remains
    // available in the receipt if the browser refuses to launch an external app.
    try{link.click();}catch(_){}
  }
  const api={calendar,moneyCents,amountText,isSupplier,debtDelta,sumDebt,operationLabel,balanceLabel,portalBalanceLabel,normalizePhone,settings,loadSettings,readSettings,toggleChannel,buildMessage,createDraft,clearReceipt,presentDraft};
  root.LedgerAutoMessages=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
