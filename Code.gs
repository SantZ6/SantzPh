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
  // Google documents JSONP using the `prefix` query parameter. Accept the
  // earlier `callback` name as a backwards-compatible alias, but only invoke
  // the single fixed callback configured for this public, read-only catalog.
  const requestedPrefix = e && e.parameter
    ? String(e.parameter.prefix || e.parameter.callback || "")
    : "";

  // JSONP lets the static portfolio read the public catalog without exposing
  // an OAuth token or requiring browser CORS configuration. Keep this
  // endpoint read-only and never return private Drive metadata.
  if (requestedPrefix === SANTZ_JSONP_CALLBACK) {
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
  const cachePrefix = "santz_drive_gallery_v3";
  const cachedCount = Number(cache.get(cachePrefix + "_count") || 0);

  // CacheService limits the size of an individual value. Read a catalog in
  // chunks so medium/large galleries can still benefit from the 5-minute cache.
  if (cachedCount > 0 && cachedCount <= 10) {
    const cachedParts = [];
    let complete = true;
    for (let i = 0; i < cachedCount; i++) {
      const part = cache.get(cachePrefix + "_chunk_" + i);
      if (part === null) {
        complete = false;
        break;
      }
      cachedParts.push(part);
    }
    if (complete) {
      try {
        return JSON.parse(cachedParts.join(""));
      } catch (cacheParseError) {
        console.warn("Gallery cache was invalid; rebuilding: " + cacheParseError);
      }
    }
  }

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
  const chunkSize = 20000;
  const chunks = [];
  for (let offset = 0; offset < serialized.length; offset += chunkSize) {
    chunks.push(serialized.slice(offset, offset + chunkSize));
  }

  // Keep the total below the approximate 1 MB script-cache budget. Larger
  // catalogs still work but are rebuilt on each request rather than cached.
  try {
    if (chunks.length > 0 && chunks.length <= 10) {
      chunks.forEach(function (chunk, index) {
        cache.put(cachePrefix + "_chunk_" + index, chunk, SANTZ_CACHE_SECONDS);
      });
      cache.put(cachePrefix + "_count", String(chunks.length), SANTZ_CACHE_SECONDS);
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
    const id = file.getId();
    const resourceKey = file.getResourceKey();
    const resourceKeyQuery = resourceKey ? "&resourcekey=" + encodeURIComponent(resourceKey) : "";
    const encodedId = encodeURIComponent(id);

    output.push({
      id: id,
      // Preserve the exact Drive filename, including extension, spaces,
      // capitalization, accents, hyphens and underscores.
      name: originalName,
      date: date,
      folder: folderPath,
      alt: "Fotografía de circuito: " + originalName,
      // Drive thumbnail endpoint: lighter image for the masonry grid and a
      // larger rendition for the lightbox. Keep the resource key on both URLs
      // for files that require link-based resource-key access.
      src: "https://drive.google.com/thumbnail?id=" + encodedId + "&sz=w800" + resourceKeyQuery,
      largeSrc: "https://drive.google.com/thumbnail?id=" + encodedId + "&sz=w2000" + resourceKeyQuery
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
  // Date is optional. The original filename is never modified for display.
  // Supported date prefix: 2027-01-01__ or 2027-01-01_ or 2027-01-01-
  const match = String(filename).match(/^(\d{4}-\d{2}-\d{2})(?:__|_|-)/);
  return { date: match ? match[1] : "" };
}

function parseSantzFolderDate_(folderName) {
  const match = String(folderName).match(/^(\d{4}-\d{2}-\d{2})(?:$|[ _-])/);
  return match ? match[1] : "";
}

/** Run this manually once in the Apps Script editor to verify Drive access. */
function testSantzDriveConnection() {
  const folder = DriveApp.getFolderById(SANTZ_DRIVE_FOLDER_ID);
  Logger.log("Connected to folder: " + folder.getName());
  Logger.log("Photos found: " + getSantzPhotos_().length);
}
