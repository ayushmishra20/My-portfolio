const SKILL_GROUPS = [
  {
    code: '01 // CORE',
    title: 'Languages & Web',
    accent: 'bg-[var(--yellow)] text-[#0B0B0C]',
    items: [
      'Python',
      'Java',
      'C',
      'SQL',
      'Bash',
      'FastAPI',
      'Django',
      'React.js',
      'Tailwind CSS',
    ],
  },
  {
    code: '02 // INTELLIGENCE',
    title: 'AI, ML & Data Science',
    accent: 'bg-[var(--mint)] text-[#0B0B0C]',
    items: [
      'PyTorch',
      'TensorFlow / CNNs',
      'Scikit-learn',
      'Model Context Protocol (MCP)',
      'Pandas',
      'NumPy',
      'Seaborn',
    ],
  },
  {
    code: '03 // INFRA',
    title: 'Databases, MLOps & Cloud',
    accent: 'bg-[var(--cobalt)] text-white',
    items: [
      'PostgreSQL',
      'MySQL',
      'Docker',
      'Git',
      'GitHub Actions (CI/CD)',
      'MLflow',
      'Weights & Biases',
      'AWS',
      'Render',
      'Vercel',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-12 md:py-16 border-b-2 border-[var(--border)] bg-[var(--surface-alt)]">
      <div className="max-w-5xl mx-auto px-5">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-8 pb-3 border-b-2 border-[var(--border)]">
          <div className="flex items-center gap-3">
            <span className="nb-sec-num bg-[var(--coral)] text-[#0B0B0C]">03</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--ink)]">
              Technical Stack
            </h2>
          </div>
          <span className="font-mono text-xs uppercase text-[var(--muted)]">
            Languages, AI/ML &amp; Infrastructure
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => (
            <article key={group.title} className="nb-card flex flex-col overflow-hidden">
              <div className={`${group.accent} px-4 py-3.5 border-b-2 border-[var(--border)]`}>
                <span className="block font-mono text-[11px] font-bold tracking-wider uppercase opacity-80 mb-0.5">
                  {group.code}
                </span>
                <h3 className="font-display text-lg font-bold uppercase">{group.title}</h3>
              </div>
              <div className="p-4 flex-1 flex flex-wrap content-start gap-2 bg-[var(--surface)]">
                {group.items.map((item) => (
                  <span key={item} className="nb-tag">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
