// Keep the native form control as the source of the value and validation state.
(()=>{
 let active=null;
 const phone=window.matchMedia("(max-width:1023px)");
 phone.addEventListener("change",()=>{if(!phone.matches&&active?.open)active.close()});
 function eligible(el){return phone.matches&&el instanceof HTMLSelectElement&&!el.disabled&&!el.multiple&&el.size<=1}
 function open(select){
  if(active||!select.isConnected||typeof HTMLDialogElement==="undefined")return;
  const dialog=document.createElement("dialog");
  dialog.className="ct-native-options";dialog.dir=document.documentElement.dir||"rtl";
  dialog.innerHTML='<div class="ct-picker-head"><strong></strong><button type="button" aria-label="إغلاق" autofocus><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><input type="search" placeholder="ابحث في القائمة…" aria-label="بحث"><div class="ct-picker-list" role="listbox"></div>';
  const title=select.getAttribute("aria-label")||select.labels?.[0]?.querySelector("span")?.textContent||"اختر من القائمة";
  dialog.querySelector("strong").textContent=title;dialog.setAttribute("aria-label",title);
  const search=dialog.querySelector("input"),list=dialog.querySelector(".ct-picker-list");
  const normalize=s=>s.trim().toLowerCase().replace(/[\u064b-\u065f]/g,"").replace(/[أإآ]/g,"ا");
  let rows=[],cursor=-1;
  function choose(index){
   if(!select.isConnected||select.disabled){dialog.close();return}
   const opt=rows[index];if(!opt||opt.disabled||opt.parentElement?.disabled||!select.contains(opt))return;
   if(select.selectedIndex!==opt.index){select.selectedIndex=opt.index;select.dispatchEvent(new Event("input",{bubbles:true}));select.dispatchEvent(new Event("change",{bubbles:true}))}
   dialog.close()
  }
  function highlight(i){cursor=i;Array.from(list.children).forEach((el,n)=>el.classList.toggle("current",n===cursor));const el=list.children[i];if(el){search.setAttribute("aria-activedescendant",el.id);el.scrollIntoView({block:"nearest"})}}
  function draw(){
   const q=normalize(search.value);rows=Array.from(select.options).filter(o=>!o.hidden&&!o.parentElement?.hidden&&normalize(o.label).includes(q));
   list.replaceChildren();rows.forEach((o,i)=>{const btn=document.createElement("button");btn.type="button";btn.id="ct-select-result-"+i;btn.disabled=o.disabled||o.parentElement?.disabled;btn.textContent=o.label;btn.setAttribute("role","option");btn.setAttribute("aria-selected",String(o.selected));btn.onclick=()=>choose(i);list.append(btn)});
   if(!rows.length){list.textContent="لا توجد نتائج مطابقة";cursor=-1;return}
   let i=rows.findIndex(o=>o.selected&&!o.disabled&&!o.parentElement?.disabled);highlight(i<0?rows.findIndex(o=>!o.disabled&&!o.parentElement?.disabled):i)
  }
  list.id="ct-native-list";search.setAttribute("role","combobox");search.setAttribute("aria-controls",list.id);search.setAttribute("aria-expanded","true");
  search.oninput=draw;search.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();choose(cursor)}else if(["ArrowDown","ArrowUp"].includes(e.key)){e.preventDefault();const step=e.key==="ArrowDown"?1:-1;for(let i=cursor+step;i>=0&&i<rows.length;i+=step)if(!list.children[i].disabled){highlight(i);break}}};
  dialog.querySelector("button").onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}};
  active=dialog;document.body.append(dialog);dialog.onclose=()=>{dialog.remove();active=null;if(select.isConnected)select.focus({preventScroll:true})};dialog.showModal();draw();dialog.querySelector("button").focus({preventScroll:true});
 }
 document.addEventListener("pointerdown",e=>{if(e.button===0&&eligible(e.composedPath()[0])){e.preventDefault()}},true);
 document.addEventListener("mousedown",e=>{if(eligible(e.target))e.preventDefault()},true);
 document.addEventListener("click",e=>{const sel=e.composedPath()[0];if(eligible(sel)){e.preventDefault();e.stopPropagation();open(sel)}},true);
 document.addEventListener("keydown",e=>{if(eligible(e.composedPath()[0])&&["Enter"," ","ArrowDown","ArrowUp"].includes(e.key)){e.preventDefault();open(e.composedPath()[0])}},true);
 const css=document.createElement("style");css.textContent=`@layer ct-pos-reference{
 dialog.ct-native-options{position:fixed!important;inset:0!important;width:min(420px,calc(100vw - 24px))!important;max-height:75dvh!important;margin:auto!important;padding:16px!important;border:1px solid #dce7f0!important;border-radius:20px!important;background:#fff!important;color:#1e293b!important;font-family:Cairo,Arial,sans-serif!important;box-shadow:0 16px 45px #10243830!important}
 .ct-native-options::backdrop{background:#17263d66}.ct-picker-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}.ct-picker-head button{width:34px;height:34px;display:grid;place-items:center;border-radius:12px;color:#475569;background:#f1f5f9;font-size:20px}.ct-native-options input{width:100%!important;border:1px solid #b8d4e9!important;border-radius:12px!important;padding:9px 12px!important;background:#f8fafc!important}.ct-picker-list{display:grid;gap:4px;margin-top:8px;overflow-y:auto;max-height:49dvh;overscroll-behavior:contain}.ct-picker-list button{background:white!important;text-align:start!important;padding:10px 12px!important;border:0!important;border-radius:10px!important;color:#334155!important}.ct-picker-list button.current,.ct-picker-list button:hover{background:#f0f7ff!important}.ct-picker-list button[aria-selected=true]{background:#e0f2fe!important;color:#075985!important;font-weight:750!important}.ct-picker-list button:disabled{opacity:.5}
 @media(max-width:600px){dialog.ct-native-options{width:100%!important;margin:auto auto 0!important;border-radius:22px 22px 0 0!important;padding-bottom:max(16px,env(safe-area-inset-bottom))!important}}
 }`;document.head.append(css);
})();
