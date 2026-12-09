import { CopyEmailButton, EMAIL, GITHUB_URL, LINKEDIN_URL } from './CopyEmailButton';

export default function Footer() {
  return (
    <footer id="contact" className="py-12 md:py-16 bg-[var(--surface-alt)]">
      <div className="max-w-5xl mx-auto px-5">
        <div className="nb-card overflow-hidden grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr]">
          <div className="bg-[var(--yellow)] text-[#0B0B0C] p-6 sm:p-8 flex flex-col justify-between gap-6 border-b-2 md:border-b-0 md:border-r-2 border-[var(--border)]">
            <div>
              <span className="inline-block font-mono text-xs font-bold uppercase bg-[#0B0B0C] text-[var(--yellow)] px-2.5 py-1 mb-4">
                05 // Connect
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight leading-[0.96] mb-3">
                Let&apos;s build something real.
              </h2>
              <p className="text-sm sm:text-base text-[#1F2024]">
                Open to Applied AI/ML Engineering, Data Science, and Python Backend or Full-Stack
                internships and roles.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center justify-center gap-2 font-mono text-xs sm:text-sm font-bold uppercase tracking-wide px-4 py-2.5 bg-[var(--cobalt)] text-white border-2 border-[#0B0B0C] shadow-[3px_3px_0_#0B0B0C] rounded-none transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#0B0B0C] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
              >
                Send Email -&gt;
              </a>
              <CopyEmailButton className="inline-flex items-center justify-center gap-2 font-mono text-xs sm:text-sm font-bold uppercase tracking-wide px-4 py-2.5 bg-white text-[#0B0B0C] border-2 border-[#0B0B0C] shadow-[3px_3px_0_#0B0B0C] rounded-none cursor-pointer transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#0B0B0C] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none" />
            </div>
          </div>

          <dl className="bg-[var(--surface)] text-[var(--ink)] divide-y-2 divide-[var(--border)] font-mono text-xs sm:text-sm flex flex-col justify-center">
            <div className="p-4 sm:px-6 flex justify-between items-center gap-3">
              <dt className="font-bold uppercase text-[var(--muted)] shrink-0">Email</dt>
              <dd className="text-right break-all font-semibold">
                <a href={`mailto:${EMAIL}`} className="hover:underline underline-offset-4">
                  {EMAIL}
                </a>
              </dd>
            </div>
            <div className="p-4 sm:px-6 flex justify-between items-center gap-3">
              <dt className="font-bold uppercase text-[var(--muted)] shrink-0">Phone</dt>
              <dd className="text-right font-semibold">
                <a href="tel:+917991882235" className="hover:underline underline-offset-4">
                  +91-7991882235
                </a>
              </dd>
            </div>
            <div className="p-4 sm:px-6 flex justify-between items-center gap-3">
              <dt className="font-bold uppercase text-[var(--muted)] shrink-0">GitHub</dt>
              <dd className="text-right break-all font-semibold">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-4"
                >
                  github.com/ayushmishra20
                </a>
              </dd>
            </div>
            <div className="p-4 sm:px-6 flex justify-between items-center gap-3">
              <dt className="font-bold uppercase text-[var(--muted)] shrink-0">LinkedIn</dt>
              <dd className="text-right font-semibold">
                <a
                  href={"LINKEDIN_URL"}
                  target={LINKEDIN_URL === '#' ? undefined : '_blank'}
                  rel={LINKEDIN_URL === '#' ? undefined : 'noopener noreferrer'}
                  className="hover:underline underline-offset-4"
                >
                  Add LinkedIn URL
                </a>
              </dd>
            </div>
            <div className="p-4 sm:px-6 flex justify-between items-center gap-3">
              <dt className="font-bold uppercase text-[var(--muted)] shrink-0">Location</dt>
              <dd className="text-right font-semibold">Mirzapur, UP, India</dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 flex items-center justify-between flex-wrap gap-4 font-mono text-xs text-[var(--muted)]">
          <span>Built by Ayush Mishra.</span>
          <a
            href="#top"
            className="font-bold uppercase px-3 py-1.5 border-2 border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-[2px_2px_0_var(--shadow)] hover:bg-[var(--yellow)] hover:text-[#0B0B0C] transition-colors duration-100"
          >
            Back to Top ^
          </a>
        </div>
      </div>
    </footer>
  );
}
