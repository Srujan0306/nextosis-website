export const CAREERS_DATA = {
  eyebrow: 'Careers',
  title: 'Build Your Career at Nextosis Technologies',
  subtitle:
    'We are a small, technology-driven team working on enterprise software, healthcare automation, and integrated security systems, built on our own platform, Nextosis Platform. If you want to work on real-world problems for hospitals, businesses, and government organizations, we would like to hear from you.',
  disciplinesEyebrow: 'What We Look For',
  disciplinesTitle: 'Skills & Disciplines',
  disciplinesSubtitle:
    'We regularly work across the following areas and welcome applications from candidates with relevant experience.',
  disciplines: [
    {
      title: 'Software Engineering',
      description:
        '.NET, ASP.NET Core, React with TypeScript, React Native, and SQL Server, building the modules of Nextosis Platform.',
    },
    {
      title: 'AI & Computer Vision',
      description:
        'Computer vision and machine learning: object detection, OCR, number-plate recognition and video analytics.',
    },
    {
      title: 'Security Systems Integration',
      description:
        'CCTV, biometric, and access-control integration for enterprise and government deployments.',
    },
    {
      title: 'Implementation & Support',
      description:
        'On-site deployment, client onboarding, and ongoing technical support for delivered systems.',
    },
  ],
  statusTitle: 'No Open Positions Right Now',
  statusBody:
    'We don’t have formal job listings posted at the moment, but we welcome speculative applications from candidates with relevant experience. Send us your resume and a short note about the kind of role you’re looking for, and we’ll reach out if there’s a fit.',
  resumeCta: {
    label: 'Send Your Resume',
    href: 'mailto:info@nextosis.com?subject=Career%20Inquiry',
  },
};

export const BLOG_DATA = {
  eyebrow: 'Blog',
  title: 'Insights from the Nextosis team',
  subtitle:
    'Notes on hospital workflows, local-language clinical software, edge video analytics and practical AI.',
  emptyTitle: 'Articles are on the way.',
  emptyBody: 'Check back soon.',
};

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDoc {
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
  subprocessors?: { name: string; service: string; location: string }[];
  annexA?: { item: string; details: string }[];
}

export const LEGAL_PAGES: Record<'privacy' | 'terms' | 'dpa', LegalDoc> = {
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    subtitle:
      'How Nextosis Technologies processes personal data on this website and in Nextosis Platform, in line with India’s Digital Personal Data Protection Act, 2023 and the IT Act, 2000.',
    lastUpdated: 'Last updated: November 7, 2026',
    sections: [
      {
        heading: 'Introduction',
        paragraphs: [
          'This Privacy Policy explains how Nextosis Technologies (“Nextosis,” “we,” “us,” or “our”) processes personal data when you visit this website (nextosis.com, the “Site”), contact us, or use Nextosis Platform and its mobile apps (the “Platform”).',
          'It is our notice under the Digital Personal Data Protection Act, 2023 (the “DPDP Act”) and the Digital Personal Data Protection Rules, 2025 (the “DPDP Rules”), and our privacy policy under Section 43A of the Information Technology Act, 2000 and Rule 4 of the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 (the “SPDI Rules”). The DPDP Act and DPDP Rules come into force in phases; until each provision applies, the SPDI Rules continue to govern the matters it covers.',
        ],
      },
      {
        heading: '1. Whose Data This Policy Covers, and Our Role',
        paragraphs: [],
        bullets: [
          'Visitors and people who contact us (Section 2): Nextosis is the Data Fiduciary.',
          'Our customers and their users: the people who sign in to the Platform and the contacts who manage an organization’s subscription (Section 3). Nextosis is the Data Fiduciary for their account, billing and support data.',
          'People whose data our customers keep in the Platform: for example a clinic’s patients, an office’s visitors, or an organization’s staff (Section 4). For this data our customer is the Data Fiduciary, and Nextosis is a Data Processor acting only on the customer’s instructions under a written agreement.',
        ],
      },
      {
        heading: '2. Visitors and Enquiries',
        paragraphs: [
          'We collect only what is needed for the purposes below:',
          'The Site does not use analytics tools, advertising trackers or cookies of its own.',
        ],
        bullets: [
          'Demo and enquiry requests (contact form): your name, work email, and optionally your organization, phone number, the products you are interested in, your deployment preference, and your message. Purpose: to respond to your enquiry, arrange a demonstration, send the product brochure you request, and discuss our products with you. Your request is recorded in our own customer records, with our notes of calls, meetings and follow-ups, so our team can respond.',
          'Email, phone and WhatsApp: the details you choose to share, such as your name, number or email address and the content of your messages. Purpose: to respond to you. Enquiries are recorded in our customer records in the same way.',
          'Technical data: when you visit the Site, our hosting and network providers automatically process your IP address and basic browser information to deliver the pages and protect the Site. Purpose: to operate and secure the Site.',
        ],
      },
      {
        heading: '3. Platform Accounts, Subscriptions and Payments',
        paragraphs: [
          'The Platform uses a cookie and your browser’s storage only to keep you signed in and to remember settings such as light or dark mode. It does not use analytics or advertising trackers, and we do not use personal data for automated decision-making or profiling.',
        ],
        bullets: [
          'Account data: name, work email, phone number, organization, role, a password (stored only as a one-way hash, never visible to anyone at Nextosis), two-factor authentication settings, and a sign-in history (time, IP address and device). Purpose: to give you secure access to the Platform, keep your organization’s account safe, and investigate misuse.',
          'Subscription and billing data: the organization’s name, address and billing contact, the plan, licence and invoices, and for online payments the payment gateway’s order and payment references, amount and status. Purpose: to provide the plan you subscribe to, bill for it and keep the records the law requires.',
          'Payments: online payments are made on the secure checkout of our payment gateway, Razorpay. Your card, UPI, net banking or wallet details are entered there and processed by Razorpay and your bank; Nextosis does not receive or store them. Razorpay’s own privacy policy applies to that processing.',
          'Support and service messages: the requests you send us and our replies, and messages about your account (for example sign-in codes, renewal reminders and receipts) by email, SMS or WhatsApp. We send promotional messages only with your consent, and you can opt out at any time.',
        ],
      },
      {
        heading: '4. Data We Process for Our Customers',
        paragraphs: [
          'Organizations use the Platform to manage their own operations, and may keep in it personal data such as patients’ and visitors’ details, medical records, appointments, bills, staff and attendance records, photographs and security footage. For this data:',
        ],
        bullets: [
          'the organization decides what is collected and why, and is responsible for giving notice and obtaining any consent required (including a parent’s or lawful guardian’s consent for anyone under 18);',
          'Nextosis processes it only to provide the Platform to that organization, on its instructions and under our agreement with it, and keeps it confidential;',
          'we do not sell it, use it for advertising, or use it for our own purposes, and we do not create or sell anonymised datasets from it;',
          'the Platform gives each organization the tools to publish its privacy notice and to act on people’s requests to access, correct, export or erase their data; and',
          'if you want to exercise your rights over this data, please contact the organization concerned. If you contact us, we will pass your request to it.',
        ],
      },
      {
        heading: '5. Sensitive Personal Data',
        paragraphs: [
          'Under the SPDI Rules, passwords, financial information such as bank account or payment instrument details, physical, physiological and mental health conditions, medical records and history, and biometric information are “sensitive personal data or information”. We collect sensitive personal data for our own purposes only where Section 3 describes it (passwords, and payment references), with your express consent. Health records and any biometric data in the Platform belong to the customer organization under Section 4 and are protected as described in Section 11.',
        ],
      },
      {
        heading: '6. Legal Basis for Processing',
        paragraphs: [
          'We process personal data on the basis of your consent, given for a specified purpose, or for the specified purpose for which you voluntarily provided it, as permitted under Sections 6 and 7(a) of the DPDP Act, and where the law requires us to (for example, to keep tax and accounting records). Using the Site alone is not treated as consent. Providing your data is voluntary, but we cannot respond to an enquiry or provide the Platform without the details needed for it.',
        ],
      },
      {
        heading: '7. Withdrawing Consent',
        paragraphs: [
          'You can withdraw your consent at any time, as easily as you gave it, by emailing info@nextosis.com with the subject “Withdraw consent”. We will then stop processing your personal data for that purpose and erase it, unless the law requires us to keep it. Withdrawal does not affect processing carried out before you withdrew, and it may mean we can no longer provide the Platform to you.',
        ],
      },
      {
        heading: '8. Service Providers (Sub-processors)',
        paragraphs: [
          'We run the Platform and keep our customer records on our own servers in India. We also use the following service providers, who process personal data on our behalf only to provide their service, under obligations of confidentiality and security:',
          'We do not sell or rent personal data, and we do not share it with anyone else except where required by law, or with a successor if our business is reorganized or sold, who will be bound by this policy.',
        ],
        bullets: [
          'Razorpay (payment gateway): processes online payments for subscriptions.',
          'Brevo (email delivery): delivers the emails the Platform sends, such as sign-in codes, alerts, receipts and visitor passes.',
          'WhatsApp (Meta) and our SMS gateway and telecom operators: deliver WhatsApp and SMS messages, and conversations if you message us on WhatsApp.',
          'Microsoft Azure Speech: turns queue-display announcements (such as a token number and counter) into speech when a screen’s browser cannot.',
          'Cloudflare (network delivery and security) and GitHub (Site hosting): process IP addresses and request information.',
          'Our email provider: stores the enquiries and emails we receive.',
        ],
      },
      {
        heading: '9. Transfers Outside India',
        paragraphs: [
          'Some of these providers process data on servers outside India. Any such transfer is made only as permitted under Section 16 of the DPDP Act, and not to any country or territory restricted by the Government of India.',
        ],
      },
      {
        heading: '10. How Long We Keep Personal Data',
        paragraphs: [
          'If you withdraw consent or ask us to erase your data, we will do so sooner, subject to legal requirements.',
        ],
        bullets: [
          'Enquiries and correspondence: only as long as needed to respond and continue a discussion you started, and no more than three years after our last contact with you.',
          'Platform accounts: while the account is in use; after an account is closed we erase its account data, except sign-in and security records kept to investigate misuse and records the law requires us to keep.',
          'Billing and payment records: for the period required by tax and accounting laws (generally up to eight years).',
          'Data we process for customers: as the customer instructs; when our agreement ends, we return or delete it as the customer instructs, unless the law requires us to keep it.',
        ],
      },
      {
        heading: '11. How We Protect Personal Data',
        paragraphs: [
          'We follow documented information security practices with managerial, technical, operational and physical controls suited to the data we handle, as required by Rule 8 of the SPDI Rules and the DPDP Rules. They include encrypted connections (HTTPS), passwords stored only as one-way hashes, encryption of stored secrets such as access keys, two-factor authentication, role-based access so each person sees only what their work needs, audit logs of who changed what, and access to our systems limited to staff who need it and are bound to confidentiality. No method of transmission or storage is completely secure.',
          'If a personal data breach occurs, we will inform the affected individuals and the Data Protection Board of India in the manner and within the time required by the DPDP Rules, report cyber security incidents to CERT-In within the time it prescribes, and, where the breach concerns a customer’s data, inform that customer without delay so that it can meet its own obligations.',
        ],
      },
      {
        heading: '12. Your Rights',
        paragraphs: [
          'For personal data we hold as Data Fiduciary, you have the right to:',
          'To exercise any right, email info@nextosis.com with the subject “Data protection request”. We may ask you to confirm your identity before acting on the request, and we will respond within the period prescribed by law. For data an organization keeps in the Platform, please contact that organization (Section 4).',
        ],
        bullets: [
          'Access: obtain a summary of the personal data we hold about you and the processing we carry out, and the identities of those we have shared it with;',
          'Correction and erasure: have inaccurate or incomplete data corrected, completed or updated, and have data erased when it is no longer needed for the purpose or you withdraw consent;',
          'Grievance redressal: raise a grievance with us about how we handle your personal data; and',
          'Nomination: nominate another person to exercise these rights on your behalf in the event of your death or incapacity.',
        ],
      },
      {
        heading: '13. Grievance Officer',
        paragraphs: [
          'If you have a concern or complaint about how we process personal data, please contact our Grievance Officer:',
          'Kamakshi G, Grievance Officer, Nextosis Technologies',
          'Email: info@nextosis.com (subject “Privacy grievance”) | Phone: +91 97438 76871',
          '#150, Burudukunte, Suguru Post, Hiriyuru Taluk, Chitradurga, Karnataka, India – 577546',
          'We will acknowledge your grievance promptly and resolve it within one month of receiving it, or sooner where the law requires. If you are not satisfied with our response, you may file a complaint with the Data Protection Board of India after first using our grievance redressal process, as provided under the DPDP Act.',
        ],
      },
      {
        heading: '14. Your Duties',
        paragraphs: [
          'When you share personal data with us, please make sure it is accurate, do not impersonate anyone, and do not share another person’s personal data without their authority, in line with Section 15 of the DPDP Act.',
        ],
      },
      {
        heading: '15. Children',
        paragraphs: [
          'The Site and our services are intended for business and organizational customers and are not directed at children (anyone under 18). We do not knowingly collect children’s personal data for our own purposes; if you believe a child has sent us personal data, contact us and we will erase it. Where an organization keeps a child’s data in the Platform (for example, a young patient), the organization obtains the consent of the child’s parent or lawful guardian as Section 4 describes.',
        ],
      },
      {
        heading: '16. Changes to This Policy',
        paragraphs: [
          'We may update this Privacy Policy from time to time, for example to reflect changes in the law or in how we work. The “Last updated” date at the top shows the latest version. If we make a significant change, we will tell our customers by email or a notice in the Platform before it takes effect, and where the law requires, we will ask for your consent again.',
        ],
      },
      {
        heading: '17. Contact Us',
        paragraphs: [
          'For any question about this policy, contact Nextosis Technologies at info@nextosis.com or +91 97438 76871.',
        ],
      },
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms of Service',
    subtitle: 'The terms governing your use of this website.',
    lastUpdated: 'Last updated: October 17, 2026',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        paragraphs: [
          'By accessing or using this website (nextosis.com, the “Site”), operated by Nextosis Technologies (“Nextosis,” “we,” “us,” or “our”), you agree to be bound by these Terms of Service. If you do not agree, please do not use the Site.',
        ],
      },
      {
        heading: '2. Use of the Site',
        paragraphs: [
          'This Site is provided for informational purposes to describe Nextosis’s services and to allow prospective clients and candidates to contact us. You agree to use the Site only for lawful purposes and not to attempt to disrupt, reverse engineer, or gain unauthorized access to it or its underlying systems.',
        ],
      },
      {
        heading: '3. Intellectual Property',
        paragraphs: [
          'All text, graphics, logos, and other content on this Site are the property of Nextosis Technologies unless otherwise noted, and are protected by applicable intellectual property laws. You may view and share content from this Site for personal, non-commercial reference, but may not reproduce, redistribute, or create derivative works from it without our prior written consent.',
        ],
      },
      {
        heading: '4. Description of Services',
        paragraphs: [
          'Descriptions of services on this Site are provided for general informational purposes only and do not constitute a binding offer, quotation, or guarantee of scope, pricing, or delivery timeline. Any actual engagement with Nextosis Technologies for software development, integration, or support services will be governed by a separate written agreement or statement of work.',
        ],
      },
      {
        heading: '5. No Warranty',
        paragraphs: [
          'This Site and its content are provided “as is” and “as available” without warranties of any kind, whether express or implied, including but not limited to warranties of accuracy, completeness, or fitness for a particular purpose.',
        ],
      },
      {
        heading: '6. Limitation of Liability',
        paragraphs: [
          'To the fullest extent permitted by law, Nextosis Technologies shall not be liable for any indirect, incidental, or consequential damages arising from your use of, or inability to use, this Site.',
        ],
      },
      {
        heading: '7. Third-Party Links and Services',
        paragraphs: [
          'This Site may reference or link to third-party services (such as Google Fonts, used to load typefaces). We are not responsible for the content, policies, or practices of any third-party services.',
        ],
      },
      {
        heading: '8. Changes to These Terms',
        paragraphs: [
          'We may revise these Terms of Service from time to time. The “Last updated” date at the top of this page reflects the most recent revision. Continued use of the Site after changes are posted constitutes acceptance of the revised terms.',
        ],
      },
      {
        heading: '9. Governing Law',
        paragraphs: [
          'These Terms are governed by the laws of India, and any disputes arising from your use of this Site will be subject to the exclusive jurisdiction of the courts located in Karnataka, India.',
        ],
      },
      {
        heading: '10. Contact Us',
        paragraphs: [
          'Questions about these Terms of Service can be directed to info@nextosis.com or +91 9743876871.',
        ],
      },
    ],
  },
  dpa: {
    eyebrow: 'Legal',
    title: 'Data Processing Agreement',
    subtitle:
      'A template agreement between Nextosis Technologies (Data Processor) and a customer organization (Data Fiduciary), governing personal data processed in Nextosis Platform under India’s Digital Personal Data Protection Act, 2023.',
    lastUpdated: 'Last updated: October 27, 2026',
    sections: [
      {
        heading: 'Template Notice',
        paragraphs: [
          'This is a template. It is designed to be filled in, signed by both parties and kept on file, or printed for a wet-ink signature — it is not itself a notice we publish about our own processing (that is our Privacy Policy). The blanks below are completed with the customer organization’s own details before signing.',
          'This Data Processing Agreement (“DPA”) is entered into as of ________ (the “Effective Date”) between: Nextosis Technologies, with its registered office at #150, Burudukunte, Suguru Post, Hiriyuru Taluk, Chitradurga, Karnataka, India – 577546 (“Nextosis” or the “Processor”); and ________, with its registered office at ________ (“Customer” or the “Fiduciary”), each a “Party” and together the “Parties.”',
          'Customer has subscribed to Nextosis Platform under an order form, subscription agreement or similar agreement with Nextosis dated ________ (the “Principal Agreement”). In the course of providing Nextosis Platform, Nextosis processes personal data on Customer’s behalf and on its instructions. This DPA sets out the terms that apply to that processing, as required by the Digital Personal Data Protection Act, 2023 (the “DPDP Act”) and the Digital Personal Data Protection Rules, 2025 (the “DPDP Rules”). This DPA supplements, and forms part of, the Principal Agreement. If the two conflict on a data protection matter, this DPA governs. Terms not defined here have the meaning given in the Principal Agreement.',
        ],
      },
      {
        heading: '1. Definitions',
        paragraphs: [],
        bullets: [
          'Consent Manager, Data Fiduciary, Data Principal, Data Processor, Personal Data, Personal Data Breach and Processing have the meanings given in the DPDP Act.',
          'Board means the Data Protection Board of India.',
          'Platform means Nextosis Platform and its mobile apps, as subscribed to under the Principal Agreement, including the specific Nextosis product modules (for example Clinic, Hospital, Queue, Secure, Visitor, Workforce, or Asset & Inventory) Customer has activated.',
          'Customer Personal Data means personal data that Customer or its users submit to, or generate in, the Platform about Customer’s own data principals (for example its patients, visitors, staff or contractors), for which Customer is the Data Fiduciary. It does not include data for which Nextosis is itself the Data Fiduciary (such as Customer’s own account, billing and support data), which our Privacy Policy covers.',
          'Sub-processor means a third party Nextosis engages to process Customer Personal Data in providing the Platform, as listed in Annex B.',
        ],
      },
      {
        heading: '2. Roles of the Parties',
        paragraphs: [
          'For Customer Personal Data, Customer is the Data Fiduciary and Nextosis is the Data Processor, processing it only to provide the Platform and only on Customer’s documented instructions, as set out in this DPA, the Principal Agreement, and Customer’s configuration and use of the Platform. Nextosis does not decide the purpose or means of processing Customer Personal Data.',
        ],
      },
      {
        heading: '3. Scope and Purpose of Processing',
        paragraphs: [
          'Nextosis processes Customer Personal Data only to: (a) make the Platform’s features available to Customer and its users; (b) provide support and maintenance; (c) keep the Platform secure and investigate misuse; and (d) comply with law. Annex A describes the categories of data principals, personal data and processing activities this covers for the Platform modules Customer has activated. Processing continues for the term of the Principal Agreement, as Section 10 (Term) describes.',
        ],
      },
      {
        heading: '4. Customer’s Instructions',
        paragraphs: [
          'Customer’s instructions are given through the Principal Agreement, this DPA, Customer’s configuration of the Platform (for example the fields, forms, visit types, or consent and acknowledgement requirements it sets up), and Customer’s written requests to Nextosis support. Nextosis will tell Customer promptly if, in its opinion, an instruction breaches the DPDP Act or another law, and may suspend that instruction until the Parties resolve the issue. Customer is responsible for: giving data principals the notice the DPDP Act requires; obtaining any consent needed (including a parent’s or lawful guardian’s consent for a data principal under 18); and having a lawful basis for every category of personal data it asks Nextosis to process.',
        ],
      },
      {
        heading: '5. Confidentiality',
        paragraphs: [
          'Nextosis limits access to Customer Personal Data to the staff and contractors who need it to provide the Platform, and binds them to confidentiality obligations at least as strict as this DPA. Nextosis will not disclose Customer Personal Data to any other person except a Sub-processor under Section 7, or as this DPA, the Principal Agreement or law requires.',
          'Customer instructs and authorises Nextosis’s Super Administrators to open Customer’s account on the Platform without asking first, to provide and support the Platform. Each time, Nextosis will record the reason, tell Customer at once, and keep a record of what was accessed that Customer can see. Customer may end the session at any time. Each session lasts at most two hours and may include all Customer Personal Data on the Platform, including patient records and patient billing. Nextosis will access only what the recorded reason requires.',
        ],
      },
      {
        heading: '6. Security Measures',
        paragraphs: [
          'Nextosis maintains reasonable security safeguards appropriate to the Customer Personal Data it processes, consistent with Rule 6 of the DPDP Rules, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and its own documented information security practices, including:',
          'No method of transmission or storage is completely secure, and Nextosis does not guarantee that these measures will prevent every possible breach.',
        ],
        bullets: [
          'encrypted connections (HTTPS) for data in transit;',
          'passwords stored only as one-way hashes, and encryption of stored secrets such as access keys;',
          'role-based access, so each user sees only the data their role needs, and two-factor authentication for Platform sign-in;',
          'audit logs of who changed what within the Platform;',
          'access to Nextosis’s own systems limited to staff who need it; and',
          'reasonable monitoring to detect, and procedures to respond to, a Personal Data Breach.',
        ],
      },
      {
        heading: '7. Sub-processors',
        paragraphs: [
          'Customer authorizes Nextosis to engage the Sub-processors listed in Annex B to process Customer Personal Data, under a written contract imposing data protection obligations consistent with this DPA. Nextosis remains responsible to Customer for a Sub-processor’s acts and omissions as it is for its own.',
          'If Nextosis adds or replaces a Sub-processor that will process Customer Personal Data, it will update Annex B and tell Customer by email or a notice in the Platform at least 14 days before the change takes effect, except where a shorter period is needed to address a security issue. If Customer reasonably objects on data protection grounds within that period, the Parties will discuss a resolution in good faith; if none is reached, Customer may terminate the affected part of the Platform’s service as its sole remedy.',
        ],
      },
      {
        heading: '8. Assisting with Data Principal Rights',
        paragraphs: [
          'The Platform gives Customer the tools to act directly on its data principals’ requests to access, correct, update or erase their Customer Personal Data. Where Customer cannot do this itself through the Platform, Nextosis will provide reasonable assistance, at Customer’s cost if the request needs non-standard engineering work. If a data principal contacts Nextosis directly about Customer Personal Data, Nextosis will, without responding on the merits, forward the request to Customer promptly and tell the data principal to contact Customer.',
        ],
      },
      {
        heading: '9. Personal Data Breach Notification',
        paragraphs: [
          'If Nextosis becomes aware of a Personal Data Breach affecting Customer Personal Data, it will notify Customer without undue delay, and in any case within 72 hours of becoming aware, describing (to the extent then known): the nature of the breach, the categories and approximate number of data principals and records affected, the likely consequences, and the measures taken or proposed to address it and mitigate its effects. Nextosis will cooperate reasonably with Customer’s own investigation and with any notification Customer must make to the Board or to data principals under the DPDP Rules, and will not notify data principals or the Board itself on Customer’s behalf unless Customer asks it to or the law requires it directly of Nextosis.',
        ],
      },
      {
        heading: '10. Term, Return and Deletion of Data',
        paragraphs: [
          'This DPA remains in effect for as long as Nextosis processes Customer Personal Data under the Principal Agreement. On termination or expiry of the Principal Agreement, Nextosis will, at Customer’s written choice made within 30 days: (a) make Customer Personal Data available to Customer for export in a standard format the Platform supports; and/or (b) delete it, together with any copies, within 90 days of that choice or of the 30-day period ending, whichever is earlier — except data Nextosis must keep to comply with law, which it will keep only for that purpose and under this DPA’s confidentiality and security terms until erased.',
        ],
      },
      {
        heading: '11. Cross-Border Transfers',
        paragraphs: [
          'Nextosis stores and processes Customer Personal Data on its own infrastructure in India. Where a Sub-processor listed in Annex B processes it outside India, that transfer is made only as permitted under Section 16 of the DPDP Act, and not to any country or territory the Government of India restricts.',
        ],
      },
      {
        heading: '12. Audit and Information Rights',
        paragraphs: [
          'On reasonable written notice, no more than once in a 12-month period (or more often if a Personal Data Breach has occurred), Nextosis will provide Customer with the information reasonably needed to show compliance with this DPA, including a summary of its security measures, and will allow Customer or an independent auditor it appoints to audit that compliance during business hours, subject to reasonable confidentiality protections and without access to another customer’s data. Customer bears its own costs of an audit, and Nextosis’s reasonable costs of supporting more than one audit in a 12-month period.',
        ],
      },
      {
        heading: '13. Liability',
        paragraphs: [
          'Each Party is liable for its own breach of the DPDP Act and this DPA. Nextosis will indemnify Customer against loss Customer actually incurs that a court or the Board finally determines arose from Nextosis processing Customer Personal Data outside Customer’s instructions or in breach of this DPA. This Section does not expand either Party’s total liability beyond the limits of liability set out in the Principal Agreement, which continue to apply to claims under this DPA.',
        ],
      },
      {
        heading: '14. Notices',
        paragraphs: [
          'A notice to Nextosis under this DPA is sent to info@nextosis.com, marked for the attention of the Grievance Officer. A notice to Customer is sent to the contact named in the signature block below, or another address Customer gives Nextosis in writing.',
        ],
      },
      {
        heading: '15. Governing Law',
        paragraphs: [
          'This DPA is governed by the laws of India, and the Parties submit to the exclusive jurisdiction of the courts at Chitradurga, Karnataka, unless the Principal Agreement specifies a different forum, in which case that forum applies to this DPA as well.',
        ],
      },
      {
        heading: 'Contact Us',
        paragraphs: [
          'For any question about this DPA, contact Nextosis Technologies at info@nextosis.com or +91 97438 76871.',
        ],
      },
    ],
    annexA: [
      { item: 'Platform modules in scope', details: '(for example: Nextosis Clinic/Hospital, Queue, Secure, Visitor, Workforce, Asset & Inventory)' },
      { item: 'Categories of data principals', details: 'As applicable to the modules above: patients and attendants; visitors and contractors; staff and job applicants; queue token holders; vehicle drivers captured by ANPR/CCTV on Customer’s premises.' },
      { item: 'Categories of personal data', details: 'Name, contact details, photographs; for Clinic/Hospital: medical, appointment and billing records; for Secure/Visitor: visitor and vehicle details, badge and gate-pass data, CCTV and ANPR footage; for Workforce: attendance, shift and HR records; other data Customer configures the Platform to collect.' },
      { item: 'Sensitive personal data', details: 'Health records and biometric data, where the modules above process them.' },
      { item: 'Nature of processing', details: 'Collection, storage, display, retrieval, transmission (including by SMS, WhatsApp and email), and erasure, as the Platform’s features require.' },
      { item: 'Purpose of processing', details: 'To provide the Platform to Customer, as Section 3 of this DPA describes.' },
      { item: 'Duration', details: 'The term of the Principal Agreement, plus any period Section 10 of this DPA allows for return or deletion.' },
    ],
    subprocessors: [
      { name: 'Brevo', service: 'Delivers emails the Platform sends (for example sign-in codes, alerts, receipts and visitor passes)', location: 'European Union' },
      { name: 'WhatsApp (Meta) and Nextosis’s SMS gateway and telecom operators', service: 'Delivers WhatsApp and SMS messages the Platform sends, and conversations where Customer has enabled WhatsApp booking or messaging', location: 'India / global (WhatsApp)' },
      { name: 'Microsoft Azure Speech', service: 'Converts queue-display announcements (such as a token number and counter) to speech where a screen’s browser cannot do so itself', location: 'India (Azure region)' },
      { name: 'Cloudflare', service: 'Network delivery and security in front of the Platform’s web and API addresses', location: 'Global network, India point of presence' },
    ],
  },
};
