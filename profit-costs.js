(() => {
 "use strict";
 const amount = value => value!==undefined&&value!==null&&value!==""&&Number.isFinite(Number(value))?Math.abs(Number(value)):null;
 const qty = row => amount(row?.quantity??row?.qty)??0;
 const factor = value => amount(value)||1;
 const close = (left,right) => Math.abs(left-right)<=Math.max(.0001,Math.max(left,right)*1e-8);
 const returned = row => row?.type==="return"||row?.isReturn===true||Number(row?.grandTotal)<0;
 function baseQuantity(row,product){
  const unit=product?.units?.find(item=>item.id===row?.unitId);
  return amount(row?.baseQuantity)||qty(row)*factor(row?.conversionFactor??unit?.conversionToBase);
 }
 // Product-level cost is per base unit; unit-level cost is per selling unit.
 function baseCost(product,unitId,fallback=0){
  const units=Array.isArray(product?.units)?product.units:[];
  const base=units.find(u=>String(u.id)===String(product?.baseUnitId))||units.find(u=>Number(u.conversionToBase)===1)||units[0];
  const selected=units.find(u=>String(u.id)===String(unitId));
  if(product?.costBasisMethod==="weighted-average"&&amount(product.costPrice)!==null){
   const value=amount(product.costPrice);
   // Recover only a legacy eight-decimal base whose pack price rounds back to the same base.
   if(value===Number(value.toFixed(8))&&value!==Number(value.toFixed(6))){
    for(const u of units){
     const f=factor(u.conversionToBase),pack=Number((value*f).toFixed(2));
     if(f>1&&pack>0&&Math.abs(pack-value*f)<0.000001&&Number((pack/f).toFixed(8))===value&&Math.abs(Number(u.costPrice)-pack)<0.000001)return pack/f;
    }
   }
   return value;
  }
  const candidates=[amount(product?.costPrice),amount(base?.costPrice)===null?null:amount(base.costPrice)/factor(base.conversionToBase),amount(selected?.costPrice)===null?null:amount(selected.costPrice)/factor(selected.conversionToBase),...units.map(u=>amount(u.costPrice)===null?null:amount(u.costPrice)/factor(u.conversionToBase)),amount(fallback)];
  return candidates.find(v=>v!==null&&v>0)??0;
 }
 function withBaseCost(product,cost){
  const value=Number(cost);if(!Number.isFinite(value)||value<0)throw Error("Invalid product cost");
  const rounded=value;
  return {...product,costPrice:rounded,costBasisMethod:"weighted-average",units:(product.units||[]).map(u=>({...u,costPrice:factor(u.conversionToBase)===1?value:Number((value*factor(u.conversionToBase)).toPrecision(15))}))};
 }
 function weightedCost(oldQty,oldCost,newQty,newCost){
  const q=Math.max(0,Number(oldQty)||0),n=Math.max(0,Number(newQty)||0);
  return q+n>0?(q*oldCost+n*newCost)/(q+n):newCost;
 }
 function consumeAverage(lots,quantity,cost,evidence,editId){
  let left=Math.max(0,Number(quantity)||0),total=0;
  for(const lot of lots){if(left<=0)break;
   const available=Math.max(0,Number(lot.remainingBaseQty)||0),used=Math.min(left,available);
   const original=editId&&lot.sourceSaleEditId===editId?amount(lot.unitCost):null;
   total+=used*(original??cost);lot.remainingBaseQty=available-used;left-=used;
  }
  total+=left*cost;
  if(evidence)evidence.confirmedFree=quantity>0&&total===0;
  return total;
 }
 function unitCost(product,unit,fallback=0){return baseCost(product,unit?.id,Number(fallback)/factor(unit?.conversionToBase))*factor(unit?.conversionToBase);}
 function isLegacyEstimate(row,product){
  if(!product||row?.nonStock||row?.isNonStock||row?.isManufacturedMeal||row?.recipeConsumption?.length||row?.costConfirmedZero)return false;
  // Version 2 did not record which free batch supplied a sale.
  if(Number(row.costBasisVersion)===2 && product.fifoBatches?.some(lot=>lot.costConfirmedZero && Number(lot.unitCost)===0))return false;
  const values=[row?.fifoCostTotal,row?.costPriceAtSale,row?.costPrice,row?.purchasePrice].map(amount);
  return !values.some(v=>v>0)&&baseQuantity(row,product)>0&&baseCost(product,row?.unitId)>0;
 }
 function lineCost(row,product){
  const recipe=Array.isArray(row?.recipeConsumption)?row.recipeConsumption:[];
  // A complete material snapshot records consumption and cost after conversion.
  if(recipe.length&&recipe.every(part=>amount(part?.fifoCostTotal)!==null)){
   const materials=recipe.reduce((sum,part)=>sum+amount(part.fifoCostTotal),0);
   return materials;
  }
  const line=amount(row?.fifoCostTotal);
  if(Number(row?.costBasisVersion)>=4&&line!==null)return line;
  const unit=amount(row?.costPriceAtSale);
  const units=qty(row);
  const fromUnit=unit===null?null:unit*units;
  if(fromUnit!==null){
   // Some old rows multiplied the recorded sale-unit cost by the base quantity.
   if(line!==null&&!close(line,fromUnit)&&close(line,unit*baseQuantity(row,product)))return fromUnit;
  }
  // A zero total must not mask a positive recorded sale-unit snapshot.
  if(line===0&&fromUnit>0)return fromUnit;
  const legacyUnit=[row?.costPrice,row?.purchasePrice].map(amount).find(value=>value>0);
  if(!line&&!fromUnit&&legacyUnit&&!row?.costConfirmedZero)return legacyUnit*units;
  if(isLegacyEstimate(row,product))return baseQuantity(row,product)*baseCost(product,row?.unitId);
  if(line!==null)return line;
  if(fromUnit!==null)return fromUnit;
  const legacy=amount(row?.costPrice??row?.purchasePrice);
  if(legacy!==null)return legacy*units;
  return baseQuantity(row,product)*baseCost(product,row?.unitId);
 }
 function invoiceCost(invoice,products,origins){
  const source=returned(invoice)?origins?.get(String(invoice.originalInvoiceId||"")):null;
  return (invoice.items||[]).reduce((sum,row)=>{
   const product=products?.get(String(row.productId||""));
   const previous=matchOriginal(row,source);
   return sum+returnLineCost(row,product,previous);
  },0);
 }
 function returnLineCost(row,product,previous){
  const current=lineCost(row,product);
  const reported=amount(row?.fifoCostTotal);
  const hasRecipeHistory=Array.isArray(row?.recipeConsumption)&&row.recipeConsumption.some(item=>amount(item.fifoCostTotal)>0);
  if(previous&&qty(previous)>0&&!hasRecipeHistory&&(reported===0||reported===null)&&lineCost(previous,product)>0)
   return lineCost(previous,product)*Math.min(1,qty(row)/qty(previous));
  return current;
 }
 function matchOriginal(row,source){
  const id=row.originalItemId||row.sourceItemId;
  return (id&&source?.items?.find(item=>String(item.id)===String(id)))||
   source?.items?.find(item=>item.productId===row.productId&&item.unitId===row.unitId);
 }
 function netRevenue(invoice,original){
  const total=amount(invoice.grandTotal)??0;
  let tax=amount(invoice.taxTotal)??0;
  if(!tax&&returned(invoice)){
   let gross=0,components=0;
   for(const row of invoice.items||[]){
    const previous=matchOriginal(row,original);
    const rate=Math.max(0,Number(row.taxRate??previous?.taxRate)||0)/100;
    const line=amount(row.total)??Math.max(0,qty(row)*(amount(row.unitPrice)??0)-(amount(row.discount)??0))*(1+rate);
    gross+=line;components+=line*rate/(1+rate);
   }
   if(gross>0)tax=Math.round(total*components/gross*100)/100;
  }
  return Math.max(0,total-tax);
 }
 function layers(product,warehouse,editId,copy=false){
  return (product?.fifoBatches||[]).filter(batch=>(batch.warehouseId===warehouse||!batch.warehouseId)&&Number(batch.remainingBaseQty)>0)
   .map(batch=>copy?{...batch}:batch)
   .sort((left,right)=>{
    const priority=batch=>editId&&batch.sourceSaleEditId===editId?0:1;
    return priority(left)-priority(right)||new Date(left.receivedAt||0)-new Date(right.receivedAt||0);
   });
 }
 function take(lots,quantity,fallback,evidence){
  let left=quantity,total=0,freeQuantity=0;
  for(const lot of lots){
   if(left<=0)break;
   const available=Math.max(0,Number(lot.remainingBaseQty)||0);
   const used=Math.min(left,available);
   const recorded=amount(lot.unitCost);
   // Older opening/reversal/import batches can contain a placeholder zero.
   // A confirmed free purchase retains its real zero cost.
   const cost=recorded===null||(recorded===0&&fallback>0&&!lot.costConfirmedZero)?fallback:recorded;
   if(cost===0&&lot.costConfirmedZero)freeQuantity+=used;
   total+=used*cost;
   lot.remainingBaseQty=available-used;left-=used;
  }
  if(evidence)evidence.confirmedFree=quantity>0&&left<=0&&close(freeQuantity,quantity);
  return total+left*fallback;
 }
 function estimate(items,products,recipes,warehouse){
  const byProduct=new Map((products||[]).map(row=>[row.id,row]));
  const byRecipe=new Map((recipes||[]).filter(row=>row&&!row.deletedAt&&!row.isDeleted).map(row=>[row.productId||row.mealProductId,row]));
  const queues=new Map();
  function consume(product,base,fallback){
   if(!product)return base*fallback;
   if(!queues.has(product.id))queues.set(product.id,layers(product,warehouse,null,true));
   return consumeAverage(queues.get(product.id),base,fallback);
  }
  return items.reduce((sum,row)=>{
   if(row.nonStock||row.ctOriginalSaleLine)return sum+qty(row)*(amount(row.costPriceAtSale)??0);
   const product=byProduct.get(row.productId),unit=product?.units?.find(u=>u.id===row.unitId),base=qty(row)*factor(unit?.conversionToBase??row.conversionFactor);
   const recipe=byRecipe.get(row.productId);
   const ingredients=recipe?.ingredients||recipe?.items||[];
   if(!ingredients.length)return sum+consume(product,base,baseCost(product,row.unitId,(amount(row.costPriceAtSale)??0)/factor(row.conversionFactor)));
   for(const part of ingredients){
    const material=byProduct.get(part.ingredientProductId||part.productId);
    const unit=material?.units?.find(item=>item.id===(part.ingredientUnitId||part.unitId));
    const needed=base*baseQuantity({...part,conversionFactor:part.conversionFactor??unit?.conversionToBase},material);
    sum+=consume(material,needed,baseCost(material,unit?.id));
   }
   return sum;
  },0);
 }
 function bookedCost(invoice,origins){
  const source=returned(invoice)?origins?.get(String(invoice.originalInvoiceId||'')):null;
  if(!invoice.items?.length)return null;
  let cost=0;
  for(const row of invoice.items){
   const prev=matchOriginal(row,source);
   // Use only values recorded on the document, never today's catalog price.
   let value=lineCost(row);
   if(prev&&qty(prev)>0&&!row.costConfirmedZero&&!(amount(row.fifoCostTotal)>0)&&!row.recipeConsumption?.length){
    const old=lineCost(prev);
    if(old>0||prev.costConfirmedZero)value=old*qty(row)/qty(prev);
   }
   if(!Number.isFinite(value)||(!value&&!row.nonStock&&!row.isNonStock&&!row.costConfirmedZero&&!prev?.costConfirmedZero))return null;
   cost+=value;
  }
  return Math.round((cost+Number.EPSILON)*100);
 }
 function ledger(data,range,year,legacy,actor){
  const cents=x=>{if(x==null||x===''||!Number.isFinite(Number(x)))throw Error('قيمة مالية ناقصة');return Math.round((Math.abs(Number(x))+Number.EPSILON)*100)};
  const time=row=>{const v=row.date||row.createdAt;return new Date(/^\d{4}-\d\d-\d\d$/.test(v)?v+'T00:00:00':v).getTime()};
  const active=row=>row&&!row.deletedAt&&!row.isDeleted&&!['draft','cancelled','canceled','archived','void','deleted'].includes(String(row.status||'').toLowerCase());
  const unique=rows=>new Map(rows.map(row=>[String(row.id),row]));
  const selected=row=>{
   if(!active(row)||String(row.financialYearId||legacy)!==String(year)||(actor&&!actor(row)))return false;
   const stamp=time(row);
   if(!Number.isFinite(stamp))throw Error('تاريخ غير صالح');
   return (!range.start||stamp>=+range.start)&&(!range.end||stamp<=+range.end);
  };
  const origins=unique(data.invoices);
  let sales=0,returns=0,tax=0,cost=0,paid=0,expenses=0,waste=0,missing=0;
  const lines=[],recent=[],linked=new Set();
  for(const row of origins.values()){
   if(!selected(row))continue;
   const back=returned(row),sign=back?-1:1;
   if(!back&&row.type&&row.type!=='sale')continue;
   const amount=cents(row.grandTotal),net=cents(netRevenue(row,origins.get(String(row.originalInvoiceId||''))));
   const basis=bookedCost(row,origins);
   if(basis==null)missing++;else cost+=sign*basis;
   if(back)returns+=amount;
   else{sales+=amount;paid+=Math.min(amount,cents(row.paidAmount||0));recent.push(row)}
   tax+=sign*(amount-net);
   lines.push({row,stamp:time(row),back,net:sign*net,cost:basis==null?null:sign*basis});
  }
  for(const row of unique(data.expenses).values()){
   if(!selected(row))continue;
   if(row.inventoryLoss||row.wasteRecordId)waste+=cents(row.amount);
   else expenses+=cents(row.amount);
   linked.add(String(row.id));
   if(row.wasteRecordId)linked.add(String(row.wasteRecordId));
  }
  for(const row of unique(data.waste_records).values()){
   if(selected(row)&&!linked.has(String(row.id))&&!(row.expenseId&&linked.has(String(row.expenseId))))waste+=cents(row.cost??row.estimatedCost);
  }
  const revenue=sales-returns-tax,gross=missing?null:revenue-cost;
  recent.sort((a,b)=>time(b)-time(a));
  lines.sort((a,b)=>b.stamp-a.stamp);
  const scoped=k=>Array.from(unique(data[k]||[]).values()).filter(selected);
  const purchases=scoped("purchases"),bills=purchases.filter(x=>!returned(x)),outgo=scoped("expenses"),vouchers=scoped("vouchers");
  const amountSum=rows=>rows.reduce((s,x)=>s+cents(x.grandTotal),0);
  const buy=amountSum(bills),refund=amountSum(purchases.filter(returned));
  return {buy,refund,bills,vouchers,outgo,sales,returns,tax,revenue,cost:missing?null:cost,gross,expenses,waste,net:missing?null:gross-expenses-waste,missing,lines,paid,recent,time};
 }
 globalThis.CashTopProfit={ledger,bookedCost,withBaseCost,weightedCost,consumeAverage,baseCost,unitCost,isLegacyEstimate,lineCost,invoiceCost,returnLineCost,matchOriginal,netRevenue,returned,layers,take,estimate};
})();
