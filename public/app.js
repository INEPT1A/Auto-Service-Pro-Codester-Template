import * as THREE from "three";

const translations = {
en:{
skip:"Skip to content",topline:"PRECISION AUTOMOTIVE SERVICE · SAMPLE TEMPLATE",topcall:"Call us:",brandtag:"AUTOMOTIVE PERFORMANCE",navServices:"Services",navAbout:"About",navPricing:"Pricing",navGallery:"Gallery",navContact:"Contact",signIn:"Sign in",bookNow:"Book now",
heroEyebrow:"ENGINEERED FOR THE ROAD AHEAD",heroLine1:"PRECISION CARE.",heroLine2:"PERFORMANCE",heroLine3:"RESTORED.",heroText:"Expert diagnostics, meticulous maintenance and performance-minded repairs. Every detail matters.",heroCta:"Schedule service",exploreServices:"Explore services",statOne:"Precision diagnostics",statTwo:"Qualified technicians",statThree:"Clear estimates",strip1:"DIAGNOSE WITH CONFIDENCE",strip2:"REPAIR WITH PRECISION",strip3:"DRIVE WITH CONFIDENCE",
servicesEyebrow:"WHAT WE DO",servicesTitle:"SERVICE, REFINED.",servicesLead:"A considered approach to maintenance and repair, built around the needs of your vehicle.",samplePrices:"* Sample prices — edit to match your business.",viewAllPricing:"View pricing",
showcaseEyebrow:"DESIGNED TO BE EXPLORED",showcaseTitle:"FORM MEETS FUNCTION.",showcaseText:"Rotate the vehicle to explore the silhouette. This lightweight procedural 3D scene is a customizable starting point; replace it with your licensed model when ready.",dragHint:"Drag to rotate · Scroll to zoom",
aboutEyebrow:"THE WORKSHOP STANDARD",aboutTitle:"GOOD WORK. NO SHORTCUTS.",aboutText:"We believe great service is a process: listen carefully, diagnose accurately, explain clearly and treat every vehicle with respect. Replace this sample story with your workshop's real background.",principle1:"Transparent recommendations",principle2:"Methodical workmanship",principle3:"Respect for your time",meetTeam:"Meet the workshop",
pricingEyebrow:"STRAIGHTFORWARD ESTIMATES",pricingTitle:"KNOW BEFORE WE WRENCH.",pricingLead:"Illustrative starting prices for the template demo. Your final quote should reflect vehicle, parts and labour.",calcTitle:"Build a repair estimate.",calcText:"Select a service and vehicle class to see an indicative amount.",calcService:"Service",calcVehicle:"Vehicle class",estimateFrom:"ESTIMATED FROM",
bookingEyebrow:"YOUR NEXT SERVICE STARTS HERE",bookingTitle:"LET'S GET YOU BACK OUT THERE.",bookingText:"Request a workshop appointment. Our team will confirm the time and details with you.",bookingNote:"Appointment requests are not confirmed until the workshop contacts you.",formRequired:"* Required fields",formName:"Full name *",formEmail:"Email *",formPhone:"Phone *",formVehicle:"Vehicle *",formService:"Service required *",formDate:"Preferred date *",formTime:"Preferred time *",formNote:"Additional details",sendBooking:"Send appointment request",privacyNote:"By submitting, you agree to be contacted about this request. Add your privacy policy before launch.",
teamEyebrow:"PEOPLE BEHIND THE PROCESS",teamTitle:"THE HANDS THAT KNOW.",teamLead:"Introduce the people customers will meet. All profiles below are editable sample placeholders.",roleLead:"Lead technician · [Experience]",roleDiag:"Diagnostics specialist · [Experience]",roleService:"Service advisor · [Experience]",galleryEyebrow:"INSIDE THE WORKSHOP",galleryTitle:"WORK THAT SPEAKS.",galleryLead:"Replace these sample visuals with your own completed jobs, workshop photography and vehicle details.",reviewsEyebrow:"DRIVER FEEDBACK",reviewsTitle:"TRUST IS EARNED.",reviewsLead:"Sample testimonials for layout demonstration only. Replace with genuine, permissioned customer feedback.",faqTitle:"QUESTIONS. ANSWERED.",faqLead:"A little clarity before you book.",faq1q:"Do I need an appointment?",faq1a:"Booking ahead is recommended. Submit a request and wait for the workshop to confirm your time.",faq2q:"Will I receive an estimate first?",faq2a:"The calculator is indicative only. A technician should inspect the vehicle and confirm the scope and quote.",faq3q:"Can I supply my own parts?",faq3a:"Add your real policy here, including any warranty implications.",faq4q:"How long will a repair take?",faq4a:"Timing depends on diagnosis, parts availability and repair complexity. The team will advise after inspection.",faq5q:"How can I check repair status?",faq5a:"Create a client account to view booking history. Connect your workshop workflow for live repair tracking.",
contactEyebrow:"FIND YOUR WAY TO BETTER",contactTitle:"LET'S TALK ABOUT YOUR CAR.",contactText:"Have a question or want to discuss a repair? Reach out using the editable contact details below.",contactPhone:"PHONE",contactAddress:"ADDRESS",contactHours:"WORKSHOP HOURS",footerTag:"Precision in every detail. Confidence in every mile.",footerBook:"Book your visit ↗",rights:"All rights reserved.",demoNotice:"Commercial template demo · Replace all sample content before launch.",accountTitle:"YOUR GARAGE. YOUR ACCOUNT.",login:"Sign in",register:"Create account",formPassword:"Password",continue:"Continue →"
},
ru:{
skip:"Перейти к содержимому",topline:"ТОЧНОЕ ОБСЛУЖИВАНИЕ АВТОМОБИЛЕЙ · ДЕМО-ШАБЛОН",topcall:"Телефон:",brandtag:"АВТОМОБИЛЬНЫЙ СЕРВИС",navServices:"Услуги",navAbout:"О нас",navPricing:"Цены",navGallery:"Галерея",navContact:"Контакты",signIn:"Войти",bookNow:"Записаться",
heroEyebrow:"ИНЖЕНЕРНЫЙ ПОДХОД К КАЖДОЙ ПОЕЗДКЕ",heroLine1:"ТОЧНЫЙ УХОД.",heroLine2:"МОЩНОСТЬ",heroLine3:"ВОЗВРАЩЕНА.",heroText:"Профессиональная диагностика, тщательное обслуживание и ремонт с вниманием к характеристикам автомобиля. Важна каждая деталь.",heroCta:"Записаться на сервис",exploreServices:"Наши услуги",statOne:"Точная диагностика",statTwo:"Квалифицированные мастера",statThree:"Понятные сметы",strip1:"ДИАГНОСТИКА С УВЕРЕННОСТЬЮ",strip2:"РЕМОНТ С ТОЧНОСТЬЮ",strip3:"УВЕРЕННОСТЬ НА ДОРОГЕ",
servicesEyebrow:"ЧТО МЫ ДЕЛАЕМ",servicesTitle:"СЕРВИС. ТОЧНОСТЬ.",servicesLead:"Продуманный подход к обслуживанию и ремонту с учётом потребностей вашего автомобиля.",samplePrices:"* Демонстрационные цены — измените под свой бизнес.",viewAllPricing:"Все цены",
showcaseEyebrow:"ИНТЕРАКТИВНАЯ МОДЕЛЬ",showcaseTitle:"ФОРМА И ФУНКЦИЯ.",showcaseText:"Вращайте автомобиль, чтобы рассмотреть его силуэт. Это лёгкая процедурная 3D-сцена для настройки; при желании замените её собственной лицензированной моделью.",dragHint:"Перетаскивайте для вращения · Прокрутка для масштаба",
aboutEyebrow:"СТАНДАРТ МАСТЕРСКОЙ",aboutTitle:"КАЧЕСТВО. БЕЗ КОМПРОМИССОВ.",aboutText:"Хороший сервис — это процесс: внимательно выслушать, точно диагностировать, понятно объяснить и бережно относиться к каждому автомобилю. Замените демонстрационный текст реальной историей мастерской.",principle1:"Прозрачные рекомендации",principle2:"Последовательная работа",principle3:"Уважение к вашему времени",meetTeam:"Наша команда",
pricingEyebrow:"ПОНЯТНЫЕ СМЕТЫ",pricingTitle:"ЗНАЙТЕ ЦЕНУ ЗАРАНЕЕ.",pricingLead:"Примерные стартовые цены для демонстрации шаблона. Итоговая стоимость зависит от автомобиля, запчастей и работ.",calcTitle:"Рассчитайте стоимость.",calcText:"Выберите услугу и класс автомобиля, чтобы увидеть ориентировочную сумму.",calcService:"Услуга",calcVehicle:"Класс автомобиля",estimateFrom:"ОРИЕНТИРОВОЧНО ОТ",
bookingEyebrow:"ВАШ СЛЕДУЮЩИЙ СЕРВИС НАЧИНАЕТСЯ ЗДЕСЬ",bookingTitle:"ВЕРНЁМ ВАС НА ДОРОГУ.",bookingText:"Оставьте заявку на обслуживание. Команда подтвердит время и детали записи.",bookingNote:"Заявка не считается подтверждённой, пока мастерская не свяжется с вами.",formRequired:"* Обязательные поля",formName:"Ваше имя *",formEmail:"Электронная почта *",formPhone:"Телефон *",formVehicle:"Автомобиль *",formService:"Необходимая услуга *",formDate:"Желаемая дата *",formTime:"Желаемое время *",formNote:"Дополнительная информация",sendBooking:"Отправить заявку",privacyNote:"Отправляя форму, вы соглашаетесь на связь по заявке. Добавьте политику конфиденциальности перед запуском.",
teamEyebrow:"ЛЮДИ, КОТОРЫЕ ДЕЛАЮТ РАБОТУ",teamTitle:"МАСТЕРА С ОПЫТОМ.",teamLead:"Представьте специалистов, с которыми будут общаться клиенты. Все профили ниже — редактируемые примеры.",roleLead:"Ведущий механик · [Опыт]",roleDiag:"Специалист по диагностике · [Опыт]",roleService:"Сервис-консультант · [Опыт]",galleryEyebrow:"ВНУТРИ МАСТЕРСКОЙ",galleryTitle:"РАБОТА ГОВОРИТ САМА.",galleryLead:"Замените демонстрационные изображения фотографиями своих работ и мастерской.",reviewsEyebrow:"ОТЗЫВЫ ВОДИТЕЛЕЙ",reviewsTitle:"ДОВЕРИЕ ЗАСЛУЖИВАЮТ.",reviewsLead:"Демонстрационные отзывы только для показа дизайна. Используйте реальные отзывы с разрешения клиентов.",faqTitle:"ВОПРОСЫ И ОТВЕТЫ.",faqLead:"Важные детали перед записью.",faq1q:"Нужно ли записываться заранее?",faq1a:"Рекомендуем записываться заранее. Отправьте заявку и дождитесь подтверждения времени от мастерской.",faq2q:"Сначала я получу смету?",faq2a:"Калькулятор показывает только ориентир. Мастер должен осмотреть автомобиль и подтвердить объём работ и стоимость.",faq3q:"Можно ли привезти свои запчасти?",faq3a:"Добавьте сюда реальные правила вашей мастерской, включая условия гарантии.",faq4q:"Сколько займёт ремонт?",faq4a:"Срок зависит от диагностики, наличия запчастей и сложности ремонта. Команда сообщит детали после осмотра.",faq5q:"Как узнать статус ремонта?",faq5a:"Создайте клиентский аккаунт, чтобы просматривать историю заявок. Для отслеживания ремонта в реальном времени подключите систему мастерской.",
contactEyebrow:"СДЕЛАЙТЕ СЛЕДУЮЩИЙ ШАГ",contactTitle:"ОБСУДИМ ВАШ АВТОМОБИЛЬ.",contactText:"Есть вопрос или хотите обсудить ремонт? Используйте редактируемые контактные данные ниже.",contactPhone:"ТЕЛЕФОН",contactAddress:"АДРЕС",contactHours:"ЧАСЫ РАБОТЫ",footerTag:"Точность в каждой детали. Уверенность в каждом километре.",footerBook:"Записаться ↗",rights:"Все права защищены.",demoNotice:"Демонстрация коммерческого шаблона · Замените примеры перед запуском.",accountTitle:"ВАШ СЕРВИС. ВАШ АККАУНТ.",login:"Войти",register:"Создать аккаунт",formPassword:"Пароль",continue:"Продолжить →"
},
kk:{
skip:"Негізгі мазмұнға өту",topline:"АВТОКӨЛІККЕ ДӘЛ ҚЫЗМЕТ КӨРСЕТУ · ДЕМО ҮЛГІ",topcall:"Телефон:",brandtag:"АВТОМОБИЛЬ ҚЫЗМЕТІ",navServices:"Қызметтер",navAbout:"Біз туралы",navPricing:"Бағалар",navGallery:"Галерея",navContact:"Байланыс",signIn:"Кіру",bookNow:"Жазылу",
heroEyebrow:"ӘР ЖОЛҒА ИНЖЕНЕРЛІК КӨЗҚАРАС",heroLine1:"ДӘЛ ҚЫЗМЕТ.",heroLine2:"ҚУАТ",heroLine3:"ҚАЛПЫНА КЕЛЕДІ.",heroText:"Кәсіби диагностика, мұқият техникалық қызмет және автомобиль мүмкіндіктеріне сай жөндеу. Әрбір бөлшек маңызды.",heroCta:"Қызметке жазылу",exploreServices:"Қызметтерді көру",statOne:"Дәл диагностика",statTwo:"Білікті мамандар",statThree:"Түсінікті есеп",
strip1:"СЕНІМДІ ДИАГНОСТИКА",strip2:"ДӘЛ ЖӨНДЕУ",strip3:"ЖОЛДАҒЫ СЕНІМДІЛІК",servicesEyebrow:"БІЗ НЕ ІСТЕЙМІЗ",servicesTitle:"ҚЫЗМЕТ. ДӘЛДІК.",servicesLead:"Автокөлігіңіздің қажеттіліктеріне сай техникалық қызмет пен жөндеуге ойластырылған тәсіл.",samplePrices:"* Үлгі бағалар — өз бизнесіңізге сай өзгертіңіз.",viewAllPricing:"Барлық баға",
showcaseEyebrow:"ИНТЕРАКТИВТІ МОДЕЛЬ",showcaseTitle:"ПІШІН МЕН ФУНКЦИЯ.",showcaseText:"Көліктің пішінін көру үшін оны бұраңыз. Бұл — баптауға арналған жеңіл 3D көрініс; қажет болса, лицензияланған жеке модельмен ауыстырыңыз.",dragHint:"Бұру үшін сүйреңіз · Масштаб үшін айналдырыңыз",
aboutEyebrow:"ШЕБЕРХАНА СТАНДАРТЫ",aboutTitle:"САПАЛЫ ЖҰМЫС. ЫҢҒАЙЛЫ ӘДІС.",aboutText:"Жақсы қызмет — бұл үдеріс: мұқият тыңдау, дәл анықтау, анық түсіндіру және әр көлікке ұқыпты қарау. Үлгі мәтінді шеберханаңыздың нақты тарихымен ауыстырыңыз.",principle1:"Ашық ұсыныстар",principle2:"Жүйелі жұмыс",principle3:"Уақытыңызды құрметтеу",
pricingEyebrow:"ТҮСІНІКТІ ЕСЕП",pricingTitle:"БАҒАНЫ АЛДЫН АЛА БІЛІҢІЗ.",pricingLead:"Үлгіні көрсетуге арналған бастапқы бағалар. Соңғы құн көлікке, бөлшектерге және жұмысқа байланысты.",calcTitle:"Жөндеу құнын есептеу.",calcText:"Шамамен соманы көру үшін қызмет пен көлік класын таңдаңыз.",calcService:"Қызмет",calcVehicle:"Көлік класы",estimateFrom:"ШАМАЛАМЕН",
bookingEyebrow:"КЕЛЕСІ ҚЫЗМЕТ ОСЫНДАН БАСТАЛАДЫ",bookingTitle:"ЖОЛҒА ҚАЙТА ШЫҒУҒА КӨМЕКТЕСЕМІЗ.",bookingText:"Қызмет көрсетуге өтінім қалдырыңыз. Біздің команда уақыт пен мәліметтерді растайды.",bookingNote:"Шеберхана сізбен байланыспайынша өтінім расталмайды.",formRequired:"* Міндетті өрістер",formName:"Толық аты-жөні *",formEmail:"Электрондық пошта *",formPhone:"Телефон *",formVehicle:"Автокөлік *",formService:"Қажетті қызмет *",formDate:"Қалаған күн *",formTime:"Қалаған уақыт *",formNote:"Қосымша мәліметтер",sendBooking:"Өтінімді жіберу",privacyNote:"Өтінімді жіберу арқылы байланысуға келісесіз. Іске қосар алдында құпиялылық саясатын қосыңыз.",
teamEyebrow:"ЖҰМЫСТЫҢ АРТЫНДАҒЫ АДАМДАР",teamTitle:"ТӘЖІРИБЕЛІ МАМАНДАР.",teamLead:"Клиенттер кездесетін мамандарды таныстырыңыз. Төмендегі профильдер — өңдеуге болатын үлгілер.",roleLead:"Бас механик · [Тәжірибе]",roleDiag:"Диагностика маманы · [Тәжірибе]",roleService:"Қызмет кеңесшісі · [Тәжірибе]",galleryEyebrow:"ШЕБЕРХАНА ІШІНДЕ",galleryTitle:"ЖҰМЫС НӘТИЖЕСІ.",galleryLead:"Үлгі суреттерді өз жұмыстарыңыз бен шеберхана фотоларымен ауыстырыңыз.",reviewsEyebrow:"ЖҮРГІЗУШІЛЕР ПІКІРІ",reviewsTitle:"СЕНІМ ЕҢБЕКПЕН КЕЛЕДІ.",reviewsLead:"Бұл пікірлер тек дизайн үлгісі. Нақты пікірлерді рұқсатпен пайдаланыңыз.",faqTitle:"СҰРАҚТАР. ЖАУАПТАР.",faqLead:"Жазылмас бұрын білуге қажет ақпарат.",faq1q:"Алдын ала жазылу керек пе?",faq1a:"Алдын ала жазылу ұсынылады. Өтінім жіберіп, шеберхананың растауын күтіңіз.",faq2q:"Алдымен баға есебін аламын ба?",faq2a:"Калькулятор тек шамамен есептейді. Маман көлікті тексеріп, жұмыс көлемі мен бағаны растауы керек.",faq3q:"Өз бөлшектерімді әкеле аламын ба?",faq3a:"Кепілдік шарттарын қоса, нақты ережеңізді осында жазыңыз.",faq4q:"Жөндеу қанша уақыт алады?",faq4a:"Уақыт диагностикаға, бөлшектердің болуына және жөндеу күрделілігіне байланысты.",faq5q:"Жөндеу мәртебесін қалай тексеремін?",faq5a:"Өтінім тарихын көру үшін клиент аккаунтын ашыңыз. Нақты уақыттағы бақылау үшін шеберхана жүйесін қосыңыз.",
contactEyebrow:"КЕЛЕСІ ҚАДАМҒА ӨТІҢІЗ",contactTitle:"КӨЛІГІҢІЗ ТУРАЛЫ СӨЙЛЕСЕЙІК.",contactText:"Сұрағыңыз бар ма немесе жөндеуді талқылағыңыз келе ме? Төмендегі өңделетін байланыс деректерін пайдаланыңыз.",contactPhone:"ТЕЛЕФОН",contactAddress:"МЕКЕНЖАЙ",contactHours:"ЖҰМЫС УАҚЫТЫ",footerTag:"Әр бөлшекте дәлдік. Әр шақырымда сенімділік.",footerBook:"Жазылу ↗",rights:"Барлық құқықтар қорғалған.",demoNotice:"Коммерциялық үлгі · Іске қоспас бұрын демо мәтінді ауыстырыңыз.",accountTitle:"СІЗДІҢ СЕРВИС. СІЗДІҢ АККАУНТ.",login:"Кіру",register:"Аккаунт ашу",formPassword:"Құпиясөз",continue:"Жалғастыру →"
}
};

let services = [];
let currentUser = null;
let authMode = "login";
const $ = s => document.querySelector(s);
const escapeHtml = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),3200)}
function money(n){return "$"+Number(n).toFixed(0)}
function applyLanguage(lang){
  const dict=translations[lang]||translations.en;document.documentElement.lang=lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(dict[key])el.textContent=dict[key]});
  $("#language").value=lang;localStorage.setItem("aspro-lang",lang);
}
$("#language").addEventListener("change",e=>applyLanguage(e.target.value));
applyLanguage(localStorage.getItem("aspro-lang")||"en");
$("#year").textContent=new Date().getFullYear();
const minDate=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);$("#booking-date").min=minDate;
$(".menu-toggle").addEventListener("click",()=>{const open=$(".nav").classList.toggle("open");$(".menu-toggle").setAttribute("aria-expanded",String(open))});
$(".nav").addEventListener("click",e=>{if(e.target.closest("a")){$(".nav").classList.remove("open");$(".menu-toggle").setAttribute("aria-expanded","false")}});
document.querySelectorAll("[data-open='account']").forEach(b=>b.addEventListener("click",openAccount));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>$("#account-modal").hidden=true));
$("#account-modal").addEventListener("click",e=>{if(e.target.id==="account-modal")e.currentTarget.hidden=true});
document.querySelectorAll("[data-auth-tab]").forEach(b=>b.addEventListener("click",()=>setAuthMode(b.dataset.authTab)));

async function api(url,options={}){const res=await fetch(url,{credentials:"same-origin",headers:{"Content-Type":"application/json",...(options.headers||{})},...options});const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.error||"Something went wrong.");return data}
function renderServices(){
  const serviceOptions=services.map(s=>`<option value="${escapeHtml(s.title)}">${escapeHtml(s.title)}</option>`).join("");
  $("#booking-service").innerHTML=`<option value="">${escapeHtml(translations[$("#language").value]?.formService||"Choose a service")}</option>`+serviceOptions;
  $("#calc-service").innerHTML=services.map(s=>`<option value="${s.id}">${escapeHtml(s.title)}</option>`).join("");
  $("#service-grid").innerHTML=services.map((s,i)=>`<article class="service-card"><span>${String(i+1).padStart(2,"0")}</span><h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.description)}</p><b>FROM ${money(s.price)}</b></article>`).join("");
  $("#pricing-grid").innerHTML=services.slice(0,3).map((s,i)=>`<article class="price-card ${i===1?"featured":""}"><small>${i===1?"MOST REQUESTED":"SERVICE / "+String(i+1).padStart(2,"0")}</small><h3>${escapeHtml(s.title)}</h3><div class="price">${money(s.price)}<small> / FROM</small></div><p>${escapeHtml(s.description)}</p><a class="btn ${i===1?"btn-red":"btn-outline"}" href="#booking">BOOK SERVICE ↗</a></article>`).join("");
  updateEstimate();
}
function updateEstimate(){const s=services.find(x=>x.id===Number($("#calc-service").value))||services[0];if(s)$("#estimate-value").textContent=money(s.price*Number($("#calc-class").value||1))}
$("#calc-service").addEventListener("change",updateEstimate);$("#calc-class").addEventListener("change",updateEstimate);
async function loadServices(){try{services=await api("/api/services");renderServices()}catch(e){toast(e.message)}}
$("#booking-form").addEventListener("submit",async e=>{
 e.preventDefault();const btn=e.submitter;btn.disabled=true;const data=Object.fromEntries(new FormData(e.currentTarget).entries());
 try{const result=await api("/api/bookings",{method:"POST",body:JSON.stringify(data)});$("#booking-message").textContent=`${result.message} Reference #${result.id}`;e.currentTarget.reset();$("#booking-date").min=minDate}
 catch(err){$("#booking-message").textContent=err.message;$("#booking-message").style.color="#ff8d83"}finally{btn.disabled=false}
});
async function loadReviews(){try{const rows=await api("/api/reviews");$("#review-list").innerHTML=rows.map(r=>`<article class="review-card"><div class="stars" aria-label="${r.rating} out of 5 stars">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div><p>“${escapeHtml(r.message)}”</p><b>${escapeHtml(r.customer)}</b><small>${escapeHtml(r.vehicle)} · SAMPLE / DEMO REVIEW</small></article>`).join("")}catch{}}
function setAuthMode(mode){authMode=mode;document.querySelectorAll("[data-auth-tab]").forEach(b=>b.classList.toggle("active",b.dataset.authTab===mode));$("#auth-name-wrap").hidden=mode!=="register";$("#auth-form").elements.password.autocomplete=mode==="login"?"current-password":"new-password";$("#auth-message").textContent=""}
async function openAccount(){ $("#account-modal").hidden=false;try{const d=await api("/api/me");currentUser=d.user;renderAccount()}catch{currentUser=null} }
$("#auth-form").addEventListener("submit",async e=>{e.preventDefault();const f=new FormData(e.currentTarget);const body=Object.fromEntries(f.entries());try{const d=await api(authMode==="login"?"/api/login":"/api/register",{method:"POST",body:JSON.stringify(body)});currentUser=d.user;renderAccount()}catch(err){$("#auth-message").textContent=err.message}});
async function renderAccount(){
 if(!currentUser){$("#auth-view").hidden=false;$("#account-view").hidden=true;return}
 $("#auth-view").hidden=true;$("#account-view").hidden=false;
 if(currentUser.role==="admin"){await renderAdmin();return}
 let bookings=[];try{bookings=await api("/api/my-bookings")}catch{}
 $("#account-view").innerHTML=`<div class="account-summary"><h3>${escapeHtml(currentUser.name)}</h3><p>${escapeHtml(currentUser.email)} · CLIENT ACCOUNT</p></div><h3>YOUR BOOKINGS</h3><div class="account-list">${bookings.length?bookings.map(b=>`<div class="account-booking"><b>#${b.id} · ${escapeHtml(b.service)}</b><small>${escapeHtml(b.vehicle)} · ${escapeHtml(b.booking_date)} at ${escapeHtml(b.booking_time)} · ${escapeHtml(b.status)}</small></div>`).join(""):"<p class='demo-credentials'>No bookings linked to this account yet. Requests made before signing in are not linked automatically.</p>"}</div><form id="review-form" style="margin-top:24px;display:grid;gap:12px"><h3>LEAVE A REVIEW</h3><label>Vehicle<input name="vehicle" required placeholder="Make / model"></label><label>Rating<select name="rating"><option value="5">5 — Excellent</option><option value="4">4</option><option value="3">3</option><option value="2">2</option><option value="1">1</option></select></label><label>Your review<textarea name="message" required rows="3"></textarea></label><button class="btn btn-red">Submit review</button><p class="form-message" id="review-message"></p></form><button id="logout" class="btn btn-outline btn-wide" style="margin-top:18px">SIGN OUT</button>`;
 $("#review-form").addEventListener("submit",async e=>{e.preventDefault();try{const body=Object.fromEntries(new FormData(e.currentTarget));const r=await api("/api/reviews",{method:"POST",body:JSON.stringify({...body,rating:Number(body.rating)})});$("#review-message").textContent=r.message;e.currentTarget.reset()}catch(err){$("#review-message").textContent=err.message}});
 $("#logout").addEventListener("click",logout);
}
async function renderAdmin(){
 const data=await api("/api/admin/overview");
 $("#account-view").innerHTML=`<div class="account-summary"><h3>ADMIN CONTROL ROOM</h3><p>${escapeHtml(currentUser.email)} · TEMPLATE ADMIN</p></div><h3>BOOKING REQUESTS</h3><div style="overflow:auto"><table class="admin-table"><thead><tr><th>Client / vehicle</th><th>Service / schedule</th><th>Status</th></tr></thead><tbody>${data.bookings.map(b=>`<tr><td>${escapeHtml(b.customer_name)}<br>${escapeHtml(b.vehicle)}<br>${escapeHtml(b.phone)}</td><td>${escapeHtml(b.service)}<br>${escapeHtml(b.booking_date)} ${escapeHtml(b.booking_time)}</td><td><select data-booking-id="${b.id}">${["Pending","Confirmed","In progress","Completed","Cancelled"].map(s=>`<option ${s===b.status?"selected":""}>${s}</option>`).join("")}</select></td></tr>`).join("")||"<tr><td colspan='3'>No requests yet.</td></tr>"}</tbody></table></div><h3>EDIT SERVICE PRICES</h3><div style="overflow:auto"><table class="admin-table"><thead><tr><th>Service</th><th>Price</th><th>Active</th><th></th></tr></thead><tbody>${data.services.map(s=>`<tr><td>${escapeHtml(s.title)}</td><td><input type="number" min="0" step="1" value="${s.price}" data-price-id="${s.id}" style="width:70px;background:#090b0d;color:white;border:1px solid #444;padding:5px"></td><td>${s.active?"Yes":"No"}</td><td><button class="btn btn-outline" data-save-price="${s.id}" style="padding:6px">Save</button></td></tr>`).join("")}</tbody></table></div><h3>CLIENTS / ${data.clients.length}</h3><div class="account-list">${data.clients.map(c=>`<div class="account-booking">${escapeHtml(c.name)}<small>${escapeHtml(c.email)}</small></div>`).join("")||"No clients yet."}</div><h3>REVIEW MODERATION</h3><div class="account-list">${data.reviews.map(r=>`<div class="account-booking">${escapeHtml(r.customer)} · ${r.rating}/5 <small>${escapeHtml(r.message)}</small><button class="btn btn-outline" data-review-id="${r.id}" data-approved="${r.approved?0:1}" style="padding:6px;margin-top:6px">${r.approved?"Hide":"Approve"}</button></div>`).join("")}</div><button id="logout" class="btn btn-outline btn-wide" style="margin-top:18px">SIGN OUT</button>`;
 document.querySelectorAll("[data-booking-id]").forEach(sel=>sel.addEventListener("change",async()=>{try{await api("/api/admin/bookings/"+sel.dataset.bookingId,{method:"PATCH",body:JSON.stringify({status:sel.value})});toast("Booking status updated")}catch(e){toast(e.message)}}));
 document.querySelectorAll("[data-save-price]").forEach(btn=>btn.addEventListener("click",async()=>{const id=btn.dataset.savePrice;const price=Number(document.querySelector(`[data-price-id="${id}"]`).value);const s=data.services.find(x=>x.id===Number(id));try{await api("/api/admin/services/"+id,{method:"PATCH",body:JSON.stringify({...s,price,active:!!s.active})});await loadServices();toast("Price saved")}catch(e){toast(e.message)}}));
 document.querySelectorAll("[data-review-id]").forEach(btn=>btn.addEventListener("click",async()=>{try{await api("/api/admin/reviews/"+btn.dataset.reviewId,{method:"PATCH",body:JSON.stringify({approved:btn.dataset.approved==="1"})});await renderAdmin();await loadReviews()}catch(e){toast(e.message)}}));
 $("#logout").addEventListener("click",logout);
}
async function logout(){await api("/api/logout",{method:"POST"});currentUser=null;renderAccount();toast("Signed out")}
loadServices();loadReviews();

function createScene(container,kind){
 if(!container||!window.WebGLRenderingContext)return null;
 const scene=new THREE.Scene();scene.background=null;
 const camera=new THREE.PerspectiveCamera(36,container.clientWidth/Math.max(container.clientHeight,1),.1,100);
 camera.position.set(kind==="engine"?4.4:6.6,kind==="engine"?3.2:2.4,kind==="engine"?5:5.5);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"low-power"});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(container.clientWidth,container.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;container.appendChild(renderer.domElement);
 scene.add(new THREE.HemisphereLight(0xcbd9e2,0x24282c,2.1));
 const key=new THREE.DirectionalLight(0xffffff,3.2);key.position.set(4,7,5);scene.add(key);
 const rim=new THREE.PointLight(0xe34236,16,12);rim.position.set(-4,2,1);scene.add(rim);
 const metal=new THREE.MeshStandardMaterial({color:0x68747c,metalness:.88,roughness:.27});
 const dark=new THREE.MeshStandardMaterial({color:0x151a1e,metalness:.72,roughness:.35});
 const red=new THREE.MeshStandardMaterial({color:0xa92c27,metalness:.65,roughness:.27});
 const rubber=new THREE.MeshStandardMaterial({color:0x080a0c,metalness:.05,roughness:.9});
 const glass=new THREE.MeshStandardMaterial({color:0x18252d,metalness:.5,roughness:.15});
 const group=new THREE.Group();scene.add(group);
 const box=(parent,mat,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);parent.add(m);return m};
 const cylinder=(parent,mat,x,y,z,r1,r2,h,segments=20,rx=0,rz=0)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),mat);m.position.set(x,y,z);m.rotation.set(rx,0,rz);parent.add(m);return m};
 if(kind==="car"){
   // Stylized original procedural coupe, not a branded or licensed vehicle model.
   box(group,dark,0,.47,0,3.55,.28,1.42);
   const hood=box(group,red,-1.05,.67,0,1.35,.25,1.34,0,0,-.035);
   box(group,red,.82,.7,0,1.15,.23,1.3,0,0,.02);
   const cabin= new THREE.Mesh(new THREE.BoxGeometry(1.55,.62,1.12),glass);cabin.position.set(.1,1.04,0);cabin.rotation.z=-.06;group.add(cabin);
   box(group,red,.1,.82,0,1.8,.12,1.35);
   box(group,dark,-1.75,.58,0,.22,.18,1.2);box(group,dark,1.72,.58,0,.18,.16,1.2);
   for(const x of [-1.18,1.18])for(const z of [-.78,.78]){
     const tire=cylinder(group,rubber,x,.42,z,.42,.42,.22,32,Math.PI/2);tire.rotation.z=Math.PI/2;
     const hub=cylinder(group,metal,x,.42,z*1.015,.22,.22,.235,24,Math.PI/2);hub.rotation.z=Math.PI/2;
     cylinder(group,red,x,.42,z*1.025,.08,.08,.24,16,Math.PI/2).rotation.z=Math.PI/2;
   }
   box(group,metal,-1.8,.7,0,.12,.09,1.25);box(group,metal,1.8,.68,0,.1,.08,1.25);
   box(group,glass,.05,1.35,0,1.3,.04,.95,0,0,-.06);
   box(group,metal,-1.83,.67,-.48,.08,.08,.22);box(group,metal,-1.83,.67,.48,.08,.08,.22);
   box(group,red,1.82,.7,-.48,.07,.08,.24);box(group,red,1.82,.7,.48,.07,.08,.24);
   const ground=new THREE.Mesh(new THREE.CircleGeometry(3.2,64),new THREE.MeshBasicMaterial({color:0x283238,transparent:true,opacity:.28}));ground.rotation.x=-Math.PI/2;ground.position.y=.08;scene.add(ground);
 }else{
   // Stylized inline-four engine assembly built from primitives.
   box(group,dark,0,0,0,2.25,.42,1.18);
   box(group,metal,0,.35,0,2.05,.25,1.04);
   for(let i=0;i<4;i++){const x=-.72+i*.48;cylinder(group,metal,x,.82,0,.18,.18,.7,24);cylinder(group,red,x,1.2,0,.13,.13,.18,20);box(group,dark,x,.52,.34,.27,.3,.12)}
   box(group,red,0,.53,-.68,1.75,.34,.22);
   for(let i=0;i<4;i++){const x=-.68+i*.45;cylinder(group,dark,x,.54,-.82,.12,.12,.22,16,Math.PI/2)}
   const crank=new THREE.Group();group.add(crank);
   for(let i=0;i<4;i++){const x=-.7+i*.46;cylinder(crank,metal,x,-.36,0,.14,.14,.22,18,Math.PI/2);box(crank,red,x,-.35,.22,.09,.55,.08,0,0,(i%2?-.4:.4))}
   group.userData.crank=crank;
   for(let i=0;i<2;i++){cylinder(group,dark,-.75+i*1.5,-.02,.72,.18,.18,.34,24,Math.PI/2)}
 }
 group.rotation.y=kind==="engine"?-.45:.4;
 if(kind==="car")group.rotation.y=.55;
 let dragging=false,lastX=0,lastY=0,zoom=kind==="car"?6.6:4.4;
 const down=e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture?.(e.pointerId)};
 const move=e=>{if(!dragging)return;group.rotation.y+=(e.clientX-lastX)*.009;group.rotation.x=Math.max(-.22,Math.min(.22,group.rotation.x+(e.clientY-lastY)*.004));lastX=e.clientX;lastY=e.clientY};
 const up=()=>dragging=false;
 renderer.domElement.addEventListener("pointerdown",down);renderer.domElement.addEventListener("pointermove",move);renderer.domElement.addEventListener("pointerup",up);renderer.domElement.addEventListener("pointercancel",up);
 renderer.domElement.addEventListener("wheel",e=>{if(kind==="car"){zoom=Math.max(4.6,Math.min(9,zoom+e.deltaY*.006));camera.position.setLength(zoom)}},{passive:true});
 const resize=()=>{const w=container.clientWidth,h=container.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)};
 const observer=new ResizeObserver(resize);observer.observe(container);
 let frame=0;let visible=true;const io=new IntersectionObserver(entries=>visible=entries[0].isIntersecting);io.observe(container);
 const animate=()=>{frame=requestAnimationFrame(animate);if(!visible)return;if(kind==="engine"&&!dragging){group.rotation.y+=.003;if(group.userData.crank)group.userData.crank.rotation.x+=.04}renderer.render(scene,camera)};
 animate();
 return {reset(){group.rotation.set(0,kind==="engine"?-.45:.55,0);camera.position.set(kind==="engine"?4.4:6.6,kind==="engine"?3.2:2.4,kind==="engine"?5:5.5);zoom=kind==="car"?6.6:4.4},destroy(){cancelAnimationFrame(frame);observer.disconnect();io.disconnect();renderer.dispose();container.replaceChildren()}};
}
let carScene,engineScene;
try{engineScene=createScene($("#engine3d"),"engine");carScene=createScene($("#car3d"),"car");if(!engineScene)$("#engine3d").textContent="3D preview unavailable on this device";if(!carScene)$("#car3d").textContent="3D preview unavailable on this device"}catch(e){console.warn("3D fallback:",e);$("#engine3d").textContent="Engine preview";$("#car3d").textContent="Vehicle preview"}
$("#reset-car").addEventListener("click",()=>carScene?.reset());
window.addEventListener("beforeunload",()=>{carScene?.destroy();engineScene?.destroy()});
