let lang="en";
let currentCase = null;
let time=60, score=0, opened=0, timerId=null, finished=false;

const cases=[
{
 title:{en:"THE MISSING PRESENTATION",ar:"العرض التقديمي المفقود"},
 briefing:{en:"Ten minutes before an IEEE TU event, the presentation file disappeared from the event laptop. Nobody deleted it. Four clues are waiting.",ar:"قبل بداية فعالية IEEE TU بعشر دقائق، اختفى ملف العرض التقديمي من جهاز الفعالية. لا أحد حذفه. أمامك أربعة أدلة."},
 clues:[
  {icon:"💻",title:{en:"Laptop Log",ar:"سجل الجهاز"},text:{en:"The file was last opened at 6:42 PM — exactly when the laptop changed networks.",ar:"آخر مرة فُتح فيها الملف كانت 6:42 مساءً — في نفس لحظة تغيّر اتصال الجهاز بالشبكة."}},
  {icon:"📶",title:{en:"Network Alert",ar:"تنبيه الشبكة"},text:{en:"The laptop briefly connected to a guest Wi‑Fi network with no internet access.",ar:"اتصل الجهاز للحظات بشبكة الضيوف، ولم يكن لديها اتصال بالإنترنت."}},
  {icon:"🗂️",title:{en:"File History",ar:"سجل الملفات"},text:{en:"The presentation was moved to the Downloads folder, not deleted.",ar:"تم نقل العرض إلى مجلد التنزيلات، ولم يتم حذفه."}},
  {icon:"🔌",title:{en:"USB Notice",ar:"تنبيه USB"},text:{en:"A USB drive was connected at 6:43 PM and removed 8 seconds later.",ar:"تم توصيل وحدة USB الساعة 6:43 مساءً ثم إزالتها بعد 8 ثوانٍ."}}
 ],
 answers:[
  {en:"The file was accidentally moved during a USB transfer.",ar:"تم نقل الملف بالخطأ أثناء استخدام وحدة USB.",correct:true},
  {en:"The network deleted the presentation.",ar:"الشبكة حذفت العرض التقديمي.",correct:false},
  {en:"The laptop battery erased the file.",ar:"بطارية الجهاز حذفت الملف.",correct:false}
 ]
},
{
 title:{en:"THE GHOST ACCOUNT",ar:"الحساب الغامض"},
 briefing:{en:"A strange account appeared in the club's event dashboard. It logged in once, changed nothing, and vanished. Your job: identify how it got there.",ar:"ظهر حساب غريب في لوحة فعالية النادي. سجّل الدخول مرة واحدة، ولم يغيّر شيئًا، ثم اختفى. مهمتك: اكتشف كيف ظهر."},
 clues:[
  {icon:"👤",title:{en:"Account Log",ar:"سجل الحساب"},text:{en:"The account was created at 2:14 PM using the public event registration form.",ar:"تم إنشاء الحساب الساعة 2:14 ظهرًا باستخدام نموذج التسجيل العام للفعالية."}},
  {icon:"📍",title:{en:"Location",ar:"الموقع"},text:{en:"Its login came from the same network used by the event check-in tablet.",ar:"تم تسجيل الدخول من نفس الشبكة المستخدمة في جهاز تسجيل حضور الفعالية."}},
  {icon:"📝",title:{en:"Form Entry",ar:"بيانات التسجيل"},text:{en:"One registration entry contains an extra space in the email field.",ar:"يوجد في أحد التسجيلات فراغ زائد داخل خانة البريد الإلكتروني."}},
  {icon:"🔐",title:{en:"Permissions",ar:"الصلاحيات"},text:{en:"The account received only attendee-level permissions.",ar:"الحساب حصل فقط على صلاحيات مستوى الحضور."}}
 ],
 answers:[
  {en:"A registration form entry automatically created the account.",ar:"أحد تسجيلات نموذج الحضور أنشأ الحساب تلقائيًا.",correct:true},
  {en:"An admin account was hacked.",ar:"تم اختراق حساب أحد المسؤولين.",correct:false},
  {en:"The Wi‑Fi created a new account by itself.",ar:"شبكة Wi‑Fi أنشأت حسابًا من تلقاء نفسها.",correct:false}
 ]
},
{
 title:{en:"THE FROZEN WEBSITE",ar:"الموقع المتجمّد"},
 briefing:{en:"The IEEE TU event website suddenly stopped updating. The old page still loads, but new announcements never appear.",ar:"توقف موقع فعالية IEEE TU فجأة عن التحديث. الصفحة القديمة تعمل، لكن الإعلانات الجديدة لا تظهر."},
 clues:[
  {icon:"🌐",title:{en:"Browser Check",ar:"فحص المتصفح"},text:{en:"Different browsers show the same old version of the page.",ar:"المتصفحات المختلفة تعرض نفس النسخة القديمة من الصفحة."}},
  {icon:"☁️",title:{en:"Deployment Log",ar:"سجل النشر"},text:{en:"The latest deployment finished successfully at 4:08 PM.",ar:"آخر عملية نشر اكتملت بنجاح الساعة 4:08 مساءً."}},
  {icon:"📦",title:{en:"Build Folder",ar:"مجلد البناء"},text:{en:"The new announcement exists inside the project build folder.",ar:"الإعلان الجديد موجود داخل مجلد المشروع بعد البناء."}},
  {icon:"🔗",title:{en:"Domain Record",ar:"سجل النطاق"},text:{en:"The domain still points to an older hosting target.",ar:"النطاق ما زال يشير إلى استضافة قديمة."}}
 ],
 answers:[
  {en:"The domain is still pointing to the old hosting target.",ar:"النطاق ما زال يشير إلى الاستضافة القديمة.",correct:true},
  {en:"The announcement was never written.",ar:"الإعلان لم تتم كتابته أصلًا.",correct:false},
  {en:"All browsers are broken.",ar:"جميع المتصفحات تعطلت.",correct:false}
 ]
},
{
 title:{en:"THE SLOW ROBOT",ar:"الروبوت البطيء"},
 briefing:{en:"The club's event chatbot suddenly takes 12 seconds to answer a simple message. Find the bottleneck before the demo starts.",ar:"أصبح بوت فعالية النادي يستغرق 12 ثانية للرد على رسالة بسيطة. اكتشف سبب البطء قبل بدء العرض."},
 clues:[
  {icon:"⏱️",title:{en:"Response Time",ar:"زمن الاستجابة"},text:{en:"The chatbot itself generates the answer in under one second.",ar:"البوت نفسه يولّد الإجابة في أقل من ثانية."}},
  {icon:"📡",title:{en:"API Log",ar:"سجل الواجهة البرمجية"},text:{en:"One external request takes almost 11 seconds.",ar:"هناك طلب خارجي واحد يستغرق قرابة 11 ثانية."}},
  {icon:"🔁",title:{en:"Retry",ar:"إعادة المحاولة"},text:{en:"The app retries the same request twice when it times out.",ar:"التطبيق يعيد نفس الطلب مرتين عند انتهاء المهلة."}},
  {icon:"🧩",title:{en:"Local Test",ar:"الاختبار المحلي"},text:{en:"Removing the external request makes the chatbot respond instantly.",ar:"عند إزالة الطلب الخارجي، يستجيب البوت فورًا."}}
 ],
 answers:[
  {en:"A slow external API request is causing the delay.",ar:"طلب خارجي بطيء هو سبب التأخير.",correct:true},
  {en:"The chatbot needs a bigger screen.",ar:"البوت يحتاج شاشة أكبر.",correct:false},
  {en:"The keyboard is causing the delay.",ar:"لوحة المفاتيح هي سبب التأخير.",correct:false}
 ]
},
{
 title:{en:"THE VANISHING QR",ar:"رمز QR المختفي"},
 briefing:{en:"The QR code printed for an IEEE TU activity works for some people but not others. The code itself looks fine. Find the real issue.",ar:"رمز QR المطبوع لفعالية IEEE TU يعمل مع بعض الأشخاص وليس مع آخرين. الرمز نفسه يبدو سليمًا. اكتشف المشكلة الحقيقية."},
 clues:[
  {icon:"📱",title:{en:"Phone Test",ar:"اختبار الجوال"},text:{en:"Three phones scan the QR successfully on the same table.",ar:"ثلاثة جوالات تقرأ الرمز بنجاح على نفس الطاولة."}},
  {icon:"🔗",title:{en:"Link Check",ar:"فحص الرابط"},text:{en:"The QR points to a page that requires an internet connection.",ar:"الرمز يفتح صفحة تحتاج اتصالًا بالإنترنت."}},
  {icon:"📶",title:{en:"Venue Wi‑Fi",ar:"شبكة المكان"},text:{en:"The event room has weak cellular coverage and the guest Wi‑Fi blocks the page.",ar:"تغطية الجوال ضعيفة داخل القاعة وشبكة الضيوف تمنع فتح الصفحة."}},
  {icon:"🖨️",title:{en:"Print Test",ar:"اختبار الطباعة"},text:{en:"A close-up scan shows the printed QR has sharp, readable edges.",ar:"الفحص القريب يوضح أن الرمز المطبوع واضح وحوافه قابلة للقراءة."}}
 ],
 answers:[
  {en:"The QR is fine; the network is blocking the destination page.",ar:"الـQR سليم؛ المشكلة أن الشبكة تمنع فتح الصفحة.",correct:true},
  {en:"The QR was printed upside down.",ar:"تمت طباعة الـQR بالمقلوب.",correct:false},
  {en:"The phones have different cameras.",ar:"كاميرات الجوالات مختلفة.",correct:false}
 ]
},
{
 title:{en:"THE SMART LOCKOUT",ar:"القفل الذكي"},
 briefing:{en:"The event check-in tablet suddenly locks itself during registration. No one changed the password. Four clues reveal what happened.",ar:"أصبح جهاز تسجيل حضور الفعالية مقفلاً فجأة. لم يغيّر أحد كلمة المرور. أربعة أدلة تكشف ما حدث."},
 clues:[
  {icon:"🔒",title:{en:"Security Log",ar:"سجل الأمان"},text:{en:"Five incorrect PIN attempts were recorded in under one minute.",ar:"تم تسجيل خمس محاولات PIN خاطئة خلال أقل من دقيقة."}},
  {icon:"👆",title:{en:"Touch Log",ar:"سجل اللمس"},text:{en:"The attempts happened while the tablet was inside the registration stand.",ar:"حدثت المحاولات بينما كان الجهاز داخل منصة التسجيل."}},
  {icon:"🧒",title:{en:"Nearby Activity",ar:"النشاط القريب"},text:{en:"The screen was left unlocked while a demo animation was playing.",ar:"تُركت الشاشة مفتوحة بينما كان عرض تجريبي يعمل."}},
  {icon:"⚙️",title:{en:"Lock Policy",ar:"سياسة القفل"},text:{en:"The tablet automatically locks after five failed PIN attempts.",ar:"الجهاز يُقفل تلقائيًا بعد خمس محاولات PIN خاطئة."}}
 ],
 answers:[
  {en:"The demo screen received accidental touches and triggered the lock policy.",ar:"الشاشة التجريبية استقبلت لمسات بالخطأ وفعلت سياسة القفل.",correct:true},
  {en:"The battery locked the tablet.",ar:"البطارية هي التي قفلت الجهاز.",correct:false},
  {en:"The Wi‑Fi password changed the PIN.",ar:"كلمة مرور Wi‑Fi غيّرت الـPIN.",correct:false}
 ]
}
];

function $(id){return document.getElementById(id)}
function t(obj){return obj[lang]}

function applyLanguage(){
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-en]").forEach(el=>el.textContent=lang==="en"?el.dataset.en:el.dataset.ar);
 $("langBtn").textContent=lang==="en"?"العربية":"English";
 if($("game").classList.contains("active")) renderCase();
}
$("langBtn").onclick=()=>{lang=lang==="en"?"ar":"en";applyLanguage()};

function show(id){
 document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
 $(id).classList.add("active");
 window.scrollTo({top:0,behavior:"smooth"});
}

function renderCase(){
 const c=currentCase || cases[0];
 $("caseTitle").textContent=t(c.title);
 $("briefingText").textContent=t(c.briefing);
 const grid=$("clueGrid"); grid.innerHTML="";
 c.clues.forEach((clue,i)=>{
  const card=document.createElement("button");
  card.className="clue"+(i<opened?" opened":"");
  card.innerHTML=`<span class="clue-icon">${clue.icon}</span><span class="new">${i<opened?"✓":"CLUE "+(i+1)}</span><h3>${t(clue.title)}</h3><p>${i<opened?t(clue.text):(lang==="en"?"Click to inspect this evidence.":"اضغط لفحص هذا الدليل.")}</p>`;
  card.onclick=()=>openClue(i,card);
  grid.appendChild(card);
 });
 if(opened>=4){$("solveArea").classList.add("ready");renderAnswers()}
 else $("solveArea").classList.remove("ready");
 $("clueCount").textContent=`${opened}/4`;
 $("progressBar").style.width=`${(opened/4)*100}%`;
}

function openClue(i,card){
 if(finished||i>opened)return;
 if(i===opened){
  opened++;
  score+=100;
  card.classList.add("opened");
  renderCase();
 }
}

function renderAnswers(){
 const box=$("answers");
 box.innerHTML="";

 // Shuffle the answers every time they are displayed
 // so the correct answer is not always in the same position.
 const shuffledAnswers = [...currentCase.answers]
   .sort(() => Math.random() - 0.5);

 shuffledAnswers.forEach(a=>{
  const b=document.createElement("button");
  b.className="answer";
  b.textContent=t(a);
  b.onclick=()=>answer(a,b);
  box.appendChild(b);
 });
}

function answer(a,b){
 if(finished)return;
 finished=true;clearInterval(timerId);
 const buttons=document.querySelectorAll(".answer");buttons.forEach(x=>x.disabled=true);
 if(a.correct){
  score+=300+time*5;
  b.classList.add("correct");
  $("resultIcon").textContent="🕵🏻‍♀️";
  $("resultBadge").textContent=lang==="en"?"CASE CLOSED":"أُغلقت القضية";
  $("resultTitle").textContent=lang==="en"?"Case solved!":"تم حل القضية!";
  $("resultText").textContent=lang==="en"?"Excellent deduction. You connected the network change, file history and USB activity correctly.":"استنتاج ممتاز. ربطت بين تغيّر الشبكة وسجل الملف وحركة وحدة USB بشكل صحيح.";
  $("evidenceSummary").textContent=lang==="en"?"✓ All 4 clues collected":"✓ تم جمع الأدلة الأربعة";
 }else{
  b.classList.add("wrong");
  $("resultIcon").textContent="🔍";
  $("resultBadge").textContent=lang==="en"?"CASE OPEN":"القضية ما زالت مفتوحة";
  $("resultTitle").textContent=lang==="en"?"Almost!":"قريب جدًا!";
  $("resultText").textContent=lang==="en"?"The evidence points to an accidental move during the USB transfer.":"الأدلة تشير إلى أن الملف نُقل بالخطأ أثناء استخدام وحدة USB.";
  $("evidenceSummary").textContent=lang==="en"?"Review the clues and try again.":"راجع الأدلة وحاول مرة أخرى.";
 }
 $("finalScore").textContent=score;
 show("result");
}

function startGame(){
 time=60;score=0;opened=0;finished=false;
 currentCase=cases[Math.floor(Math.random()*cases.length)];
 $("timer").textContent=time;$("score").textContent=score;
 show("game");renderCase();
 clearInterval(timerId);
 timerId=setInterval(()=>{
  time--; $("timer").textContent=time;
  if(time<=0){
   clearInterval(timerId);finished=true;
   $("resultIcon").textContent="⏱️";
   $("resultBadge").textContent=lang==="en"?"TIME'S UP":"انتهى الوقت";
   $("resultTitle").textContent=lang==="en"?"The case went cold.":"انتهى وقت التحقيق.";
   $("resultText").textContent=lang==="en"?"You ran out of time. Try connecting the clues faster next time.":"انتهى الوقت. حاول ربط الأدلة بشكل أسرع في المرة القادمة.";
   $("evidenceSummary").textContent=lang==="en"?`${opened}/4 clues collected`:`تم جمع ${opened} من 4 أدلة`;
   $("finalScore").textContent=score;
   show("result");
  }
 },1000);
}
$("startBtn").onclick=startGame;
$("againBtn").onclick=startGame;
applyLanguage();
