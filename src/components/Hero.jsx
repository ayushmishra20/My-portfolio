import { useState } from 'react';

const EMAIL = 'officialayushmishra002@gmail.com';

export default function Hero() {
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
    <section className="pt-9 pb-12 md:pt-14 md:pb-16">
      <div className="max-w-[1160px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.25fr_0.95fr] gap-10 items-start">
        <div>
          <span className="inline-block font-mono text-[0.78rem] font-bold uppercase tracking-[0.05em] bg-[var(--mint)] text-[#0B0B0C] border-2 border-[var(--border)] shadow-[3px_3px_0_var(--shadow)] px-3 py-1.5 mb-6 rounded-none">
            Mirzapur, UP, India // Open to AI/ML &amp; Full-Stack Roles
          </span>

          <h1
            className="font-display font-bold text-[clamp(3.4rem,8.2vw,6.4rem)] leading-[0.92] tracking-[-0.04em] uppercase mb-5 text-[var(--ink)]"
            style={{ textShadow: '5px 5px 0 var(--cobalt)' }}
          >
            Ayush
            <br />
            Mishra
          </h1>

          <div className="inline-block font-mono text-[0.92rem] font-semibold text-[var(--ink)] px-3.5 py-2.5 bg-[var(--surface)] border-2 border-[var(--border)] border-l-[6px] border-l-[var(--cobalt)] mb-5 rounded-none">
            Applied AI/ML Engineer / Full-Stack Developer / Community Leader
          </div>

          <p className="max-w-[54ch] text-[1.08rem] text-[var(--muted)] mb-7">
            IT undergraduate building multimodal AI applications, LLM workflows, and containerized
            full-stack systems with Python, PyTorch, and FastAPI. Active in campus cloud
            infrastructure, open-source developer communities, and national hackathons.
          </p>

          <div className="flex flex-wrap gap-3.5">
            <a href="#contact" className="nb-btn bg-[var(--yellow)] text-[#0B0B0C]">
              Get in Touch
            </a>
            <a
              href="https://github.com/ayushmishra20"
              target="_blank"
              rel="noopener noreferrer"
              className="nb-btn bg-[var(--surface)] text-[var(--ink)]"
            >
              GitHub -&gt;
            </a>
            {/* TODO: Drop Ayush_Mishra_Resume.pdf into the /public directory */}
            <a
              href="/Ayush_Mishra_Resume.pdf"
              download="Ayush_Mishra_Resume.pdf"
              className="nb-btn bg-[var(--surface)] text-[var(--ink)]"
            >
              Resume PDF
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="nb-btn bg-[var(--surface)] text-[var(--ink)]"
            >
              {copied ? 'COPIED!' : 'Copy Email'}
            </button>
          </div>
        </div>

        <aside
          aria-label="Current roles and status"
          className="bg-[var(--surface)] border-[3px] border-[var(--border)] shadow-[8px_8px_0_var(--shadow)] rounded-none"
        >
          <div className="flex items-center justify-between bg-[var(--ink)] text-[var(--bg)] px-4 py-2.5 border-b-[3px] border-[var(--border)] font-mono text-[0.78rem] font-bold tracking-[0.06em] uppercase">
            <span>STATUS // 2026</span>
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 block border-[1.5px] border-[#0B0B0C] bg-[var(--yellow)]" />
              <span className="w-2.5 h-2.5 block border-[1.5px] border-[#0B0B0C] bg-[var(--mint)]" />
              <span className="w-2.5 h-2.5 block border-[1.5px] border-[#0B0B0C] bg-[var(--coral)]" />
            </div>
          </div>

          <ul className="list-none p-5 grid gap-4">
            <li className="px-3.5 py-3 bg-[var(--bg)] border-2 border-[var(--border)] border-l-[6px] border-l-[var(--cobalt)] rounded-none">
              <strong className="block font-display text-[1.05rem] font-bold mb-0.5 text-[var(--ink)]">
                AWS Student Builder Group Leader
              </strong>
              <span className="block text-[0.9rem] text-[var(--muted)] leading-[1.45]">
                Leading official student AWS cloud and serverless programs at SAREC Mirzapur.
              </span>
            </li>

            <li className="px-3.5 py-3 bg-[var(--bg)] border-2 border-[var(--border)] border-l-[6px] border-l-[var(--yellow)] rounded-none">
              <strong className="block font-display text-[1.05rem] font-bold mb-0.5 text-[var(--ink)]">
                Executive Lead, STIC
              </strong>
              <span className="block text-[0.9rem] text-[var(--muted)] leading-[1.45]">
                SAREC Mirzapur Technology &amp; Innovation Community: AI/ML, DSA, Open Source, and
                hackathons.
              </span>
            </li>

            <li className="px-3.5 py-3 bg-[var(--bg)] border-2 border-[var(--border)] border-l-[6px] border-l-[var(--mint)] rounded-none">
              <strong className="block font-display text-[1.05rem] font-bold mb-0.5 text-[var(--ink)]">
                B.Tech in Information Technology
              </strong>
              <span className="block text-[0.9rem] text-[var(--muted)] leading-[1.45]">
                3rd Year (5th Sem), Samrat Ashok Rajkiya Engineering College, Mirzapur.
              </span>
            </li>
          </ul>

          <div className="bg-[var(--coral)] text-[#0B0B0C] border-t-[3px] border-[var(--border)] px-[18px] py-3 font-mono text-[0.8rem] font-bold tracking-[0.03em] flex items-center justify-between gap-3">
            <span>HACKSPACE NEW DELHI</span>
            <span>NATIONAL FINALIST (TOP 25)</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
