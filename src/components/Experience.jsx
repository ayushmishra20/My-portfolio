const EXPERIENCES = [
  {
    org: 'Amazon Web Services (AWS) Student Builders',
    role: 'AWS Student Builder Group Leader (SBGL)',
    period: 'Oct 2026 - Present',
    location: 'Mirzapur, UP, India',
    sidebarClass: 'bg-[var(--cobalt)] text-white',
    bullets: [
      'Spearheaded official student-led AWS initiatives, building campus-wide cloud computing and serverless development programs.',
      'Directed technical onboarding, hands-on cloud architecture labs, and peer mentorship across the undergraduate developer community.',
    ],
  },
  {
    org: 'STIC (SAREC Mirzapur Technology & Innovation Community)',
    role: 'Executive Lead',
    period: 'Sep 2026 - Present',
    location: 'Mirzapur, UP, India',
    sidebarClass: 'bg-[var(--mint)] text-[#0B0B0C]',
    bullets: [
      'Directed the student-led, faculty-mentored technical community focused on AI/ML, Data Structures, Open Source, and national hackathon readiness.',
      'Executed Open Source Day 2026 with GDG Prayagraj, conducted the GDG Build with AI workshop, and managed the Smart India Hackathon internal drive.',
      'Engineered cohort-based build sprints (Project Zero-to-One and Deploy Sprint), mentoring student teams to containerize and deploy production apps.',
    ],
  },
  {
    org: 'Skyscanner & Deloitte Australia (via Forage)',
    role: 'Software Engineering & Data Analytics Virtual Intern',
    period: 'Dec 2025 - Aug 2026',
    location: 'Remote',
    sidebarClass: 'bg-[var(--coral)] text-[#0B0B0C]',
    bullets: [
      "Built Skyscanner's React Backpack web interface integrated with backend microservice architecture.",
      'Analyzed Deloitte Australia datasets using forensic data modeling and business intelligence dashboards.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-12 md:py-16 border-b-2 border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-8 pb-3 border-b-2 border-[var(--border)]">
          <div className="flex items-center gap-3">
            <span className="nb-sec-num bg-[var(--yellow)] text-[#0B0B0C]">02</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--ink)]">
              Experience &amp; Leadership
            </h2>
          </div>
          <span className="font-mono text-xs uppercase text-[var(--muted)]">
            Cloud, Communities &amp; Internships
          </span>
        </div>

        <div className="grid gap-6">
          {EXPERIENCES.map((exp) => (
            <article
              key={`${exp.org}-${exp.role}`}
              className="nb-card overflow-hidden grid grid-cols-1 md:grid-cols-[240px_1fr]"
            >
              <aside
                className={`${exp.sidebarClass} p-5 border-b-2 md:border-b-0 md:border-r-2 border-[var(--border)] flex flex-col justify-between gap-4`}
              >
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold leading-snug">
                    {exp.org}
                  </h3>
                </div>
                <div className="font-mono text-xs font-semibold pt-3 border-t-2 border-current leading-relaxed">
                  {exp.period}
                  <br />
                  {exp.location}
                </div>
              </aside>

              <div className="p-5 sm:p-6 bg-[var(--surface)]">
                <h4 className="font-display text-lg sm:text-xl font-bold text-[var(--ink)] mb-3">
                  {exp.role}
                </h4>
                <ul className="space-y-2 text-sm sm:text-base text-[var(--muted)]">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-2 h-2 bg-[var(--ink)] shrink-0 inline-block"
                      />
                      <span>{bullet}</span>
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
