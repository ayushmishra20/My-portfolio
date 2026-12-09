import { useState } from 'react';

const EMAIL = 'officialayushmishra002@gmail.com';
// TODO: Replace '#' below with your full LinkedIn profile URL ([INSERT_LINKEDIN_URL])
const LINKEDIN_URL = '#';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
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
    <>
      <section
        id="contact"
        className="mt-24 bg-[var(--yellow)] text-[#0B0B0C] border-y-[3px] border-[var(--border)] py-[68px]"
      >
        <div className="max-w-[1160px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-9 items-center">
          <div>
            <h2 className="font-display text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-[0.94] tracking-[-0.04em] uppercase mb-[18px]">
              Let&apos;s build
              <br />
              something real.
            </h2>
            <p className="text-[1.08rem] max-w-[44ch] mb-[26px] text-[#1F2024]">
              Open to Applied AI/ML Engineering, Data Science, and Python Backend or Full-Stack
              internships and roles. Always happy to connect with builders and hackathon teams.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center justify-center gap-2 font-mono text-[0.88rem] font-bold uppercase tracking-[0.03em] px-[22px] py-[13px] bg-[var(--cobalt)] text-white border-[2.5px] border-[#0B0B0C] shadow-[4px_4px_0_#0B0B0C] rounded-none transition-all duration-100 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[1px_1px_0_#0B0B0C] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
              >
                Send Email -&gt;
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 font-mono text-[0.88rem] font-bold uppercase tracking-[0.03em] px-[22px] py-[13px] bg-white text-[#0B0B0C] border-[2.5px] border-[#0B0B0C] shadow-[4px_4px_0_#0B0B0C] cursor-pointer rounded-none transition-all duration-100 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[1px_1px_0_#0B0B0C] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
              >
                {copied ? 'COPIED!' : 'Copy Email'}
              </button>
            </div>
          </div>

          <div className="bg-white text-[#0B0B0C] border-[3px] border-[#0B0B0C] shadow-[8px_8px_0_#0B0B0C] p-6 grid gap-3.5 rounded-none">
            <div className="flex items-center justify-between gap-3 pb-3 border-b-2 border-[#0B0B0C] font-mono text-[0.85rem]">
              <span className="font-bold uppercase text-[#4A4C54] shrink-0">Email</span>
              <span className="font-semibold text-right break-all">
                <a
                  href={`mailto:${EMAIL}`}
                  className="hover:underline underline-offset-[3px]"
                >
                  {EMAIL}
                </a>
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 pb-3 border-b-2 border-[#0B0B0C] font-mono text-[0.85rem]">
              <span className="font-bold uppercase text-[#4A4C54] shrink-0">Phone</span>
              <span className="font-semibold text-right break-all">
                <a href="tel:+917991882235" className="hover:underline underline-offset-[3px]">
                  +91-7991882235
                </a>
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 pb-3 border-b-2 border-[#0B0B0C] font-mono text-[0.85rem]">
              <span className="font-bold uppercase text-[#4A4C54] shrink-0">GitHub</span>
              <span className="font-semibold text-right break-all">
                <a
                  href="https://github.com/ayushmishra20"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-[3px]"
                >
                  github.com/ayushmishra20
                </a>
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 pb-3 border-b-2 border-[#0B0B0C] font-mono text-[0.85rem]">
              <span className="font-bold uppercase text-[#4A4C54] shrink-0">LinkedIn</span>
              <span className="font-semibold text-right break-all">
                {"www.linkedin.com/in/ayush-mishra-3a4842336/"}
                <a
                  href={LINKEDIN_URL}
                  target={LINKEDIN_URL === '#' ? undefined : '_blank'}
                  rel={LINKEDIN_URL === '#' ? undefined : 'noopener noreferrer'}
                  className="hover:underline underline-offset-[3px]"
                >
                  Add LinkedIn URL
                </a>
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 font-mono text-[0.85rem]">
              <span className="font-bold uppercase text-[#4A4C54] shrink-0">Location</span>
              <span className="font-semibold text-right">Mirzapur, Uttar Pradesh, India</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-7 pb-9 font-mono text-[0.8rem] text-[var(--muted)]">
        <div className="max-w-[1160px] mx-auto px-6 flex items-center justify-between flex-wrap gap-3.5">
          <span>AYUSH MISHRA // MIRZAPUR, UTTAR PRADESH, INDIA</span>
          <a
            href="#top"
            className="font-bold uppercase px-3 py-1.5 border-2 border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-[3px_3px_0_var(--shadow)] rounded-none transition-all duration-100 hover:bg-[var(--yellow)] hover:text-[#0B0B0C] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_var(--shadow)]"
          >
            Back to Top ^
          </a>
        </div>
      </footer>
    </>
  );
}
