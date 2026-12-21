import React, { useCallback, useEffect, useState } from 'react';
import { Download, Lock, LogOut, Paperclip, RefreshCw } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';

interface StoredAttachment {
  id: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  storedFilename: string;
}

interface StoredEnquiry {
  referenceId: string;
  submittedAt: string;
  customerName: string;
  companyName: string;
  telephone: string;
  email: string;
  compressorBrand: string;
  compressorModel: string;
  serviceRequired: string;
  problemDescription: string;
  attachments: StoredAttachment[];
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

function AuthenticatedAttachment({
  token,
  referenceId,
  attachment,
}: {
  token: string;
  referenceId: string;
  attachment: StoredAttachment;
}) {
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let currentUrl: string | null = null;

    const loadImage = async () => {
      try {
        const res = await fetch(
          `/api/service-desk/enquiries/${encodeURIComponent(referenceId)}/attachments/${encodeURIComponent(attachment.storedFilename)}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        if (!res.ok) {
          throw new Error('Failed to load image');
        }
        const blob = await res.blob();
        currentUrl = URL.createObjectURL(blob);
        if (active) {
          setBlobUrl(currentUrl);
        }
      } catch {
        if (active) {
          setFailed(true);
        }
      }
    };

    void loadImage();

    return () => {
      active = false;
      if (currentUrl) {
        URL.revokeObjectURL(currentUrl);
      }
    };
  }, [token, referenceId, attachment.storedFilename]);

  return (
    <div className="overflow-hidden rounded-md border border-[#B9D2EA] bg-[#F4F9FF]">
      <div className="aspect-[4/3] w-full bg-[#17343B]">
        {blobUrl ? (
          <img
            src={blobUrl}
            alt={attachment.originalName}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-[#D6E5F3]">
            {failed ? 'Preview unavailable' : 'Loading image...'}
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-2 bg-white px-3 py-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-[#17343B]" title={attachment.originalName}>
            {attachment.originalName}
          </p>
          <p className="font-[family-name:var(--font-mono)] text-[11px] tabular-nums text-[#3D5760]">
            {formatBytes(attachment.sizeBytes)}
          </p>
        </div>
        {blobUrl && (
          <a
            href={blobUrl}
            download={attachment.originalName}
            aria-label={`Download ${attachment.originalName}`}
            className="inline-flex min-h-[34px] min-w-[34px] shrink-0 items-center justify-center rounded-md border border-[#B9D2EA] text-[#0877C9] hover:bg-[#F4F9FF]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

export function ServiceDeskPage() {
  const { config } = useSiteConfig();

  const [statusLoading, setStatusLoading] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [enquiries, setEnquiries] = useState<StoredEnquiry[]>([]);
  const [loadingList, setLoadingList] = useState(false);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const res = await fetch('/api/service-desk/status');
        const data = (await res.json()) as { configured?: boolean };
        setConfigured(Boolean(data.configured));
      } catch {
        setConfigured(true);
      } finally {
        setStatusLoading(false);
      }
    };
    void checkStatus();
  }, []);

  const fetchEnquiries = useCallback(async (authToken: string) => {
    setLoadingList(true);
    try {
      const res = await fetch('/api/service-desk/enquiries', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        setToken(null);
        setAuthError('Your session expired. Please sign in again.');
        return;
      }
      const data = (await res.json()) as { ok?: boolean; enquiries?: StoredEnquiry[] };
      if (data.ok && Array.isArray(data.enquiries)) {
        setEnquiries(data.enquiries);
      }
    } catch {
      setAuthError('Unable to load enquiries right now.');
    } finally {
      setLoadingList(false);
    }
  }, []);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const endpoint = configured ? '/api/service-desk/login' : '/api/service-desk/setup';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
      if (!res.ok || !data.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setPasscode('');
      setConfigured(true);
      setToken(data.token);
      void fetchEnquiries(data.token);
    } catch {
      setAuthError('Network error while authenticating.');
    }
  };

  return (
    <div>
      <section className="border-b border-[#D6E5F3] bg-[#F4F9FF] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#0877C9]">{config.company.legalName}</p>
          <div className="mt-2 h-1 w-12 bg-[#FFC857]" aria-hidden="true" />
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#17343B]">
            Service Desk Enquiry &amp; Attachment Inbox
          </h1>
          <p className="mt-2 text-sm text-[#3D5760]">
            Protected staff access for reviewing submitted customer enquiries and uploaded compressor photographs.
          </p>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {!token ? (
            <div className="mx-auto max-w-md rounded-lg border border-[#B9D2EA] border-t-4 border-t-[#0877C9] bg-[#F4F9FF] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#0877C9]">
                <Lock className="h-5 w-5 text-[#0877C9]" aria-hidden="true" />
                <h2 className="text-lg font-bold">
                  {statusLoading
                    ? 'Checking Service Desk Access...'
                    : configured
                      ? 'Staff Sign In'
                      : 'Claim Service Desk Passcode'}
                </h2>
              </div>

              {!statusLoading && (
                <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
                  <p className="text-xs leading-relaxed text-[#3D5760]">
                    {configured
                      ? 'Enter the Service Desk passcode to view customer enquiries and download attached compressor images.'
                      : 'Set an initial Service Desk passcode (minimum 8 characters) to protect customer enquiries and uploaded images.'}
                  </p>
                  <div>
                    <label htmlFor="sd-passcode" className="block text-sm font-medium text-[#17343B]">
                      Passcode
                    </label>
                    <input
                      id="sd-passcode"
                      type="password"
                      required
                      minLength={configured ? 1 : 8}
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#B9D2EA] bg-white px-3.5 py-2 text-sm text-[#17343B] focus:border-[#0877C9] focus:outline-none focus:ring-2 focus:ring-[#0877C9]/20"
                    />
                  </div>
                  {authError && <p className="text-xs text-[#B91C1C]">{authError}</p>}
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#075A96] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                  >
                    {configured ? 'Unlock Service Desk' : 'Save Passcode & Unlock'}
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#B9D2EA] bg-[#F4F9FF] px-6 py-4">
                <p className="text-sm font-semibold text-[#17343B]">
                  Recorded Enquiries ({enquiries.length})
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => void fetchEnquiries(token)}
                    disabled={loadingList}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#B9D2EA] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0877C9] hover:border-[#0877C9] hover:bg-[#E8F3FC]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{loadingList ? 'Refreshing...' : 'Refresh'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setToken(null);
                      setEnquiries([]);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#B9D2EA] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#B91C1C] hover:bg-[#B91C1C]/5"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              {enquiries.length === 0 ? (
                <div className="rounded-lg border border-[#B9D2EA] bg-[#F4F9FF] p-8 text-center text-sm text-[#3D5760]">
                  No customer enquiries have been submitted yet.
                </div>
              ) : (
                <div className="space-y-6">
                  {enquiries.map((item) => (
                    <article
                      key={item.referenceId}
                      className="rounded-lg border border-[#B9D2EA] border-t-2 border-t-[#35BDB0] bg-white p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6E5F3] pb-4">
                        <div>
                          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#0877C9]">
                            {item.referenceId} &middot; {new Date(item.submittedAt).toLocaleString()}
                          </p>
                          <h2 className="mt-1 text-lg font-bold text-[#17343B]">
                            {item.customerName} &mdash; {item.companyName}
                          </h2>
                        </div>
                        <span className="text-xs font-semibold text-[#0877C9]">
                          {item.serviceRequired}
                        </span>
                      </div>

                      <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                        <div>
                          <dt className="text-xs font-medium text-[#3D5760]">Customer Telephone</dt>
                          <dd className="mt-0.5 font-medium text-[#17343B]">{item.telephone}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-[#3D5760]">Email</dt>
                          <dd className="mt-0.5 font-medium text-[#17343B]">{item.email}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-[#3D5760]">Compressor Brand</dt>
                          <dd className="mt-0.5 text-[#17343B]">{item.compressorBrand}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-[#3D5760]">Compressor Model</dt>
                          <dd className="mt-0.5 text-[#17343B]">{item.compressorModel}</dd>
                        </div>
                      </dl>

                      <div className="mt-4 border-t border-[#D6E5F3] pt-4">
                        <p className="text-xs font-medium text-[#3D5760]">Problem / Service Scope</p>
                        <p className="mt-1 text-sm leading-relaxed text-[#17343B]">
                          {item.problemDescription}
                        </p>
                      </div>

                      {item.attachments.length > 0 && (
                        <div className="mt-5 border-t border-[#D6E5F3] pt-4">
                          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0877C9]">
                            <Paperclip className="h-3.5 w-3.5 text-[#0877C9]" aria-hidden="true" />
                            <span>Attached Compressor Images ({item.attachments.length})</span>
                          </p>
                          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {item.attachments.map((att) => (
                              <AuthenticatedAttachment
                                key={att.id}
                                token={token}
                                referenceId={item.referenceId}
                                attachment={att}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
