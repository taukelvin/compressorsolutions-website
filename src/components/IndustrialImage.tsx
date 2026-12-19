import { useEffect, useState } from 'react';

interface IndustrialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function IndustrialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  imgClassName = '',
  priority = false,
}: IndustrialImageProps) {
  const [retryCount, setRetryCount] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setRetryCount(0);
    setFailed(false);
  }, [src]);

  const effectiveSrc =
    retryCount > 0 && src
      ? `${src}${src.includes('?') ? '&' : '?'}retry=${retryCount}`
      : src;

  const handleError = () => {
    if (retryCount < 2) {
      window.setTimeout(() => {
        setRetryCount((prev) => prev + 1);
      }, 300);
      return;
    }
    setFailed(true);
  };

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#E2E9F2] text-[#081B33] ${aspectClass} ${className}`}
      >
        <span className="max-w-xs px-4 text-center text-xs font-medium text-[#47586E]">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E2E9F2] ${aspectClass} ${className}`}>
      <img
        key={effectiveSrc}
        src={effectiveSrc}
        alt={alt}
        loading="eager"
        decoding={priority ? 'sync' : 'async'}
        onError={handleError}
        className={`block h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
