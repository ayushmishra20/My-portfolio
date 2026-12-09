const CERTIFICATIONS = [
  'Anthropic Model Context Protocol (MCP) & Claude API',
  'Google Cloud Gen AI Academy 2.0',
  'IIT Guwahati GenAI x LLM Course',
  'Kaggle Playground Competitor',
];

export default function Education() {
  return (
    <section id="education" className="py-12 md:py-16 border-b-2 border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-8 pb-3 border-b-2 border-[var(--border)]">
          <div className="flex items-center gap-3">
            <span className="nb-sec-num bg-[var(--cobalt)] text-white">04</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--ink)]">
              Education &amp; Credentials
            </h2>
          </div>
          <span className="font-mono text-xs uppercase text-[var(--muted)]">
            Academics, Awards &amp; Certifications
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="nb-card p-6 flex flex-col justify-between gap-6">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase bg-[var(--mint)] text-[#0B0B0C] border-2 border-[var(--border)] px-2 py-0.5 inline-block mb-2.5">
                Undergraduate
              </span>
              <h3 className="font-display text-xl font-bold text-[var(--ink)] leading-snug">
                Samrat Ashok Rajkiya Engineering College, Mirzapur (SAREC)
              </h3>
              <p className="text-sm font-semibold text-[var(--ink)] mt-1">
                B.Tech in Information Technology (3rd Year / 5th Sem)
              </p>
              <p className="font-mono text-xs text-[var(--muted)] mt-1 mb-2.5">
                09/2024 - Present | Mirzapur, UP, India
              </p>
              <p className="text-sm text-[var(--muted)]">
                <strong className="text-[var(--ink)]">Coursework:</strong> Data Structures &amp;
                Algorithms, Web Development, Database Management Systems, Time Series Analysis.
              </p>
            </div>

            <div className="pt-5 border-t-2 border-dashed border-[var(--border)]">
              <span className="font-mono text-[11px] font-bold uppercase bg-[var(--yellow)] text-[#0B0B0C] border-2 border-[var(--border)] px-2 py-0.5 inline-block mb-2.5">
                Schooling
              </span>
              <h3 className="font-display text-xl font-bold text-[var(--ink)] leading-snug">
                Obra Inter College (UP Board)
              </h3>
              <p className="text-sm font-semibold text-[var(--ink)] mt-1">
                Class XII: 88.0% | Class X: 85.0%
              </p>
              <p className="font-mono text-xs text-[var(--muted)] mt-1">
                04/2020 - 05/2024 | Obra, Sonbhadra, UP
              </p>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="bg-[var(--cobalt)] text-white border-2 border-[var(--border)] shadow-[5px_5px_0_var(--shadow)] p-6 rounded-none">
              <span className="inline-block font-mono text-[11px] font-bold uppercase bg-[var(--yellow)] text-[#0B0B0C] border-2 border-[#0B0B0C] px-2.5 py-0.5 mb-3">
                National Finalist // Top 25
              </span>
              <h3 className="font-display text-xl font-bold mb-2">
                HackSpace Offline Hackathon, New Delhi
              </h3>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                Guided Team CipherWave to the Top 25 nationwide with a real-time geospatial tracking
                and voice AI prototype.
              </p>
            </div>

            <div className="nb-card p-6">
              <h3 className="font-display text-lg font-bold uppercase mb-4 text-[var(--ink)]">
                Certifications
              </h3>
              <ul className="space-y-2.5 text-sm text-[var(--ink)]">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-start gap-2.5 px-3 py-2 bg-[var(--bg)] border border-[var(--border)]"
                  >
                    <span className="font-mono font-bold text-[var(--cobalt)] shrink-0">[+]</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
