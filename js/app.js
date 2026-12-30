"use strict";
const $=id=>document.getElementById(id);
let lang=localStorage.getItem("roselle-bd-lang")||"en";
const I={
en:{sub:"Mesta মেস্তা / chukai চুকাই (Hibiscus sabdariffa) in Bangladesh — fibre, calyx, honest numbers",
 tabs:{guide:"Guide",varieties:"Varieties",plan:"Planner",safety:"Safety",log:"Harvest log",quiz:"Quiz"},
 areaT:"Area planner",area:"Area",unit:"Unit",goal:"Goal",calc:"Calculate",
 spaceT:"Plant count from spacing (uses area above)",rowCm:"Row spacing (cm)",plantCm:"Plant spacing (cm)",
 dryT:"Fresh calyx → dry calyx → cups",freshKg:"Fresh calyx (kg)",method:"Drying ratio source",
 gramsPerCup:"Dry calyx per cup (g) — your recipe",sowT:"Sowing date helper",sowDate:"Sowing date",
 logT:"Add log entry",date:"Date",kind:"Kind",kg:"Amount (kg)",note:"Note",add:"Add",
 export:"Export JSON",import:"Import JSON",erase:"Erase all (type DELETE)",check:"Check answers",
 search:"Search varieties…",empty:"No varieties match.",fav:"Favourite",faved:"Favourited",
 foot:"Roselle BD · offline · sources labelled per fact · no live prices, no medical claims",
 noLog:"No entries yet.",del:"Delete",score:"Score",
 ha:"hectares",fresh:"Fresh calyx",dry:"Dry calyx",seed:"Dry seed",plants:"plants",
 trialNote:"BAU single-trial yields at 60×60 cm — a guide, not a promise.",
 fibreLevels:{"trial-low":"Trial low (2.0 t/ha)","mesta3-avg":"BJRI Mesta-3 average (2.8 t/ha)","station-high":"Station high, 120 DAS (3.1 t/ha)"},
 ratioNote:"The two ratios disagree because fresh weight, trimming and drying differ — your own dried weight is the truth.",
 cups:"cups at your recipe",inWin:"Inside the March–June sowing window.",outWin:"Outside the March–June window reported for BJRI Mesta-3 — expect a shorter vegetative phase; flowering is still Nov–Dec.",
 fibreFrom:"Fibre harvest from (120 days)",flower:"Approx. 50% flowering (trial, +115 d)",maturity:"Approx. 90% maturity (trial, +148 d)",season:"Flowering season: November–December (time-bound)",
 erasePrompt:"Type DELETE to erase the whole log",err:"Please check the values."},
bn:{sub:"বাংলাদেশে মেস্তা / চুকাই (Hibiscus sabdariffa) — আঁশ, ক্যালিক্স, সৎ সংখ্যা",
 tabs:{guide:"গাইড",varieties:"জাত",plan:"পরিকল্পনা",safety:"সতর্কতা",log:"ফসল খাতা",quiz:"কুইজ"},
 areaT:"জমির পরিকল্পনা",area:"জমির পরিমাণ",unit:"একক",goal:"লক্ষ্য",calc:"হিসাব করুন",
 spaceT:"দূরত্ব থেকে গাছের সংখ্যা (উপরের জমি ধরে)",rowCm:"সারির দূরত্ব (সেমি)",plantCm:"গাছের দূরত্ব (সেমি)",
 dryT:"তাজা ক্যালিক্স → শুকনো ক্যালিক্স → কাপ",freshKg:"তাজা ক্যালিক্স (কেজি)",method:"শুকানোর অনুপাতের উৎস",
 gramsPerCup:"কাপপ্রতি শুকনো ক্যালিক্স (গ্রাম) — আপনার রেসিপি",sowT:"বপনের তারিখ সহায়ক",sowDate:"বপনের তারিখ",
 logT:"খাতায় যোগ করুন",date:"তারিখ",kind:"ধরন",kg:"পরিমাণ (কেজি)",note:"নোট",add:"যোগ করুন",
 export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন (DELETE লিখুন)",check:"উত্তর যাচাই",
 search:"জাত খুঁজুন…",empty:"কোনো জাত মেলেনি।",fav:"পছন্দ",faved:"পছন্দ করা",
 foot:"Roselle BD · অফলাইন · প্রতিটি তথ্যে উৎস দেওয়া · লাইভ দাম বা চিকিৎসার দাবি নেই",
 noLog:"এখনো কোনো এন্ট্রি নেই।",del:"মুছুন",score:"স্কোর",
 ha:"হেক্টর",fresh:"তাজা ক্যালিক্স",dry:"শুকনো ক্যালিক্স",seed:"শুকনো বীজ",plants:"গাছ",
 trialNote:"৬০×৬০ সেমিতে BAU একক পরীক্ষার ফলন — নির্দেশনা, প্রতিশ্রুতি নয়।",
 fibreLevels:{"trial-low":"পরীক্ষায় কম (২.০ টন/হেক্টর)","mesta3-avg":"বিজেআরআই মেস্তা-৩ গড় (২.৮ টন/হেক্টর)","station-high":"স্টেশনে বেশি, ১২০ দিনে (৩.১ টন/হেক্টর)"},
 ratioNote:"দুই অনুপাত মেলে না, কারণ তাজা ওজন, ছাঁটাই ও শুকানো আলাদা — নিজের শুকনো ওজনই আসল।",
 cups:"কাপ আপনার রেসিপিতে",inWin:"মার্চ–জুন বপনের সময়ের মধ্যে।",outWin:"বিজেআরআই মেস্তা-৩-এর মার্চ–জুন সময়ের বাইরে — বাড়ন্ত পর্যায় ছোট হবে; ফুল তবু নভেম্বর–ডিসেম্বরে।",
 fibreFrom:"আঁশ কাটা যাবে (১২০ দিন থেকে)",flower:"প্রায় ৫০% ফুল (পরীক্ষা, +১১৫ দিন)",maturity:"প্রায় ৯০% পরিপক্বতা (পরীক্ষা, +১৪৮ দিন)",season:"ফুলের মৌসুম: নভেম্বর–ডিসেম্বর (নির্দিষ্ট)",
 erasePrompt:"পুরো খাতা মুছতে DELETE লিখুন",err:"মানগুলো যাচাই করুন।"}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function load(k,d){try{return JSON.parse(localStorage.getItem(k))??d;}catch{return d;}}
let favs=load("roselle-bd-favs",[]),log=load("roselle-bd-log",[]),readSafety=load("roselle-bd-safety",[]);
function render(){
 const t=I[lang];document.documentElement.lang=lang==="bn"?"bn":"en";
 $("appSub").textContent=t.sub;$("langBtn").textContent=lang==="bn"?"English":"বাংলা";
 $("foot").textContent=t.foot;
 document.querySelectorAll("[data-i]").forEach(el=>{el.textContent=t[el.dataset.i]||el.dataset.i;});
 $("tabs").innerHTML=Object.keys(t.tabs).map((k,i)=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${i===0}">${t.tabs[k]}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{
   document.querySelectorAll("#tabs button").forEach(x=>x.setAttribute("aria-selected",x===b?"true":"false"));
   document.querySelectorAll(".tab").forEach(s=>s.hidden=s.id!=="tab-"+b.dataset.tab);});
 $("facts").innerHTML=FACTS.map(f=>`<article class="card"><h3>${esc(f[lang].t)}</h3><p>${esc(f[lang].b)}</p><p class="src">${esc(f.src)}</p></article>`).join("");
 $("varSearch").placeholder=t.search;renderVarieties();
 $("safety").innerHTML=SAFETY.map(s=>`<article class="card"><h3>${esc(s[lang].t)}</h3><p>${esc(s[lang].b)}</p><button type="button" class="fav ${readSafety.includes(s.id)?"on":""}" data-safety="${s.id}">${readSafety.includes(s.id)?"✓":"○"}</button></article>`).join("");
 document.querySelectorAll("[data-safety]").forEach(b=>b.onclick=()=>{
   readSafety=readSafety.includes(b.dataset.safety)?readSafety.filter(x=>x!==b.dataset.safety):[...readSafety,b.dataset.safety];
   localStorage.setItem("roselle-bd-safety",JSON.stringify(readSafety));render();});
 renderLog();renderQuiz();
}
function renderVarieties(){
 const t=I[lang],q=$("varSearch").value.trim().toLowerCase(),cat=$("varCat").value;
 const list=VARIETIES.filter(v=>(cat==="all"||v.cat===cat)&&(!q||(v.en.t+v.en.b+v.bn.t+v.bn.b).toLowerCase().includes(q)));
 $("varEmpty").hidden=list.length>0;$("varEmpty").textContent=t.empty;
 $("varieties").innerHTML=list.map(v=>`<article class="card"><p class="cat">${esc(v.cat)}</p><h3>${esc(v[lang].t)}</h3><p>${esc(v[lang].b)}</p><button type="button" class="fav ${favs.includes(v.id)?"on":""}" data-fav="${v.id}">${favs.includes(v.id)?t.faved:t.fav}</button></article>`).join("");
 document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
   favs=favs.includes(b.dataset.fav)?favs.filter(x=>x!==b.dataset.fav):[...favs,b.dataset.fav];
   localStorage.setItem("roselle-bd-favs",JSON.stringify(favs));renderVarieties();});
}
function renderLog(){
 const t=I[lang];
 $("logList").innerHTML=log.length?log.map((e,i)=>`<div class="card"><strong>${esc(e.date)}</strong> · ${esc(e.kind)} · ${fmt(e.kg,lang)} kg ${e.note?"· "+esc(e.note):""} <button type="button" data-del="${i}">${t.del}</button></div>`).join(""):`<p>${t.noLog}</p>`;
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{log.splice(+b.dataset.del,1);
   localStorage.setItem("roselle-bd-log",JSON.stringify(log));renderLog();});
}
function renderQuiz(){
 $("quiz").innerHTML=QUIZ.map((q,i)=>`<div class="quiz-q"><p><strong>${fmt(i+1,lang,0)}.</strong> ${esc(q.q[lang])}</p>${q.opts.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}">${esc(o[lang])}</label>`).join("")}</div>`).join("");
 $("quizOut").textContent="";
}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("roselle-bd-lang",lang);render();};
$("varSearch").addEventListener("input",renderVarieties);
$("varCat").addEventListener("change",renderVarieties);
$("areaForm").onsubmit=e=>{e.preventDefault();const t=I[lang];
 try{const r=areaPlan($("area").value,$("unit").value,$("goal").value);$("areaErr").textContent="";
  $("areaOut").innerHTML=r.goal==="fibre"
   ?`<p>${fmt(r.ha,lang,4)} ${t.ha}</p><table>${r.levels.map(l=>`<tr><td>${t.fibreLevels[l.label]}</td><td>${fmt(l.kg,lang,1)} kg</td></tr>`).join("")}</table>`
   :`<p>${fmt(r.ha,lang,4)} ${t.ha}</p><table><tr><td>${t.fresh}</td><td>${fmt(r.freshCalyxKg,lang,1)} kg</td></tr><tr><td>${t.dry}</td><td>${fmt(r.dryCalyxKg,lang,1)} kg</td></tr><tr><td>${t.seed}</td><td>${fmt(r.drySeedKg,lang,1)} kg</td></tr></table><p class="src">${t.trialNote}</p>`;
 }catch{$("areaErr").textContent=t.err;$("areaOut").innerHTML="";}};
$("spaceForm").onsubmit=e=>{e.preventDefault();const t=I[lang];
 try{const r=plantCount($("area").value,$("unit").value,$("rowCm").value,$("plantCm").value);$("spaceErr").textContent="";
  $("spaceOut").innerHTML=`<p>${fmt(r.plants,lang,0)} ${t.plants} · ${fmt(r.ha,lang,4)} ${t.ha}</p>`;
 }catch{$("spaceErr").textContent=t.err;$("spaceOut").innerHTML="";}};
$("dryForm").onsubmit=e=>{e.preventDefault();const t=I[lang];
 try{const r=dryCalyx($("freshKg").value,$("dryMethod").value,$("gramsPerCup").value);$("dryErr").textContent="";
  $("dryOut").innerHTML=`<p>${fmt(r.ratio*100,lang,2)}% → ${fmt(r.dryKg,lang,2)} kg ${t.dry} · ${fmt(r.cups,lang,0)} ${t.cups}</p><p class="src">${t.ratioNote}</p>`;
 }catch{$("dryErr").textContent=t.err;$("dryOut").innerHTML="";}};
$("sowForm").onsubmit=e=>{e.preventDefault();const t=I[lang];
 try{const r=sowPlan($("sowDate").value);$("sowErr").textContent="";
  $("sowOut").innerHTML=`<p>${r.inWindow?t.inWin:t.outWin}</p><table><tr><td>${t.flower}</td><td>${r.floweringApprox}</td></tr><tr><td>${t.fibreFrom}</td><td>${r.fibreFrom}</td></tr><tr><td>${t.maturity}</td><td>${r.maturityApprox}</td></tr></table><p class="src">${t.season}</p>`;
 }catch{$("sowErr").textContent=t.err;$("sowOut").innerHTML="";}};
$("logForm").onsubmit=e=>{e.preventDefault();const t=I[lang];
 try{const entry=validateLog({date:$("logDate").value,kind:$("logKind").value,kg:$("logKg").value,note:$("logNote").value},new Date().toISOString().slice(0,10));
  log.push(entry);localStorage.setItem("roselle-bd-log",JSON.stringify(log));$("logErr").textContent="";renderLog();
 }catch{$("logErr").textContent=t.err;}};
$("exportBtn").onclick=()=>{$("importText").value=JSON.stringify({app:"roselle-bd",entries:log},null,2);};
$("importBtn").onclick=()=>{try{log=parseImport($("importText").value,new Date().toISOString().slice(0,10));
  localStorage.setItem("roselle-bd-log",JSON.stringify(log));$("ioErr").textContent="";renderLog();
 }catch{$("ioErr").textContent=I[lang].err;}};
$("eraseBtn").onclick=()=>{if(prompt(I[lang].erasePrompt)==="DELETE"){log=[];
  localStorage.setItem("roselle-bd-log","[]");renderLog();}};
$("quizBtn").onclick=()=>{const answers=QUIZ.map((q,i)=>{
  const sel=document.querySelector(`input[name="q${i}"]:checked`);return sel?+sel.value:-1;});
 $("quizOut").textContent=`${I[lang].score}: ${fmt(quizScore(answers),lang,0)} / ${fmt(QUIZ.length,lang,0)}`;};
render();
