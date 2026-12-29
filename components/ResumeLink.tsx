'use client';
import { track } from '@vercel/analytics';

export default function ResumeLink({
  location,
  className,
  children,
}: {
  location: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="/Yash_Pandit_Resume.pdf"
      download
      className={className}
      onClick={() => track('resume_download', { location })}
    >
      {children}
    </a>
  );
}
