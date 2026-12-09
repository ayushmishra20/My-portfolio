const CERTIFICATIONS = [
  'Anthropic Model Context Protocol (MCP) & Claude API',
  'Google Cloud Gen AI Academy 2.0',
  'IIT Guwahati GenAI x LLM Course',
  'Kaggle Playground Competitor',
];

export default function Education() {
  return (
    <section id="credentials" className="pt-16 md:pt-[84px]">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-8 pb-3.5 border-b-[3px] border-[var(--border)]">
          <div className="flex items-center gap-3.5 flex-wrap">
            <span className="font-mono text-[0.9rem] font-bold px-2.5 py-1.5 bg-[var(--cobalt)] text-white border-[2.5px] border-[var(--border)] shadow-[3px_3px_0_var(--shadow)] rounded-none">
              04
            </span>
            <h2 className="font-display text-[clamp(1.9rem,4vw,2.75rem)] font-bold tracking-[-0.03em] uppercase leading-none text-[var(--ink)]">
              Education &amp; Credentials
            </h2>
          </div>
          <span className="font-mono text-[0.82rem] text-[var(--muted)] uppercase tracking-[0.04em]">
            Academic Background, Awards &amp; Certifications
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
          <div className="bg-[var(--surface)] border-[3px] border-[var(--border)] shadow-[6px_6px_0_var(--shadow)] p-7 flex flex-col justify-between gap-5 rounded-none">
            <div>
              <span className="font-mono text-[0.75rem] font-bold uppercase tracking-[0.05em] inline-block bg-[var(--mint)] text-[#0B0B0C] border-2 border-[var(--border)] px-2 py-[3px] mb-2.5 rounded-none">
                Undergraduate
              </span>
              <h3 className="font-display text-[1.28rem] font-bold leading-[1.25] mb-1 text-[var(--ink)]">
                Samrat Ashok Rajkiya Engineering College, Mirzapur (SAREC)
              </h3>
              <p className="font-semibold text-[0.96rem] mb-1.5 text-[var(--ink)]">
                Bachelor of Technology in Information Technology (3rd Year / 5th Sem)
              </p>
              <p className="font-mono text-[0.8rem] text-[var(--muted)] mb-2.5">
                SEP 2024 - PRESENT | MIRZAPUR, UP, INDIA
              </p>
              <p className="text-[0.9rem] text-[var(--muted)]">
                <strong className="text-[var(--ink)]">Relevant Coursework:</strong> Data
                Structures &amp; Algorithms, Web Development, Database Management Systems, Time
                Series Analysis.
              </p>
            </div>

            <div className="pt-5 border-t-2 border-dashed border-[var(--border)]">
              <span className="font-mono text-[0.75rem] font-bold uppercase tracking-[0.05em] inline-block bg-[var(--yellow)] text-[#0B0B0C] border-2 border-[var(--border)] px-2 py-[3px] mb-2.5 rounded-none">
                Schooling
              </span>
              <h3 className="font-display text-[1.28rem] font-bold leading-[1.25] mb-1 text-[var(--ink)]">
                Obra Inter College (UP Board)
              </h3>
              <p className="font-semibold text-[0.96rem] mb-1.5 text-[var(--ink)]">
                Class XII: 88.0% | Class X: 85.0%
              </p>
              <p className="font-mono text-[0.8rem] text-[var(--muted)]">
                APR 2020 - MAY 2024 | OBRA, SONBHADRA, UP
              </p>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="bg-[var(--cobalt)] text-white border-[3px] border-[var(--border)] shadow-[6px_6px_0_var(--shadow)] p-[26px] rounded-none">
              <span className="inline-block font-mono text-[0.74rem] font-bold uppercase bg-[var(--yellow)] text-[#0B0B0C] border-2 border-[#0B0B0C] px-2.5 py-1 mb-3.5 rounded-none">
                National Finalist // Top 25
              </span>
              <h3 className="font-display text-[1.45rem] font-bold mb-2">
                HackSpace Offline Hackathon, New Delhi
              </h3>
              <p className="text-[0.95rem] leading-[1.55] text-white/90">
                Guided Team CipherWave to the Top 25 nationwide by engineering a real-time
                geospatial tracking and voice AI prototype under live hackathon constraints.
              </p>
            </div>

            <div className="bg-[var(--surface)] border-[3px] border-[var(--border)] shadow-[6px_6px_0_var(--shadow)] p-[26px] rounded-none">
              <h3 className="font-display text-[1.3rem] font-bold uppercase mb-4 text-[var(--ink)]">
                Certifications &amp; Track Record
              </h3>
              <ul className="list-none p-0 grid gap-2.5">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-start gap-2.5 text-[0.94rem] px-3 py-2.5 bg-[var(--bg)] text-[var(--ink)] border-2 border-[var(--border)] rounded-none"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono font-bold text-[0.82rem] text-[var(--cobalt)] shrink-0"
                    >
                      [+]
                    </span>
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
