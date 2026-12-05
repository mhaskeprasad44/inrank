export interface ExtraSection {
  heading: string;
  paragraphs: string[];
  bullets: string[];
}

export interface ExtraFaq {
  q: string;
  a: string;
}

export interface ExtraPageData {
  slug: string;
  title: string;
  desc: string;
  h1: string;
  sections: ExtraSection[];
  table?: null;
  faqs: ExtraFaq[];
}

export const HOSTINGER_PARTNER_DATA: ExtraPageData = {
  "slug": "hostinger-partner",
  "title": "Verified Hostinger Agency Partner in Pune | Inrank Technologies",
  "desc": "Inrank Technologies is a verified Hostinger Agency Partner in Baner, Pune. Get sub-1.2s NVMe cloud hosting, bloat-free WordPress & React deployments and 100% ownership.",
  "h1": "Sub-1.2s Cloud & WordPress Infrastructure with Hostinger & Inrank",
  "sections": [
    {
      "heading": "Verified Hostinger Agency Partner",
      "paragraphs": [
        "Official agency-grade provisioning, zero-downtime migrations, automated daily backups and LiteSpeed caching managed by Inrank’s senior engineers in Baner, Pune."
      ],
      "bullets": []
    },
    {
      "heading": "What You Get When Inrank Deploys on Hostinger",
      "paragraphs": [
        "LiteSpeed Enterprise caching, HTTP/3, Brotli compression and WebP pipelines engineered for 90+ mobile PageSpeed scores and higher Google rankings.",
        "Your domain, Hostinger cloud plan, business emails and source code remain legally and technically in your name: managed cleanly via Agency Partner access.",
        "Moving from slow legacy hosting? We migrate WordPress, WooCommerce and custom Node.js/PHP apps with zero SEO loss and full 301 redirect verification.",
        "Automated daily off-site backups, malware scanning, Cloudflare WAF integration and TLS 1.3 SSL configured out of the box."
      ],
      "bullets": []
    },
    {
      "heading": "Need a fast website or cloud migration?",
      "paragraphs": [
        "Claim a complimentary hosting, speed and technical SEO audit from our Baner, Pune engineering team."
      ],
      "bullets": []
    },
    {
      "heading": "Chat directly on WhatsApp",
      "paragraphs": [
        "Speak directly with Prasad Mhaske about your WordPress, Shopify, or custom web architecture."
      ],
      "bullets": []
    }
  ],
  "table": null,
  "faqs": [
    {
      "q": "What does Inrank Technologies being a verified Hostinger Agency Partner mean for clients?",
      "a": "As a verified Hostinger Agency Partner, Inrank Technologies deploys client websites on enterprise-grade LiteSpeed and NVMe cloud infrastructure with HTTP/3, automated daily backups, SSL and 99.9% uptime: while ensuring 100% ownership of the domain, hosting account and source code stays directly with the client."
    },
    {
      "q": "Does Inrank migrate existing slow websites to Hostinger cloud infrastructure?",
      "a": "Yes. Inrank Technologies handles zero-downtime website migrations, LiteSpeed server caching setup, Core Web Vitals optimization (sub-1.2s LCP) and DNS/Cloudflare configuration for WordPress, custom PHP, Node.js and e-commerce stores."
    },
    {
      "q": "Who owns the Hostinger hosting account and domain?",
      "a": "The client retains 100% ownership. Inrank configures and manages the infrastructure through official Hostinger Agency Partner access so you never face vendor lock-in."
    }
  ]
};

export const PRIVACY_POLICY_DATA: ExtraPageData = {
  "slug": "privacy-policy",
  "title": "Privacy Policy | Inrank Technologies Pune",
  "desc": "Inrank Technologies Privacy Policy. Learn how we collect, protect and respect your data under the Indian Digital Personal Data Protection Act (DPDP Act.",
  "h1": "Privacy Policy",
  "sections": [
    {
      "heading": "1 Identity & Contact Details of Data Fiduciary",
      "paragraphs": [
        "This website ( https://inranktech.com ) is owned and operated by Inrank Technologies , a premier web engineering and search optimization agency headquartered in Pune, Maharashtra, India."
      ],
      "bullets": [
        "Corporate Address: FC Road, Shivaji Nagar, Pune, Maharashtra 411005, India",
        "Branch & Operations: Baner & Hinjewadi Tech Hubs, Pune",
        "Official Email: inranktech@gmail.com",
        "Direct Desk / WhatsApp: +91 87888 23182"
      ]
    },
    {
      "heading": "2 Information We Collect",
      "paragraphs": [
        "We collect only the minimum necessary information required to provide accurate website development quotes, technical SEO audits and tailored digital strategy consultations:"
      ],
      "bullets": [
        "Full Name and Job Title",
        "Business Email Address",
        "Phone Number / WhatsApp Contact",
        "Company Name and Current Website URL",
        "Project Requirements, Budgets and Notes",
        "IP Address (Anonymized at ingestion)",
        "Device Category & Operating System",
        "Browser Type and Core Web Vitals Latency"
      ]
    },
    {
      "heading": "3 Web Analytics & Tracking Technologies",
      "paragraphs": [
        "We employ industry-standard, privacy-conscious telemetry tools to measure user experience and ensure lightning-fast page delivery:"
      ],
      "bullets": [
        "Google Analytics 4 (GA4): We track aggregated traffic metrics and conversion events with IP anonymization enabled. We do not transmit personally identifiable information (PII) to Google.",
        "Microsoft Clarity: We utilize Clarity to record anonymized interaction heatmaps and scroll depth to diagnose layout bottlenecks. Sensitive form inputs (passwords, payment fields) are masked by default.",
        "Google Tag Manager (GTM): Facilitates tag management without executing third-party tracking without consent."
      ]
    },
    {
      "heading": "4 Client Confidentiality & NDA Protection",
      "paragraphs": [
        "All commercial engagements, bespoke codebases, architectural blueprints, trade secrets, design mockups and business strategies shared with Inrank Technologies are protected by strict Non-Disclosure Agreements (NDA).",
        "Client code repositories, database credentials, API secrets and server access tokens are strictly encrypted and restricted to authorized project engineers under role-based access controls."
      ],
      "bullets": []
    },
    {
      "heading": "5 Data Retention & Security Standards",
      "paragraphs": [
        "Inrank Technologies enforces rigorous technical and organizational security controls:"
      ],
      "bullets": [
        "End-to-End Encryption: All website traffic is protected by 256-bit TLS/SSL encryption.",
        "Retention Policy: Inactive lead inquiries are securely archived or purged after 24 months, unless a commercial contract or tax regulation requires retention.",
        "Access Control: Administrative access to production databases and analytics consoles is guarded by multi-factor authentication (MFA)."
      ]
    },
    {
      "heading": "6 Your Legal Rights (DPDPA & GDPR)",
      "paragraphs": [
        "Under applicable data protection frameworks, you have specific rights regarding your personal information:",
        "To exercise any of these rights, email us at inranktech@gmail.com with the subject line \"Data Privacy Request\" . Requests are resolved within 15 business days."
      ],
      "bullets": [
        "Right to Access & Summary: Request a copy of the personal data we hold about you.",
        "Right to Correction & Erasure: Request updates to inaccurate records or permanent deletion of your contact data.",
        "Right to Withdraw Consent: Opt out of non-essential communications or revoke cookie consent at any time.",
        "Grievance Redressal: Submit inquiries or concerns regarding data processing directly to our designated compliance desk."
      ]
    },
    {
      "heading": "7 Cookie Preferences & Opt-Out",
      "paragraphs": [
        "You can adjust your cookie settings at any time using our built-in consent manager:"
      ],
      "bullets": []
    }
  ],
  "table": null,
  "faqs": []
};
