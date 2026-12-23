type MarkProps = {
  className?: string;
};

export function LogoMark({ className = "h-9 w-9" }: MarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#0071EC" />
      <path
        d="M13 32 32 15l19 17"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 29v20h26V29"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 27.5c-4 0-7 3-7 6.6 0 2.4 1.3 4.3 3.2 5.4.7.4 1.1 1 1.1 1.8v.7h5.4v-.7c0-.8.4-1.4 1.1-1.8 1.9-1.1 3.2-3 3.2-5.4 0-3.6-3-6.6-7-6.6Z"
        fill="#FF9500"
      />
      <path
        d="M29.5 43.4h5M30.5 46.2h3"
        fill="none"
        stroke="#FFE2B8"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Brand({
  showTagline = true,
  className = "",
  markClassName = "h-9 w-9",
}: {
  showTagline?: boolean;
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className={`${markClassName} shrink-0`} />
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-bold tracking-tight">家庭科创课</span>
        {showTagline ? (
          <span className="mt-1.5 text-[10px] font-medium tracking-[0.16em] text-ink-soft">
            开源家庭科创教案
          </span>
        ) : null}
      </span>
    </span>
  );
}
