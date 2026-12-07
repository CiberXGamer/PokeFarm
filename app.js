const $=id=>document.getElementById(id), n=v=>Math.max(0,Number(v)||0), money=v=>"¥"+Math.round(v||0).toLocaleString("es-ES");
const seedTypes=[
 {id:"spicy",name:"Semilla Picante"},{id:"verySpicy",name:"Semilla Muy Picante"},
 {id:"sweet",name:"Semilla Dulce"},{id:"bitter",name:"Semilla Amarga"}
];
const cropTypes=["Baya Cherry","Baya Melon","Baya Saffron"];
// Receta de Baya Zanama verificada: 1 Muy Picante + 1 Dulce + 1 Amarga por parcela.
const zanamaRecipe={verySpicy:1,sweet:1,bitter:1};
const zanamaSeedTypes=seedTypes.filter(t=>Object.hasOwn(zanamaRecipe,t.id));
const fresh=()=>({plots:0,plotsConfigured:false,mode:"",cycle:1,startedAt:new Date().toISOString(),inventory:Object.fromEntries(seedTypes.map(x=>[x.id,{stock:0,buyPrice:0,sellPrice:0,reserve:0}])),berries:{},extractors:{owned:0,needed:0,price:0},economy:{otherExpenses:0,salesIncome:0,seedInvestment:0},rules:{recipe:Object.fromEntries(seedTypes.map(x=>[x.id,0]))},crops:cropTypes.map(name=>({name,plots:0,berries:0})),harvests:[],reminders:[],events:[]});
let data=load();
function load(){try{let d=JSON.parse(localStorage.getItem("pokefarm_v1")||"null");if(!d)return fresh();let base=fresh();let merged={...base,...d,inventory:{...base.inventory,...d.inventory},rules:{...base.rules,...d.rules}};
 // La versión anterior precargaba 156 parcelas sin que el jugador las hubiera elegido.
 if(d.plotsConfigured!==true){merged.plots=0;merged.plotsConfigured=false;}
 return merged;}catch{return fresh()}}
function save(){localStorage.setItem("pokefarm_v1",JSON.stringify(data));renderDashboard()}
function show(tab){document.querySelectorAll(".page").forEach(x=>x.classList.toggle("hidden",x.id!==tab));document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("active",x.dataset.tab===tab));}
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>show(b.dataset.tab));
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>show(b.dataset.go));
function renderDashboard(){
 $("plots").value=data.plots||0;$("plantPlots").value=data.plots||0;$("seedPlots").value=data.plots||0;
 const h=data.harvests.filter(x=>x.cycle===data.cycle), total=h.reduce((a,x)=>a+x.qty,0);
 $("dashboard").innerHTML=[["Parcelas",data.plots],["Ciclo",data.cycle],["Cosechas",h.length],["Zanamas registradas",total]].map(x=>`<div class="tile"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("");
 $("cycleLabel").textContent="Ciclo iniciado: "+new Date(data.startedAt).toLocaleString("es-ES");
}
$("savePlots").onclick=()=>{let v=Math.floor(n($("plots").value));if(!v)return alert("Introduce una cantidad válida de parcelas.");data.plots=v;data.plotsConfigured=true;save();alert("Parcelas guardadas.")};
function renderPlant(){
 $("plantNeeds").innerHTML=zanamaSeedTypes.map(t=>`<div class="item"><strong>${t.name}</strong><div class="grid"><div class="field"><label>Necesarias por parcela</label><input value="${zanamaRecipe[t.id]}" disabled></div><div class="field"><label>Existencias actuales</label><input value="${data.inventory[t.id].stock}" disabled></div></div></div>`).join("");
 calculatePlant();
}
function calculatePlant(){
 const plots=Math.floor(n($("plantPlots").value));
 if(!plots){$("plantResult").innerHTML='<div class="notice">Introduce cuántas parcelas quieres plantar. Las cantidades necesarias se calcularán automáticamente.</div>';return;}
 let totalCost=0;
 const rows=zanamaSeedTypes.map(t=>{
  const required=plots*zanamaRecipe[t.id],stock=n(data.inventory[t.id].stock),shortage=Math.max(0,required-stock),price=n(data.inventory[t.id].buyPrice),cost=shortage*price;
  totalCost+=cost;
  return `<div class="row"><span>${t.name}: necesitas <strong>${required}</strong> · tienes ${stock}</span><strong>${shortage?`Te faltan ${shortage}`:"Completo"}</strong></div><div class="hint">${shortage?`Coste estimado de compra: ${money(cost)}`:"Ya tienes suficientes semillas."}</div>`;
 }).join("");
 $("plantResult").innerHTML=`<div class="item"><strong>Materiales para ${plots} parcelas</strong>${rows}<hr><div class="row"><span>Coste estimado total de semillas faltantes</span><strong>${money(totalCost)}</strong></div></div>`;
}
$("plantPlots").addEventListener("input",calculatePlant);
$("calcPlant").onclick=calculatePlant;
$("savePlant").onclick=()=>{let plots=Math.floor(n($("plantPlots").value));if(!plots)return alert("Indica las parcelas.");data.mode="plantar";data.events.push({type:"Plantación de Zanamas",cycle:data.cycle,plots,date:new Date().toISOString()});save();alert("Plantación registrada. Recuerda actualizar inventario y cuidados.")};
function renderCrops(){$("cropInputs").innerHTML=data.crops.map((c,i)=>`<div class="item"><div class="grid"><div class="field"><label>Tipo de baya</label><input data-crop-name="${i}" value="${c.name}"></div><div class="field"><label>Parcelas asignadas</label><input data-crop-plots="${i}" type="number" min="0" value="${c.plots}"></div></div></div>`).join("");$("cropInputs").querySelectorAll("[data-crop-name]").forEach(e=>e.onchange=()=>data.crops[+e.dataset.cropName].name=e.value);$("cropInputs").querySelectorAll("[data-crop-plots]").forEach(e=>e.onchange=()=>data.crops[+e.dataset.cropPlots].plots=n(e.value))}
$("addCrop").onclick=()=>{data.crops.push({name:"Nuevo cultivo",plots:0,berries:0});renderCrops()};
$("saveCrops").onclick=()=>{let total=data.crops.reduce((a,c)=>a+n(c.plots),0);if(total>n($("seedPlots").value))return alert("La suma de parcelas supera las parcelas disponibles.");data.mode="semillas";save();alert("Distribución guardada.")};
$("saveExtraction").onclick=()=>{
 data.extractors={owned:n($("extractorsOwned").value),needed:n($("extractorsNeeded").value),price:n($("extractorPrice").value)};
 data.berries.harvested=n($("berriesHarvested").value);data.berries.reserved=n($("berriesReserved").value);data.berries.seedsExtracted=n($("seedsExtracted").value);
 data.events.push({type:"Registro de cosecha y extracción",cycle:data.cycle,date:new Date().toISOString(),...data.berries,extractors:{...data.extractors}});
 save();$("extractorSummary").textContent=`Extractores adicionales por comprar: ${Math.max(0,data.extractors.needed-data.extractors.owned)} · Coste estimado: ${money(Math.max(0,data.extractors.needed-data.extractors.owned)*data.extractors.price)}`;
};
function renderInventory(){
 $("inventory").innerHTML=seedTypes.map(t=>{let s=data.inventory[t.id];return `<div class="item"><strong>${t.name}</strong><div class="grid"><div class="field"><label>Existencias</label><input type="number" min="0" data-inv="${t.id}" data-key="stock" value="${s.stock}"></div><div class="field"><label>Reserva mínima</label><input type="number" min="0" data-inv="${t.id}" data-key="reserve" value="${s.reserve}"></div><div class="field"><label>Precio de compra por unidad (¥)</label><input type="number" min="0" data-inv="${t.id}" data-key="buyPrice" value="${s.buyPrice}"></div><div class="field"><label>Precio de venta por unidad (¥)</label><input type="number" min="0" data-inv="${t.id}" data-key="sellPrice" value="${s.sellPrice}"></div></div></div>`}).join("");
 $("inventory").querySelectorAll("[data-inv]").forEach(e=>e.onchange=()=>{data.inventory[e.dataset.inv][e.dataset.key]=n(e.value);save();renderEconomySummary();renderPlant()});
 $("econExtractors").value=data.extractors.owned;$("econExtractorPrice").value=data.extractors.price;$("otherExpenses").value=data.economy.otherExpenses;$("salesIncome").value=data.economy.salesIncome;
}
function renderEconomySummary(){
 let seedCost=0,seedValue=0,sellValue=0,sellable=0,shortage=[];
 seedTypes.forEach(t=>{let s=data.inventory[t.id],free=Math.max(0,s.stock-s.reserve);seedCost+=s.stock*s.buyPrice;seedValue+=s.stock*s.buyPrice;sellValue+=free*s.sellPrice;sellable+=free;if(s.stock<s.reserve)shortage.push(`${t.name}: faltan ${s.reserve-s.stock}`)});
 let investment=seedCost+data.extractors.owned*data.extractors.price+data.economy.otherExpenses, income=data.economy.salesIncome;
 $("economySummary").innerHTML=[["Inversión registrada",money(investment)],["Ingresos registrados",money(income)],["Balance",money(income-investment)]].map(x=>`<div class="tile"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("");
 $("sellPlan").innerHTML=`<div class="row"><span>Unidades de semillas disponibles para vender sin tocar reservas</span><strong>${sellable}</strong></div><div class="row"><span>Valor potencial según precios introducidos</span><strong class="good">${money(sellValue)}</strong></div>${shortage.length?`<p class="warn">Reservas incompletas: ${shortage.join(" · ")}</p>`:"<p class='good'>Las reservas configuradas están cubiertas.</p>"}`;
}
$("saveEconomy").onclick=()=>{data.extractors.owned=n($("econExtractors").value);data.extractors.price=n($("econExtractorPrice").value);data.economy.otherExpenses=n($("otherExpenses").value);data.economy.salesIncome=n($("salesIncome").value);save();renderEconomySummary();alert("Datos económicos guardados.")};
$("requestNotify").onclick=async()=>{if(!("Notification"in window))return alert("Este navegador no admite notificaciones.");let p=await Notification.requestPermission();alert("Permiso de notificaciones: "+p)};
$("setReminder").onclick=()=>{let at=$("reminderAt").value;if(!at)return alert("Selecciona fecha y hora.");data.reminders.push({at:new Date(at).toISOString(),note:$("reminderNote").value,done:false,cycle:data.cycle});save();renderReminders();alert("Recordatorio guardado. Mantén la aplicación instalada y revisa los permisos del navegador.")};
function renderReminders(){$("reminders").innerHTML=data.reminders.filter(r=>!r.done).map((r,i)=>`<div class="row"><span>${new Date(r.at).toLocaleString("es-ES")} · ${r.note||"Revisar cultivo"}</span><button class="secondary" data-done="${i}">Hecho</button></div>`).join("")||'<p class="muted">No hay recordatorios pendientes.</p>';$("reminders").querySelectorAll("[data-done]").forEach(b=>b.onclick=()=>{let r=data.reminders.filter(x=>!x.done)[+b.dataset.done];r.done=true;save();renderReminders()})}
$("logHarvest").onclick=()=>{let q=prompt("¿Cuántas Bayas Zanama cosechaste?");if(q===null)return;let qty=Math.floor(n(q));data.harvests.push({cycle:data.cycle,qty,date:new Date().toISOString(),plots:data.plots});save();renderHistory();alert("Cosecha registrada.")};
$("newCycle").onclick=()=>{if(!confirm("¿Comenzar un nuevo ciclo? Se conservarán inventario, precios, reservas y todo el historial."))return;data.cycle++;data.startedAt=new Date().toISOString();data.mode="";data.reminders=data.reminders.filter(r=>r.done||r.cycle!==data.cycle-1);data.events.push({type:"Nuevo ciclo",cycle:data.cycle,date:new Date().toISOString()});save();renderHistory();renderReminders();alert("Nuevo ciclo iniciado. Tus datos anteriores se conservaron.")};
function renderHistory(){let all=[...data.harvests.map(x=>({...x,type:"Cosecha Zanama",detail:`${x.qty} bayas · ${x.plots} parcelas`})),...data.events.map(x=>({...x,detail:x.plots?`${x.plots} parcelas`:""}))].sort((a,b)=>new Date(b.date)-new Date(a.date));$("historyList").innerHTML=all.map(x=>`<div class="row"><span><strong>${x.type}</strong><br><small class="muted">Ciclo ${x.cycle} · ${new Date(x.date).toLocaleString("es-ES")} ${x.detail||""}</small></span></div>`).join("")||'<p class="muted">Todavía no hay registros.</p>'}
function renderRules(){
 $("recipeSettings").innerHTML=`<div class="notice">Receta de Baya Zanama: 1 Semilla Muy Picante + 1 Semilla Dulce + 1 Semilla Amarga por parcela. La Semilla Picante normal no forma parte de esta receta.</div>`;
 $("saveRules").classList.add("hidden");
}
$("exportData").onclick=()=>{let blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="respaldo-pokefarm-calculator.json";a.click();URL.revokeObjectURL(a.href)};
$("importData").onclick=()=>$("importFile").click();
$("importFile").onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let x=JSON.parse(await f.text());if(!x||typeof x!=="object")throw 0;data={...fresh(),...x};save();location.reload()}catch{alert("El archivo no es un respaldo válido.")}};
$("clearData").onclick=()=>{if(confirm("Esto borrará los datos locales de esta aplicación. ¿Continuar?")){localStorage.removeItem("pokefarm_v1");data=fresh();location.reload()}};
renderDashboard();renderPlant();renderCrops();renderInventory();renderEconomySummary();renderReminders();renderHistory();renderRules();
if("serviceWorker"in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
