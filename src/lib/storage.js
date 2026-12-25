import { promises as fs } from 'fs';
import path from 'path';

const MAX_UPLOAD_BYTES = Number(process.env.MAX_UPLOAD_MB || 25) * 1024 * 1024;
const WEBP_QUALITY = Math.min(95, Math.max(40, Number(process.env.WEBP_QUALITY || 80)));
const MAX_IMAGE_WIDTH = Math.max(600, Number(process.env.MAX_IMAGE_WIDTH || 1920));

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.tif', '.tiff', '.bmp', '.gif']);
const ALLOWED_EXTENSIONS = new Set([
  ...IMAGE_EXTENSIONS,
  '.svg',
  '.ico',
  '.pdf',
  '.txt',
  '.csv',
  '.xml',
  '.json',
]);

const MIME_MAP = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.avif': 'image/avif',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

export function getUploadRoot() {
  const envDir = (process.env.UPLOAD_DIR || '').trim();
  if (envDir) {
    return path.isAbsolute(envDir) ? envDir : path.resolve(/*turbopackIgnore: true*/ process.cwd(), envDir);
  }
  return path.join(process.cwd(), 'storage', 'uploads');
}

export function sanitizeRelativeKey(rawKey) {
  const normalized = String(rawKey || '')
    .replace(/\\/g, '/')
    .replace(/\0/g, '')
    .trim();
  const segments = normalized
    .split('/')
    .map((s) => s.trim())
    .filter((s) => s && s !== '.' && s !== '..');
  return segments.join('/');
}

function sanitizeFolder(rawFolder) {
  const clean = String(rawFolder || 'uploads')
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .toLowerCase();
  return clean || 'uploads';
}

function sanitizeBaseName(fileName) {
  const parsed = path.parse(String(fileName || 'file'));
  const safeBase = parsed.name
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  const safeExt = parsed.ext.toLowerCase().replace(/[^a-z0-9.]/g, '');
  return {
    base: safeBase || 'file',
    ext: safeExt || '',
  };
}

export function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_MAP[ext] || 'application/octet-stream';
}

export function getPublicAssetUrl(key) {
  const cleanKey = sanitizeRelativeKey(key);
  return cleanKey ? `/api/media/${cleanKey}` : '';
}

function isConvertibleImage(ext, contentType) {
  if (ext === '.svg' || ext === '.ico') return false;
  if (IMAGE_EXTENSIONS.has(ext)) return true;
  const ct = String(contentType || '').toLowerCase();
  return (
    ct.startsWith('image/') &&
    !ct.includes('svg') &&
    !ct.includes('icon')
  );
}

async function convertToWebp(buffer, isGif) {
  const sharpModule = await import('sharp');
  const sharp = sharpModule.default || sharpModule;
  const pipeline = sharp(buffer, isGif ? { animated: true } : undefined).rotate();
  const meta = await pipeline.metadata();

  if (!isGif && meta.width && meta.width > MAX_IMAGE_WIDTH) {
    pipeline.resize({ width: MAX_IMAGE_WIDTH, withoutEnlargement: true });
  }

  return pipeline
    .webp({
      quality: WEBP_QUALITY,
      effort: 4,
    })
    .toBuffer();
}

export async function uploadAsset({ buffer, originalName, contentType, folder = 'uploads' }) {
  if (!buffer || buffer.length === 0) {
    throw new Error('Empty file cannot be uploaded.');
  }
  if (buffer.length > MAX_UPLOAD_BYTES) {
    throw new Error(`File exceeds maximum allowed size of ${Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))} MB.`);
  }

  const safeFolder = sanitizeFolder(folder);
  const { base, ext } = sanitizeBaseName(originalName);
  const resolvedExt = ext || (contentType === 'application/pdf' ? '.pdf' : '');

  if (resolvedExt && !ALLOWED_EXTENSIONS.has(resolvedExt)) {
    throw new Error(`File type "${resolvedExt}" is not allowed.`);
  }

  let outputBuffer = buffer;
  let outputExt = resolvedExt;
  let outputMime = MIME_MAP[resolvedExt] || contentType || 'application/octet-stream';
  let convertedToWebp = false;

  if (isConvertibleImage(resolvedExt, contentType)) {
    try {
      outputBuffer = await convertToWebp(buffer, resolvedExt === '.gif');
      outputExt = '.webp';
      outputMime = 'image/webp';
      convertedToWebp = true;
    } catch (err) {
      console.warn('[storage] WebP conversion skipped, saving original:', err?.message || err);
    }
  }

  const fileName = `${Date.now()}-${base}${outputExt}`;
  const key = `${safeFolder}/${fileName}`;
  const uploadRoot = getUploadRoot();
  const targetDir = path.join(/*turbopackIgnore: true*/ uploadRoot, safeFolder);
  const targetPath = path.join(/*turbopackIgnore: true*/ targetDir, fileName);

  await fs.mkdir(targetDir, { recursive: true });
  await fs.writeFile(targetPath, outputBuffer);

  return {
    key,
    storage: 'local',
    url: getPublicAssetUrl(key),
    contentType: outputMime,
    size: outputBuffer.length,
    convertedToWebp,
  };
}

function isInsideRoot(rootDir, candidatePath) {
  const resolvedRoot = path.resolve(rootDir);
  const resolvedCandidate = path.resolve(candidatePath);
  return (
    resolvedCandidate === resolvedRoot ||
    resolvedCandidate.startsWith(resolvedRoot + path.sep)
  );
}

export async function resolveMediaFile(rawKey) {
  const cleanKey = sanitizeRelativeKey(rawKey);
  if (!cleanKey) return null;

  const uploadRoot = getUploadRoot();
  const publicRoot = path.join(process.cwd(), 'public');
  const candidates = [
    { root: uploadRoot, fullPath: path.join(/*turbopackIgnore: true*/ uploadRoot, cleanKey) },
    { root: publicRoot, fullPath: path.join(/*turbopackIgnore: true*/ publicRoot, cleanKey) },
  ];

  for (const { root, fullPath } of candidates) {
    if (!isInsideRoot(root, fullPath)) continue;
    try {
      const stat = await fs.stat(/*turbopackIgnore: true*/ fullPath);
      if (stat.isFile()) {
        return {
          fullPath,
          stat,
          mimeType: getMimeType(fullPath),
          fileName: path.basename(fullPath),
        };
      }
    } catch {
      // try next candidate
    }
  }

  return null;
}
