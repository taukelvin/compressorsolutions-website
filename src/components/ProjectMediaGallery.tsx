import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { ProjectPhoto } from '../data/siteConfig';

interface ProjectMediaGalleryProps {
  photos: ProjectPhoto[];
  projectTitle: string;
  fit?: 'cover' | 'contain';
}

export function ProjectMediaGallery({
  photos,
  projectTitle,
  fit = 'cover',
}: ProjectMediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + photos.length) % photos.length));
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, photos.length]);

  const showPrevious = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + photos.length) % photos.length));
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
  };

  const gridColsClass =
    photos.length <= 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <>
      <div className={`grid gap-4 ${gridColsClass}`}>
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Enlarge photograph ${index + 1} of ${photos.length}: ${photo.caption}`}
            className="group flex flex-col overflow-hidden rounded-lg border border-[#B9D2EA] bg-white text-left transition-colors hover:border-[#0877C9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
          >
            <div
              className={`relative aspect-[4/3] w-full overflow-hidden ${
                fit === 'contain' ? 'bg-[#17343B]' : 'bg-[#E8F3FC]'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="eager"
                decoding="async"
                className={`block h-full w-full transition-transform duration-200 group-hover:scale-[1.02] ${
                  fit === 'contain' ? 'object-contain p-1.5' : 'object-cover'
                }`}
              />
              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded bg-[#17343B]/90 px-2.5 py-1 text-xs font-medium text-white">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Enlarge</span>
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-3.5">
              <p className="text-xs font-semibold text-[#17343B]">{photo.caption}</p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#0877C9] tabular-nums">
                Photo {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Responsive Lightbox Modal */}
      {isOpen && activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} — ${activePhoto.caption}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F252A]/92 p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[#0877C9]/45 bg-[#17343B] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#2A4C58] px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">{activePhoto.caption}</p>
                <p className="font-[family-name:var(--font-mono)] text-xs text-[#8FC9F5] tabular-nums">
                  {projectTitle} &middot; {activeIndex + 1} of {photos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close enlarged photograph"
                className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-md border border-[#35BDB0]/50 bg-[#075A96] text-white transition-colors hover:border-white hover:bg-[#05487A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#0F252A] p-3 sm:p-6">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-auto max-w-full rounded object-contain"
              />

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous photograph"
                    className="absolute left-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#35BDB0]/50 bg-[#17343B]/85 text-white transition-colors hover:bg-[#075A96] sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="absolute right-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#35BDB0]/50 bg-[#17343B]/85 text-white transition-colors hover:bg-[#075A96] sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="flex items-center justify-center gap-2 border-t border-[#2A4C58] bg-[#17343B] px-4 py-3">
              {photos.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View photograph ${idx + 1}: ${thumb.caption}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                  className={`h-12 w-16 overflow-hidden rounded border transition-opacity ${
                    idx === activeIndex
                      ? 'border-[#FFC857] opacity-100 ring-1 ring-[#FFC857]'
                      : 'border-[#2A4C58] opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={thumb.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
