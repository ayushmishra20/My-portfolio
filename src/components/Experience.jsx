const EXPERIENCES = [
  {
    org: 'Amazon Web Services (AWS) Student Builders',
    role: 'AWS Student Builder Group Leader',
    dates: ['OCT 2026 - PRESENT', 'MIRZAPUR, UP, INDIA'],
    metaClass: 'bg-[var(--cobalt)] text-white',
    heading: 'Establishing Campus Cloud & Serverless Programs',
    bullets: [
      'Spearheaded official student-led AWS initiatives, building campus-wide cloud computing and serverless development programs.',
      'Directed technical onboarding, hands-on cloud architecture labs, and peer mentorship across the undergraduate developer community.',
    ],
  },
  {
    org: 'STIC (SAREC Mirzapur Technology & Innovation Community)',
    role: 'Executive Lead',
    dates: ['SEP 2026 - PRESENT', 'MIRZAPUR, UP, INDIA'],
    metaClass: 'bg-[var(--mint)] text-[#0B0B0C]',
    heading: 'Leading AI/ML, Open Source & Hackathon Sprints',
    bullets: [
      'Directed the flagship student-led, faculty-mentored technical community focused on AI/ML, Data Structures, Open Source, and national hackathon readiness.',
      'Executed Open Source Day 2026 in collaboration with GDG Prayagraj, conducted the GDG Build with AI workshop, and managed the Smart India Hackathon internal drive.',
      'Engineered cohort-based build sprints (Project Zero-to-One and Deploy Sprint), mentoring student teams to containerize and deploy production web applications.',
    ],
  },
  {
    org: 'Skyscanner & Deloitte Australia',
    role: 'Software Engineering & Data Analytics Virtual Intern (Forage)',
    dates: ['DEC 2025 - AUG 2026', 'REMOTE'],
    metaClass: 'bg-[var(--coral)] text-[#0B0B0C]',
    heading: 'Full-Stack Microservices & Forensic Data Modeling',
    bullets: [
      "Built Skyscanner's React Backpack web interface integrated with backend microservice architecture.",
      'Analyzed Deloitte Australia datasets using forensic data modeling and business intelligence dashboards.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="pt-16 md:pt-[84px]">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-8 pb-3.5 border-b-[3px] border-[var(--border)]">
          <div className="flex items-center gap-3.5 flex-wrap">
            <span className="font-mono text-[0.9rem] font-bold px-2.5 py-1.5 bg-[var(--yellow)] text-[#0B0B0C] border-[2.5px] border-[var(--border)] shadow-[3px_3px_0_var(--shadow)] rounded-none">
              02
            </span>
            <h2 className="font-display text-[clamp(1.9rem,4vw,2.75rem)] font-bold tracking-[-0.03em] uppercase leading-none text-[var(--ink)]">
              Experience &amp; Leadership
            </h2>
          </div>
          <span className="font-mono text-[0.82rem] text-[var(--muted)] uppercase tracking-[0.04em]">
            Campus Cloud, Tech Communities &amp; Virtual Internships
          </span>
        </div>

        <div className="grid gap-[26px]">
          {EXPERIENCES.map((exp) => (
            <article
              key={`${exp.org}-${exp.role}`}
              className="grid grid-cols-1 md:grid-cols-[280px_1fr] bg-[var(--surface)] border-[3px] border-[var(--border)] shadow-[6px_6px_0_var(--shadow)] rounded-none"
            >
              <aside
                className={`${exp.metaClass} p-6 border-b-[3px] md:border-b-0 md:border-r-[3px] border-[var(--border)] flex flex-col justify-between gap-3.5`}
              >
                <div>
                  <div className="font-display text-[1.25rem] font-bold leading-[1.2]">
                    {exp.org}
                  </div>
                  <div className="font-mono text-[0.82rem] font-bold mt-1.5 uppercase">
                    {exp.role}
                  </div>
                </div>
                <div className="font-mono text-[0.78rem] font-semibold pt-3 border-t-2 border-current leading-[1.5]">
                  {exp.dates[0]}
                  <br />
                  {exp.dates[1]}
                </div>
              </aside>

              <div className="px-7 py-[26px]">
                <h3 className="font-display text-[1.35rem] font-bold mb-3.5 leading-[1.25] text-[var(--ink)]">
                  {exp.heading}
                </h3>
                <ul className="list-disc pl-[18px] grid gap-2.5">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="text-[var(--muted)] text-[0.96rem]">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
