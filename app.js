const courseMeta={algoritma:["IF251401","⌘","purple"],so:["IF251405","▣","blue"],statistika:["IF251406","▥","green"],kalkulus:["IF251403","∫","orange"],ptki:["IF251404","⌁","blue"],digital:["IF251407","▦","purple"],aljabar:["IF251402","∑","green"]};
const courses=window.UNAS_CONTENT.courses.map(m=>({id:m.id,code:courseMeta[m.id][0],name:({algoritma:"Algoritma dan Pemrograman I",so:"Sistem Operasi",statistika:"Statistika dan Probabilitas",kalkulus:"Kalkulus I",ptki:"Pengantar Teknologi Komunikasi dan Informatika",digital:"Sistem Digital",aljabar:"Aljabar Linier"})[m.id],icon:courseMeta[m.id][1],color:courseMeta[m.id][2],topics:m.topics.map(t=>t.title),source:m.source}));
const samples=Object.fromEntries(window.UNAS_CONTENT.courses.map(m=>[m.id,m.topics.flatMap(t=>t.questions.map(q=>({q:q[0],o:q[1],a:q[2],e:q[3],topic:t.title}))) ]));
const storeKey="unasLearningHubV1";
let state=JSON.parse(localStorage.getItem(storeKey)||'{"done":{},"attempts":0,"scores":[]}');
function save(){localStorage.setItem(storeKey,JSON.stringify(state));renderStats()}
function progress(c){return Math.round((state.done[c.id]||[]).length/c.topics.length*100)}
function courseCard(c){return `<article class="course-card" data-course="${c.id}"><div class="course-top"><span class="course-icon ${c.color}">${c.icon}</span><span class="course-code">${c.code}</span></div><h3>${c.name}</h3><p>${(state.done[c.id]||[]).length} dari ${c.topics.length} topik selesai</p><div class="mini-track"><div style="width:${progress(c)}%"></div></div></article>`}
function renderCourses(){document.querySelector("#dashboardCourses").innerHTML=courses.slice(0,3).map(courseCard).join("");document.querySelector("#allCourses").innerHTML=courses.map(courseCard).join("");document.querySelectorAll("[data-course]").forEach(el=>el.addEventListener("click",()=>openCourse(el.dataset.course)))}
function renderStats(){const total=courses.reduce((n,c)=>n+(state.done[c.id]||[]).length,0),max=courses.reduce((n,c)=>n+c.topics.length,0),pct=Math.round(total/max*100);document.querySelector("#learnedCount").textContent=total;document.querySelector("#practiceCount").textContent=state.attempts;document.querySelector("#averageScore").textContent=state.scores.length?Math.round(state.scores.reduce((a,b)=>a+b,0)/state.scores.length):"—";document.querySelector("#overallPercent").textContent=pct+"%";document.querySelector("#overallBar").style.width=pct+"%";document.querySelector("#overallText").textContent=total+" dari "+max+" topik telah ditandai selesai."}
function openCourse(id){
 const c=courses.find(x=>x.id===id),m=window.UNAS_CONTENT.courses.find(x=>x.id===id);
 const done=state.done[id]||[];
 document.querySelector("#courseDetail").innerHTML=`
 <div class="course-detail-head">
  <div class="eyebrow">${c.code} · SEMESTER 1</div><h1>${c.name}</h1>
  <p class="muted">Pelajari setiap topik, pahami contoh, lalu kerjakan bank soal. Progres akan tersimpan di browser ini.</p>
  <div class="source-note"><b>Status sumber:</b> ${m.source}</div>
  <b>${Math.round(done.length/c.topics.length*100)}% selesai</b><div class="progress-track"><div style="width:${Math.round(done.length/c.topics.length*100)}%"></div></div>
 </div>
 <div class="lesson-stack">${m.topics.map((t,i)=>`
  <article class="lesson-card">
   <div class="lesson-card-top"><div><span class="eyebrow">TOPIK ${String(i+1).padStart(2,"0")}</span><h3>${t.title}</h3></div>
   <label class="done-toggle"><input type="checkbox" data-topic="${i}" ${done.includes(i)?"checked":""}> Selesai</label></div>
   <p>${t.summary}</p>
   <h4>Pokok pembahasan</h4><ul>${t.points.map(p=>`<li>${p}</li>`).join("")}</ul>
   <div class="lesson-example"><b>Contoh singkat</b><p>${t.example}</p></div>
   <div class="lesson-questions"><b>${t.questions.length} soal tersedia</b><span>Kerjakan melalui menu Latihan Soal</span></div>
  </article>`).join("")}</div>`;
 document.querySelectorAll("[data-topic]").forEach(el=>el.addEventListener("change",()=>{
  state.done[id]=state.done[id]||[];const i=Number(el.dataset.topic);
  state.done[id]=el.checked?[...new Set([...state.done[id],i])]:state.done[id].filter(x=>x!==i);
  save();openCourse(id);renderCourses();
 }));
 showPage("course-detail");
}
function showPage(id){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+id));document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===id));const labels={dashboard:"Dashboard",courses:"Mata Kuliah",practice:"Latihan Soal",exam:"Simulasi Ujian",progress:"Progres Belajar",tutor:"AI Tutor","course-detail":"Detail Mata Kuliah"};document.querySelector("#pageCrumb").textContent=labels[id]||"Belajar";document.querySelector("#sidebar").classList.remove("open");if(id==="progress")renderProgress()}
function renderProgress(){const el=document.querySelector("#progressDetails");el.innerHTML=`<h3>Progres per mata kuliah</h3><div class="topic-list" style="margin-top:18px">${courses.map(c=>`<div class="topic-item"><div><b>${c.name}</b><small>${(state.done[c.id]||[]).length} dari ${c.topics.length} topik selesai</small></div><b>${progress(c)}%</b></div>`).join("")}</div><p class="muted">Jumlah latihan: ${state.attempts} · Nilai simulasi tersimpan: ${state.scores.length}</p>`}
function renderPractice(){const id=document.querySelector("#practiceCourse").value,c=courses.find(x=>x.id===id),qs=samples[id]||[];document.querySelector("#practiceContent").innerHTML=qs.map((q,i)=>`<div class="question-card"><div class="eyebrow">SOAL ${i+1}</div><p>${q.q}</p>${q.o.map((o,j)=>`<label class="option"><input type="radio" name="q${i}" value="${j}"> ${String.fromCharCode(65+j)}. ${o}</label>`).join("")}<div id="feedback${i}"></div><button class="primary-button" data-check="${i}">Periksa jawaban</button></div>`).join("")||"<p class='muted'>Belum ada latihan untuk mata kuliah ini.</p>";document.querySelectorAll("[data-check]").forEach(b=>b.addEventListener("click",()=>{const i=Number(b.dataset.check),q=qs[i],v=document.querySelector(`input[name="q${i}"]:checked`),f=document.querySelector("#feedback"+i);if(!v){f.innerHTML='<div class="feedback bad">Pilih jawaban terlebih dahulu.</div>';return}state.attempts++;save();f.innerHTML=`<div class="feedback ${Number(v.value)===q.a?"good":"bad"}">${Number(v.value)===q.a?"Benar!":"Belum tepat."} ${q.e}</div>`;b.disabled=true;b.textContent="Sudah diperiksa"}))}
function startExam(){const id=document.querySelector("#examCourse").value,qs=samples[id]||[],el=document.querySelector("#examContent");if(!qs.length){el.innerHTML="<p class='muted'>Paket soal untuk mata kuliah ini belum tersedia.</p>";return}let left=1500;el.innerHTML=`<div class="question-card"><b id="timer">25:00</b>${qs.map((q,i)=>`<p>${i+1}. ${q.q}</p>${q.o.map((o,j)=>`<label class="option"><input type="radio" name="exam${i}" value="${j}"> ${String.fromCharCode(65+j)}. ${o}</label>`).join("")}`).join("")}<button class="primary-button" id="submitExam">Kumpulkan jawaban</button></div>`;const tick=setInterval(()=>{left--;const t=document.querySelector("#timer");if(!t){clearInterval(tick);return}t.textContent=Math.floor(left/60)+":"+String(left%60).padStart(2,"0");if(left<=0){clearInterval(tick);submit()}},1000);function submit(){clearInterval(tick);let correct=0;qs.forEach((q,i)=>{const a=document.querySelector(`input[name="exam${i}"]:checked`);if(a&&Number(a.value)===q.a)correct++});const score=Math.round(correct/qs.length*100);state.scores.push(score);state.attempts+=qs.length;save();el.innerHTML=`<div class="feedback ${score>=60?"good":"bad"}"><b>Nilai simulasi: ${score}/100</b><br>${correct} dari ${qs.length} jawaban benar.</div>`;};document.querySelector("#submitExam").addEventListener("click",submit)}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.goto)));document.querySelector("#menuToggle").addEventListener("click",()=>document.querySelector("#sidebar").classList.toggle("open"));
const opts=courses.map(c=>`<option value="${c.id}">${c.name}</option>`).join("");document.querySelector("#practiceCourse").innerHTML=opts;document.querySelector("#examCourse").innerHTML=opts;document.querySelector("#practiceCourse").addEventListener("change",renderPractice);document.querySelector("#startExam").addEventListener("click",startExam);renderCourses();renderStats();renderPractice();

// AI Tutor: berkomunikasi dengan backend; API key hanya berada di server.
const chatHistory=[];
const chatForm=document.querySelector("#chatForm");
const chatInput=document.querySelector("#chatInput");
const chatMessages=document.querySelector("#chatMessages");
function addChatBubble(text,kind){const bubble=document.createElement("div");bubble.className="chat-bubble "+kind;bubble.textContent=text;chatMessages.appendChild(bubble);chatMessages.scrollTop=chatMessages.scrollHeight;return bubble}
chatForm.addEventListener("submit",async event=>{
 event.preventDefault();
 const message=chatInput.value.trim();
 if(!message)return;
 chatInput.value="";
 addChatBubble(message,"user");
 chatHistory.push({role:"user",content:message});
 const pending=addChatBubble("Sedang menyiapkan penjelasan...","assistant");
 const sendButton=chatForm.querySelector("button");
 sendButton.disabled=true;
 try{
  const response=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:chatHistory.slice(-12)})});
  const data=await response.json();
  if(!response.ok)throw new Error(data.detail||"Layanan AI belum siap. Periksa konfigurasi server.");
  pending.textContent=data.reply;
  chatHistory.push({role:"assistant",content:data.reply});
 }catch(error){
  pending.textContent="Belum dapat terhubung: "+error.message+" Pastikan backend sudah dijalankan dan OPENAI_API_KEY sudah diatur.";
 }finally{sendButton.disabled=false;chatInput.focus()}
});
