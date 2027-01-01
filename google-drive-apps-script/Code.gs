/**
 * SANTZ__PH — Public photo catalog backed by Google Drive.
 *
 * IMPORTANT:
 * - Create a dedicated folder containing ONLY approved, watermarked photos.
 * - Share that folder as "Anyone with the link — Viewer".
 * - Paste its ID in SANTZ_DRIVE_FOLDER_ID below.
 * - Deploy this project as a Web app, executing as you, accessible to anyone.
 *
 * The public endpoint exposes only image IDs, filenames and dates from this
 * one folder tree. Never point it at your whole Drive or a private archive.
 */
const SANTZ_DRIVE_FOLDER_ID = "PEGA_AQUI_EL_ID_DE_LA_CARPETA";
const SANTZ_MAX_PHOTOS = 3000;
const SANTZ_CACHE_SECONDS = 300;
const SANTZ_JSONP_CALLBACK = "SANTZ_DRIVE_GALLERY_CALLBACK";

function doGet(e) {
  let result;
  try {
    result = { photos: getSantzPhotos_(), updatedAt: new Date().toISOString() };
  } catch (error) {
    console.error(error);
    result = {
      photos: [],
      error: "No se pudo leer la carpeta. Revisa el ID y los permisos de Drive."
    };
  }

  const json = JSON.stringify(result);
  const callback = e && e.parameter ? String(e.parameter.callback || "") : "";

  // JSONP is used so the static portfolio can read this endpoint without
  // exposing a Google OAuth token or depending on browser CORS permissions.
  if (callback === SANTZ_JSONP_CALLBACK) {
    return ContentService
      .createTextOutput(SANTZ_JSONP_CALLBACK + "(" + json + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return ContentService
    .createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}

function getSantzPhotos_() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get("santz_drive_gallery_v1");
  if (cached) return JSON.parse(cached);

  if (!SANTZ_DRIVE_FOLDER_ID || SANTZ_DRIVE_FOLDER_ID.indexOf("PEGA_AQUI") === 0) {
    throw new Error("Configure SANTZ_DRIVE_FOLDER_ID.");
  }

  const root = DriveApp.getFolderById(SANTZ_DRIVE_FOLDER_ID);
  const photos = [];
  collectSantzPhotos_(root, "", "", photos);

  photos.sort(function (a, b) {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return a.name.localeCompare(b.name);
  });

  const latest = photos.slice(0, SANTZ_MAX_PHOTOS);
  const serialized = JSON.stringify(latest);
  // Apps Script cache entries have a size limit. If the catalog is too large
  // for one cache entry, simply skip caching; the endpoint still works.
  try {
    if (serialized.length < 95000) {
      cache.put("santz_drive_gallery_v1", serialized, SANTZ_CACHE_SECONDS);
    }
  } catch (cacheError) {
    console.warn("Gallery cache skipped: " + cacheError);
  }
  return latest;
}

function collectSantzPhotos_(folder, folderPath, inheritedDate, output) {
  const files = folder.getFiles();
  while (files.hasNext() && output.length < SANTZ_MAX_PHOTOS * 3) {
    const file = files.next();
    if (file.isTrashed()) continue;
    const mimeType = file.getMimeType() || "";
    if (mimeType.indexOf("image/") !== 0) continue;

    const originalName = file.getName();
    const parsed = parseSantzFilename_(originalName);
    const createdDate = Utilities.formatDate(
      file.getDateCreated(),
      Session.getScriptTimeZone(),
      "yyyy-MM-dd"
    );
    const date = parsed.date || inheritedDate || createdDate;
    const label = parsed.label || cleanSantzName_(originalName);
    const id = file.getId();
    const resourceKey = file.getResourceKey();
    const resourceKeyQuery = resourceKey ? "&resourcekey=" + encodeURIComponent(resourceKey) : "";

    output.push({
      id: id,
      name: label,
      date: date,
      folder: folderPath,
      alt: "Fotografía de circuito: " + label,
      // Public, watermarked file in the dedicated Drive gallery folder.
      src: "https://drive.google.com/uc?export=view&id=" + id + resourceKeyQuery
    });
  }

  const subfolders = folder.getFolders();
  while (subfolders.hasNext() && output.length < SANTZ_MAX_PHOTOS * 3) {
    const child = subfolders.next();
    const childName = child.getName();
    const folderDate = parseSantzFolderDate_(childName) || inheritedDate;
    const nextPath = folderPath ? folderPath + " / " + childName : childName;
    collectSantzPhotos_(child, nextPath, folderDate, output);
  }
}

function parseSantzFilename_(filename) {
  // Recommended: 2027-01-01__Yamaha-R3__Piloto-014.jpg
  const withoutExtension = String(filename).replace(/\.[^.]+$/, "");
  const match = withoutExtension.match(/^(\d{4}-\d{2}-\d{2})__(.+)$/);
  if (!match) return { date: "", label: cleanSantzName_(withoutExtension) };
  return { date: match[1], label: cleanSantzName_(match[2]) };
}

function parseSantzFolderDate_(folderName) {
  const match = String(folderName).match(/^(\d{4}-\d{2}-\d{2})(?:$|[ _-])/);
  return match ? match[1] : "";
}

function cleanSantzName_(value) {
  return String(value)
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Run this manually once in the Apps Script editor to verify Drive access. */
function testSantzDriveConnection() {
  const folder = DriveApp.getFolderById(SANTZ_DRIVE_FOLDER_ID);
  Logger.log("Connected to folder: " + folder.getName());
  Logger.log("Photos found: " + getSantzPhotos_().length);
}
