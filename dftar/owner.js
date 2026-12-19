(()=>{const jwk={"kty":"EC","x":"yeDVA_lpuUHDR0VWuZB8jTXxd8MYIntmUdy5BTAzSJQ","y":"uIucINg_NkWjpXQQ4CCNEkbfQk5jM9zpcHTQ_xWtPmM","crv":"P-256","d":"K8DstCWbaPegE5l81B4ksJwPD__xDP3PB2FbzuEuyaE"};
const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
window.waPlan=(id,name)=>{
 const key='issued20:'+id,old=Number(localStorage.getItem(key)),base=new Date(Math.max(old?old-1:0,Date.now()))
 const dialog=document.createElement('dialog')
 dialog.className='plan'
 dialog.innerHTML='<header><b>اشتراك واتساب</b><button aria-label="إغلاق" class="x20">'+window.close20+'</button></header><h3></h3><p></p><section><button>شهر</button><button>سنة</button></section><label>إضافة أيام<input type="number" min="1" max="36500" placeholder="عدد الأيام"></label><label>آخر يوم للاشتراك<input type="date"></label><button class="issue">إصدار رمز للشركة</button><output></output><textarea readonly hidden dir="ltr"></textarea><button hidden class="copy">نسخ الرمز</button>'
 document.body.append(dialog);dialog.showModal()
 const q=s=>dialog.querySelector(s),days=q('[type=number]'),date=q('[type=date]'),out=q('output')
 q('h3').textContent=name
 q('p').textContent=old?'آخر اشتراك صادر على هذا الجهاز حتى '+day(new Date(old-1)):'اختر مدة الاشتراك أو تاريخ الانتهاء'
 q('.x20').onclick=()=>dialog.close();dialog.onclose=()=>dialog.remove()
 date.min=day(new Date())
 dialog.querySelectorAll('section button').forEach((b,i)=>b.onclick=()=>{
 const d=new Date(base);d.setDate(1);d.setMonth(d.getMonth()+(i?12:1));d.setDate(Math.min(base.getDate(),new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));date.value=day(d);days.value=''
 })
 days.oninput=()=>{const d=new Date(base);d.setDate(d.getDate()+Number(days.value));date.value=days.value&&days.validity.valid?day(d):''}
 date.oninput=()=>days.value=''
 q('.issue').onclick=async()=>{
 const d=new Date(date.value+'T00:00:00');d.setDate(d.getDate()+1);const t=String(+d)
 if(!(+t>Date.now())||+t<old)return out.textContent='اختر تاريخاً سارياً لا يسبق نهاية الاشتراك السابق'
 try{
 const k=await crypto.subtle.importKey('jwk',jwk,{name:'ECDSA',namedCurve:'P-256'},false,['sign'])
 const sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},k,new TextEncoder().encode(JSON.stringify([String(id),t])))
 q('textarea').value=t+'.'+btoa(String.fromCharCode(...new Uint8Array(sig)))
 localStorage.setItem(key,t);q('textarea').hidden=q('.copy').hidden=false;out.textContent='صالح حتى نهاية '+date.value
 }catch{out.textContent='تعذر إصدار الرمز. افتح الصفحة في متصفح يدعم التوقيع الآمن.'}
 }
 q('.copy').onclick=async()=>{try{await navigator.clipboard.writeText(q('textarea').value);out.textContent='تم النسخ'}catch{q('textarea').select();out.textContent='انسخ النص المحدد'}}
}
})()
