import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Paperclip, Send, X } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';
import { WhatsAppIcon } from './SocialIcons';

const SERVICE_OPTIONS = [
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
];

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB per image
const MAX_IMAGES = 8;
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const ALLOWED_EXTENSIONS = /\.(jpe?g|png|webp)$/i;

interface AttachedImageItem {
  id: string;
  file: File;
  previewUrl: string;
}

interface SubmissionResult {
  referenceId: string;
  submittedAt: string;
  summary: {
    customerName: string;
    companyName: string;
    serviceRequired: string;
    compressorBrand: string;
    compressorModel: string;
    attachmentCount: number;
    attachments: Array<{
      originalName: string;
      sizeBytes: number;
    }>;
  };
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function EnquiryForm() {
  const { config, preselectedService, setPreselectedService } = useSiteConfig();

  const [customerName, setCustomerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [telephone, setTelephone] = useState('');
  const [email, setEmail] = useState('');
  const [compressorBrand, setCompressorBrand] = useState('');
  const [compressorModel, setCompressorModel] = useState('');
  const [serviceRequired, setServiceRequired] = useState(preselectedService || SERVICE_OPTIONS[0]);
  const [problemDescription, setProblemDescription] = useState('');
  const [attachedImages, setAttachedImages] = useState<AttachedImageItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SubmissionResult | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const attachedImagesRef = useRef<AttachedImageItem[]>([]);
  attachedImagesRef.current = attachedImages;

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setServiceRequired(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    return () => {
      attachedImagesRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, []);

  const addSelectedFiles = (fileList: FileList | File[]) => {
    const incoming = Array.from(fileList);
    if (incoming.length === 0) {
      return;
    }

    const errors: string[] = [];
    const nextItems: AttachedImageItem[] = [];
    const existingKeys = new Set(
      attachedImages.map((item) => `${item.file.name}:${item.file.size}:${item.file.lastModified}`),
    );

    let availableSlots = MAX_IMAGES - attachedImages.length;

    for (const file of incoming) {
      const key = `${file.name}:${file.size}:${file.lastModified}`;
      if (existingKeys.has(key)) {
        continue;
      }

      const validMime = ALLOWED_MIME_TYPES.has(file.type) || (file.type === '' && ALLOWED_EXTENSIONS.test(file.name));
      if (!validMime || !ALLOWED_EXTENSIONS.test(file.name)) {
        errors.push(`"${file.name}" is not a supported JPG, JPEG, PNG, or WEBP image.`);
        continue;
      }

      if (file.size > MAX_FILE_BYTES) {
        errors.push(`"${file.name}" (${formatBytes(file.size)}) exceeds the 5 MB per-image limit.`);
        continue;
      }

      if (availableSlots <= 0) {
        errors.push(`Maximum ${MAX_IMAGES} images can be attached per enquiry.`);
        break;
      }

      availableSlots -= 1;
      existingKeys.add(key);
      nextItems.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (nextItems.length > 0) {
      setAttachedImages((prev) => [...prev, ...nextItems]);
    }
    setImageError(errors.length > 0 ? errors.join(' ') : null);
  };

  const handleRemoveImage = (id: string) => {
    setAttachedImages((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((item) => item.id !== id);
    });
    setImageError(null);
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (customerName.trim().length < 2) {
      errors.customerName = 'Please enter your full name.';
    }
    if (companyName.trim().length < 2) {
      errors.companyName = 'Please enter your company or plant name.';
    }
    const trimmedPhone = telephone.trim();
    const digitCount = trimmedPhone.replace(/\D/g, '').length;
    if (!/^[+\d\s().-]{7,30}$/.test(trimmedPhone) || digitCount < 7) {
      errors.telephone = 'Please enter your valid contact telephone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (problemDescription.trim().length < 10) {
      errors.problemDescription = 'Please describe the compressor issue or servicing requirement (minimum 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const localErrors = validateClient();
    setFieldErrors(localErrors);
    if (Object.keys(localErrors).length > 0) {
      setFormError('Please review the highlighted fields below.');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('customerName', customerName.trim());
      formData.append('companyName', companyName.trim());
      formData.append('telephone', telephone.trim());
      formData.append('email', email.trim());
      formData.append('compressorBrand', compressorBrand.trim());
      formData.append('compressorModel', compressorModel.trim());
      formData.append('serviceRequired', serviceRequired);
      formData.append('problemDescription', problemDescription.trim());

      for (const item of attachedImages) {
        formData.append('images', item.file);
      }

      const response = await fetch('/api/enquiries', {
        method: 'POST',
        body: formData,
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
        referenceId?: string;
        submittedAt?: string;
        summary?: SubmissionResult['summary'];
      };

      if (!response.ok || !data.ok || !data.referenceId || !data.summary) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
          if (data.fieldErrors.images) {
            setImageError(data.fieldErrors.images);
          }
        }
        setFormError(data.error || 'Unable to submit enquiry. Please check your details and try again.');
        return;
      }

      attachedImages.forEach((item) => URL.revokeObjectURL(item.previewUrl));
      setAttachedImages([]);
      setImageError(null);
      setSubmitted({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt || new Date().toISOString(),
        summary: data.summary,
      });
      setFieldErrors({});
    } catch {
      setFormError(
        `Network connection error while submitting your enquiry. Please try again or call ${config.contact.telephoneDisplay}.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    attachedImages.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    setAttachedImages([]);
    setImageError(null);
    setSubmitted(null);
    setFormError(null);
    setFieldErrors({});
    setCustomerName('');
    setCompanyName('');
    setTelephone('');
    setEmail('');
    setCompressorBrand('');
    setCompressorModel('');
    setProblemDescription('');
    setPreselectedService('Screw compressor servicing');
  };

  const formattedSummaryText = submitted
    ? [
        `${config.company.legalName} Enquiry (${submitted.referenceId})`,
        `Name: ${submitted.summary.customerName}`,
        `Company: ${submitted.summary.companyName}`,
        `Service: ${submitted.summary.serviceRequired}`,
        `Compressor: ${submitted.summary.compressorBrand} ${submitted.summary.compressorModel}`.trim(),
        submitted.summary.attachmentCount > 0
          ? `Attached Images: ${submitted.summary.attachmentCount} file(s)`
          : null,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  if (submitted) {
    return (
      <div
        id="enquiry-form"
        className="rounded-lg border border-[#B9D2EA] border-t-4 border-t-[#0877C9] bg-white p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0877C9]" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold text-[#0877C9]">Enquiry Recorded</p>
            <h3 className="mt-1 text-xl font-bold text-[#17343B]">
              Service Request Received
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3D5760]">
              Your enquiry has been logged by our service desk. Keep your reference number for follow-up correspondence or send it directly via WhatsApp.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-md border border-[#D6E5F3] bg-[#F4F9FF] p-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-[#3D5760]">Reference Number</dt>
            <dd className="mt-1 font-[family-name:var(--font-mono)] text-sm font-semibold tabular-nums text-[#0877C9]">
              {submitted.referenceId}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#3D5760]">Service Category</dt>
            <dd className="mt-1 text-sm font-medium text-[#17343B]">
              {submitted.summary.serviceRequired}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#3D5760]">Customer &amp; Company</dt>
            <dd className="mt-1 text-sm text-[#17343B]">
              {submitted.summary.customerName} &middot; {submitted.summary.companyName}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#3D5760]">Equipment</dt>
            <dd className="mt-1 text-sm text-[#17343B]">
              {submitted.summary.compressorBrand} &middot; {submitted.summary.compressorModel}
            </dd>
          </div>
          {submitted.summary.attachmentCount > 0 && (
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-[#3D5760]">
                Transmitted Images ({submitted.summary.attachmentCount})
              </dt>
              <dd className="mt-1 text-xs text-[#17343B]">
                {submitted.summary.attachments.map((att) => att.originalName).join(', ')}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`https://wa.me/${config.contact.whatsappDigits}?text=${encodeURIComponent(formattedSummaryText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#B9D2EA] bg-white px-4 py-2 text-sm font-semibold text-[#17343B] transition-colors hover:border-[#25D366] hover:bg-[#F4F9FF]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Send Reference via WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(formattedSummaryText);
                setCopiedSummary(true);
                window.setTimeout(() => setCopiedSummary(false), 2500);
              } catch {
                // Ignore clipboard denial
              }
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#FFC857] px-4 py-2 text-sm font-semibold text-[#17343B] transition-colors hover:bg-[#EBB23E] active:bg-[#D99E2B]"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>{copiedSummary ? 'Summary Copied' : 'Copy Enquiry Summary'}</span>
          </button>
          <button
            type="button"
            onClick={handleResetForm}
            className="inline-flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium text-[#0877C9] transition-colors hover:text-[#075A96]"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-[#B9D2EA] border-t-4 border-t-[#0877C9] bg-white p-6 sm:p-8"
    >
      <div className="border-b border-[#D6E5F3] pb-5">
        <h3 className="text-xl font-bold text-[#0877C9]">Technical Service &amp; Quotation Enquiry</h3>
        <p className="mt-1.5 text-sm text-[#3D5760]">
          Provide your compressor details and operating symptoms so we can prepare a technical assessment or quotation.
        </p>
      </div>

      {formError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-md border border-[#B91C1C]/35 bg-[#B91C1C]/5 p-3.5 text-sm text-[#991B1B]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-customer-name" className="block text-sm font-medium text-[#17343B]">
            Customer Name <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="enquiry-customer-name"
            name="customerName"
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Full name"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#B9D2EA] bg-white px-3.5 py-2 text-sm text-[#17343B] placeholder:text-[#5A747E] focus:border-[#0877C9] focus:outline-2 focus:outline-offset-0 focus:outline-[#0877C9]/20"
          />
          {fieldErrors.customerName && (
            <p className="mt-1 text-xs text-[#B91C1C]">{fieldErrors.customerName}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-company-name" className="block text-sm font-medium text-[#17343B]">
            Company Name <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="enquiry-company-name"
            name="companyName"
            type="text"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company or plant name"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#B9D2EA] bg-white px-3.5 py-2 text-sm text-[#17343B] placeholder:text-[#5A747E] focus:border-[#0877C9] focus:outline-2 focus:outline-offset-0 focus:outline-[#0877C9]/20"
          />
          {fieldErrors.companyName && (
            <p className="mt-1 text-xs text-[#B91C1C]">{fieldErrors.companyName}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-telephone" className="block text-sm font-medium text-[#17343B]">
            Telephone Number <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="enquiry-telephone"
            name="telephone"
            type="tel"
            autoComplete="tel"
            required
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            placeholder="+263 7X XXX XXXX"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#B9D2EA] bg-white px-3.5 py-2 text-sm text-[#17343B] placeholder:text-[#5A747E] focus:border-[#0877C9] focus:outline-2 focus:outline-offset-0 focus:outline-[#0877C9]/20"
          />
          {fieldErrors.telephone && (
            <p className="mt-1 text-xs text-[#B91C1C]">{fieldErrors.telephone}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-sm font-medium text-[#17343B]">
            Email Address <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#B9D2EA] bg-white px-3.5 py-2 text-sm text-[#17343B] placeholder:text-[#5A747E] focus:border-[#0877C9] focus:outline-2 focus:outline-offset-0 focus:outline-[#0877C9]/20"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-[#B91C1C]">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-brand" className="block text-sm font-medium text-[#17343B]">
            Compressor Brand
          </label>
          <input
            id="enquiry-brand"
            name="compressorBrand"
            type="text"
            list="compressor-brands-list"
            value={compressorBrand}
            onChange={(e) => setCompressorBrand(e.target.value)}
            placeholder="e.g. Kaishan, Kaitain, Ingersoll Rand, CompAir, Atlas Copco"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#B9D2EA] bg-white px-3.5 py-2 text-sm text-[#17343B] placeholder:text-[#5A747E] focus:border-[#0877C9] focus:outline-2 focus:outline-offset-0 focus:outline-[#0877C9]/20"
          />
          <datalist id="compressor-brands-list">
            {config.brandsServiced.map((brand) => (
              <option key={brand} value={brand} />
            ))}
          </datalist>
        </div>

        <div>
          <label htmlFor="enquiry-model" className="block text-sm font-medium text-[#17343B]">
            Compressor Model
          </label>
          <input
            id="enquiry-model"
            name="compressorModel"
            type="text"
            value={compressorModel}
            onChange={(e) => setCompressorModel(e.target.value)}
            placeholder="Model / kW rating"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#B9D2EA] bg-white px-3.5 py-2 text-sm text-[#17343B] placeholder:text-[#5A747E] focus:border-[#0877C9] focus:outline-2 focus:outline-offset-0 focus:outline-[#0877C9]/20"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-service" className="block text-sm font-medium text-[#17343B]">
            Service Required <span className="text-[#B91C1C]">*</span>
          </label>
          <select
            id="enquiry-service"
            name="serviceRequired"
            value={serviceRequired}
            onChange={(e) => setServiceRequired(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#B9D2EA] bg-white px-3.5 py-2 text-sm text-[#17343B] focus:border-[#0877C9] focus:outline-2 focus:outline-offset-0 focus:outline-[#0877C9]/20"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.serviceRequired && (
            <p className="mt-1 text-xs text-[#B91C1C]">{fieldErrors.serviceRequired}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-description" className="block text-sm font-medium text-[#17343B]">
            Description of the Problem or Service Scope <span className="text-[#B91C1C]">*</span>
          </label>
          <textarea
            id="enquiry-description"
            name="problemDescription"
            required
            rows={4}
            value={problemDescription}
            onChange={(e) => setProblemDescription(e.target.value)}
            placeholder="Include operating hours, fault symptoms, high temperature trips, oil carry-over, or servicing request details..."
            className="mt-1.5 w-full rounded-md border border-[#B9D2EA] bg-white px-3.5 py-2.5 text-sm text-[#17343B] placeholder:text-[#5A747E] focus:border-[#0877C9] focus:outline-2 focus:outline-offset-0 focus:outline-[#0877C9]/20"
          />
          {fieldErrors.problemDescription && (
            <p className="mt-1 text-xs text-[#B91C1C]">{fieldErrors.problemDescription}</p>
          )}
        </div>

        {/* Attach Compressor Images */}
        <div className="sm:col-span-2">
          <div className="flex items-baseline justify-between gap-2">
            <label htmlFor="enquiry-images" className="block text-sm font-medium text-[#17343B]">
              Attach Compressor Images
            </label>
            <span className="text-xs text-[#3D5760]">Optional</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#3D5760]">
            Upload photographs of your compressor, equipment nameplate, damaged components or the problem requiring attention.
          </p>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (e.dataTransfer.files?.length) {
                addSelectedFiles(e.dataTransfer.files);
              }
            }}
            className={`mt-2.5 rounded-md border border-dashed p-4 transition-colors ${
              isDragging
                ? 'border-[#0877C9] bg-[#E8F3FC]'
                : 'border-[#B9D2EA] bg-[#F4F9FF]'
            }`}
          >
            <input
              ref={fileInputRef}
              id="enquiry-images"
              name="images"
              type="file"
              multiple
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              onChange={(e) => {
                if (e.target.files?.length) {
                  addSelectedFiles(e.target.files);
                }
                e.target.value = '';
              }}
              className="sr-only"
            />

            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-md border border-[#0877C9] bg-white px-4 py-2 text-sm font-semibold text-[#0877C9] transition-colors hover:bg-[#075A96] hover:border-[#075A96] hover:text-white active:bg-[#043A62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
              >
                <Paperclip className="h-4 w-4" aria-hidden="true" />
                <span>Select Compressor Images</span>
              </button>
              <span className="text-xs text-[#3D5760]">
                JPG, JPEG, PNG or WEBP &middot; Max 5 MB per image &middot; Up to {MAX_IMAGES} images
              </span>
            </div>

            {attachedImages.length > 0 && (
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {attachedImages.map((item) => (
                  <li
                    key={item.id}
                    className="relative overflow-hidden rounded-md border border-[#B9D2EA] bg-white"
                  >
                    <div className="aspect-[4/3] w-full bg-[#17343B]">
                      <img
                        src={item.previewUrl}
                        alt={`Preview of ${item.file.name}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(item.id)}
                      aria-label={`Remove ${item.file.name}`}
                      className="absolute top-1.5 right-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#17343B]/90 text-white transition-colors hover:bg-[#075A96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <div className="px-2.5 py-2">
                      <p className="truncate text-xs font-medium text-[#17343B]" title={item.file.name}>
                        {item.file.name}
                      </p>
                      <p className="font-[family-name:var(--font-mono)] text-[11px] tabular-nums text-[#3D5760]">
                        {formatBytes(item.file.size)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {imageError && (
            <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
              {imageError}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#3D5760]">
          Direct enquiries and attached images are logged to our service desk queue with a confirmation reference.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#075A96] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{submitting ? 'Submitting Enquiry...' : 'Submit Service Enquiry'}</span>
        </button>
      </div>
    </form>
  );
}
