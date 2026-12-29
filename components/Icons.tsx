// Small stroke icons, drawn on a 24px grid. Decorative by default (aria-hidden),
// so pair them with visible text or an aria-label on the parent control.
type IconProps = { size?: number; className?: string };

function Icon({ size = 16, className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const cx = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

export const ArrowUpRightIcon = ({ className, ...p }: IconProps) => (
  <Icon className={cx('icon-ne', className)} {...p}><path d="M7 17 17 7M8 7h9v9" /></Icon>
);
export const ArrowRightIcon = ({ className, ...p }: IconProps) => (
  <Icon className={cx('icon-e', className)} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>
);
export const ArrowLeftIcon = ({ className, ...p }: IconProps) => (
  <Icon className={cx('icon-w', className)} {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></Icon>
);
export const DownloadIcon = (p: IconProps) => (
  <Icon {...p}><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></Icon>
);
export const CopyIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="8" y="8" width="12" height="12" rx="2" />
    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
  </Icon>
);
export const CheckIcon = (p: IconProps) => (
  <Icon {...p}><path d="M5 12.5 10 17 19 7" /></Icon>
);

export function Monogram({ width = 54 }: { width?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 57 34" width={width} height={Math.round(width * 34 / 57)} fill="#182f28">
      <path d="M0 2h8.7L16 14 23.2 2H32L19.8 21v11h-7.6V21zM33.8 2H43a10.9 10.9 0 0 1 0 21.8h-7.7V32H28V11.3zM35.3 8.5v8.8h7.1a4.4 4.4 0 1 0 0-8.8z" fillRule="evenodd" />
      <circle cx="51.6" cy="28.5" r="3.7" fill="#397762" />
    </svg>
  );
}

export const GitHubIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M9 22v-3.5c0-1.1.2-1.7.8-2.2-3.7-.4-7.1-1.8-7.1-7a5.4 5.4 0 0 1 1.5-3.8A5.8 5.8 0 0 1 4.4 2s1.3-.5 4.1 1.3a14.3 14.3 0 0 1 7 0C18.3 1.5 19.6 2 19.6 2s.8 1.8.2 3.5a5.4 5.4 0 0 1 1.5 3.8c0 5.2-3.4 6.6-7.1 7 .6.5.8 1.3.8 2.2V22M9 19c-5 1.6-4.6-2.1-7-2.7" />
  </Icon>
);
export const LinkedInIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="2.5" y="2.5" width="19" height="19" rx="3" />
    <path d="M7 10.3v6.9M11 10.3v6.9m0-3.8c0-4.4 6-4.4 6-.5v4.3" />
    <circle cx="7" cy="7" r="1.1" fill="currentColor" stroke="none" />
  </Icon>
);
export const MailIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="2" y="4.5" width="20" height="15" rx="2.5" />
    <path d="m3 6 9 7 9-7" />
  </Icon>
);
export const LocationIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.75" />
  </Icon>
);
export const ArrowDownIcon = (p: IconProps) => (
  <Icon {...p}><path d="M12 4v16m-7-7 7 7 7-7" /></Icon>
);
export const ArrowUpIcon = (p: IconProps) => (
  <Icon {...p}><path d="M12 20V4m-7 7 7-7 7 7" /></Icon>
);

export const MenuIcon = (p: IconProps) => (
  <Icon {...p}><path d="M4 8h16M4 16h16" /></Icon>
);
export const CloseIcon = (p: IconProps) => (
  <Icon {...p}><path d="M6 6l12 12M18 6 6 18" /></Icon>
);
