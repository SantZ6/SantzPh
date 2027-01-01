/* =====================================================================
   SANTZ__PH — CONFIGURACIÓN Y COMPORTAMIENTO DEL SITIO
   ---------------------------------------------------------------------
   CONFIGURACIÓN: CONTACT_EMAIL y WHATSAPP_NUMBER están al inicio.
   TEXTOS: el objeto translations contiene todos los textos ES/EN.
   PRECIOS: se editan en pricing-data.js (no aquí).
   CARRUSEL: goToSlide(), restartSlides() y los botones heroPrev/Next.
   MENÚ: menuToggle / mobileNav.
   PORTAFOLIO: filterPortfolio(), workCards y el lightbox.
   CONTACTO: el listener de contactForm y whatsappBtn está al final.
   ---------------------------------------------------------------------
   No pegues contraseñas o claves privadas en este archivo: se descarga
   públicamente en el navegador de cada visitante.
   ===================================================================== */
const CONTACT_EMAIL = ""; // Example: hola@santzph.com
const WHATSAPP_NUMBER = ""; // International format, digits only. Example Colombia: 57XXXXXXXXXX

// TEXTOS BILINGÜES: conserva las mismas claves en es y en.
const translations = {
  es: {
    prototype:"PROTOTIPO VISUAL · IMÁGENES TEMPORALES",navWork:"Trabajo",navProjects:"Proyectos",navAbout:"Acerca de",navPricing:"Precios",navCircuit:"Circuito diario",navContact:"Contacto",headerCta:"Hablemos",
    slide1Eyebrow:"MOTOCICLETAS · ACCIÓN · CIRCUITO",slide1Title:"El movimiento<br><em>tiene carácter.</em>",slide1Desc:"Historias visuales sobre velocidad, diseño y pasión por las dos ruedas.",slide2Eyebrow:"AUTOMOTRIZ · DISEÑO · DETALLE",slide2Title:"Diseño en<br><em>cada línea.</em>",slide2Desc:"Fotografía de vehículos con atención a la forma, la luz y los detalles.",slide3Eyebrow:"RETRATOS · PERSONAS · LIFESTYLE",slide3Title:"Personas.<br><em>Perspectivas.</em>",slide3Desc:"Retratos que conectan expresión, personalidad e identidad.",slide4Eyebrow:"MODA · ROPA · EDITORIAL",slide4Title:"Estilo que<br><em>deja huella.</em>",slide4Desc:"Lenguaje visual para moda, marcas y proyectos creativos.",exploreCategory:"Explorar categoría",heroLocation:"BOGOTÁ, COLOMBIA",heroScroll:"DESLIZA PARA EXPLORAR ↓",discover:"DESCUBRIR",
    introKicker:"LA MIRADA",introTitle:"Imágenes con movimiento.<br><em>Historias con identidad.</em>",introText:"SANTZ__PH es un espacio dedicado a explorar la fotografía desde distintas perspectivas: el movimiento, las máquinas, las personas y la expresión personal.",moreAbout:"Conoce el enfoque",portfolioKicker:"SELECCIÓN DE TRABAJO",portfolioTitle:"Explora el <em>portafolio.</em>",portfolioLead:"Cuatro líneas creativas. Una misma mirada.",filterAll:"Todo",filterMoto:"Motocicletas",filterAuto:"Automotriz",filterPortrait:"Retratos",filterFashion:"Moda",work1:"Dos ruedas, una historia",work2:"Diseño en movimiento",work3:"Luz y expresión",work4:"Forma y carácter",work5:"Código de estilo",work6:"Detalles que hablan",work7:"Retrato en pausa",work8:"La máquina y la noche",placeholderCaption:"Imágenes de referencia temporales. Se reemplazarán por fotografías originales de SANTZ__PH.",
    pricingKicker:"SERVICIOS Y TARIFAS",pricingTitle:"Fotografía con <em>claridad.</em>",pricingLead:"Opciones para fotografías en circuito y sesiones fotográficas.",pricingNote:"Precios y entregables de ejemplo. Actualízalos en pricing-data.js y confirma condiciones antes de contratar.",projectsKicker:"HISTORIAS COMPLETAS",projectsTitle:"Proyectos <em>seleccionados.</em>",projectsLead:"Sesiones narradas como pequeñas historias visuales.",projectTag:"EN DESARROLLO",projectTitle:"Circuit<br><em>sessions.</em>",projectText:"Una mirada a la energía del motociclismo: movimiento, precisión, curvas y la conexión entre rider y máquina.",projectCta:"Proponer un proyecto similar",aboutKicker:"DETRÁS DE LA CÁMARA",aboutPhotoCaption:"EL PROCESO TAMBIÉN ES PARTE DE LA HISTORIA",aboutTitle:"Una mirada personal.<br><em>Una identidad visual.</em>",aboutText1:"Soy SANTZ__PH, fotógrafo enfocado en construir imágenes con carácter. Mi trabajo se mueve entre la fotografía de motocicletas, automóviles, retratos y moda.",aboutText2:"SANTZ__PH nace como un espacio para explorar la luz, el movimiento y la composición, manteniendo una búsqueda constante de una identidad visual propia.",
    contactKicker:"EMPECEMOS ALGO",contactTitle:"Hagamos algo<br><em>que valga la pena mirar.</em>",contactLead:"Cuéntame qué tienes en mente. Estoy disponible para sesiones, colaboraciones y proyectos comerciales.",formName:"Nombre",formPhone:"Celular / WhatsApp",formEmail:"Correo electrónico <small>(opcional)</small>",formBrand:"Empresa / marca <small>(opcional)</small>",formType:"Tipo de proyecto",formChoose:"Selecciona una categoría",formMessage:"Cuéntame sobre tu proyecto",formSubmit:"Enviar consulta",formNote:"El formulario es demostrativo; antes de publicar conectaremos tu correo profesional.",directContact:"CONTACTO DIRECTO",directText:"¿Prefieres hablar directamente? Escríbeme por WhatsApp para conversar sobre tu idea.",whatsappCta:"Contactar por WhatsApp",basedIn:"BASE EN",availableProjects:"Disponible para proyectos locales e internacionales.",footerRights:"© 2026 SANTZ__PH. TODOS LOS DERECHOS RESERVADOS.",backTop:"VOLVER ARRIBA ↑",toastEmail:"Demo: configura tu correo en script.js para activar el envío del formulario.",toastWhatsApp:"Demo: configura tu número de WhatsApp en script.js para activar este enlace.",toastSent:"Se abrirá tu aplicación de correo con el mensaje preparado."
  },
  en: {
    prototype:"VISUAL PROTOTYPE · TEMPORARY IMAGES",navWork:"Work",navProjects:"Projects",navAbout:"About",navPricing:"Pricing",navCircuit:"Daily circuit",navContact:"Contact",headerCta:"Let's talk",
    slide1Eyebrow:"MOTORCYCLES · ACTION · CIRCUIT",slide1Title:"Movement<br><em>has character.</em>",slide1Desc:"Visual stories about speed, design and the passion for two wheels.",slide2Eyebrow:"AUTOMOTIVE · DESIGN · DETAIL",slide2Title:"Design in<br><em>every line.</em>",slide2Desc:"Vehicle photography focused on form, light and detail.",slide3Eyebrow:"PORTRAITS · PEOPLE · LIFESTYLE",slide3Title:"People.<br><em>Perspectives.</em>",slide3Desc:"Portraits connecting expression, personality and identity.",slide4Eyebrow:"FASHION · CLOTHING · EDITORIAL",slide4Title:"Style that<br><em>leaves a mark.</em>",slide4Desc:"A visual language for fashion, brands and creative projects.",exploreCategory:"Explore category",heroLocation:"BOGOTÁ, COLOMBIA",heroScroll:"SCROLL TO EXPLORE ↓",discover:"DISCOVER",
    introKicker:"THE APPROACH",introTitle:"Images in motion.<br><em>Stories with identity.</em>",introText:"SANTZ__PH is a space dedicated to exploring photography from different perspectives: movement, machines, people and personal expression.",moreAbout:"Discover the approach",portfolioKicker:"SELECTED WORK",portfolioTitle:"Explore the <em>portfolio.</em>",portfolioLead:"Four creative directions. One point of view.",filterAll:"All",filterMoto:"Motorcycles",filterAuto:"Automotive",filterPortrait:"Portraits",filterFashion:"Fashion",work1:"Two wheels, one story",work2:"Design in motion",work3:"Light and expression",work4:"Form and character",work5:"Style code",work6:"Details that speak",work7:"A moment in portrait",work8:"Machine after dark",placeholderCaption:"Temporary reference images. These will be replaced with original SANTZ__PH photographs.",
    pricingKicker:"SERVICES & PRICING",pricingTitle:"Photography with <em>clarity.</em>",pricingLead:"Options for circuit photography and planned photo sessions.",pricingNote:"Example prices and deliverables. Edit pricing-data.js and confirm terms before booking.",projectsKicker:"COMPLETE STORIES",projectsTitle:"Selected <em>projects.</em>",projectsLead:"Photo sessions told as small visual stories.",projectTag:"IN DEVELOPMENT",projectTitle:"Circuit<br><em>sessions.</em>",projectText:"A look at the energy of motorcycling: movement, precision, corners and the connection between rider and machine.",projectCta:"Plan a similar project",aboutKicker:"BEHIND THE CAMERA",aboutPhotoCaption:"THE PROCESS IS PART OF THE STORY",aboutTitle:"A personal point of view.<br><em>A visual identity.</em>",aboutText1:"I'm SANTZ__PH, a photographer focused on creating images with character. My work spans motorcycles, automotive, portraits and fashion photography.",aboutText2:"SANTZ__PH was created as a space to explore light, movement and composition while continuously developing a distinctive visual identity.",
    contactKicker:"LET'S START SOMETHING",contactTitle:"Let's make something<br><em>worth looking at.</em>",contactLead:"Tell me what you have in mind. I'm available for sessions, collaborations and commercial projects.",formName:"Name",formPhone:"Mobile / WhatsApp",formEmail:"Email address <small>(optional)</small>",formBrand:"Company / brand <small>(optional)</small>",formType:"Project type",formChoose:"Choose a category",formMessage:"Tell me about your project",formSubmit:"Send inquiry",formNote:"This is a demo form; your professional email will be connected before launch.",directContact:"DIRECT CONTACT",directText:"Prefer a direct conversation? Message me on WhatsApp and tell me about your idea.",whatsappCta:"Contact via WhatsApp",basedIn:"BASED IN",availableProjects:"Available for local and international projects.",footerRights:"© 2026 SANTZ__PH. ALL RIGHTS RESERVED.",backTop:"BACK TO TOP ↑",toastEmail:"Demo: add your email in script.js to activate form delivery.",toastWhatsApp:"Demo: add your WhatsApp number in script.js to activate this link.",toastSent:"Your email app will open with the message ready to send."
  }
};

let currentLang = 'es';
let currentSlide = 0;
let slideTimer = null;
let lightboxItems = [];
let lightboxIndex = 0;
const slides = [...document.querySelectorAll('.hero-slide')];
const dots = [...document.querySelectorAll('.hero-dot')];
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message){ toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove('show'),4200); }
function setLanguage(lang){
  if(!translations[lang]) return; currentLang=lang; document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const key=el.dataset.i18n; if(translations[lang][key]!==undefined) el.innerHTML=translations[lang][key]; });
  document.querySelectorAll('.lang-btn').forEach(btn=>{const active=btn.dataset.lang===lang;btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active));});
  document.querySelectorAll('[data-placeholder-es]').forEach(el=>{el.placeholder=el.dataset[`placeholder${lang.charAt(0).toUpperCase()+lang.slice(1)}`]||el.placeholder;});
  document.querySelectorAll('.work-card').forEach(card=>{const key=lang==='es'?'titleEs':'titleEn';const value=card.dataset[key];const strong=card.querySelector('.card-overlay strong');if(strong&&value)strong.textContent=value;});
  renderPricing();
}
document.querySelectorAll('.lang-btn').forEach(btn=>btn.addEventListener('click',()=>setLanguage(btn.dataset.lang)));

// PRICING: package text and amounts live in pricing-data.js, not in this file.
function renderPricing(){
  const host=document.getElementById('pricingGrid');
  if(!host || !Array.isArray(window.SANTZ_PRICING)) return;
  host.innerHTML=window.SANTZ_PRICING.map(item=>{
    const title=currentLang==='es'?item.titleEs:item.titleEn;
    const description=currentLang==='es'?item.descriptionEs:item.descriptionEn;
    const unit=currentLang==='es'?item.unitEs:item.unitEn;
    const includes=currentLang==='es'?item.includesEs:item.includesEn;
    return `<article class="price-card"><span class="price-card-kicker">${item.category}</span><h3>${title}</h3><p>${description}</p><div class="price-amount">${item.amount}<small>${unit}</small></div><ul class="price-includes">${includes.map(value=>`<li>${value}</li>`).join('')}</ul><a class="text-link" href="#contact">${currentLang==='es'?'Consultar disponibilidad':'Check availability'} <b>↗</b></a></article>`;
  }).join('');
}
renderPricing();

// CARRUSEL PRINCIPAL: cambia la diapositiva y reinicia el intervalo.
function goToSlide(index){
  currentSlide=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>slide.classList.toggle('active',i===currentSlide));
  dots.forEach((dot,i)=>dot.classList.toggle('active',i===currentSlide));
  document.querySelectorAll('.hero-index-current').forEach(el=>el.textContent=String(currentSlide+1).padStart(2,'0'));
  restartSlides();
}
function restartSlides(){clearInterval(slideTimer); if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) slideTimer=setInterval(()=>goToSlide(currentSlide+1),7000);}
document.getElementById('heroPrev').addEventListener('click',()=>goToSlide(currentSlide-1));
document.getElementById('heroNext').addEventListener('click',()=>goToSlide(currentSlide+1));
dots.forEach(dot=>dot.addEventListener('click',()=>goToSlide(Number(dot.dataset.go))));
const hero=document.querySelector('.hero');hero.addEventListener('mouseenter',()=>clearInterval(slideTimer));hero.addEventListener('mouseleave',restartSlides);hero.addEventListener('focusin',()=>clearInterval(slideTimer));hero.addEventListener('focusout',restartSlides);restartSlides();

const menuToggle=document.getElementById('menuToggle');const mobileNav=document.getElementById('mobileNav');
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';menuToggle.setAttribute('aria-expanded',String(open));mobileNav.classList.toggle('open',open);});
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobileNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
const header=document.getElementById('siteHeader');window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>80),{passive:true});

// GALERÍA PRINCIPAL: filtros por categoría y tarjetas definidas en index.html.
// Portfolio filters
const filterButtons=[...document.querySelectorAll('.filter-btn')];const workCards=[...document.querySelectorAll('.work-card')];
function filterPortfolio(category){filterButtons.forEach(b=>b.classList.toggle('active',b.dataset.filter===category));workCards.forEach(card=>card.classList.toggle('is-hidden',category!=='all'&&card.dataset.category!==category));}
filterButtons.forEach(btn=>btn.addEventListener('click',()=>filterPortfolio(btn.dataset.filter)));
document.querySelectorAll('[data-category-link]').forEach(link=>link.addEventListener('click',()=>{const cat=link.dataset.categoryLink;filterPortfolio(cat);setTimeout(()=>document.getElementById('portfolio').scrollIntoView({behavior:'smooth'}),80);}));

// VISOR: amplía fotos del portafolio; admite Escape y flechas del teclado.
// Lightbox: opens individual portfolio photographs and supports keyboard navigation.
const lightbox=document.getElementById('lightbox');const lbImage=document.getElementById('lightboxImage');const lbTitle=document.getElementById('lightboxTitle');const lbType=document.getElementById('lightboxType');
function visibleCards(){return workCards.filter(c=>!c.classList.contains('is-hidden'));}
function openLightbox(card){lightboxItems=visibleCards();lightboxIndex=lightboxItems.indexOf(card);renderLightbox();lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';document.getElementById('lightboxClose').focus();}
function renderLightbox(){const c=lightboxItems[lightboxIndex];if(!c)return;lbImage.src=c.dataset.image;lbImage.alt=c.querySelector('img').alt;lbTitle.textContent=currentLang==='es'?c.dataset.titleEs:c.dataset.titleEn;lbType.textContent=c.dataset.type;}
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';}
function moveLightbox(step){lightboxIndex=(lightboxIndex+step+lightboxItems.length)%lightboxItems.length;renderLightbox();}
workCards.forEach(card=>card.addEventListener('click',()=>openLightbox(card)));
document.getElementById('lightboxClose').addEventListener('click',closeLightbox);document.getElementById('lightboxPrev').addEventListener('click',()=>moveLightbox(-1));document.getElementById('lightboxNext').addEventListener('click',()=>moveLightbox(1));
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});document.addEventListener('keydown',e=>{if(!lightbox.classList.contains('open'))return;if(e.key==='Escape')closeLightbox();if(e.key==='ArrowRight')moveLightbox(1);if(e.key==='ArrowLeft')moveLightbox(-1);});

// CONTACTO: configura los datos al inicio. El correo del visitante es opcional; celular es obligatorio.
// Contact actions. The actual business email and WhatsApp number are intentionally not invented.
document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault();const form=e.currentTarget;const data=new FormData(form);
  if(!CONTACT_EMAIL){showToast(translations[currentLang].toastEmail);return;}
  const subject=encodeURIComponent(`Photography inquiry — ${data.get('type')}`);const body=encodeURIComponent(`Name: ${data.get('name')}\nPhone / WhatsApp: ${data.get('phone')}\nEmail: ${data.get('email')||'Not provided'}\nCompany: ${data.get('brand')||'-'}\nProject: ${data.get('type')}\n\n${data.get('message')}`);
  window.location.href=`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;showToast(translations[currentLang].toastSent);
});
document.getElementById('whatsappBtn').addEventListener('click',()=>{if(!WHATSAPP_NUMBER){showToast(translations[currentLang].toastWhatsApp);return;}const msg=encodeURIComponent(currentLang==='es'?'Hola, estoy interesado/a en tus servicios de fotografía.':'Hello, I am interested in your photography services.');window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,'_blank','noopener,noreferrer');});
