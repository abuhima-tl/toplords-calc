{
const T={
ar:{title:'حاسبة ميداليات المهارات',sub:'أبطال UR في Top Lords · كم ميدالية تحتاج لمهارات بطلك؟',h_hero:'البطل والمهارات',l_hero:'البطل',l_stars:'النجوم',reset:'تصفير',all:'الكل إلى ',h_res:'النتيجة',res_lbl:'ميداليات هذا البطل',
tip:'💡 اصرف الميداليات في <b>اليوم الرابع من مبارزة التحالف (الخميس)</b> عشان تاخذ نقاط عليها.',skill:'المهارة ',cur:'الحالي',tgt:'المستهدف',none:'0 (بدون)',
d:['هجوم أساسي غالباً','نشطة غالباً','سلبية غالباً'],stars:['0 – 1 نجمة (سقف 1)','2 نجوم (سقف 5)','3 نجوم (سقف 10)','4 نجوم (سقف 20)','5 نجوم (سقف 30)'],
warn:c=>`النجوم الحالية تسمح بمستوى ${c} فقط — تحتاج نجوم أكثر للوصول للمستهدف.`,ord:'ترتيب الأولوية لـ',then:' ثم ',boss:'الزعماء',
F:{k:'الكشاف',l:'الفيلق',q:'القبيلة'},faq_h:'أسئلة شائعة عن مهارات الأبطال',
q1:'كم ميدالية أحتاج لرفع مهارة من 1 إلى 30؟',a1:'المهارة الواحدة تحتاج 635,300 ميدالية، والمهارات الثلاث لبطل واحد تحتاج 1,905,900 ميدالية.',
q2:'كم مستوى أقدر أوصل بكل عدد نجوم؟',a2:'نجمتين: مستوى 5. ثلاث نجوم: مستوى 10. أربع نجوم: مستوى 20. خمس نجوم: مستوى 30.',
q3:'متى تنفتح المهارات؟',a3:'المهارة الأولى من البداية، والثانية عند مستوى البطل 5، والثالثة عند مستوى 21. المهارة الرابعة (الإمكانات القصوى) عند مستوى 31 وأربع نجوم ولا تحتاج ميداليات.',
q4:'متى أفضل وقت أصرف فيه الميداليات؟',a4:'اليوم الرابع من مبارزة التحالف (الخميس)، لأن صرف الميداليات فيه يعطي نقاط مبارزة.',
foot:'إعداد: Abu Hima · تحالف AR7 · الأرقام من بيانات اللاعبين (Top Lords HQ وPacksify، إصدار 1.0.41) وليست رسمية؛ تأكد من شاشة المهارات داخل اللعبة قبل الصرف.',
doc:'حاسبة ميداليات المهارات Top Lords | Skill Medals Calculator'},
en:{title:'Skill Medals Calculator',sub:'Top Lords UR heroes · how many medals do your hero\'s skills need?',h_hero:'Hero & skills',l_hero:'Hero',l_stars:'Stars',reset:'Reset',all:'All to ',h_res:'Result',res_lbl:'Medals for this hero',
tip:'💡 Spend your medals on <b>Alliance Duel Day 4 (Thursday)</b> to earn duel points for them.',skill:'Skill ',cur:'Current',tgt:'Target',none:'0 (none)',
d:['Usually basic attack','Usually active','Usually passive'],stars:['0–1 star (cap 1)','2 stars (cap 5)','3 stars (cap 10)','4 stars (cap 20)','5 stars (cap 30)'],
warn:c=>`These stars only allow level ${c} — you need more stars to reach the target.`,ord:'Priority for ',then:' → ',boss:'Bosses',
F:{k:'Ranger',l:'Legion',q:'Tribe'},faq_h:'Hero skills FAQ',
q1:'How many medals to take a skill from 1 to 30?',a1:'One skill costs 635,300 medals; all three skills of one hero cost 1,905,900.',
q2:'What level can I reach with each star count?',a2:'2 stars: level 5. 3 stars: level 10. 4 stars: level 20. 5 stars: level 30.',
q3:'When do skills unlock?',a3:'Skill 1 from the start, skill 2 at hero level 5, skill 3 at level 21. Skill 4 (Ultimate Potential) needs level 31 and 4 stars and costs no medals.',
q4:'When is the best time to spend medals?',a4:'Alliance Duel Day 4 (Thursday), because spending medals that day earns duel points.',
foot:'Made by Abu Hima · AR7 alliance · Numbers are player-sourced (Top Lords HQ & Packsify, v1.0.41), not official — check the in-game skill screen before spending.',
doc:'Top Lords Skill Medals Calculator | حاسبة ميداليات المهارات'}};
const step=[0,0,400,600,800,1000,2000,2500,3000,4000,5000,10000,11000,12000,13000,14000,15000,16000,17000,18000,20000,40000,42000,44000,46000,48000,50000,50000,50000,50000,50000];
const cum=[0];for(let i=1;i<=30;i++)cum[i]=cum[i-1]+step[i];
const caps={1:1,2:5,3:10,4:20,5:30};
const heroes=[
 ['كليوباترا','Cleopatra','k','321'],['ألكسندر نيفسكي','Alexander Nevsky','k','321'],['إدوارد','Edward','k','213'],['صلاح الدين','Saladin','k','213','123'],['يي سون سين','Yi Sun-sin','k','213','123'],
 ['فريدريك الأول','Frederick I','l','321'],['هارالد الثالث','Harald III','l','321'],['حنبعل برقا','Hannibal Barca','l','213'],['هوا مولان','Hua Mulan','l','213','123'],['بوديكا','Boudica','l','213','123'],
 ['راغنار','Ragnar','q','321'],['سانادا يوكيمورا','Sanada Yukimura','q','321'],['شارل مارتل','Charles Martel','q','231'],['جان دارك','Joan of Arc','q','213'],['أتيلا','Attila','q','213','123']];
const fmt=n=>n.toLocaleString('en-US');
const $=id=>document.getElementById(id);
let L='ar';
const opts=(sel)=>Array.from({length:31},(_,i)=>`<option value="${i}"${i===sel?' selected':''}>${i===0?T[L].none:i}</option>`).join('');
function render(){
  const t=T[L],keep={h:$('hero').value||0,s:$('stars').value||5,v:[1,2,3].map(n=>[$('c'+n)?.value||0,$('t'+n)?.value||0])};
  document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';document.title=t.doc;
  document.querySelectorAll('[data-i]').forEach(e=>{const v=t[e.dataset.i];if(typeof v==='string')e.innerHTML=v});
  document.querySelectorAll('[data-t]').forEach(b=>b.textContent=t.all+b.dataset.t);
  $('hero').innerHTML=heroes.map((h,i)=>`<option value="${i}">${L==='ar'?h[0]:h[1]} — ${t.F[h[2]]}</option>`).join('');
  $('stars').innerHTML=t.stars.map((s,i)=>`<option value="${i+1}">${s}</option>`).join('');
  $('skills').innerHTML=[1,2,3].map(n=>`<div class="sk"><div class="nm">${t.skill}${n}<small>${t.d[n-1]}</small></div>
<div><label for="c${n}">${t.cur}</label><select id="c${n}">${opts(+keep.v[n-1][0])}</select></div>
<div><label for="t${n}">${t.tgt}</label><select id="t${n}">${opts(+keep.v[n-1][1])}</select></div>
<div class="cost" id="k${n}">0</div></div>`).join('');
  $('hero').value=keep.h;$('stars').value=keep.s;
  $('L-ar').setAttribute('aria-pressed',L==='ar');$('L-en').setAttribute('aria-pressed',L==='en');
  calc();
}
function calc(){
  const t=T[L],cap=caps[$('stars').value];let tot=0,w='';
  for(const n of [1,2,3]){const c=+$('c'+n).value,g=+$('t'+n).value,need=g>c?cum[g]-cum[c]:0;tot+=need;$('k'+n).textContent=fmt(need);if(g>cap)w=t.warn(cap)}
  $('warn').textContent=w;$('total').textContent=fmt(tot);
  const h=heroes[$('hero').value],o=s=>s.split('').join(t.then);
  $('order').innerHTML=`<b>${t.ord}${L==='ar'?h[0]:h[1]}:</b> PvP: ${t.skill}${o(h[3])}${h[4]?` · ${t.boss}: ${t.skill}${o(h[4])}`:''}`;
}
function setLang(x){L=x;try{localStorage.setItem('tl_lang',x)}catch(e){}if(location.hash!=='#'+x)history.replaceState(null,'','#'+x);render()}
document.addEventListener('change',e=>{if(e.target.matches('select'))calc()});
document.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>{for(const n of [1,2,3])$('t'+n).value=b.dataset.t;calc()}));
$('reset').addEventListener('click',()=>{for(const n of [1,2,3]){$('c'+n).value=0;$('t'+n).value=0}calc()});
$('L-ar').addEventListener('click',()=>setLang('ar'));$('L-en').addEventListener('click',()=>setLang('en'));
let saved=null;try{saved=localStorage.getItem('tl_lang')}catch(e){}
const h=location.hash.slice(1);
L=(h==='en'||h==='ar')?h:saved||((navigator.language||'').toLowerCase().startsWith('ar')?'ar':'en');
render();
window.addEventListener('hashchange',()=>{const x=location.hash.slice(1);if((x==='en'||x==='ar')&&x!==L){L=x;render()}});
}
