(()=>{const jwk={"kty":"EC","x":"yeDVA_lpuUHDR0VWuZB8jTXxd8MYIntmUdy5BTAzSJQ","y":"uIucINg_NkWjpXQQ4CCNEkbfQk5jM9zpcHTQ_xWtPmM","crv":"P-256"};
const alg={name:'ECDSA',namedCurve:'P-256'},enc=new TextEncoder()
window.waExpiry=async(id,code=localStorage.getItem('ct20:'+id))=>{
 try{
 const [t,s]=code.trim().split('.')
 const k=await crypto.subtle.importKey('jwk',jwk,alg,false,['verify'])
 const ok=await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,Uint8Array.from(atob(s),c=>c.charCodeAt(0)),enc.encode(JSON.stringify([String(id),t])))
 return ok?Number(t):0
 }catch{return 0}
}
window.waAccess=async(id,box,title,resume,logout)=>{
 const exp=await waExpiry(id)
 if(!box.open)return false
 const active=exp>Date.now()
 const card=document.createElement('article')
 card.innerHTML='<strong>اشتراك واتساب</strong><small></small><details><summary>إدخال رمز الاشتراك</summary><textarea rows="3" dir="ltr" placeholder="رمز التفعيل"></textarea><button>تفعيل الاشتراك</button><output></output></details>'
 card.querySelector('small').textContent=exp?(active?'ساري حتى ':'انتهى في ')+new Date(exp-1).toLocaleDateString('ar-EG'):'ميزة مدفوعة • اطلب رمزاً من صاحب البرنامج'
 card.querySelector('details').open=!active
 card.querySelector('button').onclick=async()=>{
 const code=card.querySelector('textarea').value.trim(),date=await waExpiry(id,code)
 if(date<=Math.max(Date.now(),exp))return card.querySelector('output').textContent='الرمز غير صالح لهذه الشركة أو لا يمدد الاشتراك'
 localStorage.setItem('ct20:'+id,code);resume()
 }
 if(!active){title.replaceWith(card);const b=document.createElement('button');b.className='alt';b.textContent='فصل حساب واتساب السابق';b.onclick=async()=>{if(confirm('فصل حساب الشركة؟')){try{await logout();b.textContent='تم الفصل'}catch(e){b.textContent=e.message}}};card.append(b);return false}
 box.querySelector('main').append(card);return true
}
})()
