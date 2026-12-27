import { BLOG_DATA } from '../data/pages';

export function BlogPage() {
  return (
    <main id="main">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow">{BLOG_DATA.eyebrow}</span>
          <h1>{BLOG_DATA.title}</h1>
          <p className="section-subtitle" style={{ maxWidth: 680 }}>
            {BLOG_DATA.subtitle}
          </p>
        </div>
      </section>

      <section className="subpage-body">
        <div className="container">
          <div className="card" style={{ maxWidth: 620 }}>
            <h2 style={{ fontSize: 22, marginBottom: 8 }}>
              {BLOG_DATA.emptyTitle}
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>{BLOG_DATA.emptyBody}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
