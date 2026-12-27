import { LEGAL_PAGES } from '../data/pages';

interface LegalPageProps {
  docKey: 'privacy' | 'terms' | 'dpa';
}

export function LegalPage({ docKey }: LegalPageProps) {
  const doc = LEGAL_PAGES[docKey];

  return (
    <main id="main">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow">{doc.eyebrow}</span>
          <h1>{doc.title}</h1>
          <p className="section-subtitle" style={{ maxWidth: 760, marginBottom: 10 }}>
            {doc.subtitle}
          </p>
          <p style={{ fontSize: 13.5, color: 'var(--text-faint)' }}>
            {doc.lastUpdated}
          </p>
        </div>
      </section>

      <section className="subpage-body">
        <div className="container">
          <div className="card legal-card">
            {doc.sections.map((sec) => (
              <div key={sec.heading} className="legal-section">
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((p) => (
                  <p key={p.slice(0, 48)} style={{ marginBottom: 10 }}>
                    {p}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="legal-bullets">
                    {sec.bullets.map((b) => (
                      <li key={b.slice(0, 48)}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {doc.annexA && (
              <div className="legal-section">
                <h2>Annex A – Description of Processing</h2>
                <div className="legal-table-wrap">
                  <table className="legal-table">
                    <thead>
                      <tr>
                        <th>Item</th>
                        <th>Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {doc.annexA.map((row) => (
                        <tr key={row.item}>
                          <td>{row.item}</td>
                          <td>{row.details}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {doc.subprocessors && (
              <div className="legal-section">
                <h2>Annex B – Sub-processors</h2>
                <div className="legal-table-wrap">
                  <table className="legal-table">
                    <thead>
                      <tr>
                        <th>Sub-processor</th>
                        <th>Service</th>
                        <th>Processing location</th>
                      </tr>
                    </thead>
                    <tbody>
                      {doc.subprocessors.map((row) => (
                        <tr key={row.name}>
                          <td>{row.name}</td>
                          <td>{row.service}</td>
                          <td>{row.location}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 12 }}>
                  Nextosis runs the Platform itself and stores Customer Personal
                  Data on its own infrastructure in India; this table does not
                  include an infrastructure or cloud-hosting Sub-processor
                  because none is used for that storage.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
