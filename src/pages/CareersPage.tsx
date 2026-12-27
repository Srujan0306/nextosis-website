import { CAREERS_DATA } from '../data/pages';

export function CareersPage() {
  return (
    <main id="main">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow">{CAREERS_DATA.eyebrow}</span>
          <h1>{CAREERS_DATA.title}</h1>
          <p className="section-subtitle" style={{ maxWidth: 740 }}>
            {CAREERS_DATA.subtitle}
          </p>
        </div>
      </section>

      <section className="subpage-body">
        <div className="container">
          <div className="section-header" style={{ marginBottom: 32 }}>
            <div className="section-header-main">
              <span className="eyebrow">{CAREERS_DATA.disciplinesEyebrow}</span>
              <h2 className="section-title">{CAREERS_DATA.disciplinesTitle}</h2>
              <p className="section-subtitle">
                {CAREERS_DATA.disciplinesSubtitle}
              </p>
            </div>
          </div>

          <div className="grid-2" style={{ marginBottom: 40 }}>
            {CAREERS_DATA.disciplines.map((item) => (
              <article key={item.title} className="card">
                <h3 style={{ fontSize: 19, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="card" style={{ maxWidth: 720 }}>
            <h2 style={{ fontSize: 22, marginBottom: 10 }}>
              {CAREERS_DATA.statusTitle}
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
              {CAREERS_DATA.statusBody}
            </p>
            <a href={CAREERS_DATA.resumeCta.href} className="btn btn-primary">
              {CAREERS_DATA.resumeCta.label}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
