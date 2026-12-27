import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

export function ThankYouPage() {
  return (
    <main id="main">
      <section className="subpage-hero">
        <div className="container">
          <div className="card" style={{ maxWidth: 640 }}>
            <div className="icon-box icon-box--green" style={{ marginBottom: 16 }}>
              <CheckCircle2 size={24} />
            </div>
            <h1 style={{ fontSize: 32, marginBottom: 12 }}>
              Thank you for contacting Nextosis
            </h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
              We have received your request. Our solutions team will reply
              shortly with a clear walkthrough tailored to your facility.
            </p>
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
