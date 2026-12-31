import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import multer from 'multer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = __dirname;
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');
const AUTH_FILE = path.resolve(DATA_DIR, 'service-desk-auth.json');

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB per image
const MAX_IMAGES_PER_ENQUIRY = 8;

const TOKEN_SECRET = process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

const ALLOWED_SERVICES = new Set([
  'Screw compressor servicing',
  'Preventative maintenance',
  'Compressor installation and commissioning',
  'Compressor fault diagnosis',
  'Compressor breakdown repairs',
  'Screw compressor overhaul services',
  'Compressed-air system design',
  'Compressor maintenance and technical support',
  'Compressor spare parts and consumables',
  'General Quotation / Assessment',
]);

const SITE_ROUTES: Array<{
  path: string;
  priority: string;
  changefreq: string;
  publishDate?: string;
}> = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/services', priority: '0.9', changefreq: 'weekly' },
  { path: '/projects', priority: '0.85', changefreq: 'monthly' },
  { path: '/industries', priority: '0.8', changefreq: 'monthly' },
  { path: '/expertise', priority: '0.8', changefreq: 'monthly' },
  { path: '/blog', priority: '0.8', changefreq: 'weekly' },
  {
    path: '/blog/industrial-air-compressor-maintenance-zimbabwe',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/blog/signs-industrial-air-compressor-needs-repair',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/blog/compressed-air-leaks-industrial-costs',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/blog/industrial-air-compressor-repair-bulawayo',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/blog/industrial-air-compressor-overheating-causes',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/blog/low-industrial-air-compressor-pressure-causes',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/blog/industrial-air-compressor-installation-bulawayo',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/blog/water-in-compressed-air-lines-causes-solutions',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/blog/how-to-choose-industrial-air-compressor',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/blog/rotary-screw-compressor-servicing-zimbabwe',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/blog/rotary-screw-compressor-airend-problems',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/blog/industrial-screw-compressor-electrical-faults',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/blog/how-does-a-rotary-screw-air-compressor-work',
    priority: '0.85',
    changefreq: 'monthly',
    publishDate: '2026-02-18',
  },
  {
    path: '/blog/screw-compressor-oil-carryover-causes',
    priority: '0.85',
    changefreq: 'monthly',
    publishDate: '2026-06-17',
  },
  {
    path: '/blog/screw-compressor-loading-unloading-problems',
    priority: '0.85',
    changefreq: 'monthly',
    publishDate: '2026-09-22',
  },
  {
    path: '/blog/industrial-air-compressor-major-overhaul-zimbabwe',
    priority: '0.85',
    changefreq: 'monthly',
    publishDate: '2026-03-12',
  },
  {
    path: '/blog/rotary-screw-compressor-airend-overhaul-rebuilding',
    priority: '0.85',
    changefreq: 'monthly',
    publishDate: '2026-07-16',
  },
  {
    path: '/blog/industrial-air-compressor-preventative-maintenance-bulawayo',
    priority: '0.85',
    changefreq: 'monthly',
    publishDate: '2026-10-20',
  },
  {
    path: '/blog/industrial-air-compressor-pressure-problems',
    priority: '0.85',
    changefreq: 'monthly',
    publishDate: '2026-02-09',
  },
  {
    path: '/blog/rotary-screw-compressor-excessive-noise-vibration',
    priority: '0.85',
    changefreq: 'monthly',
    publishDate: '2026-05-14',
  },
  {
    path: '/blog/industrial-air-compressor-motor-problems-repairs',
    priority: '0.85',
    changefreq: 'monthly',
    publishDate: '2026-08-07',
  },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', priority: '0.9', changefreq: 'monthly' },
];

interface StoredAttachment {
  id: string;
  originalName: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  sizeBytes: number;
  storedFilename: string;
}

interface EnquiryPayload {
  customerName: string;
  companyName: string;
  telephone: string;
  email: string;
  compressorBrand: string;
  compressorModel: string;
  serviceRequired: string;
  problemDescription: string;
}

interface StoredEnquiry extends EnquiryPayload {
  referenceId: string;
  submittedAt: string;
  attachments: StoredAttachment[];
}

interface AuthStoreRecord {
  saltHex: string;
  hashHex: string;
  createdAt: string;
}

function getBaseUrl(req: Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && configured.startsWith('http') && !configured.includes('MY_APP_URL')) {
    return configured.replace(/\/+$/, '');
  }
  const protoHeader = req.headers['x-forwarded-proto'];
  const proto = typeof protoHeader === 'string' ? protoHeader.split(',')[0].trim() : req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000';
  return `${proto}://${String(host).split(',')[0].trim()}`;
}

function sanitizeField(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().slice(0, maxLength);
}

function sanitizeDisplayFilename(name: string): string {
  const base = path.basename(name || 'compressor-image').replace(/[^\w.\- ()]/g, '_');
  return base.slice(0, 120) || 'compressor-image';
}

function detectImageType(
  buffer: Buffer,
): { ext: 'jpg' | 'png' | 'webp'; mimeType: 'image/jpeg' | 'image/png' | 'image/webp' } | null {
  if (buffer.length < 12) {
    return null;
  }
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: 'jpg', mimeType: 'image/jpeg' };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { ext: 'png', mimeType: 'image/png' };
  }
  // WEBP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { ext: 'webp', mimeType: 'image/webp' };
  }
  return null;
}

function ensureStorageDirs(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  if (!ENQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid enquiries storage path.');
  }
  if (!AUTH_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid auth storage path.');
  }
  if (!fs.existsSync(ENQUIRIES_FILE)) {
    fs.writeFileSync(ENQUIRIES_FILE, '[]', 'utf8');
  }
}

function readEnquiries(): StoredEnquiry[] {
  ensureStorageDirs();
  try {
    const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.map((item) => ({
      ...item,
      attachments: Array.isArray(item.attachments) ? item.attachments : [],
    }));
  } catch {
    return [];
  }
}

function appendEnquiry(record: StoredEnquiry): void {
  ensureStorageDirs();
  const existing = readEnquiries();
  existing.push(record);
  fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

function readAuthRecord(): AuthStoreRecord | null {
  ensureStorageDirs();
  if (!fs.existsSync(AUTH_FILE)) {
    return null;
  }
  try {
    const raw = fs.readFileSync(AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<AuthStoreRecord>;
    if (typeof parsed.saltHex === 'string' && typeof parsed.hashHex === 'string') {
      return {
        saltHex: parsed.saltHex,
        hashHex: parsed.hashHex,
        createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function hashPasscode(passcode: string, saltHex: string): Buffer {
  return crypto.scryptSync(passcode, Buffer.from(saltHex, 'hex'), 64);
}

function verifyPasscode(passcode: string): boolean {
  const envPasscode = process.env.SERVICE_DESK_PASSCODE?.trim();
  if (envPasscode) {
    const a = Buffer.from(passcode, 'utf8');
    const b = Buffer.from(envPasscode, 'utf8');
    if (a.length !== b.length) {
      return false;
    }
    return crypto.timingSafeEqual(a, b);
  }
  const stored = readAuthRecord();
  if (!stored) {
    return false;
  }
  const derived = hashPasscode(passcode, stored.saltHex);
  const expected = Buffer.from(stored.hashHex, 'hex');
  if (derived.length !== expected.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, expected);
}

function issueSessionToken(): string {
  const exp = Date.now() + 8 * 60 * 60 * 1000;
  const payload = Buffer.from(JSON.stringify({ role: 'service-desk', exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) {
    return false;
  }
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'service-desk' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function requireServiceDeskAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ ok: false, error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ ok: false, error: 'Session expired or invalid. Please sign in again.' });
    return;
  }
  next();
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_IMAGE_BYTES,
    files: MAX_IMAGES_PER_ENQUIRY,
  },
});

function handleEnquiryUpload(req: Request, res: Response, next: NextFunction): void {
  const contentType = req.headers['content-type'] || '';
  if (!contentType.includes('multipart/form-data')) {
    next();
    return;
  }

  upload.array('images', MAX_IMAGES_PER_ENQUIRY)(req, res, (err: unknown) => {
    if (!err) {
      next();
      return;
    }
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        res.status(400).json({
          ok: false,
          error: 'Each uploaded image must be 5 MB or smaller.',
          fieldErrors: { images: 'One or more selected images exceed the 5 MB per-image limit.' },
        });
        return;
      }
      if (err.code === 'LIMIT_FILE_COUNT') {
        res.status(400).json({
          ok: false,
          error: `You may attach up to ${MAX_IMAGES_PER_ENQUIRY} images per enquiry.`,
          fieldErrors: { images: `Maximum ${MAX_IMAGES_PER_ENQUIRY} images allowed per submission.` },
        });
        return;
      }
    }
    res.status(400).json({
      ok: false,
      error: 'Unable to process attached images. Please verify file sizes (max 5 MB each) and formats (JPG, JPEG, PNG, WEBP).',
      fieldErrors: { images: 'Invalid image attachment upload.' },
    });
  });
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'compress-sync-solutions' });
  });

  app.post('/api/enquiries', handleEnquiryUpload, (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid enquiry payload.' });
      return;
    }

    const customerName = sanitizeField(body.customerName, 120);
    const companyName = sanitizeField(body.companyName, 160);
    const telephone = sanitizeField(body.telephone, 40);
    const email = sanitizeField(body.email, 160);
    const compressorBrand = sanitizeField(body.compressorBrand, 100);
    const compressorModel = sanitizeField(body.compressorModel, 100);
    const serviceRequired = sanitizeField(body.serviceRequired, 100);
    const problemDescription = sanitizeField(body.problemDescription, 2000);

    const fieldErrors: Record<string, string> = {};
    const digitCount = telephone.replace(/\D/g, '').length;

    if (customerName.length < 2) {
      fieldErrors.customerName = 'Please enter your full name.';
    }
    if (companyName.length < 2) {
      fieldErrors.companyName = 'Please enter your company or plant name.';
    }
    if (!/^[+\d\s().-]{7,30}$/.test(telephone) || digitCount < 7) {
      fieldErrors.telephone = 'Please enter your valid contact telephone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      fieldErrors.email = 'Please enter a valid business email address.';
    }
    if (!ALLOWED_SERVICES.has(serviceRequired)) {
      fieldErrors.serviceRequired = 'Please select a valid service category.';
    }
    if (problemDescription.length < 10) {
      fieldErrors.problemDescription = 'Please provide at least 10 characters describing the equipment or fault.';
    }

    const uploadedFiles = Array.isArray(req.files) ? (req.files as Express.Multer.File[]) : [];
    const validatedImages: Array<{
      originalName: string;
      buffer: Buffer;
      ext: 'jpg' | 'png' | 'webp';
      mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
      sizeBytes: number;
    }> = [];

    for (const file of uploadedFiles) {
      if (file.size > MAX_IMAGE_BYTES) {
        fieldErrors.images = `Image "${sanitizeDisplayFilename(file.originalname)}" exceeds the 5 MB limit.`;
        break;
      }
      const detected = detectImageType(file.buffer);
      if (!detected) {
        fieldErrors.images = `Unsupported file "${sanitizeDisplayFilename(file.originalname)}". Only JPG, JPEG, PNG, and WEBP images are accepted.`;
        break;
      }
      validatedImages.push({
        originalName: sanitizeDisplayFilename(file.originalname),
        buffer: file.buffer,
        ext: detected.ext,
        mimeType: detected.mimeType,
        sizeBytes: file.size,
      });
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields before submitting.',
        fieldErrors,
      });
      return;
    }

    const now = new Date();
    const datePart = now.toISOString().slice(0, 10).replace(/-/g, '');
    const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
    const referenceId = `CSS-${datePart}-${suffix}`;
    const submittedAt = now.toISOString();

    const storedAttachments: StoredAttachment[] = [];

    try {
      ensureStorageDirs();

      if (validatedImages.length > 0) {
        const enquiryUploadDir = path.resolve(UPLOADS_DIR, referenceId);
        if (!enquiryUploadDir.startsWith(UPLOADS_DIR + path.sep)) {
          throw new Error('Invalid attachment directory.');
        }
        fs.mkdirSync(enquiryUploadDir, { recursive: true });

        validatedImages.forEach((img, index) => {
          const id = crypto.randomBytes(4).toString('hex');
          const storedFilename = `img_${String(index + 1).padStart(2, '0')}_${id}.${img.ext}`;
          const targetPath = path.resolve(enquiryUploadDir, storedFilename);
          if (!targetPath.startsWith(enquiryUploadDir + path.sep)) {
            throw new Error('Invalid attachment file path.');
          }
          fs.writeFileSync(targetPath, img.buffer);
          storedAttachments.push({
            id,
            originalName: img.originalName,
            mimeType: img.mimeType,
            sizeBytes: img.sizeBytes,
            storedFilename,
          });
        });
      }

      const record: StoredEnquiry = {
        referenceId,
        submittedAt,
        customerName,
        companyName,
        telephone,
        email,
        compressorBrand: compressorBrand || 'Not specified',
        compressorModel: compressorModel || 'Not specified',
        serviceRequired,
        problemDescription,
        attachments: storedAttachments,
      };

      appendEnquiry(record);

      res.status(201).json({
        ok: true,
        referenceId,
        submittedAt,
        summary: {
          customerName: record.customerName,
          companyName: record.companyName,
          serviceRequired: record.serviceRequired,
          compressorBrand: record.compressorBrand,
          compressorModel: record.compressorModel,
          attachmentCount: storedAttachments.length,
          attachments: storedAttachments.map((att) => ({
            originalName: att.originalName,
            sizeBytes: att.sizeBytes,
          })),
        },
      });
    } catch (err) {
      console.error('Failed to persist enquiry and attachments:', err);
      res.status(500).json({
        ok: false,
        error: 'Unable to record your enquiry at this moment. Please call +263 777 443 154 or email compresssales@gmail.com.',
      });
    }
  });

  // Protected Service Desk routes for company access to enquiries & attached compressor images
  app.get('/api/service-desk/status', (_req: Request, res: Response) => {
    const envManaged = Boolean(process.env.SERVICE_DESK_PASSCODE?.trim());
    const configured = envManaged || Boolean(readAuthRecord());
    res.json({ ok: true, configured, envManaged });
  });

  app.post('/api/service-desk/setup', (req: Request, res: Response) => {
    if (process.env.SERVICE_DESK_PASSCODE?.trim() || readAuthRecord()) {
      res.status(409).json({ ok: false, error: 'Service Desk passcode is already configured.' });
      return;
    }
    const passcode = sanitizeField((req.body as { passcode?: unknown })?.passcode, 128);
    if (passcode.length < 8) {
      res.status(400).json({ ok: false, error: 'Choose a passcode of at least 8 characters.' });
      return;
    }
    ensureStorageDirs();
    const saltHex = crypto.randomBytes(16).toString('hex');
    const hashHex = hashPasscode(passcode, saltHex).toString('hex');
    const authRecord: AuthStoreRecord = {
      saltHex,
      hashHex,
      createdAt: new Date().toISOString(),
    };
    fs.writeFileSync(AUTH_FILE, JSON.stringify(authRecord, null, 2), 'utf8');
    res.status(201).json({ ok: true, token: issueSessionToken() });
  });

  app.post('/api/service-desk/login', (req: Request, res: Response) => {
    const envManaged = Boolean(process.env.SERVICE_DESK_PASSCODE?.trim());
    if (!envManaged && !readAuthRecord()) {
      res.status(400).json({ ok: false, error: 'Service Desk passcode has not been set up yet.' });
      return;
    }
    const passcode = sanitizeField((req.body as { passcode?: unknown })?.passcode, 128);
    if (!passcode || !verifyPasscode(passcode)) {
      res.status(401).json({ ok: false, error: 'Incorrect Service Desk passcode.' });
      return;
    }
    res.json({ ok: true, token: issueSessionToken() });
  });

  app.get('/api/service-desk/enquiries', requireServiceDeskAuth, (_req: Request, res: Response) => {
    const list = readEnquiries().sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
    res.json({ ok: true, enquiries: list });
  });

  app.get(
    '/api/service-desk/enquiries/:referenceId/attachments/:storedFilename',
    requireServiceDeskAuth,
    (req: Request, res: Response) => {
      const referenceId = String(req.params.referenceId || '');
      const storedFilename = String(req.params.storedFilename || '');

      if (!/^CSS-\d{8}-[A-F0-9]{4}$/.test(referenceId)) {
        res.status(400).json({ ok: false, error: 'Invalid enquiry reference.' });
        return;
      }
      if (!/^img_\d{2}_[a-f0-9]{8}\.(jpg|png|webp)$/.test(storedFilename)) {
        res.status(400).json({ ok: false, error: 'Invalid attachment filename.' });
        return;
      }

      const enquiries = readEnquiries();
      const enquiry = enquiries.find((item) => item.referenceId === referenceId);
      const attachment = enquiry?.attachments.find((att) => att.storedFilename === storedFilename);
      if (!attachment) {
        res.status(404).json({ ok: false, error: 'Attachment not found.' });
        return;
      }

      const filePath = path.resolve(UPLOADS_DIR, referenceId, storedFilename);
      if (!filePath.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(filePath)) {
        res.status(404).json({ ok: false, error: 'Attachment file not found.' });
        return;
      }

      res.setHeader('Content-Type', attachment.mimeType);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Disposition', `inline; filename="${attachment.originalName.replace(/"/g, '')}"`);
      res.sendFile(filePath);
    },
  );

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const lines = [
      'User-agent: Googlebot',
      'Allow: /',
      'Allow: /favicon.ico',
      'Allow: /favicon.svg',
      'Allow: /favicon-512x512.png',
      'Allow: /favicon-192x192.png',
      'Allow: /favicon-48x48.png',
      'Allow: /favicon-32x32.png',
      'Allow: /favicon-16x16.png',
      'Allow: /apple-touch-icon.png',
      'Disallow: /api/',
      'Disallow: /service-desk',
      '',
      'User-agent: Googlebot-Image',
      'Allow: /',
      'Allow: /favicon.ico',
      'Allow: /favicon.svg',
      'Allow: /favicon-512x512.png',
      'Allow: /favicon-192x192.png',
      'Allow: /favicon-48x48.png',
      'Allow: /favicon-32x32.png',
      'Allow: /favicon-16x16.png',
      'Allow: /apple-touch-icon.png',
      'Disallow: /api/',
      'Disallow: /service-desk',
      '',
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      'Disallow: /service-desk',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ];
    res.type('text/plain').send(lines.join('\n'));
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const lastmod = new Date().toISOString().slice(0, 10);
    const urls = SITE_ROUTES.map(
      (route) =>
        `  <url>\n    <loc>${baseUrl}${route.path}</loc>\n    <lastmod>${route.publishDate ?? lastmod}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`,
    ).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir, { maxAge: '1d' }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`COMPRESS SYNC SOLUTIONS (PVT) LTD server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
