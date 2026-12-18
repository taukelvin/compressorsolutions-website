interface IconProps {
  className?: string;
}

export function WhatsAppIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M16 2C8.268 2 2 8.268 2 16c0 2.607.716 5.047 1.962 7.136L2.275 29.75l6.792-1.646A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2Z"
        fill="#25D366"
      />
      <path
        d="M22.87 19.638c-.35-.175-2.067-1.02-2.388-1.137-.321-.117-.555-.175-.788.175-.233.35-.904 1.137-1.108 1.37-.204.234-.408.263-.758.088-.35-.175-1.477-.544-2.813-1.735-1.04-.927-1.742-2.072-1.946-2.422-.204-.35-.022-.539.153-.713.157-.156.35-.408.525-.612.175-.204.233-.35.35-.583.116-.234.058-.438-.03-.613-.087-.175-.787-1.896-1.078-2.596-.284-.682-.573-.59-.788-.6l-.671-.012c-.233 0-.612.087-.933.437-.321.35-1.225 1.196-1.225 2.917s1.254 3.384 1.429 3.617c.175.234 2.467 3.767 5.978 5.283.835.36 1.487.576 1.995.737.838.267 1.601.229 2.204.139.672-.1 2.067-.845 2.358-1.662.292-.816.292-1.516.204-1.662-.087-.146-.321-.233-.671-.408Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        d="M7.5 10.25V17.5H5.25V10.25H7.5ZM6.375 9.25C5.63 9.25 5.125 8.71 5.125 8C5.125 7.28 5.64 6.75 6.4 6.75C7.15 6.75 7.625 7.28 7.64 8C7.64 8.71 7.15 9.25 6.375 9.25ZM18.75 17.5H16.5V13.62C16.5 12.64 16.15 11.98 15.27 11.98C14.6 11.98 14.2 12.43 14.02 12.87C13.95 13.03 13.94 13.25 13.94 13.48V17.5H11.69C11.69 17.5 11.72 10.95 11.69 10.25H13.94V11.28C14.24 10.82 14.78 10.15 15.98 10.15C17.47 10.15 18.75 11.12 18.75 13.21V17.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function FacebookIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <circle cx="12" cy="12" r="11" fill="#1877F2" />
      <path
        d="M15.4 15.2L15.9 12H12.9V9.9C12.9 9 13.3 8.2 14.7 8.2H16.1V5.4C16.1 5.4 14.8 5.2 13.6 5.2C11 5.2 9.4 6.7 9.4 9.5V12H6.7V15.2H9.4V22.9C10 23 10.6 23 11.2 23C11.8 23 12.4 23 12.9 22.9V15.2H15.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id="ig-brand-grad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FD5949" />
          <stop offset="50%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#ig-brand-grad)" />
      <rect x="5.5" y="5.5" width="13" height="13" rx="3.5" stroke="#FFFFFF" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.1" stroke="#FFFFFF" strokeWidth="1.6" />
      <circle cx="16.1" cy="7.9" r="0.9" fill="#FFFFFF" />
    </svg>
  );
}
