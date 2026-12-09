import { GITHUB_URL } from './CopyEmailButton';

const PROJECTS = [
  {
    id: '01',
    featured: true,
    tag: 'Featured // Multimodal AI',
    title: 'Nidan.AI (NidanAI 2.0)',
    subtitle: 'Multimodal Medical Diagnostic Platform',
    accent: 'bg-[var(--yellow)] text-[#0B0B0C]',
    summary:
      'Clinical screening platform combining CNN vision models with a React/Tailwind frontend, containerized FastAPI backend, and GitHub Actions CI/CD pipelines.',
    highlights: [
      'CNN-based automated diagnostic screening pipelines in PyTorch',
      'React & Tailwind CSS clinical interface backed by containerized FastAPI',
      'Automated testing and build workflows with Docker & GitHub Actions',
    ],
    stack: ['PyTorch', 'TensorFlow / CNNs', 'FastAPI', 'React.js', 'Docker', 'GitHub Actions'],
    // TODO: Replace with specific repository URL if desired
    sourceUrl: GITHUB_URL,
  },
  {
    id: '02',
    featured: false,
    tag: 'SIH // Offline-First',
    title: 'MissionWell AI',
    subtitle: 'Personnel Welfare & Stress Monitoring System',
    accent: 'bg-[var(--cobalt)] text-white',
    summary:
      'Offline-first encrypted personnel welfare and predictive stress monitoring platform developed for Smart India Hackathon.',
    highlights: [
      'Encrypted local-first architecture for low-connectivity field environments',
      'Modular Python ML backend combining FastAPI, Django, PyTorch, and Docker',
    ],
    stack: ['FastAPI', 'Django', 'React', 'PyTorch', 'Docker'],
    // TODO: Replace with specific repository URL if desired
    sourceUrl: GITHUB_URL,
  },
  {
    id: '03',
    featured: false,
    tag: 'DPI // GIS',
    title: 'Land Stack (Bhu-Stack)',
    subtitle: 'Digital Public Infrastructure GIS Prototype',
    accent: 'bg-[var(--mint)] text-[#0B0B0C]',
    summary:
      'ULPIN-compliant Digital Public Infrastructure prototype for land governance and interactive parcel mapping built with Leaflet GIS and PostgreSQL.',
    highlights: [
      'Interactive land parcel visualization powered by Leaflet GIS layers',
      'ULPIN-compliant record model backed by PostgreSQL and FastAPI',
    ],
    stack: ['FastAPI', 'React', 'Leaflet GIS', 'PostgreSQL'],
    // TODO: Replace with specific repository URL if desired
    sourceUrl: GITHUB_URL,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-12 md:py-16 border-b-2 border-[var(--border)] bg-[var(--surface-alt)]">
      <div className="max-w-5xl mx-auto px-5">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-8 pb-3 border-b-2 border-[var(--border)]">
          <div className="flex items-center gap-3">
            <span className="nb-sec-num bg-[var(--mint)] text-[#0B0B0C]">01</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--ink)]">
              Featured Projects
            </h2>
          </div>
          <span className="font-mono text-xs uppercase text-[var(--muted)]">
            AI, Full-Stack &amp; GIS Systems
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`nb-card-lift overflow-hidden ${
                project.featured
                  ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-[0.82fr_1.38fr]'
                  : 'flex flex-col justify-between'
              }`}
            >
              <div
                className={`${project.accent} p-5 sm:p-6 flex flex-col justify-between gap-4 border-[var(--border)] ${
                  project.featured
                    ? 'border-b-2 lg:border-b-0 lg:border-r-2'
                    : 'border-b-2'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 border-2 border-current">
                    {project.tag}
                  </span>
                  <span className="font-mono text-xs font-bold opacity-80">#{project.id}</span>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold leading-tight">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs font-semibold opacity-90 mt-1">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex flex-col justify-between gap-5 bg-[var(--surface)]">
                <div>
                  <p className="text-sm sm:text-base text-[var(--muted)] mb-3.5">
                    {project.summary}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[var(--ink)]">
                    {project.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="font-mono font-bold text-[var(--cobalt)] shrink-0">
                          &gt;
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span key={tech} className="nb-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t-2 border-dashed border-[var(--border)] flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase text-[var(--muted)]">
                      Repository
                    </span>
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-bold uppercase px-3 py-1.5 border-2 border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--yellow)] hover:text-[#0B0B0C] transition-colors duration-100"
                    >
                      Source on GitHub -&gt;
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
