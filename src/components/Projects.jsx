const PROJECTS = [
  {
    id: '01',
    featured: true,
    tag: 'PROJECT 01 // FEATURED',
    title: 'Nidan.AI (NidanAI 2.0)',
    subtitle: 'Multimodal Medical Diagnostic Platform',
    bannerClass: 'bg-[var(--yellow)] text-[#0B0B0C]',
    summary:
      'A full-stack clinical screening platform combining deep learning vision models with containerized API delivery for automated diagnostic assistance.',
    points: [
      'Built CNN-based diagnostic pipelines in PyTorch and TensorFlow for automated clinical screening.',
      'Shipped a responsive React and Tailwind CSS frontend connected to a containerized FastAPI backend.',
      'Automated testing and deployments with Docker and GitHub Actions CI/CD workflows.',
    ],
    stack: [
      'PyTorch',
      'TensorFlow / CNNs',
      'FastAPI',
      'React.js',
      'Docker',
      'GitHub Actions',
    ],
    footerLabel: 'MULTIMODAL AI + CI/CD',
    linkLabel: 'Source on GitHub ->',
    // TODO: Replace with specific repository URL if desired
    sourceUrl: 'https://github.com/ayushmishra20',
  },
  {
    id: '02',
    featured: false,
    tag: 'PROJECT 02 // SIH',
    title: 'MissionWell AI',
    subtitle: 'Personnel Welfare & Stress Monitoring',
    bannerClass: 'bg-[var(--cobalt)] text-white',
    summary:
      'An offline-first, encrypted personnel welfare and predictive stress monitoring platform developed for Smart India Hackathon.',
    points: [
      'Designed for low-connectivity field environments with local encryption and sync resilience.',
      'Combines Python ML services with a modular FastAPI, Django, and React stack.',
    ],
    stack: ['FastAPI', 'Django', 'React', 'PyTorch', 'Docker'],
    footerLabel: 'OFFLINE-FIRST SYSTEM',
    linkLabel: 'GitHub ->',
    // TODO: Replace with specific repository URL if desired
    sourceUrl: 'https://github.com/ayushmishra20',
  },
  {
    id: '03',
    featured: false,
    tag: 'PROJECT 03 // DPI GIS',
    title: 'Land Stack (Bhu-Stack)',
    subtitle: 'Digital Public Infrastructure GIS Tool',
    bannerClass: 'bg-[var(--mint)] text-[#0B0B0C]',
    summary:
      'A ULPIN-compliant Digital Public Infrastructure prototype built for transparent land governance and interactive parcel mapping.',
    points: [
      'Implemented interactive geospatial parcel visualization using Leaflet GIS layers.',
      'Backed by structured PostgreSQL land records served through a FastAPI and React interface.',
    ],
    stack: ['FastAPI', 'React', 'Leaflet GIS', 'PostgreSQL'],
    footerLabel: 'GEOSPATIAL WEB APP',
    linkLabel: 'GitHub ->',
    // TODO: Replace with specific repository URL if desired
    sourceUrl: 'https://github.com/ayushmishra20',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="pt-16 md:pt-[84px]">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-8 pb-3.5 border-b-[3px] border-[var(--border)]">
          <div className="flex items-center gap-3.5 flex-wrap">
            <span className="font-mono text-[0.9rem] font-bold px-2.5 py-1.5 bg-[var(--mint)] text-[#0B0B0C] border-[2.5px] border-[var(--border)] shadow-[3px_3px_0_var(--shadow)] rounded-none">
              01
            </span>
            <h2 className="font-display text-[clamp(1.9rem,4vw,2.75rem)] font-bold tracking-[-0.03em] uppercase leading-none text-[var(--ink)]">
              Featured Projects
            </h2>
          </div>
          <span className="font-mono text-[0.82rem] text-[var(--muted)] uppercase tracking-[0.04em]">
            Production AI, Full-Stack &amp; GIS Systems
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`bg-[var(--surface)] border-[3px] border-[var(--border)] shadow-[6px_6px_0_var(--shadow)] rounded-none transition-all duration-100 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[8px_8px_0_var(--shadow)] ${
                project.featured
                  ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-[0.9fr_1.3fr]'
                  : 'flex flex-col'
              }`}
            >
              <div
                className={`${project.bannerClass} flex flex-col justify-between gap-4 border-[var(--border)] ${
                  project.featured
                    ? 'p-6 lg:p-8 border-b-[3px] lg:border-b-0 lg:border-r-[3px]'
                    : 'p-6 border-b-[3px]'
                }`}
              >
                <span className="font-mono text-[0.78rem] font-bold uppercase tracking-[0.06em] inline-block px-2 py-1 border-2 border-current self-start rounded-none">
                  {project.tag}
                </span>
                <div>
                  <h3 className="font-display text-[clamp(1.45rem,2.4vw,2rem)] font-bold leading-[1.1] tracking-[-0.02em]">
                    {project.title}
                  </h3>
                  <p className="font-mono text-[0.84rem] font-semibold opacity-90 mt-1.5">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              <div
                className={`flex flex-col justify-between flex-1 gap-5 ${
                  project.featured ? 'p-6 lg:p-8' : 'p-6'
                }`}
              >
                <div>
                  <p className="text-[var(--muted)] text-[0.98rem]">{project.summary}</p>
                  <ul className="list-none p-0 grid gap-2 mt-3">
                    {project.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-[18px] text-[0.93rem] text-[var(--ink)] before:content-['>'] before:absolute before:left-0 before:font-mono before:font-bold before:text-[var(--cobalt)]"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-[18px]">
                    {project.stack.map((tech) => (
                      <span key={tech} className="nb-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t-2 border-dashed border-[var(--border)] gap-3 flex-wrap">
                    <span className="font-mono text-[0.76rem] text-[var(--muted)]">
                      {project.footerLabel}
                    </span>
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[0.82rem] font-bold uppercase inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-[var(--border)] bg-[var(--surface-alt)] text-[var(--ink)] hover:bg-[var(--yellow)] hover:text-[#0B0B0C] hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-100 rounded-none"
                    >
                      {project.linkLabel}
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
