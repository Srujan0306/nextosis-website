import { useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import {
  CHATBOT_FITS,
  CHATBOT_MAIN_CHIPS,
  CHATBOT_PRODUCTS,
  CHATBOT_TOPICS,
  CONTACT_DATA,
} from '../../data/contact';

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
  link?: { href: string; label: string; external?: boolean };
}

type LeadKind = 'demo' | 'quote' | 'brochure' | 'question';
type LeadStep = 'name' | 'organization' | 'email' | 'phone' | 'question' | 'consent';

interface LeadState {
  kind: LeadKind;
  step: LeadStep;
  data: {
    name?: string;
    organization?: string;
    email?: string;
    phone?: string;
    question?: string;
  };
}

const WHATSAPP_URL =
  CONTACT_DATA.channels.find((c) => c.id === 'whatsapp')?.href ??
  'https://wa.me/919743876871';

function WhatsAppIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2m5.81 14.08c-.24.68-1.42 1.31-1.95 1.39-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.75 1.24 1.61 2 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

const INITIAL_MSG: ChatMessage = {
  id: 1,
  sender: 'bot',
  text: 'Hi! I’m the Nextosis assistant. Ask me about our products, deployment options, security or pricing — or I can help book a demo.',
};

export function FloatingWidgets() {
  const { pathname } = useLocation();
  const hideChat = pathname === '/careers' || pathname === '/careers.html';

  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState('');
  const [chips, setChips] = useState<string[]>(CHATBOT_MAIN_CHIPS);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MSG]);
  const [lead, setLead] = useState<LeadState | null>(null);
  const [topic, setTopic] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const pushBot = (text: string, link?: ChatMessage['link']) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), sender: 'bot', text, link },
    ]);
  };

  const pushUser = (text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), sender: 'user', text },
    ]);
  };

  const startLead = (kind: LeadKind) => {
    setLead({ kind, step: 'name', data: {} });
    pushBot(
      kind === 'brochure'
        ? 'Happy to send the product brochure. What is your full name?'
        : kind === 'quote'
          ? 'Happy to prepare a quote. What is your full name?'
          : kind === 'question'
            ? 'Happy to pass your question to our team. What is your full name?'
            : 'Let’s arrange a demo. What is your full name?',
    );
    setChips(['Cancel']);
  };

  const submitLead = async (activeLead: LeadState) => {
    const product =
      topic && CHATBOT_PRODUCTS[topic]
        ? CHATBOT_PRODUCTS[topic].form || CHATBOT_PRODUCTS[topic].name
        : 'Not sure yet';
    const whatMap: Record<LeadKind, string> = {
      demo: 'Please arrange a demo.',
      quote: 'Please send a quote.',
      brochure: 'Please send me the Nextosis Platform product brochure.',
      question: activeLead.data.question || 'I have a question.',
    };
    const body = {
      name: activeLead.data.name ?? '',
      organization: activeLead.data.organization ?? '',
      email: activeLead.data.email ?? '',
      phone: activeLead.data.phone ?? '',
      interested_in: activeLead.kind === 'brochure' ? 'Product brochure' : product,
      deployment: '',
      message: `${whatMap[activeLead.kind]} (Sent from the website chat.)`.slice(0, 3900),
      consent: 'Given',
    };

    setSending(true);
    setChips([]);
    pushBot('Sending…');

    try {
      const response = await fetch(CONTACT_DATA.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        setLead(null);
        pushBot(
          `Done! Thank you, ${(body.name || '').split(' ')[0]}. Our team will be in touch soon at ${body.email}. For anything urgent, WhatsApp us.`,
          { href: WHATSAPP_URL, label: 'Open WhatsApp', external: true },
        );
        setChips(['Products', 'Security & data']);
        return;
      }

      let reason = '';
      try {
        const data = await response.json();
        if (response.status === 429) {
          reason =
            'Several requests were sent from your network just now. Please wait 10 minutes and try again.';
        } else if (data?.message) {
          reason = String(data.message);
        }
      } catch {
        // ignore JSON parse failure
      }

      pushBot(
        `${reason ? `${reason} ` : 'Sorry, that didn’t go through. '}You can try again, email info@nextosis.com, or WhatsApp us.`,
        { href: WHATSAPP_URL, label: 'Open WhatsApp', external: true },
      );
      setChips(['I agree, send', 'Cancel']);
    } catch {
      pushBot(
        'Sorry, that didn’t go through. You can try again, email info@nextosis.com, or WhatsApp us.',
        { href: WHATSAPP_URL, label: 'Open WhatsApp', external: true },
      );
      setChips(['I agree, send', 'Cancel']);
    } finally {
      setSending(false);
    }
  };

  const handleLeadInput = (value: string) => {
    if (!lead) return;
    if (value.toLowerCase() === 'cancel') {
      setLead(null);
      pushBot('No problem. What else can I help you with?');
      setChips(CHATBOT_MAIN_CHIPS);
      return;
    }

    if (lead.step === 'name') {
      const next: LeadState = {
        ...lead,
        step: 'organization',
        data: { ...lead.data, name: value.slice(0, 200) },
      };
      setLead(next);
      pushBot(
        `Thanks, ${value.split(' ')[0]}. Which organization are you from?`,
      );
      setChips(['Skip', 'Cancel']);
      return;
    }

    if (lead.step === 'organization') {
      const next: LeadState = {
        ...lead,
        step: 'email',
        data: {
          ...lead.data,
          organization: value.toLowerCase() === 'skip' ? '' : value.slice(0, 200),
        },
      };
      setLead(next);
      pushBot("What's your work email? We'll send the details there.");
      setChips(['Cancel']);
      return;
    }

    if (lead.step === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        pushBot("That doesn't look like an email address. Could you check it?");
        setChips(['Cancel']);
        return;
      }
      const next: LeadState = {
        ...lead,
        step: 'phone',
        data: { ...lead.data, email: value.slice(0, 200) },
      };
      setLead(next);
      pushBot("And a mobile number, if you'd like a call or WhatsApp? (optional)");
      setChips(['Skip', 'Cancel']);
      return;
    }

    if (lead.step === 'phone') {
      let phoneVal = '';
      if (value.toLowerCase() !== 'skip') {
        const digits = value.replace(/\D/g, '');
        if (digits.length < 10 || digits.length > 13) {
          pushBot('Please enter a 10-digit mobile number, or press Skip.');
          setChips(['Skip', 'Cancel']);
          return;
        }
        phoneVal = value.slice(0, 30);
      }
      if (lead.kind === 'question') {
        setLead({
          ...lead,
          step: 'question',
          data: { ...lead.data, phone: phoneVal },
        });
        pushBot('What would you like to ask the team?');
        setChips(['Cancel']);
        return;
      }
      setLead({
        ...lead,
        step: 'consent',
        data: { ...lead.data, phone: phoneVal },
      });
      pushBot(
        'Can Nextosis Technologies use these details to contact you about your request? We keep them as described in our privacy policy.',
        { href: '/privacy-policy', label: 'Privacy policy' },
      );
      setChips(['I agree, send', 'No thanks']);
      return;
    }

    if (lead.step === 'question') {
      setLead({
        ...lead,
        step: 'consent',
        data: { ...lead.data, question: value.slice(0, 2000) },
      });
      pushBot(
        'Can Nextosis Technologies use these details to contact you about your request? We keep them as described in our privacy policy.',
        { href: '/privacy-policy', label: 'Privacy policy' },
      );
      setChips(['I agree, send', 'No thanks']);
      return;
    }

    if (lead.step === 'consent') {
      if (/^(i agree|agree|yes|ok|okay|sure)\b/i.test(value)) {
        void submitLead(lead);
      } else {
        setLead(null);
        pushBot(
          'I can only send your details with your agreement. You can also reach us directly.',
          { href: WHATSAPP_URL, label: 'Open WhatsApp', external: true },
        );
        setChips(CHATBOT_MAIN_CHIPS);
      }
    }
  };

  const handleAnswer = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    pushUser(trimmed);

    if (lead) {
      handleLeadInput(trimmed);
      return;
    }

    const lower = trimmed.toLowerCase();

    if (lower === 'whatsapp us') {
      pushBot('Chat directly with our solutions team on WhatsApp.', {
        href: WHATSAPP_URL,
        label: 'Open WhatsApp',
        external: true,
      });
      setChips(CHATBOT_MAIN_CHIPS);
      return;
    }

    if (lower === 'which product fits me?') {
      pushBot('What kind of organization are you?');
      setChips(CHATBOT_FITS.map((f) => f.label));
      return;
    }

    const fit = CHATBOT_FITS.find((f) => f.label.toLowerCase() === lower);
    if (fit) {
      if (fit.products.length === 0) {
        startLead('question');
      } else {
        const names = fit.products.map((k) => CHATBOT_PRODUCTS[k].name).join(', ');
        pushBot(`Organizations like yours typically start with: ${names}.`);
        setChips(['Book a demo', 'Pricing', 'Products']);
      }
      return;
    }

    if (lower === 'book a demo' || lower === 'demo') {
      startLead('demo');
      return;
    }
    if (lower === 'pricing' || lower === 'get a quote' || lower === 'quote') {
      pushBot(
        'Pricing depends on the modules you choose and whether you run on our cloud or your own servers. I can pass your details to our team for a tailored quote.',
      );
      setChips(['Get a quote', 'Book a demo', 'Cloud or own servers?']);
      return;
    }
    if (lower === 'brochure' || lower.includes('brochure')) {
      startLead('brochure');
      return;
    }
    if (lower === 'cloud or own servers?' || lower.includes('cloud')) {
      pushBot(
        'Nextosis runs both ways with the same features and support: from our cloud (monthly plan, backups and updates handled by us) or on your own servers inside your building.',
      );
      setChips(['Book a demo', 'Security & data', 'Products']);
      return;
    }
    if (lower === 'security & data') {
      pushBot(
        'Everything is sent over HTTPS, sensitive secrets are encrypted, role-based access keeps each desk in its lane, every change is audited, and backups run nightly — aligned with India’s DPDP Act, 2023.',
      );
      setChips(['Book a demo', 'Cloud or own servers?', 'Products']);
      return;
    }
    if (lower === 'products') {
      pushBot(
        'Nextosis includes Clinic, Hospital, Queue, Secure, Visitor, Workforce, Asset & Inventory, AI & Integration, and Mobile. Which one would you like to know about?',
      );
      setChips(['Clinic', 'Hospital', 'Queue', 'Secure', 'Workforce', 'Book a demo']);
      return;
    }

    const matchedTopic = CHATBOT_TOPICS.find((t) =>
      t.words.some((w) => lower.includes(w)),
    );

    if (matchedTopic?.product) {
      const info = CHATBOT_PRODUCTS[matchedTopic.product];
      setTopic(matchedTopic.product);
      pushBot(info.text, { href: `/#${info.link.slice(1)}`, label: `View ${info.name}` });
      setChips(['Book a demo', 'Pricing', 'Products']);
      return;
    }

    if (matchedTopic?.reply === 'demo') {
      startLead('demo');
      return;
    }
    if (matchedTopic?.reply === 'pricing') {
      startLead('quote');
      return;
    }
    if (matchedTopic?.reply === 'brochure') {
      startLead('brochure');
      return;
    }
    if (matchedTopic?.reply === 'contact') {
      pushBot('Reach us on WhatsApp or call +91 97438 76871, or email info@nextosis.com.', {
        href: WHATSAPP_URL,
        label: 'Open WhatsApp',
        external: true,
      });
      setChips(['Book a demo', 'Products']);
      return;
    }
    if (matchedTopic?.reply === 'hello') {
      pushBot('Hello! How can I help you explore Nextosis Platform today?');
      setChips(CHATBOT_MAIN_CHIPS);
      return;
    }

    pushBot(
      'I can answer questions about Nextosis Clinic, Hospital, Queue, Secure, Visitor, Workforce, Asset & Inventory, AI, Mobile, deployment, or security — or pass your question to our team.',
    );
    setChips(['Products', 'Which product fits me?', 'Book a demo']);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = input;
    setInput('');
    handleAnswer(text);
  };

  const handleReset = () => {
    setLead(null);
    setTopic(null);
    setMessages([INITIAL_MSG]);
    setChips(CHATBOT_MAIN_CHIPS);
  };

  return (
    <div className="floating-stack">
      {!hideChat && chatOpen && (
        <div
          className="chat-drawer"
          role="dialog"
          aria-label="Nextosis Assistant"
          onKeyDown={(e) => {
            if (e.key === 'Escape') setChatOpen(false);
          }}
        >
          <div className="chat-drawer-head">
            <h4>Nextosis Assistant</h4>
            <div style={{ display: 'flex', gap: 4 }}>
              <button
                type="button"
                className="chat-close-btn"
                aria-label="Restart chat"
                onClick={handleReset}
              >
                <RotateCcw size={15} />
              </button>
              <button
                type="button"
                className="chat-close-btn"
                aria-label="Close assistant"
                onClick={() => setChatOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="chat-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-msg ${msg.sender === 'user' ? 'chat-msg--user' : 'chat-msg--bot'}`}
              >
                <span>{msg.text}</span>
                {msg.link && (
                  <div className="chat-msg-link">
                    {msg.link.external ? (
                      <a
                        href={msg.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {msg.link.label}
                      </a>
                    ) : (
                      <Link to={msg.link.href}>{msg.link.label}</Link>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {chips.length > 0 && (
            <div className="chat-chips">
              {chips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className="chat-chip"
                  onClick={() => handleAnswer(chip)}
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          <form className="chat-input-row" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder={lead ? 'Type your reply...' : 'Ask about a product...'}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Ask Nextosis Assistant"
            />
            <button
              type="submit"
              className="btn btn-primary"
              style={{ padding: '8px 12px' }}
              aria-label="Send message"
              disabled={sending}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      {!hideChat && (
        <button
          type="button"
          className="fab-btn fab-chat"
          aria-expanded={chatOpen}
          aria-label="Ask us: chat with the Nextosis assistant"
          onClick={() => setChatOpen((prev) => !prev)}
        >
          <MessageSquare size={16} aria-hidden="true" />
          <span className="fab-chat-label">Ask us</span>
        </button>
      )}

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fab-whatsapp-circle"
        aria-label="Chat with Nextosis on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
