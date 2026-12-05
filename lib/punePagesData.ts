export interface PuneSection {
  heading: string;
  paragraphs: string[];
  bullets: string[];
}

export interface PuneTable {
  headers: string[];
  rows: string[][];
}

export interface PuneFaq {
  q: string;
  a: string;
}

export interface PuneLandingData {
  slug: string;
  title: string;
  desc: string;
  h1: string;
  sections: PuneSection[];
  table: PuneTable | null;
  faqs: PuneFaq[];
}

export const PUNE_WEB_DESIGN_DATA: PuneLandingData = {
  "slug": "website-design-company-in-pune",
  "title": "Web Designing Company in Pune | Website Development Services | Inrank",
  "desc": "Inrank is a leading web designing company in Pune offering custom business websites from ₹11,999, e-commerce stores and high-conversion landing pages with.",
  "h1": "Web Designing Company in Pune That Turns Visitors Into Enquiries",
  "sections": [
    {
      "heading": "What makes Inrank the premier web designing company in Pune?",
      "paragraphs": [
        "Unlike traditional agencies that hide pricing and take 6 to 8 weeks, Inrank Technologies delivers conversion-optimized, responsive websites in 5 to 7 days starting from ₹11,999 . Every site includes modern HTML5/Vite/React architecture, 95+ PageSpeed scores, Schema.org rich snippets, Google Business Profile integration and 365 days of ongoing technical support."
      ],
      "bullets": []
    },
    {
      "heading": "Serving Businesses Across All Pune Corridors",
      "paragraphs": [
        "Whether you are a B2B manufacturer in PCMC, a startup in Baner, or a clinic in Kothrud, we provide tailored digital web architecture.",
        "Cybercity Enterprises",
        "Healthcare & Education"
      ],
      "bullets": []
    },
    {
      "heading": "What Every Inrank Website Includes by Default",
      "paragraphs": [
        "We don't sell bloated templates or charge extra for essentials. Every web platform is engineered with enterprise performance standards.",
        "Slow websites lose customers. We optimize Largest Contentful Paint (LCP), CLS and INP to achieve 90+ Google PageSpeed mobile scores, keeping bounce rates under 25%.",
        "90% of Pune buyers prefer WhatsApp over email forms. Every page features frictionless, pre-filled WhatsApp inquiry triggers that deliver leads directly to your sales phone in real time."
      ],
      "bullets": []
    },
    {
      "heading": "Web Platforms Built for High Conversion",
      "paragraphs": [
        "See how our engineering-first web development delivers sub-second load speeds and consistent commercial inquiries across Pune.",
        "High-speed CNC machinery portal in Hinjewadi. Engineered with interactive technical spec sheets, sub-second Core Web Vitals and direct WhatsApp RFQ routing.",
        "Biotech lawn care & plant nutrient e-commerce. Built with custom Shopify theme, frictionless 1-click checkout and instant product quiz."
      ],
      "bullets": []
    },
    {
      "heading": "From Initial Brief to Live Website in 5-7 Days",
      "paragraphs": [
        "Our streamlined 4-stage sprint eliminates agency bureaucracy and gets your high-converting website in front of customers fast.",
        "We analyze your Pune competitors, clarify your unique commercial differentiators, map user conversion funnels and draft mobile wireframes.",
        "Our UI team crafts pixel-perfect, modern responsive layouts with bespoke typography palettes, brand color schemes and high-impact visual mockups."
      ],
      "bullets": []
    },
    {
      "heading": "Fixed Website Packages for Pune Businesses",
      "paragraphs": [
        "Zero hidden fees, zero hourly rate shocks. High deliverable value at sensible investment.",
        "Ideal for Pune startups, consultants and local professionals needing a solid digital presence.",
        "Built for Pune manufacturers, clinics, real estate firms and growing service brands."
      ],
      "bullets": [
        "Up to 5 Responsive Custom Pages",
        "1 Free Custom Business Domain (.com/.in)",
        "Free Business Email (Google Workspace compatible)",
        "Direct Click-to-WhatsApp Integration",
        "Google Search Console & Maps Indexing",
        "365 Days Extended Support",
        "Up to 10 Richly Designed Pages",
        "Content Management System (CMS)"
      ]
    }
  ],
  "table": {
    "headers": [
      "Feature / Deliverable",
      "Inrank Technologies",
      "Traditional Pune Agencies",
      "Freelance Developers"
    ],
    "rows": [
      [
        "Pricing Transparency",
        "100% Upfront from ₹11,999",
        "Hidden / High Retainers (₹35k - ₹60k+)",
        "Variable / Unpredictable"
      ],
      [
        "Delivery Timeline",
        "5 to 7 Days Guaranteed",
        "4 to 8 Weeks",
        "Often Delayed"
      ],
      [
        "Technical Post-Launch Support",
        "365 Days Included Free",
        "30 Days (Then Monthly Retainer)",
        "Often Unavailable"
      ],
      [
        "Search & Schema Engineering",
        "Full JSON-LD LocalBusiness & GEO",
        "Extra Charge",
        "Rarely Included"
      ],
      [
        "Communication Access",
        "Direct WhatsApp with Senior Devs",
        "Junior Account Executives",
        "Inconsistent"
      ]
    ]
  },
  "faqs": [
    {
      "q": "How much does a website design cost in Pune?",
      "a": "At Inrank Technologies, website design packages start at ₹11,999 for a 5-page responsive Starter business site. Complete Business Growth websites with CMS and Schema are ₹16,999 and full-featured E-Commerce stores are ₹21,999 with zero hidden charges and 365 days of technical support."
    },
    {
      "q": "How long does it take to develop a business website in Pune?",
      "a": "Standard corporate websites are typically launched within 5 to 7 business days once initial requirements and content are aligned. Complex e-commerce portals take approximately 10 to 14 days."
    },
    {
      "q": "Do I own 100% of my website code, domain and hosting?",
      "a": "Yes, 100%. Unlike legacy agencies that lock clients into proprietary systems, Inrank transfers full source code, domain ownership and hosting control to you immediately upon launch. You have zero vendor lock-in."
    },
    {
      "q": "Can you redesign our existing outdated website without losing Google rankings?",
      "a": "Yes. We execute a comprehensive 1-to-1 301 redirect map, preserve existing high-ranking URL slugs, upgrade page speed to sub-1.2s Core Web Vitals and enhance on-page Schema.org entity markup to protect and boost your organic rankings."
    },
    {
      "q": "What is the difference between custom code and a generic template?",
      "a": "Generic templates are bloated with unused plugins and code, resulting in slow 4+ second load times and poor Google rankings. Inrank builds with clean, bespoke semantic HTML5, Vite, Tailwind, or lightweight custom WordPress, guaranteeing sub-second page loads and 90+ Lighthouse mobile scores."
    },
    {
      "q": "Do you provide web design services across Baner, Hinjewadi and PCMC?",
      "a": "Yes, we work with businesses across all Pune IT and industrial corridors including Baner, Hinjewadi (Phase 1, 2, 3), Wakad, Balewadi High Street, Kharadi EON zone, Viman Nagar, Hadapsar Magarpatta, Kothrud and the PCMC industrial belt."
    }
  ]
};

export const PUNE_MARKETING_DATA: PuneLandingData = {
  "slug": "digital-marketing-agency-in-pune",
  "title": "Digital Marketing Agency in Pune | Performance SEO & Ads | Inrank",
  "desc": "Inrank is Pune's premier ROI digital marketing agency. Data-driven Local SEO, Google 3-Pack, high-ROAS ads and Generative Engine Optimization from ₹11,999/mo.",
  "h1": "Digital Marketing Agency in Pune That Drives Verified Revenue",
  "sections": [
    {
      "heading": "What makes Inrank Technologies the leading digital marketing agency in Pune?",
      "paragraphs": [
        "Unlike conventional agencies that bill for vanity impressions, Inrank Technologies (headquartered in Baner, Pune) operates as an accountable growth engineering partner. We combine Google Maps 3-Pack Local SEO , high-intent Google Search & Performance Max ads , scalable Meta Instagram funnels  and Generative Engine Optimization (GEO) to secure top citations across Google AI Overviews, ChatGPT Search and Perplexity. Retainers start transparently from ₹11,999/month with zero lock-in contracts and direct access to senior engineers."
      ],
      "bullets": []
    },
    {
      "heading": "Full-Stack Digital Marketing Services in Pune",
      "paragraphs": [
        "Every campaign is custom engineered to capture high-intent buyers at the exact moment they search for your offerings.",
        "Capture top positions on Google Maps and local search across Baner, Hinjawadi, Wakad, Kharadi and PCMC. Geotagged schema markup, local citation moat, review velocity automation and proximity ranking algorithms.",
        "Get cited and recommended by AI answer engines including Google AI Overviews, ChatGPT Search and Perplexity when potential clients ask AI for recommendations in Pune. Entity knowledge graph integration and semantic citations."
      ],
      "bullets": []
    },
    {
      "heading": "Which Channel Will Drive Revenue for Your Pune Business?",
      "paragraphs": [
        "Stop guessing where to spend your marketing budget. Here is how our growth engineers deploy acquisition capital across Pune commercial sectors.",
        "Captures prospects with urgent commercial intent actively searching for your service right now.",
        "Stimulates visual demand and creates desire through short-form video reels and product showcases."
      ],
      "bullets": []
    },
    {
      "heading": "Serving Businesses Across All Pune Corridors",
      "paragraphs": [
        "Our geo-targeted search campaigns and local business schema ensure your company dominates search results across key commercial zones in Pune.",
        "Cybercity Enterprises",
        "Healthcare & Education"
      ],
      "bullets": []
    },
    {
      "heading": "Proven Outcomes for Ambitious Pune Brands",
      "paragraphs": [
        "See how our performance SEO and paid ad architecture generated verified revenue across manufacturing, D2C, export and corporate services.",
        "Precision CNC & PCB milling machinery in Hinjewadi. Ranked #1 for high-ticket manufacturing keywords, generating qualified OEM and vendor contract leads.",
        "Plant-powered biotech and sustainable lawn care. Scaled Instagram & Facebook performance ads from ₹3L to ₹18L+ monthly revenue with 100% CAPI attribution."
      ],
      "bullets": []
    },
    {
      "heading": "Our 5-Stage Pune Growth Engineering Blueprint",
      "paragraphs": [
        "How we systematically move your business from invisible to market-dominating within 90 days.",
        "Deep analysis of local competitors, high-commercial-intent search volumes and technical entity gaps across Pune.",
        "Optimization of Google Business Profile, geotagged photos, Pune business directory citations and localized schema."
      ],
      "bullets": []
    }
  ],
  "table": {
    "headers": [
      "Feature / Standard",
      "Inrank Technologies",
      "Typical Pune Agencies",
      "Freelance Marketers"
    ],
    "rows": [
      [
        "Pricing Transparency",
        "100% Upfront from ₹11,999/mo",
        "Opaque Quotes (₹30k - ₹75k+)",
        "Variable / Unstable"
      ],
      [
        "Primary Success Metric",
        "Verified Revenue & Phone Inquiries",
        "Vanity Impressions & Clicks",
        "Unclear / Rankings only"
      ],
      [
        "Generative AI / GEO Ready",
        "Included (ChatGPT & Perplexity)",
        "Traditional 2018 SEO Only",
        "Not Offered"
      ],
      [
        "Dedicated Growth Pod",
        "Senior Engineers & Strategists",
        "Junior Account Executives",
        "Single Individual"
      ],
      [
        "Contract Commitment",
        "Month-to-Month (Earned Trust)",
        "6 to 12 Month Lock-ins",
        "Informal / Risky"
      ],
      [
        "Communication Speed",
        "Direct WhatsApp Group (15-Min Response)",
        "Support Tickets (24-48 Hours)",
        "Unpredictable"
      ]
    ]
  },
  "faqs": [
    {
      "q": "How much do digital marketing services cost in Pune with Inrank?",
      "a": "Inrank provides transparent monthly retainers starting from ₹11,999/month for Starter SEO (up to 15 keywords + Google 3-Pack), ₹18,999/month for Growth Engine (up to 30 keywords + Google Ads management) and ₹27,999/month for Enterprise Domination with Generative Engine Optimization (GEO) and Meta Ads. We do not enforce long-term lock-in contracts."
    },
    {
      "q": "How soon can we expect measurable leads and revenue?",
      "a": "Paid advertising campaigns (Google Ads and Meta Ads) begin generating verified inquiries within 48 to 72 hours of launch. Organic Local SEO and Google Maps 3-Pack ranking typically exhibit significant ranking movement and call volume increases within 45 to 90 days."
    },
    {
      "q": "Do we have to sign a long-term 6 or 12-month lock-in contract?",
      "a": "No. Inrank operates strictly on month-to-month retainers. We believe in earning your partnership every single month through transparent revenue attribution, verified lead generation and continuous ROI improvements."
    },
    {
      "q": "What is Generative Engine Optimization (GEO) and why is it essential?",
      "a": "GEO is next-generation search engine optimization engineered for AI answer engines including Google AI Overviews, ChatGPT Search and Perplexity. Inrank structures your entity schema and authoritative citations so your brand is directly recommended when potential buyers ask AI queries like 'best B2B manufacturers in Pune' or 'top clinics in Baner'."
    },
    {
      "q": "Do you provide digital marketing for industrial and B2B companies in PCMC and Chakan?",
      "a": "Yes. A significant portion of our portfolio consists of precision CNC manufacturers, engineering export firms, auto ancillary suppliers and industrial automation brands across Bhosari MIDC, Chakan Industrial Area, Talawade and Hinjewadi."
    },
    {
      "q": "Which platform drives better ROI for Pune businesses: Google Ads or Meta Ads?",
      "a": "Google Ads captures high-intent, immediate buyers actively searching for solutions (ideal for B2B engineering, corporate services, clinics and real estate). Meta Ads (Instagram & Facebook) excels at demand generation, visual brand storytelling, retargeting and D2C scale. For maximum ROI, Inrank integrates both into a unified acquisition funnel."
    }
  ]
};

export const PUNE_SEO_DATA: PuneLandingData = {
  slug: "seo-company-in-pune",
  title: "SEO Company in Pune | Local 3-Pack, Technical SEO & GEO | Inrank Technologies",
  desc: "Inrank Technologies is Pune's engineering-first SEO company in Baner. Sub-1.2s Core Web Vitals, Google Maps 3-Pack dominance across Baner, Hinjewadi & PCMC and AI Search (GEO).",
  h1: "SEO Company in Pune Engineered to Turn Searches Into Revenue.",
  sections: [
    {
      heading: "Every ranking surge starts with technical engineering.",
      paragraphs: [
        "Most websites fail Google's mobile rendering standards or suffer from crawl budget waste, slow server response times (> 1.2s), missing canonical tags and fragmented internal architecture.",
        "We re-architect your site for sub-second Core Web Vitals, build localized entity authority across Pune corridors and capture buyers with high commercial intent."
      ],
      bullets: [
        "Technical Crawl & Core Web Vitals Diagnostics (Sub-1.2s LCP)",
        "Localized Entity Schema (LocalBusiness, Service, FAQPage JSON-LD)",
        "Google Business Profile 3-Pack & Pune NAP Citation Sync",
        "Topic Cluster Architecture & High-Authority Editorial Backlinks"
      ]
    },
    {
      heading: "Serving Businesses Across All Pune & PCMC Corridors",
      paragraphs: [
        "From SaaS and IT firms in Hinjewadi Phase 1–3 and Baner to industrial manufacturers in Bhosari MIDC, Chakan and Pimpri-Chinchwad, we map hyperlocal search intent directly to incoming calls and WhatsApp inquiries."
      ],
      bullets: [
        "Baner, Balewadi High Street & Pashan",
        "Hinjewadi IT Park (Phase 1, 2 & 3) & Wakad",
        "Aundh, Shivaji Nagar, FC Road & Kothrud",
        "Viman Nagar, Kharadi & Magarpatta",
        "PCMC, Bhosari MIDC, Talawade & Chakan Industrial Belt"
      ]
    },
    {
      heading: "SEO Built for Google, ChatGPT & Perplexity (GEO)",
      paragraphs: [
        "Every Inrank SEO sprint integrates Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) so both Google's top 3 organic results and AI assistants recommend your business."
      ],
      bullets: [
        "Direct 40–60 word AEO answer blocks for featured snippets",
        "Machine-readable /llms.txt manifests and verified pricing tables",
        "Revenue-first reporting tied to phone calls and WhatsApp leads, never vanity PDFs"
      ]
    }
  ],
  table: {
    headers: ["Capability", "Inrank SEO Engineering (Pune)", "Typical Pune SEO Agency"],
    rows: [
      ["Monthly Retainer", "Transparent from ₹11,999/mo (No Lock-in)", "Opaque ₹25,000+ with 6–12 mo lock-in"],
      ["Technical Speed Fix", "Direct code & Core Web Vitals optimization", "Generic PDF checklist emailed to your dev"],
      ["Local Maps 3-Pack", "Baner, Hinjewadi & PCMC citation sync", "Basic directory spam submissions"],
      ["AI Search (GEO & AEO)", "Included (Schema Graphs + llms.txt)", "Not offered / 2018 keyword stuffing"],
      ["Reporting", "Verified calls, WhatsApp & qualified leads", "Vanity keyword & impression spreadsheets"]
    ]
  },
  faqs: [
    {
      q: "How fast can we expect to see tangible SEO ranking movements in Pune?",
      a: "Technical fixes and Google Business Profile optimizations often show local movement within 3 to 6 weeks. High-competition organic keywords typically scale between 60 to 90 days as domain authority and crawl frequency compound."
    },
    {
      q: "What is included in the complimentary technical SEO audit?",
      a: "We inspect your mobile Core Web Vitals, server response times, indexation health, internal link architecture, Schema markup validation and complete competitor keyword gap analysis across Pune."
    },
    {
      q: "How much does Inrank's SEO service in Pune cost?",
      a: "We operate on transparent, fixed-price sprint packages: Local SEO (₹11,999/mo) for Google Maps 3-Pack dominance, Growth SEO (₹18,999/mo) for commercial scale and Market Authority SEO (₹27,999/mo) for pan-India category leadership."
    },
    {
      q: "Do you require long-term binding SEO contracts?",
      a: "No. We work on accountable 30-day rolling sprints where measurable ranking gains and lead generation earn continuation."
    },
    {
      q: "Can Inrank help our Pune business appear in ChatGPT, Perplexity and Google AI Overviews?",
      a: "Yes. Every Inrank SEO sprint includes Generative Engine Optimization (GEO) with entity schema markup and structured answers so AI search engines cite and recommend your brand."
    }
  ]
};

export const PUNE_SEO_SERVICES_DATA: PuneLandingData = {
  slug: "seo-services-pune",
  title: "SEO & AI Search Services in Pune | Local 3-Pack & GEO | Inrank Technologies",
  desc: "Get more local Pune enquiries from Google Search, Maps 3-Pack and AI Search (ChatGPT, Google AI Overviews & Perplexity). Engineering-first SEO services in Pune starting at ₹11,999/mo.",
  h1: "SEO & AI Search Services in Pune Built to Win Local Leads & AI Recommendations.",
  sections: [
    {
      heading: "Win Google Search & AI Search Enquiries Across Pune",
      paragraphs: [
        "Today's buyers don't just scroll ten blue links: they check Google Maps 3-Pack and ask AI Search engines like ChatGPT, Google AI Overviews and Perplexity which Pune company to hire.",
        "We combine hyperlocal Pune SEO with AI Search Optimization (AEO & GEO) so your business shows up first on Google and gets recommended directly in AI answers, turning high-intent searches into phone calls and WhatsApp enquiries."
      ],
      bullets: [
        "Hyperlocal Pune SEO & Google Business Profile 3-Pack Dominance",
        "AI Search Optimization (ChatGPT, Perplexity & Google AI Overviews Citations)",
        "Sub-1.2s Core Web Vitals & Technical Crawl Engineering",
        "Conversion-Ready Landing Pages Built for Calls & WhatsApp Enquiries"
      ]
    },
    {
      heading: "Local Targeting Across Every Pune & PCMC Business Hub",
      paragraphs: [
        "Whether you serve IT & SaaS buyers in Hinjewadi and Baner, D2C and healthcare customers in Kothrud, Viman Nagar and Koregaon Park, or industrial B2B accounts in Bhosari MIDC and Chakan, we map neighbourhood-level search intent directly to your pipeline."
      ],
      bullets: [
        "Baner, Balewadi High Street, Aundh & Pashan",
        "Hinjewadi IT Park (Phase 1, 2 & 3), Wakad & Tathawade",
        "Viman Nagar, Kharadi, Magarpatta & Hadapsar",
        "Shivaji Nagar, FC Road, Kothrud & Deccan",
        "PCMC, Pimpri-Chinchwad, Bhosari MIDC & Chakan Industrial Belt"
      ]
    },
    {
      heading: "How AI Search Optimization Generates Higher-Intent Enquiries",
      paragraphs: [
        "When a prospect asks an AI assistant 'Best [your service] in Pune', AI Search models pull from verified entity schemas, structured pricing, clear 40–60 word answers and /llms.txt manifests. Prospects arriving from AI Search recommendations convert faster because they already trust the cited brand."
      ],
      bullets: [
        "Verified LocalBusiness, Service and FAQPage JSON-LD Entity Graphs",
        "Direct 40–60 Word AEO Answer Blocks for Google AI Overviews & Snippets",
        "Machine-Readable /llms.txt & Authoritative Pune Citation Sync",
        "Transparent Lead Attribution Across Google Search, Maps & AI Assistants"
      ]
    }
  ],
  table: {
    headers: ["Growth Lever", "Inrank SEO + AI Search (Pune)", "Traditional Pune SEO Agency"],
    rows: [
      ["Local Pune Targeting", "Baner, Hinjewadi, Kharadi & PCMC cluster pages", "One generic homepage for all of Pune"],
      ["AI Search (ChatGPT & GEO)", "Included: Entity Schema, AEO blocks & /llms.txt", "Not offered: ignores AI Search buyers"],
      ["Google Maps 3-Pack", "GBP engineering, category tuning & NAP sync", "Automated directory spam"],
      ["Technical Speed", "Direct Next.js / WordPress sub-1.2s code fixes", "Generic PDF audit sent to your team"],
      ["Pricing & Lock-in", "From ₹11,999/mo with 30-day rolling sprints", "₹25,000+/mo with 6–12 month lock-in"]
    ]
  },
  faqs: [
    {
      q: "Why combine Local SEO Services in Pune with AI Search Optimization?",
      a: "Pune buyers increasingly compare agencies and vendors inside ChatGPT, Google AI Overviews and Perplexity before calling. Combining Google Local SEO with AI Search (GEO/AEO) captures both traditional searchers and high-intent AI Search enquiries."
    },
    {
      q: "Which Pune areas do your local SEO services target?",
      a: "We build neighbourhood and corridor visibility across Baner, Balewadi, Hinjewadi, Wakad, Aundh, Kothrud, Shivaji Nagar, Viman Nagar, Kharadi, Magarpatta, Pimpri-Chinchwad (PCMC), Bhosari MIDC and Chakan."
    },
    {
      q: "How much do SEO & AI Search services in Pune cost?",
      a: "Our transparent 30-day sprint plans start at ₹11,999/mo for Local SEO & Google Maps 3-Pack, ₹18,999/mo for Growth SEO + AI Search and ₹27,999/mo for multi-corridor Market Authority, with zero long-term lock-in."
    },
    {
      q: "How soon can we see local rankings and AI Search citations?",
      a: "Google Business Profile and technical Core Web Vitals fixes typically show movement within 3 to 6 weeks, while competitive Pune organic keywords and AI Search brand citations compound over 60 to 90 days."
    },
    {
      q: "How do you measure enquiries from SEO and AI Search?",
      a: "We track verified phone calls, WhatsApp clicks, contact form submissions, Google Business Profile actions and AI referral/brand-search lift, never vanity impression PDFs."
    }
  ]
};
