window.WA=(()=>{
const L=LedgerAutoMessages,session=()=>window.__ctSession||JSON.parse(localStorage.cashtop_cloud_session_v3||'{}'),cid=()=>session().company.id
const key=k=>'ledger.wa.'+cid()+'.'+k,get=k=>localStorage.getItem(key(k)),set=(k,v)=>localStorage.setItem(key(k),v)
const defaults=['مرحباً {الاسم}، إشعار من {الشركة}\n{الحركة} {المبلغ} ₪ {ملاحظة}\n{الحالة} {الرصيد} ₪','أهلاً {الاسم}، نذكّرك بأن المبلغ المستحق عليك لدى {الشركة} هو {الرصيد} ₪. شكراً لتعاملك معنا.']
defaults.push('مرحباً {الاسم}،\nملخص حسابك لدى {الشركة}\n{الحالة} • {الرصيد} ₪\nشكراً لتعاملك معنا.')
function dated(t){
 if(t.includes('{اليوم}')&&t.includes('{التاريخ}'))return t
 if(t.includes('{التاريخ}'))return t.replace('{التاريخ}','{اليوم} • {التاريخ}')
 if(t.includes('{اليوم}'))return t.replace('{اليوم}','{اليوم} • {التاريخ}')
 return t+'\n{اليوم} • {التاريخ}'
}
defaults.forEach((t,i)=>defaults[i]=dated(t))
const template=i=>dated(get(i)||defaults[i]),fill=(t,o)=>dated(t).replace(/\{([^{}]+)\}/g,(m,k)=>Object.hasOwn(o,k)?o[k]:m)
function transaction(r,all,company){
 const d=L.debtDelta(r),b=L.sumDebt(all,r.name,r.type)
 return fill(template(0),{...L.calendar(r.timestamp),الاسم:r.name,الشركة:company,الحركة:L.operationLabel(d,r.type),المبلغ:L.amountText(d),ملاحظة:r.note||'',الحالة:L.portalBalanceLabel(b,r.type),الرصيد:L.amountText(b)})
}
const WAHA_URL='https://waha-production-d655731c.up.railway.app';
const WAHA_API_KEY='1ecbfc0b727ccd4e4eeabce85bd26d7829d18bc425b846c42923c4120186cf81';
const GOWS_CONFIG={gows:{storage:{messages:false,groups:false,chats:false,labels:false,contacts:false,messageSecrets:false}}};
async function sessionName(){
 const company=cid();
 const data=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('cashtop-ledger:'+company));
 return 'ct_'+Array.from(new Uint8Array(data)).map(n=>n.toString(16).padStart(2,'0')).join('').slice(0,24);
}
async function request(path,body,method=body===undefined?'GET':'POST',image=false){
 let r;
 try{r=await fetch(WAHA_URL+'/api'+path,{method,headers:{'X-Api-Key':WAHA_API_KEY,Accept:image?'image/png':'application/json',...(body===undefined?{}:{'Content-Type':'application/json'})},body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(30000)})}
 catch(e){throw Object.assign(Error(navigator.onLine===false?'لا يوجد اتصال بالإنترنت':'تعذر الوصول إلى واتساب. تحقق من الإنترنت وتشغيل WAHA ومن سماح المتصفح بالاتصال المباشر (CORS).'),{network:true})}
 if(!r.ok){const e=Error(({401:'مفتاح واتساب غير صالح',403:'خدمة واتساب رفضت الطلب',422:'إعداد الجلسة غير مدعوم',500:'خطأ في خدمة واتساب. تحقق من المساحة في Railway'})[r.status]||'تعذر تنفيذ الطلب ('+r.status+')');e.status=r.status;throw e}
 if(image){const blob=await r.blob();if(!blob.type.startsWith('image/'))throw Error('لم يصل رمز QR صالح');return await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)})}
 return r.status===204?{}:JSON.parse((await r.text())||'{}');
}
async function api(op,args={}){
 const company=cid()
 if(op!=='logout'&&await waExpiry(company)<=Date.now())throw Error('يلزم اشتراك واتساب ساري')

 if(company!==cid())throw Error('تغيّرت الشركة')
 const name=await sessionName(),p='/sessions/'+name;
 if(op==='send'){

 if(!/^[1-9]\d{7,14}$/.test(args.phone)||!args.text?.trim()||args.text.length>4000)throw Error('راجع الرقم ونص الرسالة');
 if(company!==cid())throw Error('تغيّرت الشركة، أعد المحاولة');
 await request('/sendText',{session:name,chatId:args.phone+'@c.us',text:args.text,linkPreview:false});return {ok:true};
 }
 let s;try{s=await request(p)}catch(e){if(e.status!==404)throw e;s={status:'NEW'}}
 if(op==='link'){
 if(s.status==='NEW'){
 let created;try{created=await request('/sessions',{name,start:true,config:GOWS_CONFIG})}catch(e){if(e.status!==409)throw e;created=await request(p)}
 s=created;
 }else if(['STOPPED','FAILED'].includes(s.status))s=await request(p+(s.status==='FAILED'?'/restart':'/start'),{});
 if(!s.status)s=await request(p);
 }
 if(op==='logout'){if(s.status!=='NEW')await request(p+'/logout',{});return {status:'STOPPED'}}
 if(op==='code'){
 if(s.status!=='SCAN_QR_CODE')throw Error('اضغط ربط الحساب وانتظر رمز QR أولاً');
 if(!/^[1-9]\d{7,14}$/.test(args.phone))throw Error('أدخل رقم واتساب صحيحاً مع رمز الدولة');
 return request('/'+name+'/auth/request-code',{phoneNumber:args.phone});
 }
 return {status:s.status,number:s.me?.id?.split('@')[0],qr:op!=='poll'&&s.status==='SCAN_QR_CODE'?await request('/'+name+'/auth/qr',undefined,'GET',true):undefined};
}
const queued=id=>'ct28.outbox.'+id
const readQueue=id=>JSON.parse(localStorage.getItem(queued(id))||'[]')
function saveQueue(id,items){
 if(items.length)localStorage.setItem(queued(id),JSON.stringify(items))
 else localStorage.removeItem(queued(id))
 const label=document.getElementById?.('queueCount')
 if(label&&id===session()?.company?.id)label.textContent='رسائل بانتظار الاتصال • '+items.length
}
let chain=Promise.resolve()
function locked(id,task){
 const run=()=>navigator.locks?.request?navigator.locks.request(queued(id),task):task()
 const job=chain.then(run,run);chain=job.catch(()=>{});return job
}
async function deliver(phone,text){
 const id=cid(),msg={phone:L.normalizePhone(phone),text}
 if(!msg.phone||!text?.trim()||text.length>4000)throw Error('راجع الرقم ونص الرسالة')
 return locked(id,async()=>{
 if(id!==cid())throw Error('تغيّرت الشركة')
 if(navigator.onLine!==false&&!readQueue(id).length){
 try{await api('send',msg);return false}catch(e){if(e.status||(!e.network&&navigator.onLine!==false))throw e}
 }
 if(await waExpiry(id)<=Date.now())throw Error('يلزم اشتراك واتساب ساري')
 const items=readQueue(id)
 items.push(msg)
 try{saveQueue(id,items)}catch{throw Error('تعذر حفظ الرسالة على الجهاز، راجع مساحة التخزين')}
 return true
 })
}
let flushing=false
async function flush(){
 const id=session()?.company?.id
 if(!id||flushing||navigator.onLine===false||!localStorage.getItem(queued(id)))return
 flushing=true
 let sent=0
 try{
 while(navigator.onLine!==false&&id===session()?.company?.id){
 const ok=await locked(id,async()=>{
 const items=readQueue(id)
 if(!items.length||id!==cid()||Number(session().company.expiresAt||Infinity)<=Date.now())return false
 if(!sent&&(await api('status')).status!=='WORKING')return false
 if(id!==cid()||navigator.onLine===false)return false
 await api('send',items[0])
 items.shift();saveQueue(id,items);return items.length?1:2
 })
 if(!ok)break
 sent++
 if(ok===2)break
 await new Promise(resolve=>setTimeout(resolve,1500))
 }
 }catch(e){if(navigator.onLine!==false&&document.visibilityState==='visible'&&sent)toast('بقيت رسائل في الانتظار','info')}
 finally{flushing=false;if(sent)toast('قبل واتساب '+sent+' من الرسائل المحفوظة')}
}
if(window.addEventListener){
 for(const event of ['online','pageshow','focus'])window.addEventListener(event,flush)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)flush()})
 setTimeout(flush,1200);setInterval(flush,30000)
}
async function send(phone,text){
 try{const held=await deliver(phone,text);toast(held?'حُفظت على الجهاز للإرسال عند الاتصال':'قبل واتساب طلب الإرسال',held?'info':'success');if(held)flush()}
 catch(e){toast(e.message,'error')}
}
const pending=new Set()
async function manual(phone,name,type,button){
 const number=L.normalizePhone(phone),id=cid()+'|'+number
 if(!number)return toast('راجع رقم الهاتف','error')
 if(pending.has(id))return
 const b=L.sumDebt(records,name,type)
 const data={الاسم:name,الشركة:session().company.name,الرصيد:L.amountText(b),الحالة:L.portalBalanceLabel(b,type),...L.calendar()}
 const text=fill(L.isSupplier(type)?'مرحباً {الاسم}، {الحالة} {الرصيد} ₪':template(2),data)
 if(typeof profile!=='undefined'&&profile.waMode==='manual'&&profile.transactionMessageChannel!=='sms'){
 window.open('https://wa.me/'+number+'?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');return
 }
 pending.add(id)
 if(button)button.disabled=true
 try{await send(number,text)}
 finally{setTimeout(()=>{pending.delete(id);if(button)button.disabled=false},900)}
}
const box=document.createElement('dialog');box.id='waPanel';document.body.append(box)
box.insertAdjacentHTML('beforebegin',`<style>
#waPanel{position:fixed;inset:0 0 0 auto;margin:0;width:min(100%,440px);height:100%;height:100dvh;max-height:100%;max-width:100%;padding:0;background:#f5f8fa;color:#173549;direction:rtl;font-family:Cairo,sans-serif;overflow:auto;overscroll-behavior:contain;border:0}
#waPanel::backdrop{background:#0c233b66}
#waPanel header{position:sticky;top:0;z-index:2;padding:12px 14px;background:#fff;border-bottom:1px solid #dce6ec;color:#173549;font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:56px}
#waPanel header button{border:1px solid #dce6ec;border-radius:10px;width:34px;height:34px;display:grid;place-items:center;font-size:23px;line-height:1;color:#173549}
#waPanel main{padding:12px 12px max(18px,env(safe-area-inset-bottom));display:grid;gap:12px}
#waPanel article{background:white;padding:14px;border:1px solid #dce6ec;border-radius:13px;line-height:1.7;font-size:14px;min-width:0;overflow-wrap:anywhere}
#waPanel main button{background:#08766a;color:white;font-weight:700;border-radius:10px;padding:10px 12px;min-height:44px;width:100%;margin-top:10px;font-size:14px}
#waPanel main .alt{background:#e9f4f2;color:#126d62}
#waPanel small{display:block;color:#607484;font-size:12px;line-height:1.75}
#waPanel textarea,#waPanel input[type=tel]{background:#f9fbfc;padding:10px;border:1px solid #cedde5;border-radius:9px;width:100%;margin:7px 0;font-size:14px}
#waPanel label{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #edf2f5}
#waPanel label span{min-width:0;flex:1}
#waPanel input{accent-color:#08766a}
#waPanel button:disabled{opacity:.5}
#waPanel img{display:block;width:min(100%,220px);height:auto;aspect-ratio:1;object-fit:contain;margin:14px auto;background:white}
#waPanel output{display:block;white-space:pre-line;color:#046759;font-weight:bold}
#waPanel [hidden]{display:none!important}
#waPanel #state{display:block;min-height:24px;font-size:14px;padding:8px 10px;border-radius:9px;background:#eff5f7}
#waPanel #state[data-state=WORKING]{background:#e5f6ec;color:#126a3e}
#waPanel #state[data-state=error]{background:#fff2ee;color:#9e3424}
@media(max-width:600px){#waPanel{width:100%;max-width:100%;height:100dvh;max-height:100%;inset:0;}}
</style>`)
const titles=['مركز الرسائل','ربط حساب واتساب','قوالب الرسائل','تذكير الزبائن'],q=s=>box.querySelector(s)
let generation=0,running=false
box.oncancel=e=>{if(running)e.preventDefault()}
async function open(n=1){
 if(running)return
 const g=++generation
 box.innerHTML='<header>'+titles[n]+'<button id="dismiss" aria-label="إغلاق"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header><main><article></article></main>'
 if(!box.open)box.showModal()
 q('#dismiss').onclick=()=>{if(!running)box.close()}

 const a=q('article')
 if(n!==2&&(!await waAccess(cid(),box,a,()=>open(n),()=>api('logout'))||g!==generation))return
 if(!n){
 a.innerHTML='<small>إدارة الرسائل من حساب شركتك</small>'
 titles.slice(1).forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>open(i+1);a.append(b)})
 }else if(n===1){
 a.innerHTML='<b id="state">جارٍ فحص الاتصال…</b><div id="pair"></div><button id="link">ربط الحساب أو تحديث الحالة</button><button class="alt" id="exit" hidden>فصل الحساب</button>'
 a.insertAdjacentHTML('afterend','<article><label><input type="checkbox" role="switch" class="ct-auto-msg-switch" id="direct">إرسال واتساب تلقائياً من حسابك</label><small>بعد حفظ حركة لعميل أو مورد لديه رقم هاتف. فعّله فقط للمستلمين الموافقين. يلزم اتصال بالإنترنت. إيقافه هنا يخص هذا الجهاز.</small></article>')
 a.insertAdjacentHTML('beforeend','<small id="queueCount"></small>')
 q('#queueCount').textContent='رسائل بانتظار الاتصال • '+readQueue(cid()).length
 const toggle=q('#direct')
 toggle.checked=get('active')==='1'&&L.settings(profile).enabled&&L.settings(profile).channel==='whatsapp'
 toggle.onchange=async()=>{toggle.disabled=true;const enabled=toggle.checked;try{
 if(enabled){if((await api('status')).status!=='WORKING')throw Error('اربط حساب واتساب أولاً');if(!confirm('تفعيل إرسال إشعارات العمليات إلى المستلمين الموافقين؟')){toggle.checked=false;return}}
 set('active',enabled?'1':'0');await window.ctSetAutoWhatsApp(enabled);toast(enabled?'تم تفعيل الإرسال التلقائي':'تم إيقاف الإرسال التلقائي')
 }catch(e){toggle.checked=!enabled;set('active',enabled?'0':'1');toast(e.message,'error')}finally{toggle.disabled=false}}
 const state=q('#state'),pair=q('#pair'),btn=q('#link'),exit=q('#exit')
 let lastState='',timer;
 async function check(op){
 clearTimeout(timer);btn.disabled=true
 try{
 const r=await api(op);if(g!==generation||!box.open)return
 if(r.status==='WORKING')flush()
 state.dataset.state=r.status;state.textContent=({WORKING:'متصل • '+(r.number||''),STARTING:'جارٍ الاتصال…',SCAN_QR_CODE:'من الأجهزة المرتبطة في واتساب امسح الرمز أو اطلب كوداً',FAILED:'تعذر الاتصال، أعد الربط'})[r.status]||'الحساب غير مرتبط'
 exit.hidden=r.status!=='WORKING';if(r.status!=='SCAN_QR_CODE'||r.qr)pair.replaceChildren();if(r.status==='SCAN_QR_CODE'&&lastState!=='SCAN_QR_CODE'&&!r.qr){lastState=r.status;return check('status')}lastState=r.status
 if(r.qr){
 pair.innerHTML='<img alt="رمز الربط"><input type="tel" placeholder="رقم واتساب مع رمز الدولة"><button class="alt">طلب كود الربط</button><output></output>'
 pair.firstChild.src=r.qr
 pair.querySelector('button').onclick=async()=>{const o=pair.querySelector('output');try{o.textContent=(await api('code',{phone:L.normalizePhone(pair.querySelector('input').value)})).code||'تحقق من الرقم وحالة الربط'}catch(e){o.textContent=e.message}}
 }
 if(['STARTING','SCAN_QR_CODE'].includes(r.status))timer=setTimeout(()=>{if(g===generation&&box.open)check('poll')},4000)
 }catch(e){state.dataset.state='error';state.textContent=e.message}finally{btn.disabled=false}
 }
 btn.onclick=()=>check('link');exit.onclick=()=>{if(confirm('فصل واتساب عن الشركة؟'))(set('active','0'),toggle.checked=false,check('logout'))};check('status')
 }else if(n===2){
 a.innerHTML='<b>إشعار الحركة</b><small>{الاسم} {الشركة} {الحركة} {المبلغ} {ملاحظة} {الحالة} {الرصيد} {اليوم} {التاريخ}</small><textarea rows="5"></textarea><b>تذكير بالسداد</b><small>{الاسم} {الشركة} {الرصيد} {اليوم} {التاريخ}</small><textarea rows="4"></textarea><b>رسالة العميل</b><small>تُرسل بضغطة واتساب من بطاقة العميل</small><small>{الاسم} {الشركة} {الحالة} {الرصيد} {اليوم} {التاريخ}</small><textarea rows="5" maxlength="4000"></textarea><button>حفظ على هذا الجهاز</button><button class="alt">استعادة النصوص الأصلية</button>'
 const inputs=[...a.querySelectorAll('textarea')];inputs.forEach((t,i)=>t.value=template(i))
 q('.alt').onclick=()=>inputs.forEach((t,i)=>t.value=defaults[i])
 a.querySelector('button').onclick=()=>{if(inputs.some(t=>!t.value.trim()))return alert('أدخل نص القالب');inputs.forEach((t,i)=>set(i,t.value.trim()));box.close();toast('تم حفظ القوالب')}
 }else{
 const seen=new Set(),list=[]
 a.innerHTML='<b>أرصدة مستحقة</b><small>اختر الزبائن الموافقين فقط. تظهر أول مطابقة لكل رقم صالح.</small><label><input type="checkbox" id="allWA">تحديد الكل</label><div></div><output></output><button>إرسال التذكيرات</button>'
 const output=q('output'),button=a.querySelector('button')
 for(const {name} of buildBalances('customers')){
 const b=L.sumDebt(records,name,'customers'),phone=L.normalizePhone(getContact(name,'customers').phone)
 if(b<=0||!phone||seen.has(phone))continue
 seen.add(phone)
 const text=fill(template(1),{...L.calendar(),الاسم:name,الشركة:session().company.name,الرصيد:L.amountText(b)})
 const row=document.createElement('label');row.innerHTML='<input type="checkbox"><span></span>'
 row.lastChild.textContent=name+' • '+phone;const hint=document.createElement('small');hint.textContent=text;row.lastChild.append(hint)
 a.querySelector('div').append(row);list.push({check:row.firstChild,phone,text,hint})
 }
 q('#allWA').onchange=e=>list.forEach(i=>{if(!i.check.disabled)i.check.checked=e.target.checked})
 button.disabled=!list.length;output.textContent='المتاحون • '+list.length
 button.onclick=async()=>{
 const selected=list.filter(i=>i.check.checked&&!i.check.disabled)
 if(!selected.length||!confirm('إرسال '+selected.length+' تذكير من واتساب الشركة الآن؟'))return
 running=button.disabled=true;let ok=0,done=0,held=0
 try{for(const i of selected){
 try{const later=await deliver(i.phone,i.text);i.hint.textContent=later?'محفوظة بانتظار الاتصال':'قُبل الطلب';i.check.checked=false;i.check.disabled=true;if(later)held++;else ok++}
 catch(e){i.hint.textContent='تحقق قبل إعادة الإرسال • '+e.message}
 output.textContent='مقبول '+ok+' • محفوظ '+held+' • غير مؤكد '+(++done-ok-held)+' • متبقي '+(selected.length-done)
 if(navigator.onLine!==false&&done<selected.length)await new Promise(resolve=>setTimeout(resolve,1500))
 }}finally{running=button.disabled=false;flush()}
 }
 }
}
return {open,transaction,manual,isActive:()=>get('active')==='1',settingsSaved:p=>{set('active',L.settings(p).enabled&&L.settings(p).channel==='whatsapp'?'1':'0')},auto:d=>get('active')==='1'?send(d.phone,d.message):toast('فعّل واتساب من مركز الرسائل','info')}
})()
