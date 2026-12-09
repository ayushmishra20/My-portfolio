const SKILL_LAYERS = [
  {
    code: 'LAYER 01',
    title: 'Languages & Web',
    headClass: 'bg-[var(--yellow)] text-[#0B0B0C]',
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
    code: 'LAYER 02',
    title: 'AI, ML & Data Science',
    headClass: 'bg-[var(--mint)] text-[#0B0B0C]',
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
    code: 'LAYER 03',
    title: 'Databases, MLOps & Cloud',
    headClass: 'bg-[var(--cobalt)] text-white',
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
    <section id="skills" className="pt-16 md:pt-[84px]">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-8 pb-3.5 border-b-[3px] border-[var(--border)]">
          <div className="flex items-center gap-3.5 flex-wrap">
            <span className="font-mono text-[0.9rem] font-bold px-2.5 py-1.5 bg-[var(--coral)] text-[#0B0B0C] border-[2.5px] border-[var(--border)] shadow-[3px_3px_0_var(--shadow)] rounded-none">
              03
            </span>
            <h2 className="font-display text-[clamp(1.9rem,4vw,2.75rem)] font-bold tracking-[-0.03em] uppercase leading-none text-[var(--ink)]">
              Technical Stack
            </h2>
          </div>
          <span className="font-mono text-[0.82rem] text-[var(--muted)] uppercase tracking-[0.04em]">
            Tools, Frameworks &amp; Production Infrastructure
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SKILL_LAYERS.map((layer) => (
            <article
              key={layer.code}
              className="bg-[var(--surface)] border-[3px] border-[var(--border)] shadow-[6px_6px_0_var(--shadow)] flex flex-col rounded-none"
            >
              <div
                className={`${layer.headClass} px-5 py-4 border-b-[3px] border-[var(--border)]`}
              >
                <span className="font-mono text-[0.72rem] font-bold tracking-[0.08em] uppercase opacity-85 block mb-1">
                  {layer.code}
                </span>
                <h3 className="font-display text-[1.2rem] font-bold uppercase">
                  {layer.title}
                </h3>
              </div>

              <div className="p-5 flex-1">
                <div className="flex flex-wrap gap-2">
                  {layer.items.map((item) => (
                    <span key={item} className="nb-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
