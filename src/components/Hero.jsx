import { CopyEmailButton, GITHUB_URL } from './CopyEmailButton';

const STATUS_ITEMS = [
  {
    label: 'Cloud Lead',
    value: 'AWS Student Builder Group Leader (SAREC Mirzapur)',
    accent: 'border-l-[var(--cobalt)]',
  },
  {
    label: 'Community',
    value: 'Executive Lead, STIC (AI/ML, DSA, Open Source)',
    accent: 'border-l-[var(--yellow)]',
  },
  {
    label: 'Education',
    value: 'B.Tech IT (3rd Year / 5th Sem), SAREC Mirzapur',
    accent: 'border-l-[var(--mint)]',
  },
  {
    label: 'Recognition',
    value: 'National Finalist (Top 25), HackSpace New Delhi',
    accent: 'border-l-[var(--coral)]',
  },
];

export default function Hero() {
  return (
    <section className="py-12 md:py-20 border-b-2 border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-[1.25fr_0.9fr] gap-10 items-start">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wide bg-[var(--mint)] text-[#0B0B0C] border-2 border-[var(--border)] shadow-[3px_3px_0_var(--shadow)] px-3 py-1.5 mb-6">
            <span className="w-2 h-2 bg-[#0B0B0C] inline-block shrink-0" aria-hidden="true" />
            <span>Mirzapur, UP, India | Open to AI/ML &amp; Full-Stack Roles</span>
          </div>

          <h1
            className="font-display font-bold text-5xl sm:text-6xl md:text-[4.5rem] leading-[0.92] tracking-[-0.04em] uppercase mb-5 text-[var(--ink)]"
            style={{ textShadow: '5px 5px 0 var(--cobalt)' }}
          >
            Ayush
            <br />
            Mishra
          </h1>

          <p className="font-mono text-xs sm:text-sm font-bold text-[var(--ink)] px-3.5 py-2 bg-[var(--surface)] border-2 border-[var(--border)] border-l-[6px] border-l-[var(--cobalt)] mb-5 inline-block">
            Applied AI/ML Engineer, Full-Stack Developer &amp; Community Leader
          </p>

          <p className="max-w-xl text-base sm:text-lg text-[var(--muted)] leading-relaxed mb-7">
            IT undergraduate building multimodal AI applications, LLM workflows, and containerized
            full-stack systems with Python, PyTorch, and FastAPI. Active in campus cloud
            infrastructure, open-source developer communities, and national hackathons.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="nb-btn bg-[var(--yellow)] text-[#0B0B0C]">
              Get in Touch
            </a>
            <a
              href={GITHUB_URL}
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
            <CopyEmailButton />
          </div>
        </div>

        <aside aria-label="Current status" className="nb-card overflow-hidden">
          <div className="bg-[var(--ink)] text-[var(--bg)] px-4 py-2.5 border-b-2 border-[var(--border)] font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-between">
            <span>Status // 2026</span>
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 block border border-[#0B0B0C] bg-[var(--yellow)]" />
              <span className="w-2.5 h-2.5 block border border-[#0B0B0C] bg-[var(--mint)]" />
              <span className="w-2.5 h-2.5 block border border-[#0B0B0C] bg-[var(--coral)]" />
            </div>
          </div>

          <ul className="divide-y-2 divide-[var(--border)]">
            {STATUS_ITEMS.map((item, idx) => (
              <li
                key={item.label}
                className={`p-3.5 border-l-4 ${item.accent} ${
                  idx % 2 === 1 ? 'bg-[var(--bg)]' : 'bg-[var(--surface)]'
                }`}
              >
                <span className="block font-mono text-[11px] font-bold uppercase text-[var(--muted)]">
                  {item.label}
                </span>
                <span className="block text-sm font-semibold text-[var(--ink)] mt-0.5">
                  {item.value}
                </span>
              </li>
            ))}
          </ul>

          <div className="bg-[var(--yellow)] text-[#0B0B0C] border-t-2 border-[var(--border)] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-between">
            <span>SAREC Mirzapur</span>
            <span>B.Tech IT</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
