const driveConfig = window.SANTZ_DRIVE_CONFIG || { webAppUrl: "", enabled: false };
const fallbackPhotos = Array.isArray(window.SANTZ_CIRCUIT_PHOTOS) ? window.SANTZ_CIRCUIT_PHOTOS : [];
let photos = fallbackPhotos.slice();
const gallery = document.getElementById('circuitGallery');
const search = document.getElementById('circuitSearch');
const dateFilter = document.getElementById('circuitDate');
const empty = document.getElementById('circuitEmpty');
const loadMore = document.getElementById('circuitLoadMore');
let lang = 'es';
const PAGE_SIZE = 48;
let visibleCount = PAGE_SIZE;

function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function populateDateFilter() {
  const selected = dateFilter.value || 'all';
  dateFilter.querySelectorAll('option:not([value="all"])').forEach(option => option.remove());
  [...new Set(photos.map(photo => photo.date).filter(Boolean))].sort().reverse().forEach(date => {
    const option = document.createElement('option');
    option.value = date;
    option.textContent = date;
    dateFilter.append(option);
  });
  dateFilter.value = [...dateFilter.options].some(option => option.value === selected) ? selected : 'all';
}

function getFilteredPhotos() {
  const term = (search.value || '').trim().toLowerCase();
  const date = dateFilter.value;
  return photos.filter(photo =>
    `${photo.name || ''} ${photo.date || ''} ${photo.alt || ''} ${photo.folder || ''}`.toLowerCase().includes(term) &&
    (date === 'all' || photo.date === date)
  );
}

function renderCircuitGallery() {
  const filtered = getFilteredPhotos();
  const visible = filtered.slice(0, visibleCount);
  gallery.innerHTML = visible.map((photo, index) => `
    <button class="circuit-photo" type="button" data-index="${index}">
      <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt || photo.name || 'Fotografía de circuito')}" loading="lazy">
      <span class="circuit-photo-info">
        <strong>${escapeHtml(photo.name || 'Fotografía de circuito')}</strong>
        <small>${escapeHtml(photo.date || '')}</small>
      </span>
    </button>`).join('');

  empty.hidden = filtered.length > 0;
  loadMore.hidden = filtered.length <= visibleCount;
  loadMore.textContent = lang === 'es' ? 'Cargar más fotografías' : 'Load more photographs';

  gallery.querySelectorAll('.circuit-photo').forEach((card, index) => {
    card.addEventListener('click', () => openCircuitPhoto(visible[index]));
  });
}

function setGalleryMessage(messageEs, messageEn) {
  empty.textContent = lang === 'es' ? messageEs : messageEn;
  empty.hidden = false;
}

function openCircuitPhoto(photo) {
  const box = document.getElementById('circuitLightbox');
  document.getElementById('circuitLightboxImage').src = photo.src;
  document.getElementById('circuitLightboxImage').alt = photo.alt || photo.name || '';
  document.getElementById('circuitLightboxCaption').textContent = [photo.name, photo.date].filter(Boolean).join(' · ');
  box.classList.add('open');
  box.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCircuitPhoto() {
  const box = document.getElementById('circuitLightbox');
  box.classList.remove('open');
  box.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function loadGoogleDrivePhotos() {
  const endpoint = String(driveConfig.webAppUrl || '').trim();
  if (!driveConfig.enabled || !endpoint) {
    populateDateFilter();
    renderCircuitGallery();
    return;
  }

  if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(?:\?.*)?$/.test(endpoint)) {
    setGalleryMessage('La conexión con Google Drive está mal configurada.', 'The Google Drive connection is not configured correctly.');
    return;
  }

  setGalleryMessage('Conectando con Google Drive…', 'Connecting to Google Drive…');
  const script = document.createElement('script');
  const callbackName = 'SANTZ_DRIVE_GALLERY_CALLBACK';
  let completed = false;
  let timeoutId = null;
  const finish = () => {
    if (completed) return;
    completed = true;
    if (timeoutId !== null) window.clearTimeout(timeoutId);
    script.remove();
    try { delete window[callbackName]; } catch (_) { window[callbackName] = undefined; }
  };

  window[callbackName] = payload => {
    finish();
    const drivePhotos = payload && Array.isArray(payload.photos) ? payload.photos : [];
    if (payload && payload.error) {
      setGalleryMessage('No se pudieron leer las fotos de Google Drive. Revisa la conexión.', 'Google Drive photos could not be read. Check the connection.');
      return;
    }
    const combined = drivePhotos.concat(fallbackPhotos);
    const seen = new Set();
    photos = combined.filter(photo => {
      if (!photo || !photo.src || seen.has(photo.src)) return false;
      seen.add(photo.src);
      return true;
    });
    visibleCount = PAGE_SIZE;
    populateDateFilter();
    renderCircuitGallery();
  };

  script.onerror = () => {
    if (completed) return;
    finish();
    setGalleryMessage('No fue posible conectar con Google Drive. Inténtalo más tarde.', 'Could not connect to Google Drive. Please try again later.');
  };
  timeoutId = window.setTimeout(() => {
    if (completed) return;
    finish();
    setGalleryMessage('Google Drive no respondió. Comprueba la implementación de Apps Script e inténtalo de nuevo.', 'Google Drive did not respond. Check the Apps Script deployment and try again.');
  }, 20000);
  const separator = endpoint.includes('?') ? '&' : '?';
  script.src = `${endpoint}${separator}callback=${callbackName}&v=${Date.now()}`;
  document.head.appendChild(script);
}

search.addEventListener('input', () => { visibleCount = PAGE_SIZE; renderCircuitGallery(); });
dateFilter.addEventListener('change', () => { visibleCount = PAGE_SIZE; renderCircuitGallery(); });
loadMore.addEventListener('click', () => { visibleCount += PAGE_SIZE; renderCircuitGallery(); });
document.getElementById('circuitClose').addEventListener('click', closeCircuitPhoto);
document.getElementById('circuitLightbox').addEventListener('click', event => {
  if (event.target.id === 'circuitLightbox') closeCircuitPhoto();
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeCircuitPhoto(); });

document.querySelectorAll('.lang-btn').forEach(button => button.addEventListener('click', () => {
  lang = button.dataset.lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  document.querySelectorAll('[data-es][data-en]').forEach(el => { el.innerHTML = el.dataset[lang]; });
  document.querySelectorAll('[data-placeholder-es]').forEach(el => el.placeholder = el.dataset[`placeholder${lang.charAt(0).toUpperCase() + lang.slice(1)}`]);
  renderCircuitGallery();
}));

const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileNav.classList.toggle('open', open);
});

populateDateFilter();
loadGoogleDrivePhotos();
