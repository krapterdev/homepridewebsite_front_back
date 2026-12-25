import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { promises as fs } from 'fs';
import path from 'path';

function getS3Config() {
  return {
    bucket: process.env.S3_BUCKET || '',
    endpoint: process.env.AWS_ENDPOINT_URL_S3 || '',
    region: process.env.AWS_REGION || 'us-east-1',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  };
}

function isS3Configured() {
  const cfg = getS3Config();
  return Boolean(cfg.bucket && cfg.accessKeyId && cfg.secretAccessKey);
}

function getS3Client() {
  const cfg = getS3Config();
  const config = {
    forcePathStyle: true,
    region: cfg.region,
    credentials: {
      accessKeyId: cfg.accessKeyId,
      secretAccessKey: cfg.secretAccessKey,
    },
  };
  if (cfg.endpoint) {
    config.endpoint = cfg.endpoint;
  }
  return new S3Client(config);
}

export const SUPABASE_PUBLIC_BASE =
  process.env.SUPABASE_PUBLIC_BASE ||
  'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket';

export function getPublicAssetUrl(key) {
  const cleanKey = String(key || '').replace(/^\/+/, '');
  return `${SUPABASE_PUBLIC_BASE}/${cleanKey}`;
}

export async function uploadAsset({ buffer, originalName, contentType, folder = 'uploads' }) {
  const safeName = String(originalName || 'file')
    .replace(/[^a-zA-Z0-9._-]/g, '-')
    .replace(/-+/g, '-');
  const key = `${folder}/${Date.now()}-${safeName}`;

  if (isS3Configured()) {
    const s3 = getS3Client();
    const { bucket } = getS3Config();
    await s3.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: buffer,
        ContentType: contentType || 'application/octet-stream',
        CacheControl: 'public, max-age=31536000, immutable',
      })
    );
    return {
      key,
      storage: 's3',
      url: getPublicAssetUrl(key),
    };
  }

  // Local fallback if S3 env credentials are not yet provided
  const uploadDir = path.join(process.cwd(), 'public', 'uploads', folder);
  await fs.mkdir(uploadDir, { recursive: true });
  const fileName = path.basename(key);
  await fs.writeFile(path.join(uploadDir, fileName), buffer);

  return {
    key,
    storage: 'local',
    url: `/uploads/${folder}/${fileName}`,
  };
}

export async function getAssetSignedUrl(key) {
  if (!isS3Configured()) {
    return null;
  }
  const s3 = getS3Client();
  const { bucket } = getS3Config();
  return getSignedUrl(
    s3,
    new GetObjectCommand({ Bucket: bucket, Key: key }),
    { expiresIn: 3600 }
  );
}
