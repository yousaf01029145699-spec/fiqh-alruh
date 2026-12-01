/* ورد المحاسبة: النواة (دوال صرفة بلا واجهة). تُختبر في node وتُدمج في التطبيق */
(function(root){
const ST={none:'لم تبدأ',prog:'قيد التنفيذ',done:'مكتملة',part:'مكتملة جزئياً',miss:'لم تتم',post:'مؤجلة',na:'غير مطلوبة اليوم'};
const PST={done:'صليت',none:'لم أصلِّ بعد',miss:'فاتتني',review:'أحتاج إلى مراجعة حكم فقهي'};
const KINDS={farida:'فرض',nafila:'نافلة',dhikr:'ذكر',quran:'قرآن',ilm:'طلب علم',tadrib:'تدريب علمي',akhlaq:'أخلاق وسلوك',tawba:'توبة واستغفار'};
const KIND_ORDER=['farida','nafila','dhikr','quran','ilm','tadrib','akhlaq','tawba'];
const p2=n=>String(n).padStart(2,'0');
function dkey(d){d=d||new Date();return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
function parseKey(k){const a=k.split('-');return new Date(+a[0],+a[1]-1,+a[2],12,0,0)}
function addDays(k,n){const d=parseKey(k);d.setDate(d.getDate()+n);return dkey(d)}
function dow(k){return parseKey(k).getDay()}
function uid(){return Date.now().toString(36)+Math.floor(Math.random()*46656).toString(36)}
function emptyW(){return {v:1,role:'student',name:'',active:null,programs:[],log:{},reckon:{},qmap:{},changes:[],inbox:[],outbox:[],approvals:{},pts:{},set:{on:false,hide:false,snd:'def',days:[0,1,2,3,4,5,6],times:{ward:null,lesson:null,review:null,reckon:null,left:null},tasks:false,tl:{}},qcfg:{}}}
function ensureW(S){if(!S.wird||typeof S.wird!=='object')S.wird=emptyW();const w=S.wird,d=emptyW();Object.keys(d).forEach(k=>{if(w[k]==null)w[k]=d[k]});if(!w.set||typeof w.set!=='object')w.set=d.set;Object.keys(d.set).forEach(k=>{if(w.set[k]==null)w.set[k]=d.set[k]});['programs','changes','inbox','outbox'].forEach(k=>{if(!Array.isArray(w[k]))w[k]=[]});['log','reckon','qmap','approvals','pts','qcfg'].forEach(k=>{if(!w[k]||typeof w[k]!=='object'||Array.isArray(w[k]))w[k]={}});return w}
function validW(o){return !!o&&typeof o==='object'&&Array.isArray(o.programs)&&o.programs.every(p=>p&&typeof p.id==='string'&&Array.isArray(p.versions))&&(o.log==null||typeof o.log==='object')}
/* برنامج: versions = [{from,tasks:[...],rest:[dow],paused:bool,note}] لا تُعدَّل بعد إنشائها إلا لنسخة اليوم نفسه */
function newProg(o){const k=o.from||dkey();return {id:o.id||uid(),name:o.name||'برنامجي',student:o.student||'',teacher:o.teacher||'',source:o.source||'self',start:k,end:o.end||'',goals:o.goals||'',status:'active',overrides:{},versions:[{from:k,tasks:[],rest:[],paused:false,note:'إنشاء البرنامج'}],ver:1}}
function verAt(p,key){let v=null;for(const x of p.versions){if(x.from<=key)v=x}return v}
function inRange(p,key){if(key<p.start)return false;if(p.end&&key>p.end)return false;return true}
function taskDue(t,key){if(t.off)return false;if(t.once)return t.once===key;if(t.days&&t.days.length&&t.days.length<7&&t.days.indexOf(dow(key))<0)return false;return true}
function effTask(p,t,key){const o=p.overrides&&p.overrides[t.id];if(o&&o.since<=key&&o.target!=null){return Object.assign({},t,{target:o.target,personal:!o.approved,base:t.target,ovr:true})}return t}
/* قائمة مهام اليوم كما كانت في ذلك اليوم */
function tasksFor(p,key){if(!p||p.status==='ended'&&p.endedOn&&key>p.endedOn)return [];if(!inRange(p,key))return [];const v=verAt(p,key);if(!v||v.paused)return [];const rest=(v.rest||[]).indexOf(dow(key))>=0;return v.tasks.filter(t=>taskDue(t,key)).map(t=>{const e=effTask(p,t,key);return rest?Object.assign({},e,{restDay:true}):e})}
function getLog(w,key,pid){const d=w.log[key];return d&&d[pid]?d[pid]:{}}
function setEntry(w,key,pid,task,patch){if(!w.log[key])w.log[key]={};if(!w.log[key][pid])w.log[key][pid]={};const L=w.log[key][pid];const e=L[task.id]||(L[task.id]={});if(!e.snap)e.snap={title:task.title,kind:task.kind,target:task.target==null?null:task.target,unit:task.unit||'',ver:task.ver||0,sub:task.sub||''};Object.assign(e,patch);e.at=Date.now();return e}
function tgt(task,e){return e&&e.snap&&e.snap.target!=null?e.snap.target:(task.target==null?null:task.target)}
/* حالة المهمة الفعلية والكسر المحسوب: لا يُحسب الجزئي كاملاً */
function evalTask(task,e){
 const isP=task.kind==='farida'&&task.prayer;
 let st=e&&e.state?e.state:'none';const t=tgt(task,e),done=e&&e.done!=null?+e.done:0;
 if(task.occ&&!(e&&(e.state||e.done))){return {state:'none',frac:null,target:t,done:0,remain:t,prayer:isP}}
 if(task.restDay&&!(e&&e.state)){return {state:'na',frac:null,target:t,done:0,remain:t,prayer:isP}}
 if(t!=null&&t>0&&st!=='na'&&st!=='post'&&st!=='review'){if(done>=t)st='done';else if(done>0&&(st==='none'||st==='prog'))st='prog'}
 let frac;
 if(st==='na'||st==='post'||st==='review')frac=null;
 else if(st==='done')frac=1;
 else if(t!=null&&t>0)frac=Math.min(1,done/t);
 else frac=st==='part'?0.5:0;
 return {state:st,frac,target:t,done,remain:t!=null?Math.max(0,t-done):null,prayer:isP}}
function dayStats(w,p,key){
 const tasks=tasksFor(p,key),L=getLog(w,key,p.id);
 const items=tasks.map(t=>{const e=L[t.id];const r=evalTask(t,e);return Object.assign({task:t,entry:e||null},r)});
 const cnt=items.filter(i=>i.frac!=null);const sum=cnt.reduce((n,i)=>n+i.frac,0);
 const pct=cnt.length?Math.round(sum/cnt.length*100):null;
 const full=items.filter(i=>i.state==='done').length;
 const part=items.filter(i=>i.state==='part'||i.state==='prog'||(i.state==='miss'&&i.frac>0)).length;
 return {key,items,pct,full,part,total:cnt.length,excluded:items.length-cnt.length,left:cnt.length-full,recorded:items.filter(i=>i.entry&&i.entry.state).length}}
function kindStats(items){const o={};items.forEach(i=>{if(i.frac==null)return;const k=i.task.kind;(o[k]=o[k]||{n:0,s:0,full:0});o[k].n++;o[k].s+=i.frac;if(i.state==='done')o[k].full++});return o}
/* تعديل البرنامج: نسخة جديدة من تاريخ اليوم، السجلات السابقة لا تتغير */
function editVersion(p,key,fn,note){const cur=verAt(p,key)||p.versions[p.versions.length-1];const clone=JSON.parse(JSON.stringify(cur));clone.from=key;clone.note=note||'';fn(clone);const last=p.versions[p.versions.length-1];if(last.from===key){p.versions[p.versions.length-1]=clone}else{p.versions.push(clone)}p.ver=(p.ver||1)+1;clone.ver=p.ver;clone.tasks.forEach(t=>{t.ver=p.ver});return clone}
function addTask(p,key,t,note){t.id=t.id||uid();return editVersion(p,key,v=>{v.tasks.push(t)},note||'إضافة ورد: '+(t.title||''))}
function updTask(p,key,id,patch,note){return editVersion(p,key,v=>{const i=v.tasks.findIndex(x=>x.id===id);if(i>=0)v.tasks[i]=Object.assign({},v.tasks[i],patch)},note||'تعديل ورد')}
function delTask(p,key,id,note){return editVersion(p,key,v=>{v.tasks=v.tasks.filter(x=>x.id!==id)},note||'حذف ورد')}
function logChange(w,pid,who,what,key){w.changes.unshift({at:Date.now(),day:key||dkey(),pid,who,what});if(w.changes.length>300)w.changes.length=300}
/* حساب النقاط والمستويات والشارات: شخصية فقط */
function allDays(w,p){const ks=Object.keys(w.log).filter(k=>w.log[k][p.id]).sort();return ks}
function points(w,p){let s=0;allDays(w,p).forEach(k=>{const st=dayStats(w,p,k);st.items.forEach(i=>{if(i.frac!=null)s+=Math.round(i.frac*10)})});return s}
const LEVELS=[[0,'بداية الطريق'],[50,'المواظبة'],[150,'الثبات'],[350,'الهمة'],[700,'الرسوخ'],[1300,'الاستقامة']];
function level(pt){let l=0;LEVELS.forEach((x,i)=>{if(pt>=x[0])l=i});const nx=LEVELS[l+1];return {i:l,name:LEVELS[l][1],next:nx?nx[0]:null,nname:nx?nx[1]:null}}
function badges(w,p){const ks=allDays(w,p),sts=ks.map(k=>dayStats(w,p,k));const out=[];
 if(sts.some(s=>s.recorded>0))out.push(['first','أول يوم سجلته']);
 const rec=sts.filter(s=>s.recorded>0).length;
 if(rec>=7)out.push(['d7','سبعة أيام من التسجيل']);
 if(rec>=30)out.push(['d30','ثلاثون يوماً من التسجيل']);
 if(sts.some(s=>s.pct===100&&s.total>=3))out.push(['full','يوم أُتمّت فيه كل المهام']);
 const qp=Object.keys(w.log).reduce((n,k)=>{const L=getLog(w,k,p.id);return n+Object.keys(L).filter(id=>L[id].snap&&L[id].snap.kind==='quran'&&L[id].state==='done').length},0);
 if(qp>=5)out.push(['q5','خمس مرات أتممت فيها ورد القرآن']);
 if(Object.keys(w.reckon).length>=3)out.push(['rk3','ثلاث محاسبات للنفس']);
 const ilm=Object.keys(w.log).reduce((n,k)=>{const L=getLog(w,k,p.id);return n+Object.keys(L).filter(id=>L[id].snap&&(L[id].snap.kind==='ilm'||L[id].snap.kind==='tadrib')&&L[id].state==='done').length},0);
 if(ilm>=5)out.push(['ilm5','خمسة دروس أو تدريبات أتممتها']);
 const ret=Object.keys(w.log).some(k=>{const L=getLog(w,k,p.id);return Object.keys(L).some(id=>L[id].madeup)});
 if(ret)out.push(['mk','أكملت وِرداً بعد فواته']);
 return out}
/* التقارير */
function report(w,p,from,to){const days=[];let k=from;let g=0;while(k<=to&&g++<400){days.push(k);k=addDays(k,1)}
 const sts=days.map(d=>dayStats(w,p,d)).filter(s=>s.total>0||s.excluded>0);
 const withP=sts.filter(s=>s.pct!=null);
 const avg=withP.length?Math.round(withP.reduce((n,s)=>n+s.pct,0)/withP.length):null;
 const kinds={};const miss={};let qn=0,ilmMin=0,ilmN=0,trN=0,adhN=0;
 sts.forEach(s=>{const ks=kindStats(s.items);Object.keys(ks).forEach(x=>{(kinds[x]=kinds[x]||{n:0,s:0,full:0});kinds[x].n+=ks[x].n;kinds[x].s+=ks[x].s;kinds[x].full+=ks[x].full});
  s.items.forEach(i=>{if(i.state==='miss'||(i.state==='none'&&s.key<dkey()&&i.frac!=null)){const t=i.entry&&i.entry.snap?i.entry.snap.title:i.task.title;miss[t]=(miss[t]||0)+1}
   if(i.state==='done'||i.state==='part'){const k2=i.task.kind;if(k2==='quran')qn++;if(k2==='ilm'){ilmN++;ilmMin+=i.task.minutes?+i.task.minutes:0}if(k2==='tadrib')trN++;if(k2==='dhikr')adhN++}})});
 const kl=Object.keys(kinds).map(x=>({k:x,pct:Math.round(kinds[x].s/kinds[x].n*100),n:kinds[x].n,full:kinds[x].full})).sort((a,b)=>b.pct-a.pct);
 const repeated=Object.keys(miss).filter(t=>miss[t]>=3).map(t=>[t,miss[t]]).sort((a,b)=>b[1]-a[1]);
 return {from,to,days:sts,avg,kinds:kl,best:kl.length?kl[0]:null,weak:kl.length>1?kl[kl.length-1]:null,repeated,qn,ilmN,ilmMin,trN,adhN,nDays:withP.length}}
/* تبادل بين الأستاذ والطالب: رمز نصي بلا خادم */
function b64e(s){return (typeof btoa==='function'?btoa(unescape(encodeURIComponent(s))):Buffer.from(s,'utf8').toString('base64')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function b64d(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return typeof atob==='function'?decodeURIComponent(escape(atob(s))):Buffer.from(s,'base64').toString('utf8')}
function sum32(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
function encode(o){const j=JSON.stringify(o);return 'WIRD1.'+sum32(j)+'.'+b64e(j)}
function decode(s){s=String(s||'').trim().replace(/\s+/g,'');const m=/WIRD1\.([a-z0-9]+)\.([A-Za-z0-9_-]+)/.exec(s);if(!m)return {err:'الرمز غير صالح'};let j;try{j=b64d(m[2])}catch(e){return {err:'الرمز تالف'}}if(sum32(j)!==m[1])return {err:'الرمز ناقص أو معدّل'};let o;try{o=JSON.parse(j)}catch(e){return {err:'الرمز تالف'}}if(!o||typeof o!=='object'||!o.type)return {err:'الرمز غير مفهوم'};return {ok:o}}
function progPack(p,key){const v=verAt(p,key)||p.versions[p.versions.length-1];return {type:'program',id:p.id,name:p.name,teacher:p.teacher,student:p.student,ver:p.ver,start:p.start,end:p.end,goals:p.goals,rest:v.rest||[],tasks:v.tasks,at:key}}
function importProg(w,o,key){key=key||dkey();if(o.type!=='program'||typeof o.id!=='string'||!Array.isArray(o.tasks))return {err:'ليس برنامجاً'};
 const clean=o.tasks.filter(t=>t&&typeof t.id==='string'&&typeof t.title==='string'&&KINDS[t.kind]).map(t=>Object.assign({},t,{by:'teacher'}));
 let p=w.programs.find(x=>x.id===o.id);
 if(!p){p=newProg({id:o.id,name:String(o.name||'برنامج من الأستاذ').slice(0,80),student:o.student||w.name||'',teacher:String(o.teacher||'').slice(0,60),source:'teacher',from:key,end:o.end||''});p.start=o.start&&o.start<=key?o.start:key;p.goals=String(o.goals||'').slice(0,600);p.ver=o.ver||1;p.versions=[{from:key,tasks:clean,rest:o.rest||[],paused:false,note:'استلام البرنامج من الأستاذ',ver:p.ver}];w.programs.push(p);if(!w.active)w.active=p.id;logChange(w,p.id,'الأستاذ','أرسل البرنامج «'+p.name+'»',key);return {ok:p,isNew:true}}
 if(p.source!=='teacher')return {err:'يوجد برنامج بنفس المعرّف ليس من أستاذ'};
 if((o.ver||0)<=(p.ver||0)&&!o.force)return {err:'عندك هذه النسخة أو أحدث منها'};
 p.name=String(o.name||p.name).slice(0,80);p.end=o.end||'';p.goals=String(o.goals||'').slice(0,600);
 editVersion(p,key,v=>{v.tasks=clean.concat(v.tasks.filter(t=>t.by==='student'));v.rest=o.rest||[]},'عدّل الأستاذ البرنامج');p.ver=o.ver||p.ver;p.versions[p.versions.length-1].ver=p.ver;
 Object.keys(p.overrides||{}).forEach(id=>{if(!clean.find(t=>t.id===id))delete p.overrides[id]});
 logChange(w,p.id,'الأستاذ','عدّل البرنامج «'+p.name+'»',key);return {ok:p,isNew:false}}
const api={ST,PST,KINDS,KIND_ORDER,dkey,parseKey,addDays,dow,uid,emptyW,ensureW,validW,newProg,verAt,tasksFor,getLog,setEntry,evalTask,dayStats,kindStats,editVersion,addTask,updTask,delTask,logChange,points,level,badges,report,encode,decode,progPack,importProg,allDays,LEVELS,tgt};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WCORE=api;
})(typeof window!=='undefined'?window:globalThis);
