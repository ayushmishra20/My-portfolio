import { useState } from 'react';

export const EMAIL = 'officialayushmishra002@gmail.com';
export const GITHUB_URL = 'https://github.com/ayushmishra20';
// TODO: Replace '#' below with your LinkedIn profile URL ([INSERT_LINKEDIN_URL])
export const LINKEDIN_URL = '#';

export function CopyEmailButton({ className = 'nb-btn bg-[var(--surface)] text-[var(--ink)]' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      });
    } else {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <button type="button" onClick={handleCopy} className={className}>
      {copied ? 'Copied!' : 'Copy Email'}
    </button>
  );
}
