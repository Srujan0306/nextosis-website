import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, FileText, Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_DATA } from '../../data/contact';
import { SectionWrapper } from '../common/SectionWrapper';

interface ContactSectionProps {
  brochureRequestedAt: number;
}

function ChannelIcon({ id }: { id: string }) {
  switch (id) {
    case 'whatsapp':
      return <MessageCircle size={20} />;
    case 'phone':
      return <Phone size={20} />;
    case 'email':
      return <Mail size={20} />;
    default:
      return <FileText size={20} />;
  }
}

export function ContactSection({ brochureRequestedAt }: ContactSectionProps) {
  const navigate = useNavigate();
  const [honey, setHoney] = useState('');
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interestedIn, setInterestedIn] = useState('Select a product');
  const [deployment, setDeployment] = useState('Select an option');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (brochureRequestedAt > 0) {
      setInterestedIn('Product brochure');
      setMessage((prev) =>
        prev.trim()
          ? prev
          : 'Please send me the Nextosis Technologies product brochure.',
      );
    }
  }, [brochureRequestedAt]);

  const validate = (): string | null => {
    if (!name.trim()) return 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Please enter a valid work email address.';
    }
    if (!message.trim()) return 'Please tell us how we can help.';
    if (!consent) {
      return 'Please confirm consent so we can process your request.';
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (honey.trim()) {
      return;
    }

    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(CONTACT_DATA.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          organization: organization.trim(),
          email: email.trim(),
          phone: phone.trim(),
          interested_in:
            interestedIn === 'Select a product' ? '' : interestedIn,
          deployment:
            deployment === 'Select an option' ? '' : deployment,
          message: message.trim(),
          consent: 'Given',
        }),
      });

      if (!response.ok) {
        let serverDetail = `Request failed (${response.status}).`;
        try {
          const errJson = await response.json();
          if (errJson?.message) serverDetail = String(errJson.message);
        } catch {
          // ignore JSON parse failure on non-JSON error responses
        }
        setErrorMsg(
          response.status === 429
            ? 'Several requests were sent from your network just now. Please wait 10 minutes and try again.'
            : `${serverDetail} Please try again or reach us directly at info@nextosis.com or +91 97438 76871.`,
        );
        return;
      }

      navigate('/thank-you');
    } catch {
      setErrorMsg(
        'Unable to reach the enquiry server right now. Please email info@nextosis.com or message us on WhatsApp at +91 97438 76871.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SectionWrapper
      id="contact"
      variant="soft"
      className="s10-contact-section"
      sceneHook={{ sceneId: 'contact-desk', cameraAnchor: 'reception' }}
    >
      <div className="contact-grid s10-contact-grid">
        <div>
          <span className="s10-eyebrow-blue">{CONTACT_DATA.eyebrow}</span>
          <h2 className="section-title">{CONTACT_DATA.title}</h2>
          <p className="section-subtitle">{CONTACT_DATA.subtitle}</p>

          <div className="contact-channels s10-channels">
            {CONTACT_DATA.channels.map((ch) => (
              <a
                key={ch.id}
                href={ch.href}
                target={ch.isExternal ? '_blank' : undefined}
                rel={ch.isExternal ? 'noopener noreferrer' : undefined}
                className={`contact-channel s10-channel s10-ch--${ch.id}`}
                onClick={(e) => {
                  if (ch.isBrochureTrigger) {
                    e.preventDefault();
                    setInterestedIn('Product brochure');
                    setMessage((prev) =>
                      prev.trim()
                        ? prev
                        : 'Please send me the Nextosis Technologies product brochure.',
                    );
                    document.getElementById('cf-message')?.focus();
                  }
                }}
              >
                <div
                  className={`s10-ch-icon ${
                    ch.id === 'whatsapp'
                      ? 'is-green'
                      : ch.id === 'phone'
                        ? 'is-teal'
                        : 'is-blue'
                  }`}
                >
                  <ChannelIcon id={ch.id} />
                </div>
                <div>
                  <div className="contact-channel-title">{ch.label}</div>
                  <div className="contact-channel-sub">{ch.sublabel}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="contact-form-card s10-form-card">
          <div className="contact-form-head">
            <h3>{CONTACT_DATA.form.heading}</h3>
            <p>{CONTACT_DATA.form.subtitle}</p>
          </div>

          <form
            id="contactForm"
            className="form-grid"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-honey" aria-hidden="true">
              <label htmlFor="cf-honey">Leave this empty</label>
              <input
                id="cf-honey"
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="cf-name">Full name *</label>
              <input
                id="cf-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="cf-org">Organization</label>
              <input
                id="cf-org"
                name="organization"
                type="text"
                autoComplete="organization"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="cf-email">Work email *</label>
              <input
                id="cf-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="cf-phone">Phone</label>
              <input
                id="cf-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="cf-interest">Interested in</label>
              <select
                id="cf-interest"
                name="interested_in"
                autoComplete="off"
                value={interestedIn}
                onChange={(e) => setInterestedIn(e.target.value)}
              >
                {CONTACT_DATA.form.interestOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="cf-deploy">Deployment</label>
              <select
                id="cf-deploy"
                name="deployment"
                autoComplete="off"
                value={deployment}
                onChange={(e) => setDeployment(e.target.value)}
              >
                {CONTACT_DATA.form.deploymentOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="cf-message">How can we help? *</label>
              <textarea
                id="cf-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <label className="consent-row">
              <input
                type="checkbox"
                name="consent"
                value="Given"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
              />
              <span>
                I consent to Nextosis Technologies processing the details above
                to respond to this request, as described in the{' '}
                <Link to="/privacy-policy">Privacy Policy</Link>. I can withdraw
                consent at any time. *
              </span>
            </label>

            {errorMsg && (
              <div className="form-error" role="alert">
                {errorMsg}
              </div>
            )}

            <div className="form-field form-field--full">
              <button
                type="submit"
                className="btn s10-submit-btn form-submit"
                disabled={!consent || submitting}
                aria-describedby={!consent ? 'cf-consent-hint' : undefined}
              >
                <span>
                  {submitting
                    ? CONTACT_DATA.form.submittingLabel
                    : CONTACT_DATA.form.submitLabel}
                </span>
                {!submitting && <ArrowRight size={16} aria-hidden="true" />}
              </button>
              {!consent && (
                <span id="cf-consent-hint" className="form-hint">
                  {CONTACT_DATA.form.disabledHint}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}
