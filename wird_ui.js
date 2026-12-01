/* ===== ورد المحاسبة: الواجهة (تُدمج داخل التطبيق) ===== */
const WC=window.WCORE;
const escL=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WSUR=['الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس','هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه','الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم','لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر','فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق','الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة','الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج','نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس','التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد','الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات','القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر','المسد','الإخلاص','الفلق','الناس'];
const WQST=['لم أبدأ','قيد الحفظ','محفوظة','تحتاج مراجعة'];
const WPRAY=[['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
const WNAF=[['السنن الرواتب','rawatib'],['قيام الليل','qiyam'],['الوتر','tatawwu'],['صلاة الضحى','duha'],['تحية المسجد','tatawwu'],['نافلة مطلقة','tatawwu'],['صيام التطوع','siyam2'],['صيام يوم ورد في فضله حديث ثابت','siyam2'],['عمل بر تطوعي','sadaqa'],['سنة الفجر','rawatib'],['التهجد','qiyam'],['صلاة التوبة','tatawwu','عند الحاجة بعد ذنب'],['صلاة الاستخارة','tatawwu','عند الهمّ بأمر']];
const WDHK=['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','لا حول ولا قوة إلا بالله','أستغفر الله','اللهم صل وسلم على نبينا محمد ﷺ'];
const WSCI=['عقيدة','فقه','تفسير','حديث','سيرة','تزكية','لغة عربية','تجويد','علم آخر'];
const WTRN=['حفظ متن','مراجعة متن','تسميع المحفوظ','حل أسئلة','كتابة فوائد','تلخيص الدرس','مراجعة مسائل','اختبار معلومات','تطبيق ما تعلمه','كتابة بحث قصير','إعداد واجب علمي'];
const WQMODE=['قراءة','حفظ جديد','مراجعة الحفظ','تكرار','تدبر','مراجعة تفسير الآيات','مراجعة أحكام التجويد'];
const WREAS=['مرض','سفر','نسيان','انشغال','نوم','عذر آخر'];
const WDAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const WRQ=['هل حافظت على الفرائض؟','هل أديت وردك؟','هل قصرت في حق أحد؟','هل ظلمت أحداً؟','هل وقعت في خطأ تحتاج إلى التوبة منه؟','هل تعلمت شيئاً نافعاً اليوم؟','هل طبقت شيئاً مما تعلمته؟','هل أحسنت إلى والديك؟','هل حفظت لسانك؟','هل استفدت من وقتك؟','ما أفضل عمل أنجزته اليوم؟','ما الأمر الذي تحتاج إلى تحسينه غداً؟'];
const WENC=['خطوة صغيرة اليوم أفضل من لا شيء.','ما أتممته اليوم محفوظ في سجلك.','الاستمرار على القليل خير من الانقطاع.','يوم جديد وفرصة جديدة للبدء.','تنظيمك لوقتك عون لك على الخير.','لا بأس أن تخفف البرنامج إن ثقل عليك، وراجع أستاذك.','النسبة أداة تنظيم لك فقط، وليست حكماً على أحد.'];
const WBADGE={first:'أول يوم سجلته',d7:'سبعة أيام من التسجيل',d30:'ثلاثون يوماً من التسجيل',full:'يوم أُتمّت فيه كل المهام',q5:'خمس مرات أتممت فيها ورد القرآن',rk3:'ثلاث محاسبات للنفس',ilm5:'خمسة دروس أو تدريبات أتممتها',mk:'أكملت وِرداً بعد فواته'};
IC.wird=IC.wird||'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h6M9 17h3"/>';
let wDay=WC.dkey(),wF=null,wRep='week',wMsg='',wCode='',wSelStu='';
const wW=()=>WC.ensureW(S);
const wProg=()=>{const w=wW();return w.programs.find(p=>p.id===w.active)||w.programs[0]||null};
const wToday=()=>WC.dkey();
const wEditable=k=>{const t=wToday();return k<=t&&k>=WC.addDays(t,-2)};
const wCanEditTasks=p=>p&&p.source!=='teacher';
function wHijri(k){try{const d=WC.parseKey(k);return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(d)}catch(e){return ''}}
function wGreg(k){try{return new Intl.DateTimeFormat('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(WC.parseKey(k))}catch(e){return k}}
const wPct=v=>v==null?'-':AR(v)+'٪';
const wBack=(to,t)=>'<button class="back" data-go="'+to+'">‹ '+(t||'رجوع')+'</button>';
const wBar=p=>'<div class="bar"><i style="width:'+(p||0)+'%"></i></div>';
function wShareText(t){const H=window.__FIQH_REMIND;if(H&&typeof H.share==='function'){try{H.share(t);return}catch(x){}}if(navigator.share){navigator.share({text:t}).catch(()=>{});return}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>toast('تم النسخ'),()=>toast('تعذر النسخ'));return}toast('انسخ النص من الخانة')}
function wCodeBox(label){if(!wCode)return '';return '<div class="card"><b>'+esc(label||'الرمز')+'</b><p class="mut">أرسله بأي وسيلة تريدها (رسالة أو بريد). لا يمر عبر خادم ولا يُرسل من التطبيق تلقائياً.</p><textarea id="wcode" dir="ltr" readonly>'+escL(wCode)+'</textarea><div class="row"><button class="btn pri" data-w="codeshare">مشاركة</button><button class="btn" data-w="codecopy">نسخ</button><button class="btn" data-w="codeclose">إخفاء</button></div></div>'}
const wMsgBox=()=>wMsg?'<div class="card"><span class="tag gold">'+esc(wMsg)+'</span></div>':'';
/* ===== حالة وبطاقات المهام ===== */
function wTaskMeta(it){const t=it.task,k=WC.KINDS[t.kind];let h='<span class="tag'+(t.kind==='farida'?' gold':'')+'">'+k+'</span>';
 if(t.kind==='nafila')h+='<span class="tag">نافلة وليست فرضاً</span>';
 if(t.by==='student')h+='<span class="tag">أضفتها أنت</span>';
 if(t.personal)h+='<span class="tag">تعديل شخصي</span>';
 if(t.ref&&t.refCount!=null)h+='<span class="tag">العدد الوارد في المصدر: '+AR(t.refCount)+'</span>';
 if(t.target!=null&&(t.kind==='dhikr'||t.kind==='tadrib'||t.kind==='nafila'||t.kind==='quran'||t.kind==='ilm'))h+='<span class="tag">'+(t.kind==='dhikr'?'تدريب تربوي وليس عدداً شرعياً':'العدد من '+(t.by==='student'?'تحديدك':'الأستاذ'))+'</span>';
 return h}
function wTaskDetail(t){let h='';
 if(t.kind==='quran'){const a=[];if(t.sub)a.push(t.sub);if(t.surah)a.push('سورة '+t.surah);if(t.from||t.to)a.push('الآيات '+(t.from?AR(t.from):'')+(t.to?' إلى '+AR(t.to):''));if(t.page)a.push('الصفحة '+AR(t.page));if(t.rep)a.push('التكرار '+AR(t.rep)+' مرة');h+=a.join('، ')}
 if(t.kind==='ilm'){const a=[];if(t.sub)a.push(t.sub);if(t.book)a.push('كتاب «'+t.book+'»');if(t.author)a.push('للمؤلف '+t.author);if(t.sheikh)a.push('الشيخ '+t.sheikh);if(t.lno)a.push('الدرس '+AR(t.lno));if(t.ltitle)a.push(t.ltitle);if(t.minutes)a.push(AR(t.minutes)+' دقيقة');if(t.review)a.push('المراجعة: '+t.review);h+=escL(a.join('، '));
  if(t.link)h+='<div class="mut" dir="ltr" style="text-align:right">'+escL(t.link)+'</div>';
  if(t.hw)h+='<div><b>الواجب:</b> '+escL(t.hw)+'</div>';if(t.due)h+='<div><b>موعد التسليم:</b> '+escL(t.due)+'</div>';
  if(t.qs)h+='<div><b>الأسئلة:</b><br>'+escL(t.qs).replace(/\n/g,'<br>')+'</div>';return '<div class="mut">'+h+'</div>'}
 if(t.kind==='tadrib'){const a=[];if(t.sub)a.push(t.sub);if(t.minutes)a.push(AR(t.minutes)+' دقيقة');h+=a.join('، ')}
 if(t.note)h+=(h?'<br>':'')+t.note;return h?'<div class="mut">'+(t.kind==='ilm'?h:escL(h).replace(/&lt;br&gt;/g,'<br>'))+'</div>':''}
function wStateChips(p,it,key,ed){const t=it.task,id=t.id;let o=[];
 if(it.prayer){o=[['none',WC.PST.none],['done',WC.PST.done],['miss',WC.PST.miss],['review',WC.PST.review]]}
 else{o=[['none',WC.ST.none],['prog',WC.ST.prog],['done',WC.ST.done],['part',WC.ST.part],['miss',WC.ST.miss],['post',p.source==='teacher'?'مؤجلة بموافقة الأستاذ':'مؤجلة'],['na',WC.ST.na]]}
 return '<div class="chips wrap">'+o.map(x=>'<button class="chip'+(it.state===x[0]?' on':'')+'" data-w="st:'+id+':'+x[0]+'"'+(ed?'':' disabled')+'>'+x[1]+'</button>').join('')+'</div>'}
function wCard(p,it,key,ed){const t=it.task,id=t.id,e=it.entry||{};const st=it.state;
 const nm=e.snap&&e.snap.title?e.snap.title:t.title;
 let h='<div class="card'+(st==='done'?' done':'')+'" id="wc-'+id+'"><div class="srow" style="border:0;padding:0"><div><b>'+escL(nm)+'</b></div><span class="tag'+(st==='done'?' gold':'')+'">'+esc(it.prayer?(WC.PST[st]||WC.ST[st]):(st==='post'&&p.source==='teacher'?'مؤجلة بموافقة الأستاذ':WC.ST[st]))+'</span></div>'+wTaskMeta(it)+wTaskDetail(t);
 if(it.target==null&&t.kind!=='farida'&&t.kind!=='ilm'&&p.source==='teacher')h+='<div class="mut">العدد: يحدده الأستاذ</div>';if(t.occ)h+='<div class="mut">تظهر عند المناسبة: '+escL(t.occ)+'. لا تدخل في النسبة إلا إذا سجلتها.</div>';if(t.est)h+='<div class="mut">تقدير تدريبي قابل للتعديل، وليس عدداً شرعياً</div>';
 if(it.target!=null){h+='<div class="mut">العدد المطلوب: '+(t.by==='student'||p.source!=='teacher'?'حسب تحديدك':'حسب تحديد الأستاذ')+' '+AR(it.target)+(t.unit?' '+esc(t.unit):'')+'<br>العدد المنجز: '+AR(it.done)+'<br>المتبقي: '+AR(it.remain)+'</div>'+wBar(Math.round(Math.min(1,(it.done||0)/it.target)*100));
  if(t.ovr&&t.base!=null)h+='<div class="mut">العدد الأصلي من الأستاذ: '+AR(t.base)+'. '+(t.personal?'هذا تعديل شخصي منك ولم يوافق عليه الأستاذ بعد.':'وافق الأستاذ على التعديل.')+'</div>'}
 if(ed){
  if(it.target!=null)h+='<div class="row"><button class="btn" data-w="inc:'+id+':-1" aria-label="إنقاص">−</button><button class="btn pri" data-w="inc:'+id+':1">+١</button>'+(it.target>=20?'<button class="btn" data-w="inc:'+id+':10">+١٠</button>':'')+'<button class="btn" data-w="inc:'+id+':'+(it.remain||0)+'">أتممت الباقي</button></div>';
  else if(!it.prayer)h+='<div class="row"><button class="btn pri" data-w="st:'+id+':done">'+(st==='done'?'تراجع عن الإتمام':'أتممت')+'</button></div>';
  else h+='<div class="row"><button class="btn pri" data-w="st:'+id+':done">'+WC.PST.done+'</button></div>';
  h+='<details><summary>الحالة والسبب والخيارات</summary>'+wStateChips(p,it,key,ed);
  if(st==='miss'||st==='part'||e.reason)h+='<div class="mut">السبب:</div><div class="chips wrap">'+WREAS.map(r=>'<button class="chip'+(e.reason===r?' on':'')+'" data-w="rs:'+id+':'+r+'">'+r+'</button>').join('')+'</div>';
  if(it.prayer&&st==='review')h+='<p class="mut">لم يحكم التطبيق في المسألة. راجع قسم «العبادات» أو «مواقف سريعة»، أو اسأل أستاذك أو عالماً ثقة.</p><div class="row"><button class="btn" data-go="worship">العبادات</button><button class="btn" data-go="sit">مواقف سريعة</button></div>';
  if(p.source==='teacher'){h+='<div class="row"><button class="btn" data-w="req:lighten:'+id+'">طلب تخفيف</button><button class="btn" data-w="req:modify:'+id+'">طلب تعديل</button><button class="btn" data-w="req:postpone:'+id+'">طلب تأجيل</button><button class="btn" data-w="req:question:'+id+'">استفسار للأستاذ</button></div>';
   if(it.target!=null)h+='<div class="row"><input type="number" inputmode="numeric" min="0" max="99999" id="wov-'+id+'" placeholder="عدد شخصي" style="max-width:130px"><button class="btn" data-w="ovr:'+id+'">اعتماد عدد شخصي</button></div>'}
  if(wCanEditTasks(p)||t.by==='student')h+='<div class="row"><button class="btn" data-go="wird/task/'+id+'">تعديل</button><button class="btn" data-w="deltask:'+id+'">حذف</button></div>';
  h+='<textarea id="wn-'+id+'" placeholder="ملاحظة شخصية على هذه المهمة" style="min-height:60px">'+escL(e.note||'')+'</textarea><button class="btn" data-w="note:'+id+'">حفظ الملاحظة</button>';
  if(key<wToday()&&(st==='none'||st==='miss'||st==='prog'||st==='part')&&!it.prayer)h+='<div class="card"><b>تعويض</b><p class="mut">لا يُضاعف الورد تلقائياً ولا يُفرض تعويض شرعي. اختر ما يناسبك:</p><div class="row"><button class="btn pri" data-w="makeup:'+id+'">إكمال الآن</button><button class="btn" data-w="st:'+id+':miss">تسجيل عدم الإتمام</button><button class="btn" data-w="req:modify:'+id+'">طلب تعديل البرنامج</button><button class="btn" data-w="req:question:'+id+'">مراجعة الأستاذ</button></div></div>';
  h+='</details>'}
 return h+'</div>'}
function wDayHtml(p,key,kinds,ed){const w=wW(),stt=WC.dayStats(w,p,key);let items=stt.items;if(kinds)items=items.filter(i=>kinds.indexOf(i.task.kind)>=0);
 let h='';if(!items.length)return '<div class="card mut">لا مهام في هذا القسم لهذا اليوم.</div>';
 WC.KIND_ORDER.forEach(k=>{const L=items.filter(i=>i.task.kind===k);if(!L.length)return;h+='<h3>'+WC.KINDS[k]+' <span class="tag">'+AR(L.length)+'</span></h3>'+L.map(i=>wCard(p,i,key,ed)).join('')});return h}
function wHead(p,key,stt){const full=stt.full,tot=stt.total;
 return '<div class="card"><div class="mut">'+esc(wGreg(key))+'<br>'+esc(wHijri(key))+' (تقويم أم القرى)</div><div class="srow" style="border:0"><div><b>'+escL(p.name)+'</b>'+(p.teacher?'<div class="mut">الأستاذ: '+escL(p.teacher)+'</div>':'')+'</div></div><div style="font-size:2rem;font-weight:700">'+wPct(stt.pct)+'</div>'+wBar(stt.pct||0)+'<div class="mut">مكتملة كلياً '+AR(full)+' من '+AR(tot)+'، المتبقي '+AR(stt.left)+(stt.part?'، جزئية '+AR(stt.part):'')+(stt.excluded?'، غير محسوبة اليوم '+AR(stt.excluded):'')+'</div><p class="mut">النسبة تقيس تنظيمك لما سجلته أنت فقط. لا تدل على قبول العبادة ولا على تقوى أحد، والمهمة الجزئية تُحسب بنسبتها لا كاملة.</p></div>'}
function wDayNav(key){const t=wToday();return '<div class="row"><button class="btn" data-w="day:'+WC.addDays(key,-1)+'">‹ اليوم السابق</button>'+(key!==t?'<button class="btn" data-w="day:'+t+'">اليوم</button>':'')+(key<t?'<button class="btn" data-w="day:'+WC.addDays(key,1)+'">اليوم التالي ›</button>':'')+'</div>'+(wEditable(key)?'':'<p class="mut">'+(key>t?'هذا اليوم لم يأتِ بعد.':'هذا يوم قديم للاطلاع فقط. يمكن تسجيل اليوم واليومين السابقين.')+'</p>')}
function wNeedProg(){return '<div class="card"><h3>لا يوجد برنامج بعد</h3><p class="mut">لا يضع التطبيق وِرداً من عنده. ابدأ بنفسك أو استلم برنامجاً من أستاذك.</p><div class="row"><button class="btn pri" data-w="newprog">برنامج ذاتي جديد</button><button class="btn" data-go="wird/receive">استلام برنامج من الأستاذ</button></div></div>'}
/* ===== الشاشات ===== */
function wSeed(){const w=wW();if(w.programs.length||w.seeded)return;const np=WC.newProg({name:'برنامجي',source:'self'});const k=wToday(),add=(t,n)=>WC.addTask(np,k,Object.assign(t,{by:'self'}),n||'برنامج مبدئي');
 WPRAY.forEach(x=>add({kind:'farida',title:'صلاة '+x[1],prayer:x[0]}));
 WNAF.forEach(x=>add({kind:'nafila',title:x[0],lesson:x[1]}));
 ['sabah','masaa','nawm','istiqaz'].forEach(id=>{const sc=(window.ADHKAR_SECTIONS||[]).find(z=>z.id===id);if(sc)add({kind:'dhikr',title:sc.title,note:'الأذكار بمصادرها في مكتبة الأذكار. العدد التدريبي يحدده الأستاذ.'})});
 add({kind:'dhikr',title:'ذكر حر'});
 ['قراءة','حفظ جديد','مراجعة الحفظ'].forEach(m=>add({kind:'quran',sub:m,title:m}));
 add({kind:'ilm',title:'درس طلب العلم'});add({kind:'tadrib',title:'تدريب علمي'});
 w.programs.push(np);w.active=np.id;w.seeded=1;WC.logChange(w,np.id,'أنت','برنامج مبدئي بكل أنواع الورد بلا أعداد');save()}
function vWirdHome(){wDay=wToday();const w=wW(),p=wProg();let h='<h2 style="margin-top:0">ورد المحاسبة اليومية (عباداتي)</h2>';h+=wMsgBox();
 if(!p)return h+'<p class="mut">نظام متابعة يومي للفرائض والنوافل والأذكار والقرآن وطلب العلم ومحاسبة النفس، ويحدد برنامجه الأستاذ أو أنت.</p>'+wNeedProg()+wNav();
 const key=wToday(),stt=WC.dayStats(w,p,key);h+=wHead(p,key,stt);
 const pend=stt.items.filter(i=>i.frac!=null&&i.state!=='done').slice(0,5);
 if(w.programs.length>1)h+='<div class="chips">'+w.programs.map(x=>'<button class="chip'+(x.id===p.id?' on':'')+'" data-w="act:'+x.id+'">'+escL(x.name)+'</button>').join('')+'</div>';
 const y=WC.addDays(key,-1),ys=WC.dayStats(w,p,y),yl=ys.items.filter(i=>i.frac!=null&&i.state!=='done'&&ys.recorded>=0);
 h+='<h3>أهم ما بقي اليوم</h3>'+(pend.length?pend.map(i=>wCard(p,i,key,true)).join(''):(stt.total?'<div class="card">لا شيء متبقٍ في ما سجلته اليوم. '+esc(WENC[new Date().getDate()%WENC.length])+'</div>':'<div class="card mut">لا مهام لهذا اليوم في برنامجك.</div>'));
 if(stt.items.filter(i=>i.frac!=null&&i.state!=='done').length>5)h+='<button class="btn" style="width:100%" data-go="wird/day">عرض كل مهام اليوم</button>';
 if(yl.length)h+='<div class="card"><b>من أمس: '+AR(yl.length)+' غير مكتملة</b><p class="mut">لا تضاف إلى اليوم تلقائياً ولا يتضاعف ورد اليوم بسببها.</p><button class="btn" data-w="day:'+y+'" data-go="wird/day">مراجعتها وخيارات التعويض</button></div>';
 return h+wNav()}
let wOpen='';
const WSECV={day:['day',null,vWirdDay],farida:['cat','farida',vWirdCat],nafila:['cat','nafila',vWirdCat],dhikr:['cat','dhikr',vWirdCat],counter:['counter',null,vWirdCounter],quran:['cat','quran',vWirdCat],ilm:['cat','ilm',vWirdCat],tadrib:['cat','tadrib',vWirdCat],reckon:['reckon',null,vWirdReckon],reports:['reports',null,vWirdReports],atr:['atr',null,vWirdAtr],prog:['prog',null,vWirdProg],teacher:['teacher',null,vWirdTeacher],set:['set',null,vWirdSet],log:['log',null,vWirdLog]};
function wSecBody(k){const d=WSECV[k];if(!d)return '';const sa=R.a,sb=R.b;let h='';try{R.a=d[0];R.b=d[1];h=d[2]()}catch(e){h='<div class="card mut">تعذر عرض هذا القسم</div>'}R.a=sa;R.b=sb;
 return h.replace(/<div class="wbar">.*?<\/div>/,'').replace(/<button class="back"[^>]*>.*?<\/button>/,'').replace(/<h2[^>]*>.*?<\/h2>/,'')}
function wNav(){const items=[['day','محاسبة اليوم'],['farida','الفرائض'],['nafila','النوافل'],['dhikr','الأذكار'],['counter','عداد الذكر'],['quran','ورد القرآن'],['ilm','طلب العلم'],['tadrib','التدريب العلمي'],['reckon','محاسبة النفس'],['atr','تقرير عباداتي'],['reports','التقارير'],['prog','البرنامج التربوي'],['teacher','الأستاذ'],['set','إعدادات الورد'],['log','سجل الإنجازات']];
 return '<h3>الأقسام</h3>'+items.map(x=>{const o=wOpen===x[0];return '<div class="card wacc"><button class="wacc-h" data-w="acc:'+x[0]+'" aria-expanded="'+o+'"><b>'+x[1]+'</b><span>'+(o?'▴':'▾')+'</span></button>'+(o?'<div class="wacc-b">'+wSecBody(x[0])+'</div>':'')+'</div>'}).join('')}
const _wgo=go;go=function(h){const m=/^wird\/(?:cat\/)?(day|farida|nafila|dhikr|counter|quran|ilm|tadrib|reckon|reports|prog|teacher|set|log)$/.exec(h);if(m&&!R.a&&wOpen){wOpen=m[1];return _wgo('wird')}return _wgo(h)};
/* ===== لوحة اليوم: صفوف قابلة للطي وجدول الفرائض ===== */
let wDOpen={},wPrOpen='';
const WQ={farida:["هل صليت الفرائض؟","🕌"],nafila:["هل صليت النوافل؟","🌙"],quran:["هل قرأت القرآن؟","📖"],dhikr:["هل أتممت الأذكار؟","📿"],ilm:["هل حضرت مجلس علم؟","📚"],tadrib:["هل أتممت التدريب؟","🎯"],akhlaq:["هل راجعت أخلاقك وسلوكك؟","🤲"],tawba:["هل استغفرت وتبت؟","🌿"]};
const WNEXT={none:'done',done:'miss',miss:'review',review:'none'};
const WPCOL=[['mosque','في المسجد'],['jam','جماعة'],['time','على وقتها'],['qada','قضاء']];
const WSILA=[['rh:visit','زيارة'],['rh:call','اتصال أو رسالة'],['rh:help','مساعدة']];
const WMAJ=[['mj:live','حضور درس'],['mj:online','متابعة درس عن بعد']];
let wCalOpen=false;
function wPrayTable(p,L,key,ed){let h='<div class="wtbl-wrap"><table class="wtbl"><thead><tr><th style="text-align:right">الصلاة</th>'+WPCOL.map(c=>'<th>'+c[1]+'</th>').join('')+'</tr></thead><tbody>';
 L.forEach(i=>{const t=i.task,e=i.entry||{},o=e.opt||{};h+='<tr><td style="text-align:right"><b>'+escL((e.snap&&e.snap.title)||t.title).replace('صلاة ','')+'</b><br><button class="wst'+(i.state==='done'?' on':'')+'" data-w="st:'+t.id+':'+(WNEXT[i.state]||'done')+'"'+(ed?'':' disabled')+' aria-label="تغيير الحالة">'+esc(WC.PST[i.state]||'')+'</button> <button class="wst" data-w="pe:'+t.id+'" aria-label="خيارات">⋯</button></td>'+WPCOL.map(c=>'<td><button class="wchk'+(o[c[0]]?' on':'')+'" data-w="po:'+t.id+':'+c[0]+'" role="checkbox" aria-checked="'+!!o[c[0]]+'" aria-label="'+c[1]+'"'+(ed?'':' disabled')+'>'+(o[c[0]]?'✓':'')+'</button></td>').join('')+'</tr>'});
 h+='</tbody></table></div><p class="mut" style="margin:6px 0">الخانات للتسجيل الشخصي فقط، وليست أحكاماً ولا تدل على قبول الصلاة. الحالة تحت اسم الصلاة: لم أصلِّ بعد، صليت، فاتتني، أحتاج مراجعة حكم.</p>';
 const o=L.find(i=>i.task.id===wPrOpen);if(o){const op=(o.entry&&o.entry.opt)||{};h+='<div class="srow"><div>السنن المتعلقة بهذه الصلاة (تسجيل شخصي)</div><button class="wchk'+(op.sunan?' on':'')+'" data-w="po:'+o.task.id+':sunan" role="checkbox" aria-checked="'+!!op.sunan+'"'+(ed?'':' disabled')+'>'+(op.sunan?'✓':'')+'</button></div>'+wCard(p,o,key,ed)}return h}
function wYN(id,ico,title,key,ed){const D=wX().dd[key]||{},on=!!D[id];return '<div class="card wrow wyn"><div class="wrow-h" style="cursor:default"><span class="wico">'+ico+'</span><b>'+title+'</b><button class="wchk'+(on?' on':'')+'" data-w="dd:'+id+'" role="checkbox" aria-checked="'+on+'" aria-label="'+title+'"'+(ed?'':' disabled')+'>'+(on?'✓':'')+'</button></div></div>'}
function wSubRow(id,ico,title,subs,key,ed,extra){const D=wX().dd[key]||{},op=!!wDOpen[id];const n=subs.filter(x=>D[x[0]]).length;return '<div class="card wrow"><button class="wrow-h" data-w="xo:'+id+'" aria-expanded="'+op+'"><span class="wico">'+ico+'</span><b>'+title+'</b>'+(n?'<span class="tag gold">'+AR(n)+'</span>':'')+'<span>'+(op?'▴':'▾')+'</span></button>'+(op?'<div class="wrow-b">'+subs.map(x=>'<div class="srow"><div>'+x[1]+'</div><button class="wchk'+(D[x[0]]?' on':'')+'" data-w="dd:'+x[0]+'" role="checkbox" aria-checked="'+!!D[x[0]]+'" aria-label="'+x[1]+'"'+(ed?'':' disabled')+'>'+(D[x[0]]?'✓':'')+'</button></div>').join('')+(extra||'')+'</div>':'')+'</div>'}
function wKindRow(p,stt,k,key,ed,first){const L=stt.items.filter(i=>i.task.kind===k);if(!L.length)return '';const q=WQ[k]||[WC.KINDS[k],'•'],dn=L.filter(i=>i.state==='done').length,op=wDOpen[k]!==undefined?!!wDOpen[k]:k===first;
 let h='<div class="card wrow"><button class="wrow-h" data-w="dk:'+k+'" aria-expanded="'+op+'"><span class="wico">'+q[1]+'</span><b>'+q[0]+'</b><span class="tag'+(dn===L.length?' gold':'')+'">'+AR(dn)+'/'+AR(L.length)+'</span><span>'+(op?'▴':'▾')+'</span></button>';
 if(op){h+='<div class="wrow-b">';const pr=L.filter(i=>i.prayer);if(k==='farida'&&pr.length)h+=wPrayTable(p,pr,key,ed);L.filter(i=>!(k==='farida'&&i.prayer)).forEach(i=>{h+=wCard(p,i,key,ed)});h+='</div>'}return h+'</div>'}
function wDayBoard(p,key,ed){const w=wW(),stt=WC.dayStats(w,p,key);let h='';const has=k=>stt.items.some(i=>i.task.kind===k),first=['farida','nafila','quran','dhikr'].find(has)||WC.KIND_ORDER.find(has);
 const tpl=!!wDOpen['x:tpl'];h+='<div class="card wrow"><button class="wrow-h" data-w="xo:x:tpl" aria-expanded="'+tpl+'"><span class="wico">▦</span><b>قوالب تسجيل العبادات</b><span>'+(tpl?'▴':'▾')+'</span></button>'+(tpl?'<div class="wrow-b"><p class="mut">اختر ما تريد متابعته أو عدّل برنامجك. التغيير يسري من اليوم ولا يمس الأيام السابقة.</p><div class="row"><button class="btn pri" data-go="wird/prog">برنامجي وتعديل الورد</button><button class="btn" data-w="newprog">برنامج جديد</button></div></div>':'')+'</div>';
 if(!stt.items.length)h+='<div class="card mut">لا مهام في برنامجك لهذا اليوم.</div>';
 ['farida','nafila','quran','dhikr'].forEach(k=>h+=wKindRow(p,stt,k,key,ed,first));
 h+=wYN('yn:sawm','🍽','هل صمت؟',key,ed)+wYN('yn:sadaqa','🤲','هل تصدقت؟',key,ed)+wSubRow('x:silah','👪','هل قمت بصلة الرحم؟',WSILA,key,ed)+wSubRow('x:majlis','🎓','هل حضرت مجلس علم؟',WMAJ,key,ed,wKindRow(p,stt,'ilm',key,ed,first).replace(/^<div class="card wrow">/,'<div class="wrow">'));
 ['tadrib','akhlaq','tawba'].forEach(k=>h+=wKindRow(p,stt,k,key,ed,first));
 return h+wExtraRows(key,ed)}
function wDHead(p,key,stt){const t=wToday(),w=wW(),ini=esc((w.name||'ي').trim().charAt(0)||'ي'),dn=new Date(WC.parseKey(key)).toLocaleDateString('ar',{weekday:'long'});
 return '<div class="card wdh"><div class="wdh-g"><div class="wdh-l"><button class="wic" data-w="calt" aria-label="التقويم الشهري" aria-expanded="'+wCalOpen+'">📅</button><button class="wic" data-w="day:'+WC.addDays(key,-1)+'" aria-label="اليوم السابق">‹</button></div><div class="wdh-c"><div class="wdh-t"><span>✦</span> عباداتي <span>✦</span></div><b>'+(key===t?'اليوم . ':'')+esc(dn)+'</b><div>'+esc(wGreg(key))+'</div><div class="wdh-h">'+esc(wHijri(key))+'</div></div><div class="wdh-r"><span class="wav">'+ini+'</span><button class="wic" data-w="day:'+WC.addDays(key,1)+'" aria-label="اليوم التالي"'+(key<t?'':' disabled')+'>›</button></div></div>'
 +(key!==t?'<div class="row"><button class="btn" data-w="day:'+t+'">العودة إلى اليوم</button></div>':'')+'<a class="btn pri wrep" data-go="wird/atr" role="button">تقرير عباداتي</a><div class="mut" style="margin-top:8px"><b>'+wPct(stt.pct)+'</b> | مكتملة كلياً '+AR(stt.full)+' من '+AR(stt.total)+'، المتبقي '+AR(stt.left)+(stt.part?'، جزئية '+AR(stt.part):'')+'</div>'+wBar(stt.pct||0)+'<div class="mut" style="font-size:.78rem">النسبة تقيس تنظيمك لما سجلته أنت فقط، لا قبول العبادة ولا التقوى. الجزئي لا يُحسب كاملاً.</div></div>'+(wEditable(key)?'':'<p class="mut">'+(key>t?'هذا اليوم لم يأتِ بعد.':'هذا يوم قديم للاطلاع فقط. يمكن تسجيل اليوم واليومين السابقين.')+'</p>')}
function vWirdDay(){const w=wW(),p=wProg();if(!p)return wBack('wird')+wNeedProg();const key=wDay,stt=WC.dayStats(w,p,key);
 return '<div class="wbar"><button class="wic" data-go="home" aria-label="رجوع">›</button><b>ورد المحاسبة</b><button class="wic" data-go="settings" aria-label="الإعدادات">⚙</button></div>'+wMsgBox()+wDHead(p,key,stt)+(wCalOpen?wEncourage(stt,p,key)+wMonthCal(p,key):'')+wDayBoard(p,key,wEditable(key))}
const WCATS={farida:['الفرائض',['farida']],nafila:['النوافل',['nafila']],dhikr:['الأذكار',['dhikr']],quran:['ورد القرآن',['quran']],ilm:['طلب العلم',['ilm']],tadrib:['التدريب العلمي',['tadrib']]};
function vWirdCat(){const k=R.b||'farida',c=WCATS[k];if(!c)return vWirdHome();const w=wW(),p=wProg();let h=wBack('wird')+'<h2 style="margin-top:0">'+c[0]+'</h2>'+wMsgBox();if(!p)return h+wNeedProg();
 const key=wDay,ed=wEditable(key);h+=wDayNav(key);
 if(k==='farida')h+='<p class="mut">متابعة تسجيلية. لا يحكم التطبيق بصحة الصلاة أو قبولها، وتسجيلك الظاهري ليس دليلاً على القبول.</p>';
 if(k==='nafila')h+='<p class="mut">النوافل غير واجبة، ولا يلزم أحداً منها إلا ما اختاره. تفاصيل أحكامها واختلاف الفقهاء فيها في دروس العبادات.</p><div class="chips wrap"><button class="chip" data-go="lesson/rawatib">السنن الرواتب</button><button class="chip" data-go="lesson/tatawwu">صلاة التطوع</button><button class="chip" data-go="lesson/qiyam">قيام الليل</button><button class="chip" data-go="lesson/duha">الضحى</button><button class="chip" data-go="lesson/siyam2">صيام التطوع</button></div>';
 if(k==='dhikr')h+='<div class="row"><button class="btn" data-go="adhkar">مكتبة الأذكار والأدعية</button><button class="btn" data-go="wird/counter">عداد الذكر</button></div><p class="mut">العدد الوارد في المصدر يظهر منفصلاً عن العدد التدريبي الذي يحدده الأستاذ.</p>';
 h+=wDayHtml(p,key,c[1],ed);
 if(k==='quran')h+=wQuranMap(w);
 if(k==='ilm')h+=wIlmList(w,p);
 if(wCanEditTasks(p)||true)h+='<div class="row"><button class="btn pri" data-go="wird/task/new-'+k+'">إضافة '+(p.source==='teacher'?'مهمة شخصية':'ورد')+' إلى هذا القسم</button></div>';
 return h}
function wQuranMap(w){const m=w.qmap;const cnt=[0,0,0,0];WSUR.forEach((s,i)=>cnt[m[i]||0]++);
 return '<h3>خريطة الحفظ</h3><div class="card"><p class="mut">اضغط على السورة لتغيير حالتها: لم أبدأ، قيد الحفظ، محفوظة، تحتاج مراجعة. هذه خريطتك الشخصية وتسجيلك أنت.</p><div class="mut">محفوظة '+AR(cnt[2])+' | قيد الحفظ '+AR(cnt[1])+' | تحتاج مراجعة '+AR(cnt[3])+' | لم أبدأ '+AR(cnt[0])+'</div><div class="chips wrap">'+WSUR.map((s,i)=>{const v=m[i]||0;return '<button class="chip'+(v===2?' on':'')+'" style="'+(v===1?'border-color:var(--acc)':v===3?'border-color:#B5651D;border-style:dashed':'')+'" data-w="qm:'+i+'" aria-label="'+s+': '+WQST[v]+'">'+s+(v===3?' ↻':v===1?' …':'')+'</button>'}).join('')+'</div></div>'}
function wIlmList(w,p){const key=wToday();const ts=WC.tasksFor(p,key).filter(t=>t.kind==='ilm');return ts.length?'':'<p class="mut">أضف درساً علمياً أو عدة دروس في اليوم الواحد من زر الإضافة.</p>'}
function vWirdCounter(){const w=wW(),p=wProg();let h=wBack('wird')+'<h2 style="margin-top:0">عداد الذكر</h2>'+wMsgBox();const key=wToday();
 const dh=p?WC.dayStats(w,p,key).items.filter(i=>i.task.kind==='dhikr'):[];
 if(dh.length){h+='<h3>أذكار ورد اليوم</h3>'+dh.map(i=>{const t=i.task;return '<div class="card"><b>'+escL(t.title)+'</b>'+(t.ref&&t.refCount!=null?'<div class="mut">العدد الوارد في المصدر: '+AR(t.refCount)+'</div>':'')+'<div style="font-size:2.2rem;font-weight:700;text-align:center">'+AR(i.done)+(i.target!=null?' <span class="mut" style="font-size:1rem">من '+AR(i.target)+' (تدريب تربوي)</span>':'')+'</div>'+(i.target!=null?wBar(Math.round(Math.min(1,i.done/i.target)*100))+'<div class="mut">المتبقي: '+AR(i.remain)+'</div>':'<div class="mut">بلا عدد محدد</div>')+'<div class="row"><button class="btn pri" style="flex:1;min-height:64px;font-size:1.3rem" data-w="inc:'+t.id+':1">+١</button><button class="btn" data-w="inc:'+t.id+':-1">−</button></div></div>'}).join('')}
 w.cnt=w.cnt||{};h+='<h3>ذكر حر</h3><p class="mut">عداد مستقل لا يرتبط بالبرنامج. يمكن إيقافه واستكماله لاحقاً، ويحفظ ما وصلت إليه.</p>'+WDHK.map((x,i)=>{const c=w.cnt[i]||{n:0,t:null};return '<div class="card"><b>'+escL(x)+'</b><div style="font-size:2rem;font-weight:700;text-align:center">'+AR(c.n)+(c.t?' <span class="mut" style="font-size:1rem">من '+AR(c.t)+'</span>':'')+'</div>'+(c.t?'<div class="mut">المتبقي: '+AR(Math.max(0,c.t-c.n))+'</div>':'')+'<div class="row"><button class="btn pri" style="flex:1;min-height:56px" data-w="fc:'+i+':1">+١</button><button class="btn" data-w="fc:'+i+':reset">'+(c.arm?'اضغط للتأكيد':'إعادة العداد')+'</button></div><div class="row"><input type="number" inputmode="numeric" min="1" max="99999" id="wft-'+i+'" placeholder="عدد مستهدف (اختياري)" style="max-width:170px"><button class="btn" data-w="fc:'+i+':tgt">تحديد</button>'+(c.t?'<button class="btn" data-w="fc:'+i+':free">بلا عدد</button>':'')+'</div></div>'}).join('');return h}
/* ===== محاسبة النفس ===== */
function wRQ(w){if(!Array.isArray(w.qcfg.rq))w.qcfg.rq=WRQ.map((q,i)=>({id:'q'+i,q,on:true}));return w.qcfg.rq}
function vWirdReckon(){const w=wW(),key=wDay===wToday()||!wEditable(wDay)?wToday():wDay;const r=w.reckon[key]||{a:{},n:{},shared:false};const rq=wRQ(w);
 let h=wBack('wird')+'<h2 style="margin-top:0">محاسبة النفس</h2>'+wMsgBox()+'<div class="card"><div class="mut">'+esc(wGreg(key))+'</div><p>محاسبة هادئة في آخر اليوم، غايتها التوبة والإصلاح والتقدم، لا الحكم على نفسك ولا إشعارك بالفشل. الأسئلة كلها اختيارية.</p></div>';
 h+=rq.filter(x=>x.on).map(x=>'<div class="card"><b>'+escL(x.q)+'</b><div class="chips wrap">'+[['y','نعم'],['p','جزئياً'],['n','لا'],['s','أتجاوز السؤال']].map(o=>'<button class="chip'+(r.a[x.id]===o[0]?' on':'')+'" data-w="ra:'+x.id+':'+o[0]+'">'+o[1]+'</button>').join('')+'</div>'+((x.id==='q4'&&(r.a.q4==='y'||r.a.q4==='p'))?'<p class="mut">باب التوبة والاستغفار مفتوح. يمكنك إضافة مهمة «توبة واستغفار» أو «أخلاق» إلى برنامجك.</p>':'')+'</div>').join('');
 const NF=[['done','ما أنجزته اليوم'],['learned','ما تعلمته'],['mistake','ما أخطأت فيه'],['fix','ما أريد إصلاحه'],['tomorrow','ما أريد التركيز عليه غداً']];
 h+='<h3>ملاحظاتي (خاصة بي)</h3>'+NF.map(f=>'<div class="card"><b>'+f[1]+'</b><textarea id="wr-'+f[0]+'" style="min-height:70px">'+escL(r.n[f[0]]||'')+'</textarea></div>').join('')+'<button class="btn pri" data-w="rsave">حفظ ملاحظاتي</button>'+'<div class="srow"><div><b>السماح بإظهار هذه الملاحظات في تقريري عند مشاركته مع الأستاذ</b><div class="mut">الأصل أنها خاصة بك ولا يراها الأستاذ إلا إذا فعّلت هذا.</div></div><button class="tgl'+(r.shared?' on':'')+'" role="switch" aria-checked="'+!!r.shared+'" aria-label="مشاركة ملاحظات محاسبة النفس" data-w="rshare"><i></i></button></div>'
 +'<details class="card"><summary>تعديل الأسئلة</summary><p class="mut">أوقف أي سؤال أو أضف سؤالك.</p>'+rq.map(x=>'<div class="srow"><div>'+escL(x.q)+'</div><button class="tgl'+(x.on?' on':'')+'" role="switch" aria-checked="'+x.on+'" aria-label="'+escL(x.q)+'" data-w="rqt:'+x.id+'"><i></i></button></div>').join('')+'<div class="row"><input type="text" id="wrqn" placeholder="سؤال جديد" style="flex:1"><button class="btn" data-w="rqadd">إضافة</button></div></details>';
 return h}
/* ===== التقارير ===== */
function wRange(m){const t=wToday();return m==='day'?[t,t]:m==='week'?[WC.addDays(t,-6),t]:[WC.addDays(t,-29),t]}
function vWirdReports(){const w=wW(),p=wProg();let h=wBack('wird')+'<h2 style="margin-top:0">التقارير</h2>'+wMsgBox();if(!p)return h+wNeedProg();
 h+='<div class="chips">'+[['day','يومي'],['week','أسبوعي'],['month','شهري']].map(x=>'<button class="chip'+(wRep===x[0]?' on':'')+'" data-w="rep:'+x[0]+'">'+x[1]+'</button>').join('')+'</div>';
 const rg=wRange(wRep),R2=WC.report(w,p,rg[0],rg[1]);
 h+='<div class="card"><b>'+(wRep==='day'?'التقرير اليومي':wRep==='week'?'التقرير الأسبوعي (آخر ٧ أيام)':'التقرير الشهري (آخر ٣٠ يوماً)')+'</b><div style="font-size:2rem;font-weight:700">'+wPct(R2.avg)+'</div>'+wBar(R2.avg||0)+'<div class="mut">'+(wRep==='day'?'نسبة إتمام البرنامج اليوم':'متوسط الالتزام على '+AR(R2.nDays)+' يوماً فيها مهام')+'. المهمة الجزئية تُحسب بنسبتها.</div></div>';
 if(wRep==='day'){const st=R2.days[0];if(st)h+=wRepItems(st);else h+='<div class="card mut">لا مهام اليوم.</div>';const rr=w.reckon[wToday()];if(rr&&rr.n&&Object.keys(rr.n).some(k=>rr.n[k]))h+='<div class="card"><b>ملاحظاتي (تظهر لك فقط)</b>'+Object.keys(rr.n).filter(k=>rr.n[k]).map(k=>'<p>'+escL(rr.n[k])+'</p>').join('')+'</div>'}
 else{
  h+='<div class="card"><b>الالتزام حسب النوع</b>'+(R2.kinds.length?R2.kinds.map(x=>'<div class="srow"><div>'+WC.KINDS[x.k]+'<div class="mut">مكتملة كلياً '+AR(x.full)+' من '+AR(x.n)+'</div></div><span class="tag">'+wPct(x.pct)+'</span></div>').join(''):'<p class="mut">لا بيانات بعد.</p>')+'</div>';
  h+='<div class="card">'+(R2.best?'<div>الأكثر انتظاماً: <b>'+WC.KINDS[R2.best.k]+'</b></div>':'')+(R2.weak&&R2.weak.k!==(R2.best&&R2.best.k)?'<div>يحتاج إلى عناية: <b>'+WC.KINDS[R2.weak.k]+'</b></div>':'')+'<div class="mut">القرآن: '+AR(R2.qn)+' مرة سجلت فيها الورد (كلياً أو جزئياً). الدراسة: '+AR(R2.ilmN)+' درساً'+(R2.ilmMin?' و'+AR(R2.ilmMin)+' دقيقة':'')+'، التدريب: '+AR(R2.trN)+'، الأذكار: '+AR(R2.adhN)+'.</div></div>';
  if(R2.repeated.length)h+='<div class="card"><b>مهام تكرر عدم إتمامها</b>'+R2.repeated.slice(0,6).map(x=>'<div class="srow"><div>'+escL(x[0])+'</div><span class="tag">'+AR(x[1])+' مرات</span></div>').join('')+'</div>';
  h+='<div class="card"><b>اقتراحات تنظيمية غير ملزمة</b><ul>'+wSuggest(R2)+'</ul></div>';
  if(wRep==='month'){const pr=WC.report(w,p,WC.addDays(rg[0],-30),WC.addDays(rg[0],-1));h+='<div class="card"><b>مقارنتك بنفسك</b><div>هذا الشهر: '+wPct(R2.avg)+' | الشهر قبله: '+wPct(pr.avg)+'</div><div class="mut">'+(pr.avg==null||R2.avg==null?'لا بيانات كافية للمقارنة.':R2.avg>pr.avg?'تقدم عن الفترة السابقة.':R2.avg<pr.avg?'أقل من الفترة السابقة، وقد يناسبك تخفيف البرنامج أو مراجعته مع الأستاذ.':'مستقر.')+'</div></div>';
   const goals=(p.goals||'').trim();h+='<div class="card"><b>أهداف البرنامج</b><p class="mut">'+(goals?escL(goals):'لم تُحدد أهداف مكتوبة.')+'</p></div>'}}
 h+='<div class="card"><b>مشاركة التقرير مع الأستاذ</b><p class="mut">لا يُرسل شيء تلقائياً. يُنشأ رمز تشاركه أنت بنفسك. لا يتضمن ملاحظات محاسبة النفس إلا لأيام فعّلت مشاركتها.</p><button class="btn pri" data-w="repshare">إنشاء رمز التقرير</button></div>'+wCodeBox('رمز التقرير');return h}
function wRepItems(st){return '<div class="card"><b>تفصيل اليوم</b>'+st.items.map(i=>'<div class="srow"><div>'+escL(i.entry&&i.entry.snap?i.entry.snap.title:i.task.title)+(i.target!=null?'<div class="mut">'+AR(i.done)+' من '+AR(i.target)+'</div>':'')+'</div><span class="tag">'+esc(i.prayer?(WC.PST[i.state]||WC.ST[i.state]):WC.ST[i.state])+'</span></div>').join('')+'</div>'}
function wSuggest(R2){const a=[];if(R2.weak&&R2.weak.pct<60)a.push('قد يناسبك تخفيف ورد «'+WC.KINDS[R2.weak.k]+'» أو نقله إلى وقت أهدأ.');if(R2.repeated.length)a.push('المهام المتكررة غير المتممة يمكن تعديل وقتها أو عددها مع الأستاذ.');a.push('اختر وقتاً ثابتاً لأهم مهمة في يومك.');a.push('ما أتممته محفوظ في سجلك، ولا يتأثر بتعديل البرنامج.');return a.map(x=>'<li>'+esc(x)+'</li>').join('')}
/* ===== البرنامج التربوي ===== */
function vWirdProg(){const w=wW(),p=wProg();let h=wBack('wird')+'<h2 style="margin-top:0">البرنامج التربوي</h2>'+wMsgBox();
 h+='<div class="row"><button class="btn pri" data-w="newprog">برنامج ذاتي جديد</button><button class="btn" data-go="wird/receive">استلام برنامج من الأستاذ</button></div>';
 if(!p)return h+'<p class="mut">لا يوجد برنامج. لا يفرض التطبيق وِرداً لم تحدده أنت أو أستاذك.</p>';
 h+='<div class="chips wrap">'+w.programs.map(x=>'<button class="chip'+(x.id===p.id?' on':'')+'" data-w="act:'+x.id+'">'+escL(x.name)+'</button>').join('')+'</div>';
 const v=WC.verAt(p,wToday())||p.versions[p.versions.length-1];
 h+='<div class="card"><b>'+escL(p.name)+'</b><div class="mut">'+(p.source==='teacher'?'من الأستاذ '+escL(p.teacher||''):p.student?'لطالب: '+escL(p.student):'برنامج ذاتي')+'<br>من '+esc(p.start)+(p.end?' إلى '+esc(p.end):' (بلا تاريخ نهاية)')+'<br>الحالة: '+(p.status==='paused'?'متوقف مؤقتاً':p.status==='ended'?'منتهٍ':'جارٍ')+'<br>الإصدار '+AR(p.ver||1)+'</div>'+(p.goals?'<p>'+escL(p.goals)+'</p>':'')+(v.rest&&v.rest.length?'<div class="mut">أيام الراحة: '+v.rest.map(d=>WDAYS[d]).join('، ')+'</div>':'')+'</div>';
 if(wCanEditTasks(p)){h+='<div class="card"><b>بيانات البرنامج</b><input type="text" id="wp-name" value="'+escL(p.name)+'" aria-label="اسم البرنامج"><div class="row"><label>النهاية <input type="date" id="wp-end" value="'+escL(p.end||'')+'"></label></div><textarea id="wp-goals" placeholder="أهداف البرنامج" style="min-height:70px">'+escL(p.goals||'')+'</textarea><div class="mut">أيام الراحة أو التخفيف</div><div class="chips wrap">'+WDAYS.map((d,i)=>'<button class="chip'+((v.rest||[]).indexOf(i)>=0?' on':'')+'" data-w="rest:'+i+'">'+d+'</button>').join('')+'</div><div class="row"><button class="btn pri" data-w="progsave">حفظ</button><button class="btn" data-w="progpause">'+(p.status==='paused'?'استئناف البرنامج':'إيقاف مؤقت')+'</button><button class="btn" data-w="progend">إنهاء البرنامج</button><button class="btn" data-w="progdel">حذف البرنامج</button></div></div>'}
 h+='<div class="row"><button class="btn pri" data-go="wird/task/new-nafila">إضافة ورد</button></div><h3>مهام البرنامج الآن</h3>'+(v.tasks.length?v.tasks.map(t=>'<div class="card"><b>'+escL(t.title)+'</b> <span class="tag">'+WC.KINDS[t.kind]+'</span>'+(t.target!=null?'<div class="mut">العدد: '+AR(t.target)+(t.unit?' '+esc(t.unit):'')+'</div>':'')+(t.time?'<div class="mut">الوقت: '+esc(t.time)+'</div>':'')+(t.days&&t.days.length&&t.days.length<7?'<div class="mut">الأيام: '+t.days.map(d=>WDAYS[d]).join('، ')+'</div>':'')+'<div class="row">'+((wCanEditTasks(p)||t.by==='student')?'<button class="btn" data-go="wird/task/'+t.id+'">تعديل</button><button class="btn" data-w="deltask:'+t.id+'">حذف</button><button class="btn" data-w="tpause:'+t.id+'">'+(t.off?'استئناف':'إيقاف مؤقت')+'</button>':'<span class="mut">يحدده الأستاذ</span>')+'</div></div>').join(''):'<div class="card mut">لا مهام. أضف ما تريد أنت.</div>');
 h+='<h3>مراجعة يوم سابق</h3><div class="card"><p class="mut">يعرض البرنامج كما كان في ذلك اليوم، ولا يتغير بتعديلات لاحقة.</p><input type="date" id="wp-hist" max="'+wToday()+'"><button class="btn" data-w="hist">عرض</button></div>';
 h+='<h3>إصدارات البرنامج</h3>'+p.versions.slice().reverse().map(x=>'<div class="card"><b>من '+esc(x.from)+'</b> <span class="mut">'+esc(x.note||'')+'</span><div class="mut">'+AR(x.tasks.length)+' مهام'+(x.paused?'، متوقف':'')+'</div></div>').join('');return h}
/* ===== نموذج إضافة وتعديل ورد ===== */
const WFLD={farida:[['title','الاسم','t']],nafila:[['title','الاسم','t']],dhikr:[['title','نص الذكر أو اسمه','t']],quran:[['sub','نوع الورد','s',WQMODE],['surah','السورة','sur'],['from','من الآية','n'],['to','إلى الآية','n'],['page','الصفحة','n'],['rep','عدد مرات التكرار','n']],ilm:[['title','عنوان المهمة','t'],['sub','العلم','s',WSCI],['book','اسم الكتاب','t'],['author','المؤلف','t'],['sheikh','الشيخ أو المعلم','t'],['lno','رقم الدرس','n'],['ltitle','عنوان الدرس','t'],['minutes','المدة بالدقائق','n'],['link','رابط الدرس أو الملف (نص تكتبه)','t'],['hw','الواجب المطلوب','a'],['qs','الأسئلة (سؤال في كل سطر)','a'],['due','موعد التسليم','d'],['review','مقدار المراجعة','t']],tadrib:[['sub','نوع التدريب','s',WTRN],['title','تفصيل (اختياري)','t'],['minutes','المدة بالدقائق','n']],akhlaq:[['title','الخلق أو السلوك','t']],tawba:[['title','الاسم','t']]};
function wNewForm(kind,t){wF=Object.assign({kind:kind,title:'',target:'',unit:'',days:[],time:'',note:'',once:''},t||{});if(wF.target==null)wF.target='';wF.days=(wF.days||[]).slice()}
function wInp(f){const k=f[0],v=wF[k]==null?'':wF[k];const id='wf-'+k;if(f[2]==='t')return '<input type="text" id="'+id+'" data-wf="'+k+'" value="'+escL(v)+'" aria-label="'+f[1]+'">';if(f[2]==='n')return '<input type="number" inputmode="numeric" min="0" max="99999" id="'+id+'" data-wf="'+k+'" value="'+escL(v)+'" aria-label="'+f[1]+'" style="max-width:150px">';if(f[2]==='a')return '<textarea id="'+id+'" data-wf="'+k+'" style="min-height:70px" aria-label="'+f[1]+'">'+escL(v)+'</textarea>';if(f[2]==='d')return '<input type="date" id="'+id+'" data-wf="'+k+'" value="'+escL(v)+'">';
 if(f[2]==='s')return '<div class="chips wrap">'+f[3].map(x=>'<button class="chip'+(v===x?' on':'')+'" data-w="ff:'+k+':'+x+'">'+x+'</button>').join('')+'</div>';
 if(f[2]==='sur')return '<select id="'+id+'" data-wf="'+k+'" aria-label="السورة"><option value="">-</option>'+WSUR.map(s=>'<option'+(v===s?' selected':'')+'>'+s+'</option>').join('')+'</select>';return ''}
function vWirdTask(){const w=wW(),p=wProg();let h=wBack('wird/prog','البرنامج')+'<h2 style="margin-top:0">'+(R.a&&R.b&&R.b.indexOf('new-')!==0?'تعديل ورد':'إضافة ورد')+'</h2>'+wMsgBox();if(!p)return h+wNeedProg();
 if(!wF||wF._for!==R.b){const nm=R.b||'new-nafila';if(nm.indexOf('new-')===0){wNewForm(nm.slice(4)==='farida'||WC.KINDS[nm.slice(4)]?nm.slice(4):'nafila')}else{const t=(WC.verAt(p,wToday())||p.versions[p.versions.length-1]).tasks.find(x=>x.id===nm);if(!t)return h+'<div class="card mut">المهمة غير موجودة.</div>';wNewForm(t.kind,JSON.parse(JSON.stringify(t)))}wF._for=R.b}
 const k=wF.kind;const isNew=(R.b||'').indexOf('new-')===0;
 h+='<div class="card"><b>نوع الورد</b><div class="chips wrap">'+WC.KIND_ORDER.map(x=>'<button class="chip'+(k===x?' on':'')+'" data-w="fk:'+x+'"'+(isNew?'':' disabled')+'>'+WC.KINDS[x]+'</button>').join('')+'</div></div>';
 h+='<div class="card">';
 if(k==='farida'&&isNew)h+='<b>صلوات اليوم</b><p class="mut">متابعة مستقلة لكل صلاة. اضغط لإضافة الخمس دفعة واحدة، أو أضف فرضاً آخر باسمه.</p><button class="btn pri" data-w="prayers">إضافة الصلوات الخمس</button><div class="chips wrap">'+['الصيام الواجب في وقته','الزكاة عند وجوبها','الحج عند الاستطاعة ووجوبه'].map(x=>'<button class="chip" data-w="ff:title:'+x+'">'+x+'</button>').join('')+'</div>';
 if(k==='nafila')h+='<b>اختر النافلة</b><div class="chips wrap">'+WNAF.map(x=>'<button class="chip'+(wF.title===x[0]?' on':'')+'" data-w="ff:title:'+x[0]+'">'+x[0]+'</button>').join('')+'</div>';
 if(k==='dhikr'){h+='<b>من مكتبة الأذكار (بمصدرها)</b><div class="chips wrap">'+window.ADHKAR_SECTIONS.map(s=>'<button class="chip'+(wF.lsec===s.id?' on':'')+'" data-w="fl:'+s.id+'">'+esc(s.title)+'</button>').join('')+'</div>';
  if(wF.lsec){const s=window.ADHKAR_SECTIONS.find(x=>x.id===wF.lsec);h+='<select id="wf-litem" data-wf="litem"><option value="">اختر الذكر</option>'+s.items.map((it,i)=>'<option value="'+i+'"'+(String(wF.litem)===String(i)?' selected':'')+'>'+escL(it.t.replace(/[\u064B-\u0652\u0670\u06D6-\u06ED﴿﴾]/g,'').slice(0,60))+'</option>').join('')+'</select><div class="row"><button class="btn" data-w="lpick">استخدام هذا الذكر</button></div>'}
  h+='<b>أو ذكر حر</b><div class="chips wrap">'+WDHK.map(x=>'<button class="chip'+(wF.title===x?' on':'')+'" data-w="ff:title:'+x+'">'+x+'</button>').join('')+'</div>';
  if(wF.ref)h+='<div class="mut">مرتبط بالمكتبة. العدد الوارد في المصدر: '+(wF.refCount!=null?AR(wF.refCount):'غير محدد')+'. العدد التدريبي أدناه منفصل عنه.</div>'}
 if(k==='tadrib')h+='<div class="mut">نوع التدريب</div>';
 WFLD[k].forEach(f=>{h+='<div class="mut" style="margin-top:8px">'+f[1]+'</div>'+wInp(f)});
 if(k==='farida'||k==='nafila'||k==='akhlaq'||k==='tawba')h+='';
 h+='<div class="mut" style="margin-top:8px">'+(p.source==='teacher'?'العدد (تحدده أنت لمهمتك الشخصية)':'العدد المطلوب (اتركه فارغاً بلا عدد)')+'</div><div class="row"><input type="number" inputmode="numeric" min="1" max="99999" id="wf-target" data-wf="target" value="'+escL(wF.target)+'" style="max-width:130px" aria-label="العدد"><input type="text" id="wf-unit" data-wf="unit" value="'+escL(wF.unit||'')+'" placeholder="الوحدة (مرة، صفحة، سؤال)" style="max-width:190px"></div>'+(k==='dhikr'?'<p class="mut">العدد هنا تدريب تربوي، وليس سنة محددة.</p>':'');
 h+='<div class="mut">أيام الورد (بلا اختيار = كل الأيام)</div><div class="chips wrap">'+WDAYS.map((d,i)=>'<button class="chip'+(wF.days.indexOf(i)>=0?' on':'')+'" data-w="fd:'+i+'">'+d+'</button>').join('')+'</div><div class="mut">وقت الورد (اختياري، ويُستخدم للتنبيه)</div><input type="time" dir="ltr" id="wf-time" data-wf="time" value="'+escL(wF.time||'')+'"><div class="mut">لمرة واحدة في تاريخ محدد (اختياري)</div><input type="date" id="wf-once" data-wf="once" value="'+escL(wF.once||'')+'"><div class="mut">ملاحظة</div><textarea id="wf-note" data-wf="note" style="min-height:60px">'+escL(wF.note||'')+'</textarea>'
 +'<div class="row"><button class="btn pri" data-w="tsave">'+(isNew?'إضافة':'حفظ التعديل')+'</button><button class="btn" data-go="wird/prog">إلغاء</button></div><p class="mut">يسري التعديل من اليوم، ولا يغير سجلك في الأيام السابقة.</p></div>';return h}
/* ===== الأستاذ ===== */
function vWirdTeacher(){const w=wW();let h=wBack('wird')+'<h2 style="margin-top:0">الأستاذ والطالب</h2>'+wMsgBox();
 h+='<div class="card"><div class="chips"><button class="chip'+(w.role==='student'?' on':'')+'" data-w="role:student">أنا طالب</button><button class="chip'+(w.role==='teacher'?' on':'')+'" data-w="role:teacher">أنا أستاذ</button></div><input type="text" id="wname" value="'+escL(w.name)+'" placeholder="اسمك" aria-label="اسمك"><button class="btn" data-w="savename">حفظ الاسم</button></div>';
 h+='<div class="card"><b>لصق رمز</b><textarea id="wpaste" dir="ltr" placeholder="الصق الرمز هنا (برنامج أو تقرير أو طلب أو رد)"></textarea><button class="btn pri" data-w="import">استيراد</button></div>'+wCodeBox('الرمز');
 if(w.role==='teacher'){
  h+='<h3>برامج طلابي</h3><div class="card"><input type="text" id="wstu" placeholder="اسم الطالب" value="'+escL(wSelStu)+'"><button class="btn pri" data-w="newstu">إنشاء برنامج لطالب</button></div>';
  h+=w.programs.filter(x=>x.source==='self'||x.source==='mine').map(x=>'<div class="card"><b>'+escL(x.name)+'</b><div class="mut">الطالب: '+escL(x.student||'-')+' | الإصدار '+AR(x.ver||1)+'</div><div class="row"><button class="btn" data-w="act:'+x.id+'" data-go="wird/prog">فتح وتحرير</button><button class="btn pri" data-w="pack:'+x.id+'">إنشاء رمز البرنامج للطالب</button></div></div>').join('');
  h+='<h3>الوارد من الطلاب</h3>'+(w.inbox.length?w.inbox.map((m,i)=>wInboxCard(m,i)).join(''):'<div class="card mut">لا شيء وارد.</div>')}
 else{h+='<h3>رسائلي إلى الأستاذ</h3><p class="mut">الطلبات (تخفيف، تعديل، تأجيل، استفسار) تُنشأ من بطاقة المهمة في «محاسبة اليوم» ثم تظهر هنا رمزاً تشاركه. الردود من الأستاذ تُلصق في الخانة أعلاه.</p>'+(w.outbox.length?w.outbox.slice(0,10).map(m=>'<div class="card"><b>'+esc(m.t)+'</b><div class="mut">'+esc(m.d)+'</div></div>').join(''):'')}
 return h}
function wInboxCard(m,i){const o=m.o;let b='';
 if(o.type==='report'){b='<b>تقرير من '+escL(o.student||'طالب')+'</b><div class="mut">من '+esc(o.from)+' إلى '+esc(o.to)+' | المتوسط '+wPct(o.avg)+'</div>'+(o.days||[]).slice(-7).map(d=>'<div class="srow"><div>'+esc(d.k)+'</div><span class="tag">'+wPct(d.pct)+'</span></div>').join('')+(o.notes&&o.notes.length?'<details><summary>ملاحظات شاركها الطالب</summary>'+o.notes.map(n=>'<p>'+escL(n)+'</p>').join('')+'</details>':'')}
 else if(o.type==='request'){b='<b>طلب من '+escL(o.student||'طالب')+': '+esc(o.label)+'</b><div class="mut">'+escL(o.title||'')+(o.text?'<br>'+escL(o.text):'')+'</div><div class="row">'+(o.kind==='postpone'?'<button class="btn pri" data-w="reply:'+i+':postpone">موافقة على التأجيل</button>':'')+(o.kind==='modify'&&o.target!=null?'<button class="btn pri" data-w="reply:'+i+':edit">موافقة على العدد '+AR(o.target)+'</button>':'')+'<button class="btn" data-w="reply:'+i+':note">رد بتوجيه</button></div><input type="text" id="wrn-'+i+'" placeholder="نص الرد (اختياري)">'}
 else b='<b>'+esc(o.type)+'</b>';
 return '<div class="card">'+b+'<div class="row"><button class="btn" data-w="inbdel:'+i+'">حذف</button></div></div>'}
/* ===== سجل الإنجازات ===== */
function vWirdLog(){const w=wW(),p=wProg();let h=wBack('wird')+'<h2 style="margin-top:0">سجل الإنجازات</h2>';if(!p)return h+wNeedProg();
 const pt=WC.points(w,p),lv=WC.level(pt),bd=WC.badges(w,p);
 h+='<div class="card"><p class="mut">النقاط والمستويات والشارات تحفيز شخصي لتنظيمك فقط. ليس لها قيمة عند الله، ولا تدل على التقوى، ولا تُعرض لأحد ولا تُرتَّب بين المستخدمين.</p><b>المستوى: '+esc(lv.name)+'</b><div class="mut">'+AR(pt)+' نقطة'+(lv.next?' | التالي «'+esc(lv.nname)+'» عند '+AR(lv.next):'')+'</div>'+(lv.next?wBar(Math.round((pt-WC.LEVELS[lv.i][0])/(lv.next-WC.LEVELS[lv.i][0])*100)):'')+'</div>';
 h+='<h3>الشارات</h3>'+(bd.length?'<div class="chips wrap">'+bd.map(b=>'<span class="tag gold">'+esc(b[1])+'</span>').join('')+'</div>':'<div class="card mut">ستظهر هنا شاراتك مع التسجيل.</div>');
 h+='<h3>هدف الأسبوع</h3><div class="card">'+wGoalHtml(w,p)+'</div>';
 const rg=WC.report(w,p,WC.addDays(wToday(),-13),wToday());h+='<h3>آخر ١٤ يوماً</h3><div class="card">'+wChart(rg)+'</div>';
 const days=WC.allDays(w,p).slice(-30).reverse();h+='<h3>سجل الأيام</h3>'+(days.length?days.map(k=>{const s=WC.dayStats(w,p,k);return '<button class="card" style="width:100%;text-align:right" data-w="day:'+k+'" data-go="wird/day"><b>'+esc(k)+'</b> <span class="tag">'+wPct(s.pct)+'</span><div class="mut">مكتملة كلياً '+AR(s.full)+' من '+AR(s.total)+'</div></button>'}).join(''):'<div class="card mut">لا أيام مسجلة بعد.</div>');
 h+='<h3>سجل تعديلات البرنامج</h3>'+(w.changes.length?w.changes.slice(0,40).map(c=>'<div class="card"><div>'+esc(c.who)+': '+esc(c.what)+'</div><div class="mut">'+esc(c.day)+'</div></div>').join(''):'<div class="card mut">لا تعديلات.</div>');return h}
function wGoalHtml(w,p){const g=w.qcfg.goal||{};const rg=WC.report(w,p,WC.addDays(wToday(),-6),wToday());
 return '<p class="mut">هدف شخصي تحدده أنت، مثل: أتم متوسطاً بنسبة معينة هذا الأسبوع.</p><div class="row"><input type="number" inputmode="numeric" min="1" max="100" id="wgoal" value="'+(g.pct||'')+'" placeholder="نسبة مستهدفة ٪" style="max-width:150px"><button class="btn" data-w="goalsave">حفظ</button></div>'+(g.pct?'<div>المتوسط الحالي: '+wPct(rg.avg)+' من '+AR(g.pct)+'٪</div>'+wBar(Math.min(100,Math.round((rg.avg||0)/g.pct*100))):'')}
function wChart(rg){if(!rg.days.length)return '<span class="mut">لا بيانات.</span>';const mx=100;return '<div style="display:flex;align-items:flex-end;gap:4px;height:90px" role="img" aria-label="رسم يوضح نسبة الإنجاز اليومية">'+rg.days.map(d=>'<div title="'+esc(d.key)+'" style="flex:1;background:var(--acc);opacity:.85;border-radius:3px 3px 0 0;height:'+Math.max(3,Math.round((d.pct||0)/mx*90))+'px"></div>').join('')+'</div><div class="mut">مقارنتك بنفسك فقط. كل عمود يوم.</div>'}
/* ===== الإعدادات والإشعارات ===== */
const WSETROWS=[['ward','تذكير الورد','وقت تذكير يومي بورد اليوم'],['lesson','تذكير الدرس','تذكير بدرس طلب العلم'],['review','تذكير المراجعة','مراجعة الحفظ والمتون'],['reckon','تذكير المحاسبة اليومية','محاسبة النفس في آخر اليوم'],['left','تذكير بالمهام المتبقية','تنبيه بما بقي من مهام اليوم'],['quran','تنبيه القرآن','وقت قراءة القرآن'],['adhkar','تنبيه الأذكار','وقت الأذكار'],['train','تنبيه الورد التدريبي','وقت الورد التدريبي']];
function wNative(){return remNative()&&typeof window.__FIQH_REMIND.scheduleW==='function'}
function wSetHtml(){const w=wW(),s=w.set;
 let h='<p class="mut">هذه إعدادات خاصة بقسم ورد المحاسبة، منفصلة عن تنبيهات الأذكار. الأصل ألا يصلك شيء حتى تفعّله وتحدد الوقت. لا تكثر التنبيهات بلا حاجة.</p><div class="srow"><div><b>تفعيل تنبيهات الورد</b></div><button class="tgl'+(s.on?' on':'')+'" role="switch" aria-checked="'+!!s.on+'" aria-label="تفعيل تنبيهات الورد" data-w="sw:on"><i></i></button></div>';
 WSETROWS.forEach(r=>{const t=s.times[r[0]];h+='<div class="srow"><div><b>'+r[1]+'</b><div class="mut">'+r[2]+'</div></div><input type="time" dir="ltr" data-wtime="'+r[0]+'" value="'+(t||'')+'" aria-label="وقت '+r[1]+'"></div>'});
 h+='<div class="srow"><div><b>تنبيه لكل مهمة لها وقت</b><div class="mut">يستخدم الوقت المحدد في المهمة نفسها.</div></div><button class="tgl'+(s.tasks?' on':'')+'" role="switch" aria-checked="'+!!s.tasks+'" aria-label="تنبيه لكل مهمة" data-w="sw:tasks"><i></i></button></div>';
 h+='<div class="srow"><div><b>إخفاء محتوى التنبيه من شاشة القفل</b><div class="mut">يظهر «تذكير من فقه الروح» فقط دون اسم الورد.</div></div><button class="tgl'+(s.hide?' on':'')+'" role="switch" aria-checked="'+!!s.hide+'" aria-label="إخفاء المحتوى من شاشة القفل" data-w="sw:hide"><i></i></button></div>';
 h+='<h3>الصوت</h3><div class="chips">'+[['def','صوت الجهاز'],['vib','اهتزاز بلا صوت'],['mute','صامت']].map(x=>'<button class="chip'+(s.snd===x[0]?' on':'')+'" data-w="snd:'+x[0]+'">'+x[1]+'</button>').join('')+'</div><h3>أيام التنبيه</h3><div class="chips wrap">'+WDAYS.map((d,i)=>'<button class="chip'+(s.days.indexOf(i)>=0?' on':'')+'" data-w="sday:'+i+'">'+d+'</button>').join('')+'</div>';
 h+='<p class="mut">'+(wNative()?'في نسخة أندرويد يعمل التنبيه والتطبيق مغلق إن سمحت له الإشعارات وسمح النظام بالمنبهات الدقيقة.':'في هذه النسخة (المتصفح) يظهر التنبيه والتطبيق مفتوح فقط. تنبيهات أندرويد لم تُجرَّب هنا.')+'</p>';
 if(wNative()){h+='<div class="row">';if(!window.__FIQH_REMIND.notificationsGranted())h+='<button class="btn" data-remperm="1">السماح بالإشعارات</button>';if(!window.__FIQH_REMIND.canExact())h+='<button class="btn" data-remexact="1">تفعيل المنبهات الدقيقة</button>';h+='</div>'}
 h+='<div class="srow"><div><b>تنبيه الأستاذ عند ورد جديد</b><div class="mut">عند لصق برنامج أو تعديل من الأستاذ تظهر لك رسالة في التطبيق فور استيراده. لا يوجد إرسال من الأستاذ إلى جهازك دون أن تلصق أنت الرمز.</div></div></div>';return h}
function vWirdSet(){return wBack('wird')+'<h2 style="margin-top:0">إعدادات الورد</h2>'+wMsgBox()+'<div class="card">'+wSetHtml()+'</div><div class="card"><b>نسخة بيانات الورد</b><p class="mut">تدخل بيانات الورد في «نسخ احتياطي» من الإعدادات العامة.</p></div>'}
/* جدولة */
const wMask=days=>days.reduce((n,d)=>n|(1<<d),0);
function wSyncOne(id,t,label){if(!t)return;const m=/^(\d{2}):(\d{2})$/.exec(t);if(!m)return;const s=wW().set;try{if(wNative()){window.__FIQH_REMIND.scheduleW(id,+m[1],+m[2],label,wMask(s.days),!!s.hide,s.snd==='mute'?2:s.snd==='vib'?1:0)}}catch(e){}}
function wSync(){if(!wNative())return;const w=wW(),s=w.set;try{const H=window.__FIQH_REMIND;(H.listW?JSON.parse(H.listW()||'[]'):[]).forEach(id=>H.cancel(id))}catch(e){}
 if(!s.on)return;WSETROWS.forEach(r=>{const t=s.times[r[0]];if(t)wSyncOne('w:'+r[0],t,r[1])});
 if(s.tasks){const p=wProg();if(p){const v=WC.verAt(p,wToday());if(v)v.tasks.filter(t=>t.time&&!t.off).slice(0,30).forEach(t=>wSyncOne('w:t|'+t.id,t.time,t.title))}}}
let wFired={};
function wTick(){const w=wW(),s=w.set;if(!s.on||wNative())return;const n=new Date(),hh=p2(n.getHours())+':'+p2(n.getMinutes()),key=wToday();if(s.days.indexOf(n.getDay())<0)return;
 WSETROWS.forEach(r=>{if(s.times[r[0]]===hh&&wFired[r[0]]!==key+hh){wFired[r[0]]=key+hh;toast(s.hide?'تذكير من فقه الروح':r[1])}});
 if(s.tasks){const p=wProg();if(p){WC.tasksFor(p,key).forEach(t=>{if(t.time===hh&&wFired[t.id]!==key+hh){wFired[t.id]=key+hh;toast(s.hide?'تذكير من فقه الروح':'حان وقت '+t.title)}})}}}
const p2=n=>String(n).padStart(2,'0');
/* ===== الإجراءات ===== */
function wEntryTask(p,id,key){return WC.tasksFor(p,key).find(t=>t.id===id)}
function wSet(p,id,patch){const w=wW(),key=wDay;if(!wEditable(key)){toast('هذا اليوم للاطلاع فقط');return null}const t=wEntryTask(p,id,key);if(!t)return null;const e=WC.setEntry(w,key,p.id,Object.assign({},t),patch);return e}
function wRequest(p,kind,id,text){const w=wW(),t=WC.tasksFor(p,wDay).find(x=>x.id===id)||{};const L={lighten:'طلب تخفيف',modify:'طلب تعديل',postpone:'طلب تأجيل',question:'استفسار'}[kind];const o={type:'request',progId:p.id,student:w.name||'',kind,label:L,taskId:id,title:t.title||'',date:wDay,text:(document.getElementById('wn-'+id)||{value:''}).value||'',target:null};const ov=document.getElementById('wov-'+id);if(kind==='modify'&&ov&&ov.value)o.target=+ov.value;wCode=WC.encode(o);w.outbox.unshift({t:L+': '+(t.title||''),d:wDay});if(w.outbox.length>50)w.outbox.length=50;save();wMsg='أُنشئ رمز '+L+'. أرسله إلى الأستاذ بنفسك.';go('wird/teacher')}
function wAct(a,d){const w=wW(),p=wProg();const A=a.split(':');const c=A[0];
 if(c==='wz'){wzSync();wz.sel[A.slice(1).join(':')]=!wz.sel[A.slice(1).join(':')];render();return}
 if(c==='wzall'){wzSync();wzItems().forEach(i=>wz.sel[i.k]=true);render();return}
 if(c==='wznone'){wzSync();wz.sel={};render();return}
 if(c==='wzcreate'){wzCreate();return}
 if(c==='rcvview'){const el=document.getElementById('wrcv'),r=WC.decode(el?el.value:'');if(r.err||!r.ok||r.ok.type!=='program'){wMsg=r.err||'هذا الرمز ليس برنامجاً.';render();return}wRcv=r.ok;wMsg='';render();return}
 if(c==='rcvaccept'){if(!wRcv)return;const o=wRcv;wRcv=null;wImport(o);return}
 if(c==='rcvreject'){wRcv=null;wMsg='رُفض البرنامج ولم يُحفظ.';render();return}
 if(c==='dk'){const f=WC.KIND_ORDER.find(k=>WC.dayStats(w,p,wDay).items.some(i=>i.task.kind===k));wDOpen[A[1]]=!(wDOpen[A[1]]!==undefined?wDOpen[A[1]]:A[1]===f);render();return}
 if(c==='pe'){wPrOpen=wPrOpen===A[1]?'':A[1];render();return}
 if(c==='po'&&p){const t=wEntryTask(p,A[1],wDay);if(!t)return;const e=(WC.getLog(w,wDay,p.id)||{})[A[1]]||{};const o=Object.assign({},e.opt||{});o[A[2]]=!o[A[2]];if(wSet(p,A[1],{opt:o})){save();render()}return}
 if(c==='xo'){const k=A.slice(1).join(':');wDOpen[k]=!wDOpen[k];render();return}
 if(c==='atr'){wAtr=A[1];render();return}
 if(c==='qx'){if(!wEditable(wDay)){toast('هذا اليوم للاطلاع فقط');return}const q=wQDw(wDay),d=parseFloat(A[2]);q[A[1]]=Math.max(0,Math.round(((+q[A[1]]||0)+d)*10)/10);save();render();return}
 if(c==='ak'){if(!wEditable(wDay)){toast('هذا اليوم للاطلاع فقط');return}const x=wX(),k=A[1],sp=k.split('|'),sc=(window.ADHKAR_SECTIONS||[]).find(z=>z.id===sp[0]),it=sc&&sc.items[+sp[1]];if(!it||!it.s)return;const o=x.ad[wDay]||(x.ad[wDay]={}),c2=+it.c>0?+it.c:9999;o[k]=Math.max(0,Math.min(c2,(+o[k]||0)+parseInt(A[2],10)));save();render();return}
 if(c==='dd'){if(!wEditable(wDay)){toast('هذا اليوم للاطلاع فقط');return}const x=wX(),o=x.dd[wDay]||(x.dd[wDay]={});o[A[1]]=!o[A[1]];save();render();return}
 if(c==='ddadd'){const el=document.getElementById('wdn'),t=el?el.value.trim().slice(0,80):'';if(!t){toast('اكتب اسم العمل');return}const x=wX();x.deeds.push({id:'u:'+WC.uid(),t:t});save();render();return}
 if(c==='dddel'){const x=wX();x.deeds=x.deeds.filter(d=>d.id!==A.slice(1).join(':'));save();render();return}
 if(c==='calt'){wCalOpen=!wCalOpen;render();return}
 if(c==='acc'){wOpen=wOpen===A[1]?'':A[1];if(wOpen==='day')wDay=wToday();render();return}
 if(c==='day'){wDay=A[1];return}
 if(c==='act'){w.active=A[1];save();render();return}
 if(c==='newprog'){wz=null;go('wird/wizard');return}
 if(c==='st'&&p){const id=A[1],s=A[2];const t=wEntryTask(p,id,wDay);if(!t)return;
  if(s==='post'&&p.source==='teacher'&&!w.approvals[p.id+'|'+id+'|'+wDay]&&!w.approvals[p.id+'||'+wDay]){toast('التأجيل يحتاج موافقة الأستاذ. استخدم «طلب تأجيل»');return}
  const e=(WC.getLog(w,wDay,p.id)||{})[id]||{};let patch={state:s};if(s==='done'){if(e.state==='done'){patch={state:'none',done:0}}else{const tg=WC.tgt(t,e);if(tg!=null)patch.done=tg}}
  if(s==='none'){patch.done=0}if(wSet(p,id,patch)){save();if(patch.state==='done'){try{doneFx()}catch(x){}}render()}return}
 if(c==='inc'&&p){const id=A[1],n=+A[2];const t=wEntryTask(p,id,wDay);if(!t)return;const e=(WC.getLog(w,wDay,p.id)||{})[id]||{};const tg=WC.tgt(t,e);let v=Math.max(0,(+e.done||0)+n);if(tg!=null&&v>tg)v=tg;const patch={done:v};patch.state=tg!=null&&v>=tg?'done':v>0?'prog':'none';if(wSet(p,id,patch)){save();if(patch.state==='done'&&e.state!=='done'){try{doneFx()}catch(x){}}else vib(8);render()}return}
 if(c==='rs'&&p){wSet(p,A[1],{reason:A.slice(2).join(':')});save();render();return}
 if(c==='note'&&p){const el=document.getElementById('wn-'+A[1]);wSet(p,A[1],{note:el?el.value.slice(0,500):''});save();toast('حُفظت الملاحظة');return}
 if(c==='makeup'&&p){const id=A[1];const t=wEntryTask(p,id,wDay);if(!t)return;const e=(WC.getLog(w,wDay,p.id)||{})[id]||{};const tg=WC.tgt(t,e);if(wSet(p,id,{state:'done',done:tg!=null?tg:e.done,madeup:true,madeAt:Date.now()})){save();toast('سُجل الإكمال مع بقاء أصل السجل');render()}return}
 if(c==='req'&&p){wRequest(p,A[1],A[2]);return}
 if(c==='ovr'&&p){const el=document.getElementById('wov-'+A[1]);const v=el?parseInt(el.value,10):NaN;if(!(v>=0&&v<=99999)){toast('أدخل رقماً صحيحاً');return}p.overrides=p.overrides||{};p.overrides[A[1]]={target:v,since:wToday(),approved:false};WC.logChange(w,p.id,'أنت','عدد شخصي لمهمة: '+v);save();render();toast('صار العدد شخصياً ويظهر ذلك في المهمة');return}
 if(c==='deltask'&&p){if(!d.armed){d.armed=1;toast('اضغط مرة أخرى للحذف. سجلك السابق يبقى');return}WC.delTask(p,wToday(),A[1]);WC.logChange(w,p.id,p.source==='teacher'?'أنت':'أنت','حذف ورد');save();render();return}
 if(c==='tpause'&&p){const id=A[1];const v=WC.verAt(p,wToday());const t=v.tasks.find(x=>x.id===id);WC.updTask(p,wToday(),id,{off:!t.off},t.off?'استئناف ورد':'إيقاف ورد مؤقتاً');save();render();return}
 if(c==='qm'){const i=+A[1];w.qmap[i]=((w.qmap[i]||0)+1)%4;save();render();return}
 if(c==='fc'){const i=A[1];w.cnt=w.cnt||{};const x=w.cnt[i]||(w.cnt[i]={n:0,t:null});if(A[2]==='1'){x.n++;if(x.t&&x.n===x.t){try{doneFx()}catch(e){}}else vib(8)}else if(A[2]==='reset'){if(!x.arm){x.arm=1;save();render();return}x.n=0;delete x.arm}else if(A[2]==='tgt'){const el=document.getElementById('wft-'+i);const v=el?parseInt(el.value,10):0;if(!(v>0&&v<=99999)){toast('أدخل عدداً صحيحاً');return}x.t=v}else if(A[2]==='free')x.t=null;save();render();return}
 if(c==='ra'){const r=w.reckon[wToday()]||(w.reckon[wToday()]={a:{},n:{},shared:false});r.a[A[1]]=r.a[A[1]]===A[2]?undefined:A[2];if(r.a[A[1]]===undefined)delete r.a[A[1]];save();render();return}
 if(c==='rsave'){const r=w.reckon[wToday()]||(w.reckon[wToday()]={a:{},n:{},shared:false});['done','learned','mistake','fix','tomorrow'].forEach(k=>{const el=document.getElementById('wr-'+k);if(el)r.n[k]=el.value.slice(0,1000)});save();toast('حُفظت ملاحظاتك. هي خاصة بك');return}
 if(c==='rshare'){const r=w.reckon[wToday()]||(w.reckon[wToday()]={a:{},n:{},shared:false});r.shared=!r.shared;save();render();return}
 if(c==='rqt'){const q=wRQ(w).find(x=>x.id===A[1]);if(q){q.on=!q.on;save();render()}return}
 if(c==='rqadd'){const el=document.getElementById('wrqn');const v=el?el.value.trim().slice(0,160):'';if(!v)return;wRQ(w).push({id:'u'+Date.now().toString(36),q:v,on:true});save();render();return}
 if(c==='rep'){wRep=A[1];render();return}
 if(c==='repshare'&&p){const rg=wRange(wRep),R2=WC.report(w,p,rg[0],rg[1]);const notes=[];R2.days.forEach(s=>{const r=w.reckon[s.key];if(r&&r.shared)Object.keys(r.n||{}).forEach(k=>{if(r.n[k])notes.push(s.key+': '+r.n[k])})});
  wCode=WC.encode({type:'report',progId:p.id,student:w.name||'',from:rg[0],to:rg[1],avg:R2.avg,days:R2.days.map(s=>({k:s.key,pct:s.pct,items:s.items.map(i=>({t:i.entry&&i.entry.snap?i.entry.snap.title:i.task.title,s:i.state,d:i.done,g:i.target}))})),notes});render();return}
 if(c==='codeshare'){wShareText(wCode);return}
 if(c==='codecopy'){const el=document.getElementById('wcode');if(el){el.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}toast(ok?'تم النسخ':'حدد النص وانسخه')}return}
 if(c==='codeclose'){wCode='';render();return}
 if(c==='rest'&&p){const i=+A[1];WC.editVersion(p,wToday(),v=>{const r=v.rest||[];const j=r.indexOf(i);if(j>=0)r.splice(j,1);else r.push(i);v.rest=r},'تعديل أيام الراحة');save();render();return}
 if(c==='progsave'&&p){const n=document.getElementById('wp-name'),e=document.getElementById('wp-end'),g=document.getElementById('wp-goals');if(n&&n.value.trim())p.name=n.value.trim().slice(0,80);p.end=e?e.value:'';p.goals=g?g.value.slice(0,600):'';WC.logChange(w,p.id,'أنت','عدّل بيانات البرنامج');save();render();toast('حُفظ');return}
 if(c==='progpause'&&p){const pa=p.status!=='paused';p.status=pa?'paused':'active';WC.editVersion(p,wToday(),v=>{v.paused=pa},pa?'إيقاف مؤقت للبرنامج':'استئناف البرنامج');WC.logChange(w,p.id,'أنت',pa?'أوقف البرنامج مؤقتاً':'استأنف البرنامج');save();render();return}
 if(c==='progend'&&p){if(!d.armed){d.armed=1;toast('اضغط مرة أخرى لإنهاء البرنامج. سجله يبقى');return}p.status='ended';p.endedOn=wToday();p.end=wToday();WC.logChange(w,p.id,'أنت','أنهى البرنامج');save();render();return}
 if(c==='progdel'&&p){if(!d.armed){d.armed=1;toast('اضغط مرة أخرى لحذف البرنامج وسجله نهائياً');return}Object.keys(w.log).forEach(k=>{if(w.log[k][p.id]){delete w.log[k][p.id];if(!Object.keys(w.log[k]).length)delete w.log[k]}});w.programs=w.programs.filter(x=>x.id!==p.id);w.active=w.programs[0]?w.programs[0].id:null;save();render();return}
 if(c==='hist'){const el=document.getElementById('wp-hist');if(el&&el.value){wDay=el.value;go('wird/day')}return}
 if(c==='fk'){wNewForm(A[1]);wF._for=R.b;render();return}
 if(c==='ff'){if(!wF)return;wFormSync();wF[A[1]]=A.slice(2).join(':');if(A[1]==='title'&&wF.kind==='nafila'){const n=WNAF.find(x=>x[0]===wF.title);wF.lesson=n?n[1]:undefined}render();return}
 if(c==='fd'){wFormSync();const i=+A[1],j=wF.days.indexOf(i);if(j>=0)wF.days.splice(j,1);else wF.days.push(i);render();return}
 if(c==='fl'){wFormSync();wF.lsec=A[1];wF.litem='';render();return}
 if(c==='lpick'){wFormSync();const s=window.ADHKAR_SECTIONS.find(x=>x.id===wF.lsec);const it=s&&s.items[+wF.litem];if(!it){toast('اختر الذكر أولاً');return}wF.title=it.t.replace(/[\u064B-\u0652\u0670\u06D6-\u06ED﴿﴾]/g,'').slice(0,70);wF.ref=s.id+'|'+wF.litem;wF.refCount=it.c;render();return}
 if(c==='prayers'&&p){if(!wCanEditTasks(p)&&p.source==='teacher'){}WPRAY.forEach(x=>{const ex=(WC.verAt(p,wToday())||p.versions[0]).tasks.some(t=>t.prayer===x[0]);if(!ex)WC.addTask(p,wToday(),{kind:'farida',title:'صلاة '+x[1],prayer:x[0],by:p.source==='teacher'?'student':'self'},'إضافة متابعة صلاة '+x[1])});WC.logChange(w,p.id,'أنت','أضاف متابعة الصلوات الخمس');save();wSync();wMsg='أُضيفت متابعة الصلوات الخمس.';go('wird/cat/farida');return}
 if(c==='tsave'&&p){wFormSync();const f=wF;const need=(f.title||f.sub||'').trim();if(!need){toast('اكتب اسم الورد');return}
  const t={kind:f.kind,title:(f.title||f.sub||'').trim().slice(0,100),by:p.source==='teacher'?'student':'self'};['sub','surah','from','to','page','rep','book','author','sheikh','lno','ltitle','minutes','link','hw','qs','due','review','unit','note','time','once','ref','refCount','lesson'].forEach(k=>{if(f[k]!==undefined&&f[k]!==''&&f[k]!==null)t[k]=(['from','to','page','rep','lno','minutes','refCount'].indexOf(k)>=0?+f[k]:String(f[k]).slice(0,1500))});
  const tg=f.target===''||f.target==null?null:parseInt(f.target,10);if(tg!=null&&!(tg>=1&&tg<=99999)){toast('العدد بين ١ و٩٩٩٩٩');return}if(tg!=null)t.target=tg;if(f.days&&f.days.length)t.days=f.days.slice().sort();
  const isNew=(R.b||'').indexOf('new-')===0;if(isNew){WC.addTask(p,wToday(),t);WC.logChange(w,p.id,'أنت','أضاف ورداً: '+t.title)}else{WC.editVersion(p,wToday(),v=>{const i=v.tasks.findIndex(x=>x.id===R.b);if(i>=0){const o=v.tasks[i];v.tasks[i]=Object.assign({id:o.id,off:o.off,by:o.by||t.by},t,{by:o.by||t.by})}},'تعديل ورد: '+t.title);WC.logChange(w,p.id,'أنت','عدّل ورداً: '+t.title)}
  save();wF=null;wSync();wMsg='حُفظ الورد. يسري من اليوم ولا يغير سجل الأيام السابقة.';go('wird/prog');return}
 if(c==='role'){w.role=A[1];save();render();return}
 if(c==='savename'){const el=document.getElementById('wname');w.name=el?el.value.trim().slice(0,60):'';save();toast('حُفظ الاسم');return}
 if(c==='newstu'){const el=document.getElementById('wstu');const n=el?el.value.trim().slice(0,60):'';if(!n){toast('اكتب اسم الطالب');return}const np=WC.newProg({name:'برنامج '+n,student:n,teacher:w.name||'',source:'mine'});w.programs.push(np);w.active=np.id;WC.logChange(w,np.id,'أنت','أنشأ برنامجاً لطالب '+n);save();wMsg='أُنشئ البرنامج. أضف إليه الورد ثم أنشئ رمزه للطالب.';go('wird/prog');return}
 if(c==='pack'){const x=w.programs.find(y=>y.id===A[1]);if(!x)return;x.teacher=x.teacher||w.name||'';wCode=WC.encode(WC.progPack(x,wToday()));render();return}
 if(c==='import'){const el=document.getElementById('wpaste');const r=WC.decode(el?el.value:'');if(r.err){wMsg=r.err;render();return}wImport(r.ok);return}
 if(c==='reply'){const i=+A[1],kind=A[2],m=w.inbox[i];if(!m)return;const o=m.o,el=document.getElementById('wrn-'+i);const rep={type:'reply',kind:kind,progId:o.progId,taskId:o.taskId,date:o.date,target:o.target,text:el?el.value.slice(0,300):''};wCode=WC.encode(rep);wMsg='أُنشئ رمز الرد. أرسله للطالب بنفسك.';render();return}
 if(c==='inbdel'){w.inbox.splice(+A[1],1);save();render();return}
 if(c==='sw'){w.set[A[1]]=!w.set[A[1]];if(A[1]==='on'&&w.set.on&&wNative())try{remAskPerm()}catch(e){}save();wSync();render();return}
 if(c==='snd'){w.set.snd=A[1];save();wSync();render();return}
 if(c==='sday'){const i=+A[1],j=w.set.days.indexOf(i);if(j>=0){if(w.set.days.length>1)w.set.days.splice(j,1)}else w.set.days.push(i);save();wSync();render();return}
 if(c==='goalsave'){const el=document.getElementById('wgoal');const v=el?parseInt(el.value,10):0;w.qcfg.goal=v>=1&&v<=100?{pct:v}:{};save();render();return}
}
function newProgPrompt(){const w=wW();const np=WC.newProg({name:'برنامجي'+(w.programs.length?' '+AR(w.programs.length+1):''),source:'self'});w.programs.push(np);w.active=np.id;WC.logChange(w,np.id,'أنت','أنشأ برنامجاً ذاتياً');save();wMsg='أُنشئ برنامج فارغ. لا يوجد فيه ورد إلا ما تضيفه أنت.';go('wird/prog')}
function wImport(o){const w=wW();
 if(o.type==='program'){const r=WC.importProg(w,o);if(r.err){wMsg=r.err;render();return}if(r.isNew&&r.ok&&r.ok.id)w.active=r.ok.id;save();wSync();wMsg=r.isNew?'استُلم برنامج «'+r.ok.name+'» من الأستاذ.':'عدّل الأستاذ برنامج «'+r.ok.name+'». يسري التعديل من اليوم وسجل الأيام السابقة كما هو.';go('wird');return}
 if(o.type==='report'||o.type==='request'){w.inbox.unshift({at:Date.now(),o:o});if(w.inbox.length>60)w.inbox.length=60;save();wMsg='أُضيف إلى الوارد.';render();return}
 if(o.type==='reply'){const p=w.programs.find(x=>x.id===o.progId);if(!p){wMsg='الرد لبرنامج غير موجود عندك';render();return}
  if(o.kind==='postpone'){w.approvals[p.id+'|'+o.taskId+'|'+o.date]=true;wMsg='وافق الأستاذ على التأجيل في يوم '+o.date+'. يمكنك اختيار «مؤجلة بموافقة الأستاذ».'}
  else if(o.kind==='edit'&&o.target!=null){p.overrides=p.overrides||{};p.overrides[o.taskId]={target:+o.target,since:WC.dkey(),approved:true};WC.logChange(w,p.id,'الأستاذ','وافق على تعديل العدد إلى '+o.target);wMsg='وافق الأستاذ على العدد الجديد.'}
  else wMsg='توجيه من الأستاذ: '+(o.text||'-');
  save();render();return}
 wMsg='نوع غير معروف';render()}
function wFormSync(){if(!wF)return;document.querySelectorAll('[data-wf]').forEach(el=>{wF[el.dataset.wf]=el.value})}
/* ===== التوجيه والأحداث ===== */

/* ===== معالج البرنامج الذاتي واستلام برنامج ===== */
let wz=null,wRcv=null;
const WEST={'p':null,'n:0':[12,'ركعة'],'n:1':[2,'ركعة'],'n:2':[1,'ركعة'],'n:3':[2,'ركعة'],'n:4':[2,'ركعة'],'n:5':[2,'ركعة'],'n:6':[1,'يوم'],'n:7':[1,'يوم'],'n:8':[1,'عمل'],'a:sabah':[1,'مرة'],'a:masaa':[1,'مرة'],'a:nawm':[1,'مرة'],'a:istiqaz':[1,'مرة'],'a:free':[100,'مرة'],'q:0':[2,'صفحات'],'q:1':[3,'آيات'],'q:2':[5,'آيات'],'q:3':[3,'مرات'],'q:4':[1,'آية'],'q:5':[3,'آيات'],'q:6':[1,'حكم'],'i:1':[1,'تدريب']};
function wzItems(){const L=[];WPRAY.forEach(x=>L.push({k:'p:'+x[0],g:'الفرائض (متابعة كل صلاة منفصلة)',n:0,t:{kind:'farida',title:'صلاة '+x[1],prayer:x[0]}}));
 WNAF.forEach((x,i)=>L.push({k:'n:'+i,g:'النوافل (ليست فرائض)',t:Object.assign({kind:'nafila',title:x[0],lesson:x[1]},x[2]?{occ:x[2]}:(x[0]==='تحية المسجد'?{occ:'عند دخول المسجد'}:{}))}));
 (window.ADHKAR_SECTIONS||[]).forEach(sc=>L.push({k:'a:'+sc.id,g:'الأذكار (بمصادرها في المكتبة)',t:{kind:'dhikr',title:sc.title,note:'الأذكار بمصادرها في مكتبة الأذكار. العدد التدريبي منفصل عن العدد الوارد في المصدر.'}}));
 L.push({k:'a:free',g:'الأذكار (بمصادرها في المكتبة)',t:{kind:'dhikr',title:'ذكر حر'}});
 WQMODE.forEach((m,i)=>L.push({k:'q:'+i,g:'ورد القرآن',t:{kind:'quran',sub:m,title:m}}));
 L.push({k:'i:0',g:'طلب العلم والتدريب',n:0,t:{kind:'ilm',title:'درس طلب العلم'}});L.push({k:'i:1',g:'طلب العلم والتدريب',t:{kind:'tadrib',title:'تدريب علمي'}});
 L.push({k:'r:0',g:'محاسبة النفس',n:0,r:1,t:null});return L}
function wzSync(){if(!wz)return;const nm=document.getElementById('wz-name');if(nm)wz.name=nm.value;document.querySelectorAll('[data-wz]').forEach(el=>{const a=el.dataset.wz.split(':'),k=a.slice(1).join(':');wz.v[k]=wz.v[k]||{};wz.v[k][a[0]]=el.value})}
function vWirdWizard(){if(!wz)wz={name:'',sel:{},v:{}};const items=wzItems();let h=wBack('wird','رجوع')+'<h2 style="margin-top:0">برنامج ذاتي جديد</h2>'+wMsgBox();
 h+='<div class="card"><p class="mut">اختر ما تريد متابعته. الأعداد المكتوبة تقديرات تدريبية مبدئية قابلة للتعديل أو الحذف، وليست أعداداً شرعية. الفرض غير النافلة، والنافلة ليست إلزامية.</p><input type="text" id="wz-name" placeholder="اسم البرنامج (اختياري)" value="'+escL(wz.name)+'"><div class="row"><button class="btn" data-w="wzall">اختيار الكل</button><button class="btn" data-w="wznone">مسح الاختيار</button></div></div>';
 let g='';items.forEach(it=>{if(it.g!==g){g=it.g;h+='<h3>'+esc(g)+'</h3>'}const on=!!wz.sel[it.k],v=wz.v[it.k]||{};
  h+='<div class="card"><button class="chip'+(on?' on':'')+'" data-w="wz:'+it.k+'" aria-pressed="'+on+'">'+(on?'✓ ':'')+esc(it.t?it.t.title:'محاسبة النفس اليومية (أسئلة اختيارية)')+'</button>';
  if(on){if(it.n!==0)h+='<div class="mut" style="margin-top:6px">تقدير تدريبي مبدئي قابل للتعديل (ليس عدداً شرعياً، غيّره أو امسحه)</div><input type="number" inputmode="numeric" min="1" max="99999" data-wz="t:'+it.k+'" value="'+escL(v.t!==undefined?v.t:(WEST[it.k]?WEST[it.k][0]:''))+'" style="max-width:150px" aria-label="العدد">';
   h+='<div class="mut" style="margin-top:6px">وقت التذكير (اختياري)</div><input type="time" dir="ltr" data-wz="m:'+it.k+'" value="'+escL(v.m||'')+'" aria-label="الوقت">'}
  h+='</div>'});
 h+='<div class="row"><button class="btn pri" data-w="wzcreate">إنشاء البرنامج</button><button class="btn" data-go="wird">إلغاء</button></div>';return h}
function wzCreate(){wzSync();const w=wW(),items=wzItems().filter(i=>wz.sel[i.k]);if(!items.length){wMsg='اختر ورداً واحداً على الأقل.';render();return}
 const np=WC.newProg({name:(wz.name||'').trim().slice(0,60)||'برنامجي'+(w.programs.length?' '+AR(w.programs.length+1):''),source:'self'});let n=0;const k=wToday();
 items.forEach(it=>{const v=wz.v[it.k]||{},tm=/^\d{2}:\d{2}$/.test(v.m||'')?v.m:'';if(it.r){if(tm){w.set.times.reckon=tm;w.set.on=true}return}
  const t=Object.assign({by:'self'},it.t);const E=WEST[it.k],raw=v.t!==undefined?v.t:(E?E[0]:''),tg=parseInt(raw,10);if(it.n!==0&&tg>=1&&tg<=99999){t.target=tg;if(E){t.unit=E[1];if(E[0]===tg)t.est=1}}if(it.k==='i:0'){t.minutes=20;t.est=1}if(tm)t.time=tm;WC.addTask(np,k,t,'برنامج ذاتي');n++});
 w.programs.push(np);w.active=np.id;WC.logChange(w,np.id,'أنت','أنشأ برنامجاً ذاتياً من '+AR(n)+' ورداً');save();wSync();wz=null;wMsg='أُنشئ برنامجك وظهر في محاسبة اليوم.';go('wird')}
function vWirdReceive(){let h=wBack('wird','رجوع')+'<h2 style="margin-top:0">استلام برنامج من الأستاذ</h2>'+wMsgBox();
 if(!wRcv){return h+'<div class="card"><p class="mut">الصق رمز البرنامج الذي أرسله لك أستاذك، ثم اعرض تفاصيله قبل القبول.</p><textarea id="wrcv" dir="ltr" placeholder="WIRD1..."></textarea><button class="btn pri" data-w="rcvview">عرض التفاصيل</button></div>'}
 const o=wRcv,w=wW(),ex=w.programs.find(x=>x.id===o.id);
 h+='<div class="card"><b>'+escL(o.name||'برنامج')+'</b>'+(ex?'<div class="mut">تحديث لبرنامج موجود: يسري من اليوم ولا يغير سجل الأيام السابقة.</div>':'')+'<div class="mut">الأستاذ: '+escL(o.teacher||'غير مذكور')+'<br>الطالب: '+escL(o.student||'-')+'<br>المدة: من '+esc(o.start||'-')+' إلى '+esc(o.end||'بلا تاريخ نهاية')+' | الإصدار '+AR(o.ver||1)+'</div>'+(o.goals?'<p>'+escL(o.goals)+'</p>':'')+'</div>';
 h+='<h3>المهام ('+AR(o.tasks.length)+')</h3>'+o.tasks.map(t=>'<div class="card"><b>'+escL(t.title||t.sub||'ورد')+'</b> <span class="tag">'+esc(WC.KINDS[t.kind]||'')+'</span><div class="mut">'+(t.target!=null?'العدد المطلوب حسب تحديد الأستاذ: '+AR(t.target)+(t.unit?' '+escL(t.unit):''):'بلا عدد محدد')+(t.time?' | الوقت '+esc(t.time):'')+(t.days&&t.days.length?' | '+t.days.map(d=>WDAYS[d]).join('، '):'')+'</div></div>').join('');
 return h+'<div class="row"><button class="btn pri" data-w="rcvaccept">قبول البرنامج</button><button class="btn" data-w="rcvreject">رفض</button></div>'}
/* ===== عباداتي: تقويم، قرآن، أذكار بمصادرها، أعمال إضافية، محاسبة، تقرير ===== */
function wX(){const w=wW();const x=w.ext||(w.ext={});['qd','ad','dd','eod','qg'].forEach(k=>{if(!x[k]||typeof x[k]!=='object'||Array.isArray(x[k]))x[k]={}});if(!Array.isArray(x.deeds))x.deeds=[];return x}
const WQ0=()=>({pages:0,juz:0,hifz:0,rev:0,tasm:0,tath:0,s:{}});
function wQDr(k){const q=wX().qd[k];return q?Object.assign(WQ0(),q,{s:q.s||{}}):WQ0()}
function wQDw(k){const x=wX();return x.qd[k]||(x.qd[k]=WQ0())}
const WDEEDS=[['d:dua','الدعاء'],['d:sadaqa','الصدقة'],['d:rahim','صلة الرحم'],['d:wal','بر الوالدين'],['d:ilm','طلب العلم الشرعي'],['d:dars','حضور درس علم'],['d:kitab','قراءة كتاب شرعي'],['d:hadith','حفظ حديث نبوي'],['d:hrev','مراجعة حديث محفوظ'],['d:amr','الأمر بالمعروف والنهي عن المنكر بضوابطه'],['d:khayr','أعمال الخير اليومية']];
function wMonthCal(p,key){const w=wW(),t=wToday(),a=key.split('-'),y=+a[0],m=+a[1],first=y+'-'+p2(m)+'-01',n=new Date(y,m,0).getDate(),last=y+'-'+p2(m)+'-'+p2(n);
 const off=(WC.dow(first)+1)%7,H=['س','ح','ن','ث','ر','خ','ج'];
 let h='<div class="card"><div class="srow" style="border:0;padding:0"><button class="chip" data-w="day:'+WC.addDays(first,-1)+'" aria-label="الشهر السابق">›</button><b>'+esc(new Date(y,m-1,15).toLocaleDateString('ar',{month:'long',year:'numeric'}))+'</b><button class="chip" data-w="day:'+WC.addDays(last,1)+'"'+(last<t?'':' disabled')+' aria-label="الشهر التالي">‹</button></div><div class="wcal">'+H.map(x=>'<i class="wcl">'+x+'</i>').join('');
 for(let i=0;i<off;i++)h+='<i></i>';
 for(let d=1;d<=n;d++){const k=y+'-'+p2(m)+'-'+p2(d);let st=null;if(k<=t&&k>=p.start)st=WC.dayStats(w,p,k);const rec=st&&st.recorded>0&&st.pct!=null;const al=rec?(0.2+0.7*st.pct/100).toFixed(2):0;
  h+='<button class="wcd'+(k===key?' sel':'')+(k===t?' today':'')+'" data-w="day:'+k+'" style="'+(rec?'background:rgba(201,162,75,'+al+')':'')+'" aria-label="'+k+(rec?' '+st.pct+'٪':' غير مسجل')+'">'+AR(d)+'</button>'}
 return h+'</div><div class="mut">اللون الذهبي الأغمق نسبة أعلى. اليوم بلا لون معناه غير مسجل، وليس أنه لم يتم.</div></div>'}
function wEncourage(stt,p,key){let m;if(!stt.total||!stt.recorded)m='ابدأ بتسجيل ما أنجزته اليوم. وما لم تسجله يبقى «غير مسجل».';else if(stt.pct>=100)m='أتممت ما سجلته لهذا اليوم، فالحمد لله. واصل بهدوء.';else if(stt.pct>=50)m='أنت في طريقك. أكمل ما بقي بقدر طاقتك.';else m='ابدأ بأيسر ما تقدر عليه، ثم زد بالتدريج.';return '<div class="card"><p style="margin:0">'+m+'</p></div>'}
function wXRow(id,ico,title,sum,body){const op=!!wDOpen[id];return '<div class="card wrow"><button class="wrow-h" data-w="xo:'+id+'" aria-expanded="'+op+'"><span class="wico">'+ico+'</span><b>'+title+'</b>'+(sum?'<span class="tag">'+sum+'</span>':'')+'<span>'+(op?'▴':'▾')+'</span></button>'+(op?'<div class="wrow-b">'+body()+'</div>':'')+'</div>'}
function wCtr(f,label,unit,steps,q,ed){return '<div class="srow"><div><b>'+label+'</b><div class="mut">'+AR(q[f])+' '+unit+'</div></div><div class="row">'+steps.map(s=>'<button class="btn'+(s>0?' pri':'')+'" data-w="qx:'+f+':'+s+'"'+(ed?'':' disabled')+'>'+(s>0?'+':'−')+AR(Math.abs(s))+'</button>').join('')+'</div></div>'}
function wQuranBody(key,ed){const q=wQDr(key),g=wX().qg.pages;let h='<h3 style="margin-top:0">القراءة</h3>'+wCtr('pages','الصفحات المقروءة','صفحة',[-1,1],q,ed)+'<div class="srow"><div><b>هدفي اليومي (صفحات)</b><div class="mut">'+(g?'المقروء '+AR(q.pages)+' والمتبقي '+AR(Math.max(0,g-q.pages)):'اكتب هدفاً شخصياً أو اتركه فارغاً')+'</div></div><input type="number" inputmode="numeric" min="1" max="604" data-wqg="1" value="'+(g||'')+'" style="max-width:90px" aria-label="هدف الصفحات"></div>'+wCtr('juz','الأجزاء المقروءة (يمكن نصف جزء)','جزء',[-0.5,0.5,1],q,ed);
 h+='<h3>الحفظ والمراجعة (منفصلان عن القراءة)</h3>'+wCtr('hifz','حفظ جديد','آية',[-1,1,5],q,ed)+wCtr('rev','مراجعة محفوظ سابق','آية',[-1,1,5],q,ed)+wCtr('tasm','تسميع','مرة',[-1,1],q,ed)+wCtr('tath','تثبيت الحفظ','مرة',[-1,1],q,ed);
 const tot=Object.values(q.s).reduce((n,v)=>n+(+v||0),0),so=!!wDOpen['x:sur'];
 h+='<button class="btn" data-w="xo:x:sur" aria-expanded="'+so+'" style="width:100%;margin-top:8px">'+(so?'إخفاء':'عرض')+' قائمة السور وصفحات كل سورة ('+AR(tot)+' صفحة اليوم)</button>';
 if(so){h+='<p class="mut">اكتب عدد الصفحات التي قرأتها اليوم من كل سورة. المجموع التراكمي يظهر بجانبها ليسهل الاستكمال في يوم آخر.</p>'+WSUR.map((s,i)=>{const cum=Object.keys(wX().qd).reduce((n,k)=>n+(+((wX().qd[k].s||{})[s])||0),0);return '<div class="srow"><div>'+AR(i+1)+'. '+esc(s)+(cum?'<div class="mut">إجمالي المسجل: '+AR(cum)+' صفحة</div>':'')+'</div><input type="number" inputmode="decimal" min="0" max="700" step="0.5" data-wsq="'+esc(s)+'" value="'+escL(q.s[s]||'')+'" style="max-width:90px" aria-label="صفحات '+esc(s)+'"'+(ed?'':' disabled')+'></div>'}).join('')}
 return h}
function wAdhkarBody(key,ed){const A=wX().ad[key]||{};let h='<p class="mut">الأذكار هنا بمصادرها. العدد المعروض هو العدد الوارد في المصدر إن كان له عدد، وما بلا عدد محدد في مصدره لا أفرض عليه عدداً. لا يظهر ذكر بلا مصدر.</p>';
 (window.ADHKAR_SECTIONS||[]).forEach(sc=>{const items=sc.items.map((it,i)=>[it,i]).filter(x=>x[0].s);if(!items.length)return;const id='x:ad:'+sc.id,op=!!wDOpen[id];const dn=items.filter(x=>{const c=+x[0].c;return c>0&&(+A[sc.id+'|'+x[1]]||0)>=c}).length;
  h+='<button class="btn" data-w="xo:'+id+'" aria-expanded="'+op+'" style="width:100%;margin-top:6px">'+esc(sc.title)+' ('+AR(items.length)+')'+(dn?' - أُتم '+AR(dn):'')+'</button>';
  if(op)h+=items.map(x=>{const it=x[0],k=sc.id+'|'+x[1],n=+A[k]||0,c=+it.c>0?+it.c:0;return '<div class="card"><div style="line-height:1.9">'+escL(it.t)+'</div><div class="mut">المصدر: '+escL(it.s)+'<br>'+(c?'العدد الوارد في المصدر: '+AR(c):'بلا عدد محدد في المصدر')+'</div><div class="row"><span class="tag'+(c&&n>=c?' gold':'')+'">'+AR(n)+(c?' / '+AR(c):'')+'</span><button class="btn pri" data-w="ak:'+k+':1"'+(ed?'':' disabled')+'>+١</button><button class="btn" data-w="ak:'+k+':-1"'+(ed?'':' disabled')+'>−</button></div></div>'}).join('')});
 return h}
function wDeedsBody(key,ed){const x=wX(),D=x.dd[key]||{};const all=WDEEDS.concat(x.deeds.map(d=>[d.id,d.t,1]));let h='<p class="mut">سجّل ما فعلته. ما لم تسجله يبقى «غير مسجل»، لا «لم يتم».</p>'+all.map(d=>'<div class="srow"><div>'+escL(d[1])+(D[d[0]]?'':' <span class="mut">(غير مسجل)</span>')+'</div><div class="row"><button class="wchk'+(D[d[0]]?' on':'')+'" data-w="dd:'+d[0]+'" role="checkbox" aria-checked="'+!!D[d[0]]+'" aria-label="'+escL(d[1])+'"'+(ed?'':' disabled')+'>'+(D[d[0]]?'✓':'')+'</button>'+(d[2]?'<button class="wchk" data-w="dddel:'+d[0]+'" aria-label="حذف">×</button>':'')+'</div></div>').join('');
 return h+'<div class="row"><input type="text" id="wdn" placeholder="إضافة عمل شخصي" maxlength="80"><button class="btn pri" data-w="ddadd">إضافة</button></div>'}
function wEodBody(key,ed){const x=wX();return '<p class="mut">محاسبة شخصية مختصرة. تبقى عندك، ولا تُشارك إلا إذا اخترت.</p><textarea data-weod="1" style="min-height:90px" placeholder="اكتب بإيجاز..."'+(ed?'':' disabled')+'>'+escL(x.eod[key]||'')+'</textarea>'}
function wExtraRows(key,ed){const w=wW(),x=wX(),q=wQDr(key),A=x.ad[key]||{},D=x.dd[key]||{};
 const nAd=Object.values(A).filter(v=>v>0).length,nD=Object.values(D).filter(Boolean).length,tD=WDEEDS.length+x.deeds.length;
 return wXRow('x:quran','📖','عدّاد القرآن: صفحات وأجزاء وسور',q.pages||q.juz?AR(q.pages)+' ص':'',()=>wQuranBody(key,ed))+
 wXRow('x:adhkar','📿','الأذكار بمصادرها',nAd?AR(nAd)+' مسجل':'',()=>wAdhkarBody(key,ed))+
 wXRow('x:deeds','🤲','أعمال إضافية',AR(nD)+'/'+AR(tD),()=>wDeedsBody(key,ed))+
 wXRow('x:eod','🌙','كيف كان يومك مع الله؟',x.eod[key]?'مكتوبة':'',()=>wEodBody(key,ed))}
/* التقرير */
function wRangeDays(p,n){const t=wToday(),L=[];for(let i=n-1;i>=0;i--){const k=WC.addDays(t,-i);if(k>=p.start)L.push(k)}return L}
const WKL={farida:'الفرائض',nafila:'النوافل',dhikr:'الأذكار (برنامجك)',quran:'ورد القرآن',ilm:'طلب العلم',tadrib:'التدريب',akhlaq:'الأخلاق',tawba:'التوبة والاستغفار'};
function wKindDay(st,k){const L=st.items.filter(i=>i.task.kind===k&&!(i.task.occ&&!(i.entry&&i.entry.state)));if(!L.length)return null;const rec=L.some(i=>i.entry&&i.entry.state);const act=k==='farida'?L.every(i=>i.state==='done'):L.some(i=>i.state==='done');return {rec,act}}
function wRepPeriod(p,n){const w=wW(),x=wX(),days=wRangeDays(p,n);if(!days.length)return '<div class="card mut">لا أيام في هذه الفترة بعد.</div>';let h='';const Y=days.length;
 const sts=days.map(k=>WC.dayStats(w,p,k));const recd=sts.filter(s=>s.recorded>0&&s.pct!=null);
 h+='<div class="card"><b>الانتظام لا كثرة الأرقام</b><div class="mut">الفترة: '+AR(Y)+' يوماً. أيام لها تسجيل: '+AR(recd.length)+'. أيام غير مسجلة: '+AR(Y-recd.length)+'.</div></div>';
 const rows=[];Object.keys(WKL).forEach(k=>{let a=0,r=0,tot=0;sts.forEach(s=>{const d=wKindDay(s,k);if(!d)return;tot++;if(d.rec)r++;if(d.act)a++});if(tot)rows.push({l:WKL[k],a,r,tot})});
 let qa=0,qr=0,ha=0,ra=0;days.forEach(k=>{const q=wQDr(k);if(q.pages>0||q.juz>0||Object.keys(q.s).length)qa++;if(q.hifz>0)ha++;if(q.rev>0||q.tasm>0||q.tath>0)ra++});
 rows.push({l:'قراءة القرآن (العداد)',a:qa,tot:Y,r:null});rows.push({l:'الحفظ الجديد',a:ha,tot:Y,r:null});rows.push({l:'المراجعة والتسميع والتثبيت',a:ra,tot:Y,r:null});
 const adD=days.filter(k=>Object.values(x.ad[k]||{}).some(v=>v>0)).length;rows.push({l:'الأذكار بمصادرها (العداد)',a:adD,tot:Y,r:null});
 const dD=days.filter(k=>Object.values(x.dd[k]||{}).some(Boolean)).length;rows.push({l:'الأعمال الإضافية',a:dD,tot:Y,r:null});
 h+=rows.map(r=>'<div class="card"><b>'+esc(r.l)+'</b><div class="mut">انتظم في '+AR(r.a)+' من '+AR(r.tot)+' يوماً'+(r.r!=null?'، لها تسجيل في '+AR(r.r)+' يوماً':'')+'</div>'+wBar(Math.round(r.a/r.tot*100))+'</div>').join('');
 const rk=rows.filter(r=>r.tot>=3).map(r=>Object.assign({f:r.a/r.tot},r)).sort((a,b)=>b.f-a.f);
 if(rk.length>1&&rk[0].f>0)h+='<div class="card"><b>الأكثر انتظاماً:</b> '+esc(rk[0].l)+'<br><b>تحتاج إلى عناية:</b> '+esc(rk[rk.length-1].l)+'<div class="mut">ترتيب بحسب أيام الانتظام المسجلة فقط، وهو لتنظيمك لا حكم على أحد.</div></div>';
 if(recd.length>=4){const hf=Math.floor(recd.length/2),a1=recd.slice(0,hf).reduce((n,s)=>n+s.pct,0)/hf,a2=recd.slice(hf).reduce((n,s)=>n+s.pct,0)/(recd.length-hf),d=Math.round(a2-a1);h+='<div class="card"><b>التطور</b><div class="mut">متوسط النصف الأول '+wPct(Math.round(a1))+'، والثاني '+wPct(Math.round(a2))+'. '+(d>=5?'تحسن في الانتظام.':d<=-5?'قلّ التسجيل أو الإنجاز، وقد يكون لذلك أسباب. خفّف واستمر.':'ثبات في الانتظام.')+'</div></div>'}
 return h}
function wRepDay(p,key){const w=wW(),x=wX(),st=WC.dayStats(w,p,key),pk=WC.addDays(key,-1),ps=pk>=p.start?WC.dayStats(w,p,pk):null,r7=wRangeDays(p,8).filter(k=>k<key).map(k=>WC.dayStats(w,p,k)).filter(s=>s.recorded>0&&s.pct!=null);
 let h='<div class="card"><b>'+esc(wGreg(key))+'</b><div class="mut">'+esc(wHijri(key))+'</div><div style="font-size:1.6rem;font-weight:700">'+wPct(st.pct)+'</div>'+wBar(st.pct||0)+'<div class="mut">مكتملة كلياً '+AR(st.full)+' من '+AR(st.total)+'، المتبقي '+AR(st.left)+'</div></div>';
 const L=n=>{const r=st.items.filter(i=>i.task.kind===n);return r};
 h+='<h3>ما سجلته في برنامجك</h3>'+st.items.map(i=>{const nm=(i.entry&&i.entry.snap&&i.entry.snap.title)||i.task.title;let s;if(!(i.entry&&i.entry.state)&&!(i.entry&&i.entry.done))s=i.task.occ?'عند المناسبة':'غير مسجلة';else if(i.state==='done')s='أتممت';else if(i.state==='part'||i.state==='prog')s='جزئي '+wPct(Math.round((i.frac||0)*100));else if(i.state==='miss')s=i.prayer?'فاتتني':'لم تتم (سجلتها أنت)';else s=(i.prayer?WC.PST[i.state]:WC.ST[i.state])||'';return '<div class="srow"><div>'+escL(nm)+'</div><span class="tag'+(i.state==='done'?' gold':'')+'">'+esc(s)+'</span></div>'}).join('');
 const q=wQDr(key),qa=[];if(q.pages)qa.push('قراءة '+AR(q.pages)+' صفحة');if(q.juz)qa.push(AR(q.juz)+' جزء');Object.keys(q.s).forEach(s=>qa.push(s+': '+AR(q.s[s])+' ص'));
 h+='<h3>القرآن</h3><div class="card"><div>القراءة: '+(qa.length?esc(qa.join('، ')):'غير مسجلة')+'</div><div>الحفظ الجديد: '+(q.hifz?AR(q.hifz)+' آية':'غير مسجل')+'</div><div>المراجعة: '+(q.rev||q.tasm||q.tath?[q.rev?'مراجعة '+AR(q.rev)+' آية':'',q.tasm?'تسميع '+AR(q.tasm)+' مرة':'',q.tath?'تثبيت '+AR(q.tath)+' مرة':''].filter(Boolean).join('، '):'غير مسجلة')+'</div></div>';
 const A=x.ad[key]||{},ad=[];(window.ADHKAR_SECTIONS||[]).forEach(sc=>sc.items.forEach((it,i)=>{const n=+A[sc.id+'|'+i]||0;if(n>0){const c=+it.c>0?+it.c:0;ad.push((c&&n>=c?'أُتم: ':'')+(sc.title)+' ('+AR(n)+(c?'/'+AR(c):'')+')')}}));
 h+='<h3>الأذكار بمصادرها</h3><div class="card">'+(ad.length?esc(ad.join('، ')):'غير مسجلة')+'</div>';
 const D=x.dd[key]||{},dn=WDEEDS.concat(x.deeds.map(d=>[d.id,d.t])).filter(d=>D[d[0]]).map(d=>d[1]);h+='<h3>أعمال إضافية</h3><div class="card">'+(dn.length?escL(dn.join('، ')):'غير مسجلة')+'</div>';
 h+='<h3>مقارنة</h3><div class="card"><div class="mut">'+(ps&&ps.recorded&&ps.pct!=null&&st.pct!=null?'أمس '+wPct(ps.pct)+(st.pct>ps.pct?'، واليوم أعلى.':st.pct<ps.pct?'، واليوم أقل.':'، واليوم مثله.'):'لا تسجيل أمس للمقارنة.')+'<br>'+(r7.length&&st.pct!=null?'متوسط أيامك المسجلة السابقة '+wPct(Math.round(r7.reduce((n,s)=>n+s.pct,0)/r7.length)):'')+'</div></div>';
 h+='<h3>كيف كان يومك مع الله؟</h3><div class="card">'+(x.eod[key]?escL(x.eod[key]).replace(/\n/g,'<br>'):'<span class="mut">لم تكتب محاسبة اليوم.</span>')+'</div>';
 return h+'<p class="mut">ما لم يُسجَّل يظهر «غير مسجلة»، ولا يعني أنه لم يُفعل.</p>'}
let wAtr='day';
function vWirdAtr(){const p=wProg();let h=wBack('wird')+'<h2 style="margin-top:0">تقرير عباداتي</h2>'+wMsgBox();if(!p)return h+wNeedProg();
 h+='<div class="chips">'+[['day','اليوم'],['week','أسبوعي'],['month','شهري']].map(c=>'<button class="chip'+(wAtr===c[0]?' on':'')+'" data-w="atr:'+c[0]+'">'+c[1]+'</button>').join('')+'</div>';
 return h+(wAtr==='day'?wRepDay(p,wDay):wRepPeriod(p,wAtr==='week'?7:30))+'<p class="mut">التقرير لتنظيمك، لا حكم على عبادتك ولا قبولها.</p>'}
function wirdView(){const a=R.a;switch(a){case 'day':return vWirdDay();case 'cat':return vWirdCat();case 'counter':return vWirdCounter();case 'reckon':return vWirdReckon();case 'reports':return vWirdReports();case 'prog':return vWirdProg();case 'task':return vWirdTask();case 'teacher':return vWirdTeacher();case 'set':return vWirdSet();case 'log':return vWirdLog();case 'atr':return vWirdAtr();case 'wizard':return vWirdWizard();case 'receive':return vWirdReceive();default:return vWirdHome()}}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-w]');if(!t||t.disabled)return;ev.preventDefault();const dd=t.dataset,act=dd.w;
 try{wAct(act,dd)}catch(e){toast('تعذر تنفيذ الأمر')}
 if(dd.go){ev.stopImmediatePropagation();go(dd.go);return}
 if(act.indexOf('day:')===0)render()});
document.addEventListener('change',ev=>{const el=ev.target;if(!el.dataset)return;
 if(el.dataset.wsq!==undefined){if(!wEditable(wDay)){return}const q=wQDw(wDay),v=parseFloat(el.value);if(v>0&&v<=700)q.s[el.dataset.wsq]=v;else delete q.s[el.dataset.wsq];save();render();return}
 if(el.dataset.wqg){const v=parseInt(el.value,10),x=wX();if(v>=1&&v<=604)x.qg.pages=v;else delete x.qg.pages;save();render();return}
 if(el.dataset.weod){if(!wEditable(wDay))return;wX().eod[wDay]=el.value.slice(0,2000);save();toast('حُفظت محاسبتك');return}
if(el.dataset.wtime){const w=wW(),m=/^(\d{2}):(\d{2})$/.exec(el.value);w.set.times[el.dataset.wtime]=m?el.value:null;if(m&&!w.set.on){w.set.on=true}save();wSync();render();return}
 if(el.dataset.wf==='litem'&&wF){wF.litem=el.value}});
document.addEventListener('input',ev=>{const el=ev.target;if(el&&el.dataset&&el.dataset.wf&&wF)wF[el.dataset.wf]=el.value});
