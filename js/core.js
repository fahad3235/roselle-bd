"use strict";
/* Roselle BD core data + pure logic. Sources labelled per fact; checked 2026-12-28. */
const FACTS=[
{id:"two",src:"Sobhan 1993 via Mostofa et al. 2021; Al-Mamun et al. 2024 (BJRI)",
 en:{t:"One species, two different crops",b:"Hibiscus sabdariffa splits into var. altissima — tall, erect, grown for bast fibre — and var. sabdariffa — a short bushy plant (1–2 m) grown for its fleshy red calyx and leaves. Pick the type for the product; a calyx variety is not a fibre variety."},
 bn:{t:"এক প্রজাতি, দুই আলাদা ফসল",b:"Hibiscus sabdariffa-র দুই ধরন: var. altissima — লম্বা, সোজা, আঁশের জন্য; আর var. sabdariffa — ছোট ঝোপালো (১–২ মি), মাংসল লাল ক্যালিক্স ও পাতার জন্য। পণ্য অনুযায়ী ধরন বাছুন; ক্যালিক্সের জাত আঁশের জাত নয়।"}},
{id:"names",src:"Islam et al. 2016; Daily Asian Age (BJRI feature)",
 en:{t:"Mesta, chukur, chukai — West African origin",b:"In Bangladesh roselle is called mesta or chukur, and chukai/chukuri especially in the hills. It is a Malvaceae annual from West Africa, a tetraploid with 2n=72 chromosomes. The red part sold as 'hibiscus flower' is not petals — it is the fleshy calyx around the seed capsule."},
 bn:{t:"মেস্তা, চুকুর, চুকাই — উৎপত্তি পশ্চিম আফ্রিকা",b:"বাংলাদেশে রোজেলকে মেস্তা বা চুকুর বলে, পাহাড়ে বিশেষ করে চুকাই/চুকুরি। এটি পশ্চিম আফ্রিকার Malvaceae পরিবারের একবর্ষজীবী, টেট্রাপ্লয়েড (2n=72)। 'হিবিসকাস ফুল' বলে বিক্রি হওয়া লাল অংশ পাপড়ি নয় — বীজের ক্যাপসুল ঘিরে থাকা মাংসল ক্যালিক্স।"}},
{id:"bjri",src:"Mostofa et al. 2021; Al-Mamun et al. 2024; Daily Asian Age",
 en:{t:"BJRI Mesta-2, -3 and -4",b:"BJRI has developed five mesta varieties, two of them vegetable types: BJRI Mesta-2 (VM-1, released 2010) and BJRI Mesta-4 (VM-2, released 2022; in 2018–19 multi-location trials its leaf, fruit and calyx yields averaged 7.25%, 11.51% and 10.49% above Mesta-2). BJRI Mesta-3 (2017) is the fibre type. This app does not invent details for the other varieties."},
 bn:{t:"বিজেআরআই মেস্তা-২, -৩ ও -৪",b:"বিজেআরআই পাঁচটি মেস্তা জাত উদ্ভাবন করেছে, তার দুটি সবজি ধরনের: বিজেআরআই মেস্তা-২ (VM-1, ২০১০) ও মেস্তা-৪ (VM-2, ২০২২; ২০১৮–১৯ বহুস্থান পরীক্ষায় পাতা, ফল ও ক্যালিক্সের ফলন মেস্তা-২-এর চেয়ে গড়ে ৭.২৫%, ১১.৫১% ও ১০.৪৯% বেশি)। মেস্তা-৩ (২০১৭) আঁশের জাত। বাকি জাতের বিবরণ এই অ্যাপ বানিয়ে বলে না।"}},
{id:"fibre",src:"Mostofa et al. 2021 (BJRI Mesta-3 release paper)",
 en:{t:"Fibre: 2.8 t/ha, retting in 15 days",b:"BJRI Mesta-3 averaged 2.8 t/ha fibre, about 5% above the check Hs-24 (Tani Mesta-1), with station yields of 2.9–3.1 t/ha at 120 days after sowing. It needs about 15 days retting (check: 17) with 5% cutting (check: 9%). Sowing window March–June; flowering is time-bound to November–December whenever it is sown."},
 bn:{t:"আঁশ: হেক্টরে ২.৮ টন, পচন ১৫ দিনে",b:"বিজেআরআই মেস্তা-৩-এর গড় আঁশ ফলন হেক্টরে ২.৮ টন, চেক জাত Hs-24 (টানি মেস্তা-১)-এর চেয়ে প্রায় ৫% বেশি; বপনের ১২০ দিনে কাটলে স্টেশনে ২.৯–৩.১ টন/হেক্টর। পচনে লাগে প্রায় ১৫ দিন (চেক: ১৭), কাটিং ৫% (চেক: ৯%)। বপন মার্চ–জুন; যখনই বুনুন ফুল আসে নভেম্বর–ডিসেম্বরে।"}},
{id:"calyx",src:"BAU spacing trial, Madras Agric. J. 2026 (Mymensingh)",
 en:{t:"Calyx: 60×60 cm won per hectare",b:"In a Bangladesh Agricultural University spacing trial, 60×60 cm gave the highest yields per hectare: fresh calyx 17.15 t/ha but only 0.69 t/ha dry, plus 1.57 t/ha dry seed. The widest spacing (90×60 cm) gave the biggest plants (44 g calyx per plant) yet less per hectare — per-plant and per-hectare winners differ. One trial, one site: treat as a guide, not a promise."},
 bn:{t:"ক্যালিক্স: হেক্টরে সেরা ৬০×৬০ সেমি",b:"বাংলাদেশ কৃষি বিশ্ববিদ্যালয়ের দূরত্ব পরীক্ষায় ৬০×৬০ সেমি দূরত্বে হেক্টরপ্রতি ফলন সবচেয়ে বেশি: তাজা ক্যালিক্স ১৭.১৫ টন/হেক্টর, কিন্তু শুকনো মাত্র ০.৬৯ টন/হেক্টর, সঙ্গে শুকনো বীজ ১.৫৭ টন/হেক্টর। সবচেয়ে বেশি দূরত্বে (৯০×৬০) গাছ বড় (গাছপ্রতি ৪৪ গ্রাম ক্যালিক্স) হলেও হেক্টরে কম — গাছপ্রতি আর হেক্টরপ্রতি সেরা এক নয়। এক পরীক্ষা, এক জায়গা: নির্দেশনা হিসেবে নিন, প্রতিশ্রুতি নয়।"}},
{id:"land",src:"Mostofa et al. 2021; Islam et al. 2016",
 en:{t:"Built for marginal upland",b:"Mesta tolerates poor soils and fair drought, so in Bangladesh it is traditionally grown on less fertile marginal uplands in the Kharif season where jute cannot be grown profitably. The cycle runs about six months. Roselle grows at 18–35 °C with an optimum near 25 °C."},
 bn:{t:"প্রান্তিক উঁচু জমির ফসল",b:"মেস্তা অনুর্বর মাটি ও মোটামুটি খরা সহ্য করে, তাই বাংলাদেশে খরিফ মৌসুমে কম উর্বর প্রান্তিক উঁচু জমিতে হয়, যেখানে পাট লাভজনক হয় না। জীবনচক্র প্রায় ছয় মাস। ১৮–৩৫ °C তাপমাত্রায় হয়, সবচেয়ে ভালো প্রায় ২৫ °C-এ।"}},
{id:"quality",src:"Mostofa et al. 2021; Akubueze et al. 2019",
 en:{t:"Silky fibre, jute-class — sold cheaper",b:"Mesta fibre is bright, silky and shiny, described as as good as medium-grade jute yet sold at a lower price, and usable for the purposes jute serves. In laboratory extraction, bacterial-retted roselle fibre measured 55.55–60.40% cellulose and 145.60–177.55 MPa strength — lab figures, not a farm-gate grade."},
 bn:{t:"রেশমি আঁশ, পাটের মানের — দাম কম",b:"মেস্তার আঁশ উজ্জ্বল, রেশমি ও চকচকে; মাঝারি মানের পাটের মতো ভালো বলা হলেও দাম পাটের চেয়ে কম, আর পাটের সব কাজেই ব্যবহারযোগ্য। গবেষণাগারে ব্যাকটেরিয়া-পচানো রোজেল আঁশে সেলুলোজ ৫৫.৫৫–৬০.৪০% ও শক্তি 145.60–177.55 MPa পাওয়া গেছে — এগুলো ল্যাবের সংখ্যা, খামারের গ্রেড নয়।"}},
{id:"vitc",src:"ACS Omega 2022 review values; PMC calyx-powder table; export spec — shown apart",
 en:{t:"Vitamin C numbers disagree — read carefully",b:"Published vitamin C for roselle calyx spans 11–15.5 mg/100 g (red/white calyces in one review), about 54 mg/100 g dry weight (unsieved calyx powder in another study) and 80–100 mg/100 g in an export specification; some blogs claim 250 mg/100 g. Fresh, dried, powder and brewed tea are different things — never present a dry-calyx number as what a cup gives. No live prices and no medical claims in this app."},
 bn:{t:"ভিটামিন সি-এর সংখ্যা মেলে না — সাবধানে পড়ুন",b:"রোজেল ক্যালিক্সে ভিটামিন সি-এর প্রকাশিত মান: এক পর্যালোচনায় লাল/সাদা ক্যালিক্সে ১১–১৫.৫ মিগ্রা/১০০ গ্রাম, আরেক গবেষণায় শুকনো গুঁড়ায় প্রায় ৫৪ মিগ্রা/১০০ গ্রাম, রপ্তানি স্পেসিফিকেশনে ৮০–১০০ মিগ্রা/১০০ গ্রাম; কোনো কোনো ব্লগে ২৫০ মিগ্রা/১০০ গ্রামও দাবি করা হয়। তাজা, শুকনো, গুঁড়া আর তৈরি চা আলাদা জিনিস — শুকনো ক্যালিক্সের সংখ্যাকে কাপের সংখ্যা বলে চালাবেন না। এই অ্যাপে লাইভ দাম বা চিকিৎসার দাবি নেই।"}}
];
const VARIETIES=[
{id:"mesta2",cat:"vegetable",en:{t:"BJRI Mesta-2 (VM-1)",b:"Vegetable roselle released 2010, selected from wild line M-715. Red stem, red fruit with fleshy calyx. The check variety Mesta-4 was measured against."},bn:{t:"বিজেআরআই মেস্তা-২ (VM-1)",b:"২০১০ সালে ছাড়া সবজি রোজেল, বন্য লাইন M-715 থেকে বাছাই। লাল কাণ্ড, মাংসল ক্যালিক্সসহ লাল ফল। মেস্তা-৪-কে এর সঙ্গেই তুলনা করা হয়েছে।"}},
{id:"mesta4",cat:"vegetable",en:{t:"BJRI Mesta-4 (VM-2)",b:"Vegetable roselle released 2022, prickle-free and widely adaptable. Leaf, fruit and calyx yields averaged above Mesta-2 in 2018–19 multi-location trials."},bn:{t:"বিজেআরআই মেস্তা-৪ (VM-2)",b:"২০২২ সালে ছাড়া সবজি রোজেল, কাঁটাহীন ও ব্যাপকভাবে মানিয়ে নেয়। ২০১৮–১৯ বহুস্থান পরীক্ষায় পাতা, ফল ও ক্যালিক্সের ফলন মেস্তা-২-এর চেয়ে বেশি।"}},
{id:"mesta3",cat:"fibre",en:{t:"BJRI Mesta-3",b:"Fibre mesta released 2017, pure-line selection SAMU'93 from a Rajbari farmer's field (1993). Smooth green stem, prickle-free, average 2.8 t/ha fibre."},bn:{t:"বিজেআরআই মেস্তা-৩",b:"২০১৭ সালে ছাড়া আঁশের মেস্তা, রাজবাড়ির কৃষকের মাঠ থেকে (১৯৯৩) বিশুদ্ধ লাইন বাছাই SAMU'93। মসৃণ সবুজ কাণ্ড, কাঁটাহীন, গড় আঁশ ২.৮ টন/হেক্টর।"}},
{id:"hs24",cat:"fibre",en:{t:"Hs-24 (Tani Mesta-1)",b:"The older fibre check variety: slow-growing, prickly, about 5% lower fibre yield than Mesta-3 and slower to ret (17 vs 15 days)."},bn:{t:"Hs-24 (টানি মেস্তা-১)",b:"পুরোনো আঁশের চেক জাত: ধীরে বাড়ে, কাঁটাযুক্ত, মেস্তা-৩-এর চেয়ে প্রায় ৫% কম আঁশ, পচনেও ধীর (১৭ বনাম ১৫ দিন)।"}},
{id:"altissima",cat:"fibre",en:{t:"var. altissima (fibre type)",b:"Tall, erect, little-branched form bred for long bast fibre. Small calyces — do not plant it expecting a tea harvest."},bn:{t:"var. altissima (আঁশের ধরন)",b:"লম্বা, সোজা, কম ডালপালার ধরন, লম্বা বাস্ট আঁশের জন্য। ক্যালিক্স ছোট — চায়ের ফলনের আশায় লাগাবেন না।"}},
{id:"sabdariffa",cat:"vegetable",en:{t:"var. sabdariffa (edible type)",b:"Short bushy form (1–2 m) with profuse fleshy calyces for tea, jam, jelly, juice and leaf vegetable. Green, crimson and dark-red colour groups exist."},bn:{t:"var. sabdariffa (খাওয়ার ধরন)",b:"ছোট ঝোপালো ধরন (১–২ মি), প্রচুর মাংসল ক্যালিক্স — চা, জ্যাম, জেলি, জুস ও পাতা-সবজির জন্য। সবুজ, লাল ও গাঢ় লাল রঙের দল আছে।"}},
{id:"kenaf",cat:"lookalike",en:{t:"Kenaf — NOT roselle",b:"Hibiscus cannabinus, a cousin in the same genus, also called mesta in some places — that shared name causes real confusion. Kenaf is a fibre crop with different seed and flowers; its guide is a separate factory project."},bn:{t:"কেনাফ — রোজেল নয়",b:"Hibiscus cannabinus, একই গণের আত্মীয়, কোথাও কোথাও একেও মেস্তা বলে — এই মিল থেকেই গুলিয়ে যায়। কেনাফ আঁশের ফসল, বীজ ও ফুল আলাদা; এর গাইড আলাদা প্রকল্প।"}},
{id:"jute",cat:"lookalike",en:{t:"Jute — NOT roselle",b:"Corchorus species, Bangladesh's golden fibre. Mesta fibre substitutes for medium jute and grows where jute does badly, but the plants, seed and retting behaviour differ."},bn:{t:"পাট — রোজেল নয়",b:"Corchorus প্রজাতি, বাংলাদেশের সোনালি আঁশ। মেস্তার আঁশ মাঝারি পাটের বিকল্প এবং যেখানে পাট খারাপ হয় সেখানে হয়, কিন্তু গাছ, বীজ ও পচনের ধরন আলাদা।"}}
];
const SAFETY=[
{id:"meds",en:{t:"Not a medicine",b:"Roselle tea is a food, not a treatment. Studies on blood pressure do not make it a substitute for prescribed medicine — if you take BP or diabetes medicine, ask your doctor before drinking it daily in quantity."},bn:{t:"ওষুধ নয়",b:"রোজেল চা খাবার, চিকিৎসা নয়। রক্তচাপ নিয়ে গবেষণা থাকলেও এটি প্রেসক্রিপশনের ওষুধের বিকল্প নয় — রক্তচাপ বা ডায়াবেটিসের ওষুধ খেলে প্রতিদিন বেশি পরিমাণে খাওয়ার আগে চিকিৎসককে জিজ্ঞেস করুন।"}},
{id:"preg",en:{t:"Pregnancy and children",b:"Concentrated herbal drinks are generally not recommended in pregnancy without medical advice. Keep servings modest for children; the tart acid is strong."},bn:{t:"গর্ভাবস্থা ও শিশু",b:"চিকিৎসকের পরামর্শ ছাড়া গর্ভাবস্থায় ঘন ভেষজ পানীয় সাধারণত সুপারিশ করা হয় না। শিশুদের জন্য পরিমাণ কম রাখুন; টক অ্যাসিড বেশ তীব্র।"}},
{id:"acid",en:{t:"Tart acid",b:"Calyx acids (hibiscus, citric, malic) make the drink sharply tart. On an empty stomach it can upset some people, and frequent sipping is hard on tooth enamel — rinse with water after."},bn:{t:"তীব্র টক অ্যাসিড",b:"ক্যালিক্সের অ্যাসিড (হিবিসকাস, সাইট্রিক, ম্যালিক) পানীয়কে তীব্র টক করে। খালি পেটে কারো কারো অস্বস্তি হতে পারে, আর ঘন ঘন চুমুক দাঁতের এনামেলের জন্য ভালো নয় — পরে পানি দিয়ে কুলি করুন।"}},
{id:"mould",en:{t:"Dry it properly",b:"Dried calyx that stays damp grows mould and loses colour and vitamin C. Dry until crisp, store airtight away from light, and throw away musty or mouldy stock — do not wash mould off and use it."},bn:{t:"ঠিকমতো শুকান",b:"ভেজা থাকা শুকনো ক্যালিক্সে ছত্রাক ধরে, রং ও ভিটামিন সি কমে। মচমচে হওয়া পর্যন্ত শুকিয়ে আলো থেকে দূরে বায়ুরোধী পাত্রে রাখুন; বোঁটকা গন্ধ বা ছত্রাক ধরা মাল ফেলে দিন — ধুয়ে ব্যবহার করবেন না।"}},
{id:"retting",en:{t:"Retting water",b:"Fibre retting fouls pond water for weeks. Ret away from drinking-water ponds and fish culture where possible, and never dump retting liquor into a neighbour's pond."},bn:{t:"পচানোর পানি",b:"আঁশ পচালে পুকুরের পানি সপ্তাহের পর সপ্তাহ নষ্ট থাকে। সম্ভব হলে খাওয়ার পানির পুকুর ও মাছ চাষ থেকে দূরে পচান, প্রতিবেশীর পুকুরে পচা পানি ফেলবেন না।"}},
{id:"spray",en:{t:"No spray doses here",b:"This app gives no pesticide doses. For pest or disease problems use current DAE/BJRI advice for your district and follow the label — old doses from memory are how residues happen."},bn:{t:"এখানে ওষুধের মাত্রা নেই",b:"এই অ্যাপ কীটনাশকের মাত্রা দেয় না। পোকা বা রোগের জন্য জেলার হালনাগাদ DAE/BJRI পরামর্শ নিন ও লেবেল মেনে চলুন — মুখস্থ পুরোনো মাত্রা থেকেই অবশিষ্টাংশের ঝামেলা হয়।"}}
];
const QUIZ=[
{q:{en:"Which roselle type is grown for fibre?",bn:"কোন ধরনের রোজেল আঁশের জন্য হয়?"},opts:[{en:"var. altissima",bn:"var. altissima"},{en:"var. sabdariffa",bn:"var. sabdariffa"},{en:"Both equally",bn:"দুইটাই সমান"}],a:0},
{q:{en:"The red 'hibiscus flower' in tea is actually…",bn:"চায়ের লাল 'হিবিসকাস ফুল' আসলে…"},opts:[{en:"Petals",bn:"পাপড়ি"},{en:"The fleshy calyx",bn:"মাংসল ক্যালিক্স"},{en:"The seed",bn:"বীজ"}],a:1},
{q:{en:"BJRI Mesta-3 (2017) is a…",bn:"বিজেআরআই মেস্তা-৩ (২০১৭) হলো…"},opts:[{en:"Vegetable variety",bn:"সবজি জাত"},{en:"Fibre variety",bn:"আঁশের জাত"},{en:"Kenaf variety",bn:"কেনাফ জাত"}],a:1},
{q:{en:"Mesta-3 average fibre yield?",bn:"মেস্তা-৩-এর গড় আঁশ ফলন?"},opts:[{en:"0.69 t/ha",bn:"০.৬৯ টন/হেক্টর"},{en:"2.8 t/ha",bn:"২.৮ টন/হেক্টর"},{en:"17.15 t/ha",bn:"১৭.১৫ টন/হেক্টর"}],a:1},
{q:{en:"In the BAU trial, best spacing per hectare for calyx?",bn:"BAU পরীক্ষায় হেক্টরে ক্যালিক্সের সেরা দূরত্ব?"},opts:[{en:"30×30 cm",bn:"৩০×৩০ সেমি"},{en:"60×60 cm",bn:"৬০×৬০ সেমি"},{en:"90×60 cm",bn:"৯০×৬০ সেমি"}],a:1},
{q:{en:"Roselle flowering in Bangladesh is time-bound to…",bn:"বাংলাদেশে রোজেলের ফুল আসে নির্দিষ্ট সময়ে…"},opts:[{en:"March–April",bn:"মার্চ–এপ্রিল"},{en:"June–July",bn:"জুন–জুলাই"},{en:"November–December",bn:"নভেম্বর–ডিসেম্বর"}],a:2},
{q:{en:"Kenaf (Hibiscus cannabinus) is…",bn:"কেনাফ (Hibiscus cannabinus) হলো…"},opts:[{en:"The same as roselle",bn:"রোজেলেরই আরেক নাম"},{en:"A different species, also called mesta in places",bn:"আলাদা প্রজাতি, কোথাও একেও মেস্তা বলে"},{en:"A jute variety",bn:"পাটের জাত"}],a:1},
{q:{en:"Fresh calyx 17.15 t/ha dried to 0.69 t/ha means dry recovery is about…",bn:"তাজা ক্যালিক্স ১৭.১৫ টন/হেক্টর শুকিয়ে ০.৬৯ টন হলে শুকনো পাওয়া যায় প্রায়…"},opts:[{en:"4%",bn:"৪%"},{en:"40%",bn:"৪০%"},{en:"90%",bn:"৯০%"}],a:0}
];
const UNITS={decimal:0.00404686,bigha:0.133546,acre:0.404686,hectare:1};
function num(v,name){const n=Number(v);if(!Number.isFinite(n))throw new Error(name+" must be a number");return n;}
function areaPlan(area,unit,goal){
  const a=num(area,"area");if(a<=0||a>100000)throw new Error("area out of range");
  if(!UNITS[unit])throw new Error("unknown unit");
  const ha=a*UNITS[unit];
  if(goal==="fibre"){
    return {ha,goal,levels:[{label:"trial-low",tPerHa:2.0,kg:ha*2000},{label:"mesta3-avg",tPerHa:2.8,kg:ha*2800},{label:"station-high",tPerHa:3.1,kg:ha*3100}]};
  }
  if(goal==="calyx"){
    return {ha,goal,freshCalyxKg:ha*17150,dryCalyxKg:ha*690,drySeedKg:ha*1570};
  }
  throw new Error("unknown goal");
}
function plantCount(area,unit,rowCm,plantCm){
  const a=num(area,"area");if(a<=0||a>100000)throw new Error("area out of range");
  if(!UNITS[unit])throw new Error("unknown unit");
  const r=num(rowCm,"rowCm"),p=num(plantCm,"plantCm");
  if(r<10||r>300||p<10||p>300)throw new Error("spacing out of range");
  const ha=a*UNITS[unit];
  return {ha,plants:Math.round(ha*10000/((r/100)*(p/100)))};
}
const DRY_RATIOS={bau:0.69/17.15,pabna:320/3500};
function dryCalyx(freshKg,method,gramsPerCup){
  const f=num(freshKg,"freshKg");if(f<=0||f>1000000)throw new Error("freshKg out of range");
  if(!DRY_RATIOS[method])throw new Error("unknown method");
  const g=num(gramsPerCup,"gramsPerCup");if(g<0.5||g>20)throw new Error("gramsPerCup out of range");
  const dryKg=f*DRY_RATIOS[method];
  return {ratio:DRY_RATIOS[method],dryKg,cups:Math.floor(dryKg*1000/g)};
}
function parseDate(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s||""))throw new Error("bad date");
  const d=new Date(s+"T00:00:00Z");if(Number.isNaN(d)||d.toISOString().slice(0,10)!==s)throw new Error("bad date");return d;}
function addDays(s,n){const d=parseDate(s);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
function sowPlan(sowDate){
  const d=parseDate(sowDate);const month=d.getUTCMonth()+1;
  return {month,inWindow:month>=3&&month<=6,fibreFrom:addDays(sowDate,120),
    floweringApprox:addDays(sowDate,115),maturityApprox:addDays(sowDate,148),
    flowerSeason:"Nov-Dec"};
}
const LOG_KINDS=["sow","leaf","calyx-fresh","calyx-dry","fibre","sale"];
function validateLog(e,today){
  if(!e||typeof e!=="object")throw new Error("bad entry");
  parseDate(e.date);if(today&&e.date>today)throw new Error("future date");
  if(!LOG_KINDS.includes(e.kind))throw new Error("bad kind");
  const kg=num(e.kg,"kg");if(kg<=0||kg>100000)throw new Error("kg out of range");
  const note=String(e.note||"").slice(0,120);
  return {date:e.date,kind:e.kind,kg,note};
}
function parseImport(text,today){
  let o;try{o=JSON.parse(text);}catch{throw new Error("not JSON");}
  if(!o||o.app!=="roselle-bd"||!Array.isArray(o.entries))throw new Error("wrong file");
  if(o.entries.length>5000)throw new Error("too many entries");
  return o.entries.map(e=>validateLog(e,today||"9999-12-31"));
}
function quizScore(answers){
  if(!Array.isArray(answers)||answers.length!==QUIZ.length)throw new Error("answers length");
  return answers.reduce((s,a,i)=>s+(a===QUIZ[i].a?1:0),0);
}
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[d]);}
function fmt(n,lang,digits=2){const s=Number(n).toLocaleString("en-US",{minimumFractionDigits:digits,maximumFractionDigits:digits});
  return lang==="bn"?bnDigits(s):s;}
const api={FACTS,VARIETIES,SAFETY,QUIZ,UNITS,LOG_KINDS,DRY_RATIOS,areaPlan,plantCount,dryCalyx,sowPlan,addDays,validateLog,parseImport,quizScore,bnDigits,fmt};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")Object.assign(window,api);
