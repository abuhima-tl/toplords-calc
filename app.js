{
const T={
ar:{title:'حاسبة ميداليات المهارات',sub:'أبطال UR في Top Lords · كم ميدالية تحتاج لمهارات بطلك؟',h_hero:'البطل والمهارات',l_hero:'البطل',l_stars:'النجوم',reset:'تصفير',all:'الكل إلى ',h_res:'النتيجة',res_lbl:'ميداليات هذا البطل',
tip:'💡 اصرف الميداليات في <b>اليوم الرابع من مبارزة التحالف (الخميس)</b> عشان تاخذ نقاط عليها.',skill:'المهارة ',cur:'الحالي',tgt:'المستهدف',none:'0 (بدون)',
stars:['0 – 1 نجمة (سقف 1)','2 نجوم (سقف 5)','3 نجوم (سقف 10)','4 نجوم (سقف 20)','5 نجوم (سقف 30)'],
warn:c=>`النجوم الحالية تسمح بمستوى ${c} فقط — تحتاج نجوم أكثر للوصول للمستهدف.`,ord:'ترتيب الأولوية: ',why:'ليش رقم 1؟ ',
types:{c:'مهارة قتالية',p:'سلبية',a:'هجوم تلقائي'},nodata:'ما عندنا تفاصيل مهارات هذا البطل للحين.',
F:{k:'الكشاف',l:'الفيلق',q:'القبيلة',x:'لورد'},faq_h:'أسئلة شائعة عن مهارات الأبطال',rules_h:'قواعد الترتيب',
rules:['<b>الضاربين:</b> المهارة القتالية أول (تضرب أكثر من هدف)، بعدها السلبية.','<b>المدافعين:</b> تقليل الضرر الدائم على أكثر من بطل أهم من المؤقت.','<b>نوع الضرر:</b> التكتيكي ما يتأثر بمهارات تقليل الضرر القتالي.','المهارة تتفعّل فقط على مضاعفات 10 • الهجوم التلقائي دايماً آخر.'],
q1:'كم ميدالية أحتاج لرفع مهارة من 1 إلى 30؟',a1:'المهارة الواحدة تحتاج 635,300 ميدالية، والمهارات الثلاث لبطل واحد تحتاج 1,905,900 ميدالية.',
q2:'كم مستوى أقدر أوصل بكل عدد نجوم؟',a2:'نجمتين: مستوى 5. ثلاث نجوم: مستوى 10. أربع نجوم: مستوى 20. خمس نجوم: مستوى 30.',
q3:'متى تنفتح المهارات؟',a3:'المهارة الأولى من البداية، والثانية عند مستوى البطل 5، والثالثة عند مستوى 21. المهارة الرابعة (الإمكانات القصوى) عند مستوى 31 وأربع نجوم ولا تحتاج ميداليات.',
q4:'متى أفضل وقت أصرف فيه الميداليات؟',a4:'اليوم الرابع من مبارزة التحالف (الخميس)، لأن صرف الميداليات فيه يعطي نقاط مبارزة.',
foot:'إعداد: GRIMR &amp; Abu hima · تحالف AR7 · أرقام الميداليات من بيانات اللاعبين (Top Lords HQ وPacksify، إصدار 1.0.41) وليست رسمية؛ تأكد من شاشة المهارات داخل اللعبة قبل الصرف.',
doc:'حاسبة ميداليات المهارات Top Lords | Skill Medals Calculator'},
en:{title:'Skill Medals Calculator',sub:'Top Lords UR heroes · how many medals do your hero\'s skills need?',h_hero:'Hero & skills',l_hero:'Hero',l_stars:'Stars',reset:'Reset',all:'All to ',h_res:'Result',res_lbl:'Medals for this hero',
tip:'💡 Spend your medals on <b>Alliance Duel Day 4 (Thursday)</b> to earn duel points for them.',skill:'Skill ',cur:'Current',tgt:'Target',none:'0 (none)',
stars:['0–1 star (cap 1)','2 stars (cap 5)','3 stars (cap 10)','4 stars (cap 20)','5 stars (cap 30)'],
warn:c=>`These stars only allow level ${c} — you need more stars to reach the target.`,ord:'Upgrade priority: ',why:'Why #1? ',
types:{c:'Combat skill',p:'Passive',a:'Auto attack'},nodata:'No skill details for this hero yet.',
F:{k:'Ranger',l:'Legion',q:'Tribe',x:'Lord'},faq_h:'Hero skills FAQ',rules_h:'Ranking rules',
rules:['<b>Damage dealers:</b> combat skill first (hits several targets), then the passive.','<b>Defenders:</b> permanent damage reduction on several heroes beats temporary effects.','<b>Damage type:</b> tactical damage ignores martial-damage reduction skills.','Skills only gain effect at multiples of 10 • the auto attack always comes last.'],
q1:'How many medals to take a skill from 1 to 30?',a1:'One skill costs 635,300 medals; all three skills of one hero cost 1,905,900.',
q2:'What level can I reach with each star count?',a2:'2 stars: level 5. 3 stars: level 10. 4 stars: level 20. 5 stars: level 30.',
q3:'When do skills unlock?',a3:'Skill 1 from the start, skill 2 at hero level 5, skill 3 at level 21. Skill 4 (Ultimate Potential) needs level 31 and 4 stars and costs no medals.',
q4:'When is the best time to spend medals?',a4:'Alliance Duel Day 4 (Thursday), because spending medals that day earns duel points.',
foot:'Made by GRIMR &amp; Abu hima · AR7 alliance · Medal numbers are player-sourced (Top Lords HQ & Packsify, v1.0.41), not official — check the in-game skill screen before spending. English skill names are translations.',
doc:'Top Lords Skill Medals Calculator | حاسبة ميداليات المهارات'}};

/* hero: [ar, en, faction, spriteRow, skills(priority order): [type, nameAr, descAr, nameEn, descEn], whyAr, whyEn] */
const N='ضرب عادي على هدف واحد',NE='Normal hit on one target';
const heroes=[
['اللورد','Lord','x',0,[['c','هالة الملك','يضرب الأعداء الخمسة ويخليهم يتلقون ضرر أكثر','King\'s Aura','Hits all five enemies and makes them take more damage'],['p','روح القتال','يزيد ضرره القتالي ومعدل الضربة الحرجة','Fighting Spirit','Boosts his martial damage and crit rate'],['a','أمر السهام','يركّز ضربه على الصف الأمامي','Arrow Command','Focuses his hits on the front row']],'تضرب الأعداء الخمسة وتزيد الضرر اللي يتلقونه، يعني تقوّي ضرب الفريق كله.','Hits all five enemies and increases the damage they take, boosting the whole team\'s damage.'],
['كليوباترا','Cleopatra','k',1,[['c','ستار الملك','يقلّل الضرر على الفريق كامل + حماية إضافية لأبطال الكشاف','King\'s Veil','Reduces damage on the whole team, with extra protection for Ranger heroes'],['p','الحقل المطلق','يقلّل الضرر على بطلين في الصف الأمامي','Absolute Field','Reduces damage on two front-row heroes'],['a','حكم الرمال',N,'Sand Judgment',NE]],'تحمي الفريق كامل مو بس الصف الأمامي، وفيها حماية إضافية لأبطال الكشاف.','Protects the whole team, not just the front row, with extra protection for Ranger heroes.'],
['ألكسندر نيفسكي','Alexander Nevsky','k',2,[['c','الطقس المقدس','يضرب الأعداء الخمسة ويقلّل ضررهم على فريقك كامل','Sacred Rite','Hits all five enemies and reduces their damage to your whole team'],['p','بلا هوادة','يقلّل الضرر اللي يتلقاه هو بس','Relentless','Reduces only the damage he takes'],['a','حد السيف',N,'Sword\'s Edge',NE]],'تضرب الخمسة وتضعف ضربهم، يعني تحمي الفريق كامل مو نفسه بس.','Hits all five and weakens their attacks — protects the whole team, not just himself.'],
['إدوارد','Edward','k',3,[['c','وابل العاصفة','20 سهم عشوائي (عند مستوى 30) وتكسر دفاع العدو','Storm Barrage','20 random arrows (at level 30) that break enemy defense'],['p','التركيز الكامل','يزيد ضرره القتالي ومعدل الضربة الحرجة','Full Focus','Boosts his martial damage and crit rate'],['a','اندفاع الريح',N,'Wind Rush',NE]],'20 سهم وتكسر دفاع العدو، فكل فريقك يضرب أقوى.','20 arrows that break enemy defense, so your whole team hits harder.'],
['صلاح الدين','Saladin','k',4,[['c','ريح الهلال','يضرب 3 من الصف الخلفي ويبطّئ هجوم العدو','Crescent Wind','Hits 3 back-row enemies and slows enemy attacks'],['p','سيد الصحراء','يزيد ضرره التكتيكي ومعدل الضربة الحرجة','Desert Lord','Boosts his tactical damage and crit rate'],['a','ضربة الصقر',N,'Falcon Strike',NE]],'تضرب الصف الخلفي بأقوى نسبة وتبطّئ هجوم العدو.','Hits the back row with his strongest ratio and slows enemy attacks.'],
['يي سون سين','Yi Sun-sin','k',5,[['c','مدّ العاصفة','يضرب 5 أهداف بضرر تكتيكي عالي','Storm Tide','Hits 5 targets with high tactical damage'],['p','شق الأمواج','يزيد ضرره التكتيكي ومعدل الضربة الحرجة','Wave Splitter','Boosts his tactical damage and crit rate'],['a','السهام المتتالية',N,'Arrow Volley',NE]],'تضرب 5 أهداف بضرر عالي — أكبر مصدر ضرر عنده.','Hits 5 targets for high damage — his biggest damage source.'],
['فريدريك الأول','Frederick I','l',6,[['p','العزم الحديدي','يقلّل كل الضرر على بطلين في الصف الأمامي، ويتضاعف لأبطال الفيلق وقت ردّ الهجوم','Iron Resolve','Reduces all damage on two front-row heroes; doubled for Legion heroes while counterattacking'],['c','الحراسة الخارقة','يدخل بطلين من الصف الأمامي في ردّ الهجوم 8 ثواني — يضربون كل ما انضربوا','Super Guard','Puts two front-row heroes into counterattack for 8 seconds — they strike back whenever hit'],['a','مطرقة النصر',N,'Victory Hammer',NE]],'تقليل ضرر دائم عن التانكين من أول المعركة، ويتضاعف مع «الحراسة الخارقة» لأبطال الفيلق.','Permanent damage reduction on both tanks from the start, doubled with Super Guard for Legion heroes.'],
['هارالد الثالث','Harald III','l',7,[['p','الجدار الصلب','يقلّل كل الضرر اللي يتلقاه','Solid Wall','Reduces all damage he takes'],['c','صدمة الأمواج','يستفز 4 أعداء ويقلّل هجومهم','Wave Shock','Taunts 4 enemies and reduces their attack'],['a','رمية الأمواج',N,'Wave Throw',NE]],'تقليل ضرر كبير ودائم يخليه يصمد وهو يستفز الأعداء ويحمي الخلف.','Big permanent damage reduction keeps him standing while he taunts enemies and protects the back row.'],
['هانيبال بركا','Hannibal Barca','l',8,[['c','السحق','3 ضربات قوية وهجومه يتراكم كل مرة','Crush','3 heavy strikes; his attack stacks each time'],['p','سلطة القائد','يزيد ضرره القتالي ومعدل الضربة الحرجة','Commander\'s Authority','Boosts his martial damage and crit rate'],['a','الضربة البطولية','يضرب العدو الأقل صحة','Heroic Strike','Hits the lowest-health enemy']],'3 ضربات ضخمة وهجومه يتراكم كل مرة — يقوى كل ما طالت المعركة.','3 huge strikes with stacking attack — he gets stronger the longer the battle goes.'],
['هوا مولان','Hua Mulan','l',9,[['c','عاصفة السهام','تضرب 3 أهداف من الصف الخلفي','Arrow Storm','Hits 3 back-row targets'],['p','رامي النور','يزيد ضررها التكتيكي','Light Archer','Boosts her tactical damage'],['a','السهم الحر',N,'Free Arrow',NE]],'توصل للصف الخلفي (الضاربين والدعم) وتضرب 3 منهم مرة وحدة.','Reaches the back row (damage dealers and support) and hits 3 of them at once.'],
['بوديكا','Boudica','l',15,[['c','أنياب إيسيني','تهاجم 5 أهداف بضرر قتالي عالي','Iceni Fangs','Attacks 5 targets with high martial damage'],['p','نار الإباء','تزيد ضررها القتالي طول المعركة','Fire of Pride','Boosts her martial damage for the whole battle'],['a','وخز الصقيع',N,'Frost Sting',NE]],'تضرب 5 أهداف بضرر قتالي عالي — أكبر مصدر ضرر عندها.','Hits 5 targets with high martial damage — her biggest damage source.'],
['راغنار','Ragnar','q',10,[['p','حاجز المعركة','يقلّل كل أنواع الضرر على بطلين في الصف الأمامي — دائم طول المعركة','Battle Barrier','Reduces all damage types on two front-row heroes — lasts the whole battle'],['c','كاسر الدروع','يقلّل الضرر القتالي فقط على الفريق كامل لمدة قصيرة','Shield Breaker','Reduces only martial damage on the whole team for a short time'],['a','ضربة الدرع',N,'Shield Bash',NE]],'دائمة وتقلّل كل أنواع الضرر (القتالي والتكتيكي) عن التانكين، بينما «كاسر الدروع» مؤقتة وللقتالي فقط.','Permanent and reduces all damage types (martial and tactical) on both tanks, while Shield Breaker is temporary and martial-only.'],
['سانادا يوكيمورا','Sanada Yukimura','q',11,[['p','العزم الثابت','يقلّل كل الضرر اللي يتلقاه — أساس التانك','Steadfast Resolve','Reduces all damage he takes — the tank\'s core'],['c','النصل الخالد','يرفع دفاع بطلين في الصف الأمامي','Immortal Blade','Raises the defense of two front-row heroes'],['a','رماح الأبطال',N,'Heroes\' Spears',NE]],'تقليل ضرر دائم من أول ثانية — أقوى من رفع الدفاع المؤقت في مهارته القتالية.','Permanent damage reduction from the first second — stronger than the temporary defense boost of his combat skill.'],
['شارل مارتل','Charles Martel','q',12,[['c','الجلال المقدس','يرفع هجوم الفريق كامل ومعدل الضربة الحرجة','Holy Majesty','Raises the whole team\'s attack and crit rate'],['p','نظام المدربين','يسرّع تهدئة «الجلال المقدس» فيصير تعزيز الفريق شبه دائم','Drillmasters\' Order','Speeds up Holy Majesty\'s cooldown so the team buff is near-permanent'],['a','المطرقة الطائرة',N,'Flying Hammer',NE]],'هي مصدر قوته: ترفع هجوم الفريق كامل ومعدل الضربة الحرجة، وكل مستوى فيها يقوّي الخمسة مع بعض.','It\'s his core: raises the whole team\'s attack and crit rate, and every level strengthens all five.'],
['جان دارك','Joan of Arc','q',13,[['c','نعمة النور','16 إعصار تضرب أهداف عشوائية','Grace of Light','16 whirlwinds hit random targets'],['p','قوة العزيمة','يزيد ضررها التكتيكي ومعدل الضربة الحرجة','Willpower','Boosts her tactical damage and crit rate'],['a','الحكم',N,'Judgment',NE]],'16 إعصار — مجموع ضررها أضعاف أي مهارة ثانية عندها.','16 whirlwinds — her total damage is many times any of her other skills.'],
['أتيلا','Attila','q',14,[['c','قاهر الجيش','يضرب 4 أهداف عشوائية بضرر تكتيكي عالي','Army Crusher','Hits 4 random targets with high tactical damage'],['p','هيبة الفاتح','يزيد ضرره التكتيكي ومعدل الضربة الحرجة','Conqueror\'s Awe','Boosts his tactical damage and crit rate'],['a','جلد البرق',N,'Lightning Lash',NE]],'تضرب 4 أهداف بأعلى نسبة ضرر عنده.','Hits 4 targets with his highest damage ratio.']
];
const step=[0,0,400,600,800,1000,2000,2500,3000,4000,5000,10000,11000,12000,13000,14000,15000,16000,17000,18000,20000,40000,42000,44000,46000,48000,50000,50000,50000,50000,50000];
const cum=[0];for(let i=1;i<=30;i++)cum[i]=cum[i-1]+step[i];
const caps={1:1,2:5,3:10,4:20,5:30};
const fmt=n=>n.toLocaleString('en-US');
const $=id=>document.getElementById(id);
const TC={c:'tc',p:'tps',a:'ta'};
let L='ar';
const ico=(h,i)=>h[3]<0?'<span class="ico none"></span>':`<span class="ico" style="background-position:-${i*44}px -${h[3]*44}px"></span>`;
const opts=sel=>Array.from({length:31},(_,i)=>`<option value="${i}"${i===sel?' selected':''}>${i===0?T[L].none:i}</option>`).join('');
function rows(keep){
  const t=T[L],h=heroes[$('hero').value];
  $('skills').innerHTML=[0,1,2].map(i=>{
    const s=h[4]&&h[4][i],n=i+1;
    const nm=s?`${ico(h,i)}<span><span class="rk r${n}">${n}</span> ${L==='ar'?s[1]:s[3]}<small>${t.types[s[0]]}</small></span>`:`<span>${t.skill}${n}</span>`;
    return `<div class="sk"><div class="nm">${nm}</div>
<div><label for="c${n}">${t.cur}</label><select id="c${n}">${opts(+(keep?keep[i][0]:0))}</select></div>
<div><label for="t${n}">${t.tgt}</label><select id="t${n}">${opts(+(keep?keep[i][1]:0))}</select></div>
<div class="cost" id="k${n}">0</div></div>`}).join('');
}
function order(){
  const t=T[L],h=heroes[$('hero').value],nm=L==='ar'?h[0]:h[1];
  if(!h[4]){$('order').innerHTML=`<b>${t.ord}${nm}</b><p>${t.nodata}</p>`;return}
  $('order').innerHTML=`<b>${t.ord}${nm}</b><div class="plist">`+h[4].map((s,i)=>`<div class="pi${i?'':' first'}">${ico(h,i)}<div><span class="rk r${i+1}">${i+1}</span> <b>${L==='ar'?s[1]:s[3]}</b><span class="tp ${TC[s[0]]}">${t.types[s[0]]}</span><p>${L==='ar'?s[2]:s[4]}</p></div></div>`).join('')+`</div><div class="why"><b>${t.why}</b>${L==='ar'?h[5]:h[6]}</div>`;
}
function render(){
  const t=T[L],keep=$('c1')?[1,2,3].map(n=>[$('c'+n).value,$('t'+n).value]):null,hv=$('hero').value||0,sv=$('stars').value||5;
  document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';document.title=t.doc;
  document.querySelectorAll('[data-i]').forEach(e=>{const v=t[e.dataset.i];if(typeof v==='string')e.innerHTML=v});
  document.querySelectorAll('[data-t]').forEach(b=>b.textContent=t.all+b.dataset.t);
  $('hero').innerHTML=heroes.map((h,i)=>`<option value="${i}">${L==='ar'?h[0]:h[1]}${h[2]==='x'?'':' — '+t.F[h[2]]}</option>`).join('');
  $('stars').innerHTML=t.stars.map((s,i)=>`<option value="${i+1}">${s}</option>`).join('');
  $('rules').innerHTML=t.rules.map(r=>`<li>${r}</li>`).join('');
  $('hero').value=hv;$('stars').value=sv;
  $('L-ar').setAttribute('aria-pressed',L==='ar');$('L-en').setAttribute('aria-pressed',L==='en');
  rows(keep);calc();
}
function calc(){
  const t=T[L],cap=caps[$('stars').value];let tot=0,w='';
  for(const n of [1,2,3]){const c=+$('c'+n).value,g=+$('t'+n).value,need=g>c?cum[g]-cum[c]:0;tot+=need;$('k'+n).textContent=fmt(need);if(g>cap)w=t.warn(cap)}
  $('warn').textContent=w;$('total').textContent=fmt(tot);order();
}
function setLang(x){L=x;try{localStorage.setItem('tl_lang',x)}catch(e){}if(location.hash!=='#'+x)history.replaceState(null,'','#'+x);render()}
document.addEventListener('change',e=>{
  if(e.target.id==='hero'){rows(null);calc();return}
  if(e.target.matches('select'))calc()});
document.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>{for(const n of [1,2,3])$('t'+n).value=b.dataset.t;calc()}));
$('reset').addEventListener('click',()=>{for(const n of [1,2,3]){$('c'+n).value=0;$('t'+n).value=0}calc()});
$('L-ar').addEventListener('click',()=>setLang('ar'));$('L-en').addEventListener('click',()=>setLang('en'));
let saved=null;try{saved=localStorage.getItem('tl_lang')}catch(e){}
const hh=location.hash.slice(1);
L=(hh==='en'||hh==='ar')?hh:saved||((navigator.language||'').toLowerCase().startsWith('ar')?'ar':'en');
render();
window.addEventListener('hashchange',()=>{const x=location.hash.slice(1);if((x==='en'||x==='ar')&&x!==L){L=x;render()}});
}
