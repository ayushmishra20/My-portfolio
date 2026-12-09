const TICKER_ITEMS = [
  'Python',
  'PyTorch',
  'FastAPI',
  'React.js',
  'Docker',
  'AWS',
  'Model Context Protocol',
  'TensorFlow',
  'PostgreSQL',
  'GitHub Actions',
];

const HIGHLIGHTS = [
  {
    kicker: 'Hackathon',
    kickerStyle: 'bg-[var(--cobalt)] text-white',
    title: 'Top 25',
    description: 'National Finalist with Team CipherWave at HackSpace Offline Hackathon, New Delhi.',
  },
  {
    kicker: 'Cloud Lead',
    kickerStyle: 'bg-[var(--yellow)] text-[#0B0B0C]',
    title: 'AWS SBGL',
    description: 'AWS Student Builder Group Leader running hands-on cloud and serverless labs on campus.',
  },
  {
    kicker: 'Community',
    kickerStyle: 'bg-[var(--mint)] text-[#0B0B0C]',
    title: 'STIC Lead',
    description: 'Executive Lead driving Open Source Day, GDG workshops, and build sprints at SAREC.',
  },
  {
    kicker: 'Academics',
    kickerStyle: 'bg-[var(--coral)] text-[#0B0B0C]',
    title: 'B.Tech IT',
    description: '3rd Year undergraduate at Samrat Ashok Rajkiya Engineering College, Mirzapur.',
  },
];

export default function Highlights() {
  return (
    <>
      <div
        className="ticker bg-[#0B0B0C] text-[var(--yellow)] border-y-[3px] border-[var(--border)] overflow-hidden py-[13px]"
        aria-hidden="true"
      >
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="font-mono text-[0.88rem] font-bold uppercase tracking-[0.08em] whitespace-nowrap px-[22px] after:content-['//'] after:ml-[44px] after:text-white after:opacity-55"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <section className="pt-[52px]" aria-label="Key highlights">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-[3px] border-[var(--border)] shadow-[6px_6px_0_var(--shadow)] bg-[var(--surface)] rounded-none">
            {HIGHLIGHTS.map((item, index) => (
              <div
                key={item.kicker}
                className={`px-5 py-[22px] border-[var(--border)] ${
                  index < 3 ? 'border-b-[3px] lg:border-b-0' : ''
                } ${index % 2 === 0 ? 'sm:border-r-[3px]' : 'sm:border-r-0 lg:border-r-[3px]'} ${
                  index === 3 ? 'lg:border-r-0' : ''
                } ${index < 2 ? 'sm:border-b-[3px] lg:border-b-0' : 'sm:border-b-0'}`}
              >
                <span
                  className={`inline-block font-mono text-[0.72rem] font-bold uppercase tracking-[0.06em] px-2 py-[3px] border-2 border-[var(--border)] mb-3 rounded-none ${item.kickerStyle}`}
                >
                  {item.kicker}
                </span>
                <strong className="block font-display text-[1.55rem] leading-[1.1] tracking-[-0.02em] mb-1.5 text-[var(--ink)]">
                  {item.title}
                </strong>
                <p className="text-[0.88rem] text-[var(--muted)] leading-[1.4]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
