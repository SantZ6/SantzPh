const driveConfig = window.SANTZ_DRIVE_CONFIG || { webAppUrl: '', enabled: false };
const fallbackPhotos = Array.isArray(window.SANTZ_CIRCUIT_PHOTOS) ? window.SANTZ_CIRCUIT_PHOTOS : [];
const WHATSAPP_NUMBER = '573009446299';
const PAGE_SIZE = 24;
const MAX_SELECTED = 30; // Un enlace de WhatsApp demasiado largo puede fallar.
let photos = fallbackPhotos.slice();
let visibleCount = PAGE_SIZE;
let lang = 'es';
let status = null; // [es, en] mientras carga o si falla la conexión
let lightboxPhoto = null;
const selected = new Map();

const $ = id => document.getElementById(id);
const gallery = $('circuitGallery');
const dateFilter = $('circuitDate');
const empty = $('circuitEmpty');
const loadMore = $('circuitLoadMore');
const t = (es, en) => (lang === 'es' ? es : en);
const keyOf = photo => photo.id || photo.src;

// Drive ya no permite incrustar enlaces "uc?export=view": se usa la miniatura.
function imageUrl(photo, width) {
  if (!photo.id) return photo.src;
  const resourceKey = /[?&]resourcekey=([^&]+)/.exec(photo.src || '');
  return `https://drive.google.com/thumbnail?id=${encodeURIComponent(photo.id)}&sz=w${width}` +
    (resourceKey ? `&resourcekey=${resourceKey[1]}` : '');
}

function populateDateFilter() {
  const current = dateFilter.value || 'all';
  dateFilter.querySelectorAll('option:not([value="all"])').forEach(option => option.remove());
  [...new Set(photos.map(photo => photo.date).filter(Boolean))].sort().reverse().forEach(date => {
    dateFilter.append(new Option(date, date));
  });
  dateFilter.value = [...dateFilter.options].some(option => option.value === current) ? current : 'all';
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function createCard(photo) {
  const card = element('div', 'circuit-photo');
  card.dataset.key = keyOf(photo);

  const open = element('button', 'circuit-photo-open');
  open.type = 'button';
  const img = element('img');
  img.loading = 'lazy';
  img.referrerPolicy = 'no-referrer';
  img.alt = photo.alt || photo.name || '';
  img.addEventListener('error', () => card.classList.add('broken'));
  img.src = imageUrl(photo, 800);
  const info = element('span', 'circuit-photo-info');
  info.append(element('strong', '', photo.name), element('small', '', photo.date));
  open.append(img, info);
  open.addEventListener('click', () => openCircuitPhoto(photo));

  const select = element('button', 'circuit-select');
  select.type = 'button';
  select.addEventListener('click', () => toggleSelected(photo));
  card.append(open, select);
  return card;
}

function renderCircuitGallery() {
  const date = dateFilter.value;
  const filtered = photos.filter(photo => date === 'all' || photo.date === date);
  gallery.replaceChildren(...filtered.slice(0, visibleCount).map(createCard));
  empty.textContent = status ? t(...status)
    : t('Todavía no hay fotografías publicadas. Vuelve pronto.', 'There are no published photographs yet. Check back soon.');
  empty.hidden = !status && filtered.length > 0;
  loadMore.hidden = filtered.length <= visibleCount;
  loadMore.textContent = t('Cargar más fotografías', 'Load more photographs');
  updateSelection();
}

function toggleSelected(photo) {
  const key = keyOf(photo);
  if (selected.has(key)) selected.delete(key);
  else if (selected.size < MAX_SELECTED) selected.set(key, photo);
  else return;
  updateSelection();
}

function selectLabel(isSelected) {
  if (isSelected) return t('✓ Elegida', '✓ Selected');
  if (selected.size >= MAX_SELECTED) return t(`Máximo ${MAX_SELECTED}`, `Max ${MAX_SELECTED}`);
  return t('+ Elegir', '+ Select');
}

function updateSelection() {
  gallery.querySelectorAll('.circuit-photo').forEach(card => {
    const isSelected = selected.has(card.dataset.key);
    card.classList.toggle('selected', isSelected);
    const button = card.querySelector('.circuit-select');
    button.textContent = selectLabel(isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });
  if (lightboxPhoto) $('circuitLightboxSelect').textContent = selectLabel(selected.has(keyOf(lightboxPhoto)));

  const count = selected.size;
  $('circuitSelection').hidden = count === 0;
  document.body.classList.toggle('has-selection', count > 0);
  $('circuitSelectionCount').textContent = t(
    `${count} ${count === 1 ? 'foto elegida' : 'fotos elegidas'}`,
    `${count} ${count === 1 ? 'photo' : 'photos'} selected`
  );
  const lines = [...selected.values()].map((photo, i) =>
    `${i + 1}. ${[photo.name, photo.date, photo.folder].filter(Boolean).join(' · ')}`);
  const message = t('Hola, quiero estas fotografías del circuito:', 'Hello, I would like these circuit photographs:') +
    `\n${lines.join('\n')}`;
  $('circuitSelectionSend').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function openCircuitPhoto(photo) {
  lightboxPhoto = photo;
  const image = $('circuitLightboxImage');
  image.referrerPolicy = 'no-referrer';
  image.src = imageUrl(photo, 2000);
  image.alt = photo.alt || photo.name || '';
  $('circuitLightboxCaption').textContent = [photo.name, photo.date].filter(Boolean).join(' · ');
  updateSelection();
  $('circuitLightbox').classList.add('open');
  $('circuitLightbox').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCircuitPhoto() {
  lightboxPhoto = null;
  $('circuitLightbox').classList.remove('open');
  $('circuitLightbox').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Petición sin cookies: evita el fallo de Apps Script cuando el visitante
// tiene varias cuentas de Google abiertas (direcciones /u/1/).
async function fetchCatalog(endpoint) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 180000);
  try {
    const response = await fetch(endpoint, { credentials: 'omit', signal: controller.signal });
    return await response.json();
  } finally {
    window.clearTimeout(timer);
  }
}

// Respaldo (JSONP) por si el navegador bloquea la petición anterior.
function scriptCatalog(endpoint) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const name = 'SANTZ_DRIVE_GALLERY_CALLBACK';
    const finish = (done, value) => {
      window.clearTimeout(timer);
      script.remove();
      delete window[name];
      done(value);
    };
    const timer = window.setTimeout(() => finish(reject, new Error('timeout')), 180000);
    window[name] = payload => finish(resolve, payload);
    script.onerror = () => finish(reject, new Error('network'));
    script.src = `${endpoint}${endpoint.includes('?') ? '&' : '?'}callback=${name}&v=${Date.now()}`;
    document.head.appendChild(script);
  });
}

async function loadGoogleDrivePhotos() {
  const endpoint = String(driveConfig.webAppUrl || '').trim();
  if (!driveConfig.enabled || !endpoint) return renderCircuitGallery();

  status = ['Cargando fotografías… puede tardar unos minutos.', 'Loading photographs… this may take a few minutes.'];
  renderCircuitGallery();
  try {
    const payload = await fetchCatalog(endpoint).catch(() => scriptCatalog(endpoint));
    if (!payload || payload.error || !Array.isArray(payload.photos)) throw new Error('catalog');
    const seen = new Set();
    photos = payload.photos.concat(fallbackPhotos).filter(photo => {
      if (!photo || !photo.src || seen.has(photo.src)) return false;
      seen.add(photo.src);
      return true;
    });
    status = null;
  } catch (error) {
    console.error(error);
    status = ['No fue posible cargar las fotografías. Inténtalo más tarde.', 'The photographs could not be loaded. Please try again later.'];
  }
  populateDateFilter();
  renderCircuitGallery();
}

function setLanguage(next) {
  lang = next === 'en' ? 'en' : 'es';
  try { localStorage.setItem('santzLang', lang); } catch (_) {}
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  });
  document.querySelectorAll('[data-es][data-en]').forEach(el => { el.innerHTML = el.dataset[lang]; });
  renderCircuitGallery();
}

dateFilter.addEventListener('change', () => { visibleCount = PAGE_SIZE; renderCircuitGallery(); });
loadMore.addEventListener('click', () => { visibleCount += PAGE_SIZE; renderCircuitGallery(); });
$('circuitSelectionClear').addEventListener('click', () => { selected.clear(); updateSelection(); });
$('circuitLightboxSelect').addEventListener('click', () => toggleSelected(lightboxPhoto));
$('circuitClose').addEventListener('click', closeCircuitPhoto);
$('circuitLightbox').addEventListener('click', event => {
  if (event.target.id === 'circuitLightbox') closeCircuitPhoto();
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeCircuitPhoto(); });
document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => setLanguage(b.dataset.lang)));

$('menuToggle').addEventListener('click', () => {
  const open = $('menuToggle').getAttribute('aria-expanded') !== 'true';
  $('menuToggle').setAttribute('aria-expanded', String(open));
  $('mobileNav').classList.toggle('open', open);
});

let savedLang = 'es';
try { savedLang = localStorage.getItem('santzLang') || 'es'; } catch (_) {}
setLanguage(savedLang);
loadGoogleDrivePhotos();
