import type { FaqItem, PricingTabGroup } from "@/components/MotionPrimitives";

export const WHATSAPP_URL =
  "https://wa.me/918788823182?text=Hello%20Inrank%2C%20I%20would%20like%20to%20discuss%20a%20website%20or%20digital%20marketing%20project%20for%20my%20business.";

export const CLIENT_LOGOS = [
  { src: "/client-logos/greytothegreen.png", alt: "Greytothegreen" },
  { src: "/client-logos/shetkari.webp", alt: "Shetkari Foodstuff" },
  { src: "/client-logos/cytos.png", alt: "CyTOS Machines" },
  { src: "/client-logos/orthopedicanklefootspecialist.png", alt: "Orthopedic & Ankle Foot Specialist Clinic" },
  { src: "/client-logos/hiragrafix.png", alt: "Hira Grafix" },
  { src: "/client-logos/hcpnest.png", alt: "HCP Nest" },
  { src: "/client-logos/fludio.png", alt: "Fludio Design" },
  { src: "/client-logos/vasro.webp", alt: "Vasro Ventures" }
];

export const CORE_SERVICES_8 = [
  {
    idx: "01 / SEO",
    badgeBg: "var(--mr-cyan)",
    badgeColor: "var(--mr-ink)",
    title: "SEO Services",
    desc: "Rank #1 on Google for high-intent search queries with technical Core Web Vitals, semantic keyword architecture and high-authority editorial backlinks.",
    bullets: ["SEO Services", "Technical Audits", "Rank #1 Focus"],
    href: "/services/seo-services"
  },
  {
    idx: "02 / WEB",
    badgeBg: "var(--mr-magenta)",
    badgeColor: "var(--mr-paper)",
    title: "Custom Website Development",
    desc: "Fast, custom-coded web architectures that load in under 1.2s, communicate premium positioning and convert visitors into qualified commercial buyers.",
    bullets: ["Next.js & React", "WordPress Engineering", "Sub-Second Speed"],
    href: "/services/custom-website-development"
  },
  {
    idx: "03 / ADS",
    badgeBg: "var(--mr-yellow)",
    badgeColor: "var(--mr-ink)",
    title: "Google & Meta Ads Management",
    desc: "Scalable, high-ROAS paid acquisition across Google Search, Performance Max, Meta Ads and LinkedIn with end-to-end CRM attribution.",
    bullets: ["Google Ads PPC", "Meta Retargeting", "4.8x ROAS Goal"],
    href: "/services/ppc-services"
  },
  {
    idx: "04 / SOCIAL",
    badgeBg: "var(--mr-ink)",
    badgeColor: "var(--mr-paper)",
    title: "Social Media Marketing (SMM)",
    desc: "High-impact visual storytelling, creative campaigns and community engagement engineered to build brand equity and organic customer trust.",
    bullets: ["Content Creation", "Community Growth", "Brand Authority"],
    href: "/services/social-media-marketing-services"
  },
  {
    idx: "05 / DESIGN",
    badgeBg: "var(--mr-cyan)",
    badgeColor: "var(--mr-ink)",
    title: "UI/UX Design & Conversion (CRO)",
    desc: "Systematic behavioral audits, high-fidelity wireframing and data-driven A/B testing designed to eliminate bounce and lift checkout rates.",
    bullets: ["Figma Wireframes", "A/B Testing", "Conversion Lift"],
    href: "/services/ui-ux-design-services"
  },
  {
    idx: "06 / AI SEO",
    badgeBg: "var(--mr-magenta)",
    badgeColor: "var(--mr-paper)",
    title: "AI SEO & Generative Engine (GEO)",
    desc: "Optimizing your brand for generative AI answer engines like ChatGPT, Google AI Overviews and Perplexity with semantic entities and knowledge graphs.",
    bullets: ["ChatGPT Citations", "Google AI Overviews", "Knowledge Graphs"],
    href: "/services/ai-seo-services"
  },
  {
    idx: "07 / E-COM",
    badgeBg: "var(--mr-yellow)",
    badgeColor: "var(--mr-ink)",
    title: "E-Commerce Store & Export Systems",
    desc: "High-velocity Shopify and WooCommerce digital storefronts with multi-currency pricing, automated WhatsApp lead routing and frictionless 1-page checkouts.",
    bullets: ["Shopify & Woo", "Export Funnels", "WhatsApp Checkout"],
    href: "/services/ecommerce-website-development-company"
  },
  {
    idx: "08 / GOOGLE BUSINESS PROFILE",
    badgeBg: "var(--mr-ink)",
    badgeColor: "var(--mr-paper)",
    title: "Google Business Profile & GMB Optimization",
    desc: "Google My Business (GBP) optimization across Baner, Hinjewadi, Shivaji Nagar and PCMC to rank top-3 on Google Maps and capture 80% of local calls.",
    bullets: ["Google Business Profile", "GMB Optimization", "Top-3 Map Ranking"],
    href: "/services/google-my-business-services"
  }
];

export const FOUR_PLATES = [
  {
    code: "SEO",
    bg: "var(--mr-cyan)",
    fg: "var(--mr-ink)",
    title: "Search & AI Discovery",
    desc: "Technical Core Web Vitals, Google Business Profile 3-Pack dominance, AEO direct answers and GEO citations across ChatGPT & Perplexity.",
    price: "From ₹11,999/mo",
    links: [
      { label: "SEO Services", href: "/services/seo-services" },
      { label: "AI SEO Services", href: "/services/ai-seo-services" },
      { label: "GEO Agency", href: "/services/geo-seo-agency" },
      { label: "Google Business Profile (GMB)", href: "/services/google-my-business-services" },
      { label: "Link Building", href: "/services/link-building-services" },
      { label: "AI Citations", href: "/services/ai-ranking-citations" },
      { label: "Content Strategy", href: "/services/content-marketing-services" }
    ]
  },
  {
    code: "WEB",
    bg: "var(--mr-magenta)",
    fg: "var(--mr-paper)",
    title: "High-Performance Web",
    desc: "Clean-slate Next.js, React, WordPress, Shopify storefronts and NVMe Hostinger server architecture built to convert in under 1.2s.",
    price: "From ₹11,999",
    links: [
      { label: "Custom Web Dev", href: "/services/custom-website-development" },
      { label: "WordPress", href: "/services/wordpress-development-services" },
      { label: "E-Commerce", href: "/services/ecommerce-website-development-company" },
      { label: "Shopify", href: "/services/shopify-store-development" },
      { label: "Mobile Apps", href: "/services/mobile-app-development" },
      { label: "365-Day SLA", href: "/services/website-maintenance-services" },
      { label: "Landing Pages", href: "/services/landing-page-design-services" }
    ]
  },
  {
    code: "ADS",
    bg: "var(--mr-yellow)",
    fg: "var(--mr-ink)",
    title: "Paid Performance Ads",
    desc: "High-intent Google Search & Performance Max, Meta CAPI retargeting, LinkedIn B2B funnels and viral reels with CRM attribution.",
    price: "4.8x Avg ROAS",
    links: [
      { label: "PPC Services", href: "/services/ppc-services" },
      { label: "Google Ads", href: "/services/google-ads-agency" },
      { label: "Meta Ads", href: "/services/meta-ads-agency" },
      { label: "LinkedIn B2B", href: "/services/linkedin-marketing-agency" },
      { label: "Social Media", href: "/services/social-media-marketing-services" },
      { label: "Influencer Ops", href: "/services/influencer-marketing-agency" }
    ]
  },
  {
    code: "CRO",
    bg: "var(--mr-ink)",
    fg: "var(--mr-paper)",
    title: "Brand & CRO Systems",
    desc: "Figma wireframing, systematic A/B testing, conversion rate optimization, brand naming, logo suites and print-ready corporate assets.",
    price: "From ₹14,999",
    links: [
      { label: "UI/UX Design", href: "/services/ui-ux-design-services" },
      { label: "CRO Services", href: "/services/conversion-rate-optimization-services" },
      { label: "Logo Design", href: "/services/corporate-logo-design" },
      { label: "Brand Naming", href: "/services/brand-naming-agency" },
      { label: "Brochure Design", href: "/services/brochure-design-services" },
      { label: "Stationery", href: "/services/letterhead-stationery-design" },
      { label: "Business Cards", href: "/services/luxury-business-card-design" }
    ]
  }
];

export const PROCESS_STAGES = [
  {
    num: "01",
    kicker: "STAGE 01",
    title: "Deep Technical Audit & Competitor Teardown",
    desc: "We audit existing Core Web Vitals, Google Maps 3-Pack prominence, competitor backlink profiles and missed commercial keyword gaps across Pune.",
    bullets: [
      "Lighthouse speed diagnostic",
      "Google 3-pack ranking teardown",
      "Competitor ad spend intelligence"
    ],
    filled: 1
  },
  {
    num: "02",
    kicker: "STAGE 02",
    title: "Rapid Deployment Sprint (5-7 Days)",
    desc: "Clean-slate website engineering or overhaul built with mobile-first semantic HTML, Schema JSON-LD markup and high-conversion wireframes.",
    bullets: [
      "Sub-second mobile performance",
      "Complete on-page SEO meta tags",
      "WhatsApp & CRM lead integration"
    ],
    filled: 2
  },
  {
    num: "03",
    kicker: "STAGE 03",
    title: "Multi-Channel Conversion Tuning & Ads Launch",
    desc: "High-intent Google Search and Meta advertising campaigns launched with server-side conversion tracking, call forwarding and automated lead routing.",
    bullets: [
      "Negative keyword filtering",
      "High-ROAS audience segmenting",
      "Dynamic call tracking setup"
    ],
    filled: 3
  },
  {
    num: "04",
    kicker: "STAGE 04",
    title: "Scaled Dominance & Revenue Engineering",
    desc: "Continuous A/B testing, authoritative Pune citation building, Generative Engine Optimization (GEO) for AI search and weekly revenue reporting.",
    bullets: [
      "ChatGPT & Perplexity AI citations",
      "Google 3-Pack authority expansion",
      "Weekly commercial P&L review"
    ],
    filled: 4
  }
];

export const TECH_STACK_TOOLS = [
  { name: "Next.js", src: "nextjs" },
  { name: "React", src: "/tech-stack/react.svg" },
  { name: "HTML5", src: "html5" },
  { name: "Tailwind CSS", src: "/tech-stack/tailwind.png" },
  { name: "GA4 Analytics", src: "/tech-stack/google-analytics.webp" },
  { name: "Tag Manager", src: "/tech-stack/gtm.webp" },
  { name: "Search Console", src: "/tech-stack/google-search-console.webp" },
  { name: "Meta Ads", src: "/tech-stack/meta.png" },
  { name: "Semrush", src: "/tech-stack/semrush.png" },
  { name: "Ahrefs", src: "/tech-stack/ahrefs.webp" },
  { name: "WordPress", src: "/tech-stack/wordpress.webp" },
  { name: "Shopify", src: "/tech-stack/shopify.webp" },
  { name: "ChatGPT", src: "/tech-stack/chatgpt.png" },
  { name: "Perplexity AI", src: "/tech-stack/perplexity.png" },
  { name: "HubSpot", src: "/tech-stack/hubspot.png" },
  { name: "Screaming Frog", src: "/tech-stack/screaming-frog.png" },
  { name: "Cloudflare", src: "/tech-stack/cloudflare.png" },
  { name: "Rank Math", src: "/tech-stack/rankmath.png" }
];

export const INDUSTRY_NICHES = [
  {
    sector: "SECTOR 01",
    title: "B2B Manufacturing & Industrial",
    desc: "Quotation funnels, technical product catalogs and global export search visibility for Bhosari, Chakan & PCMC manufacturers."
  },
  {
    sector: "SECTOR 02",
    title: "Clinics & Healthcare Providers",
    desc: "Google Maps 3-Pack dominance, direct WhatsApp appointment booking and local medical schema for Pune specialists."
  },
  {
    sector: "SECTOR 03",
    title: "Professional Services & Advisory",
    desc: "Authority-building content architectures and Google Search lead pipelines for legal, financial and corporate firms."
  },
  {
    sector: "SECTOR 04",
    title: "Real Estate Developers & Architecture",
    desc: "High-conversion project landing pages, luxury presentation and targeted NRI buyer lead campaigns across Pune corridors."
  },
  {
    sector: "SECTOR 05",
    title: "Consumer Brands & E-Commerce",
    desc: "Sub-second store architectures, Meta & Google catalog ads and retention funnels built to scale repeat orders."
  },
  {
    sector: "SECTOR 06",
    title: "High-Ticket Local Services",
    desc: "Dominating high-intent local search queries to capture customers actively seeking immediate, high-value assistance."
  }
];

export const GROWTH_PILLARS = [
  {
    kicker: "PILLAR 01",
    stat: "+318%",
    title: "Search Dominance",
    sub: "Organic Reach Surge",
    href: "/services#pillar-1",
    featured: true
  },
  {
    kicker: "PILLAR 02",
    stat: "< 1.2s",
    title: "High-Performance Web",
    sub: "Core Web Vitals Speed",
    href: "/services#pillar-2"
  },
  {
    kicker: "PILLAR 03",
    stat: "4.8x",
    title: "Paid Acquisition",
    sub: "Average Campaign ROAS",
    href: "/services#pillar-3"
  },
  {
    kicker: "PILLAR 04",
    stat: "+42%",
    title: "Brand & CRO",
    sub: "Lead Conversion Lift",
    href: "/services#pillar-4"
  }
];

export const PROOF_FACTS = [
  {
    stat: "₹14.2M+",
    tag: "REVENUE",
    bg: "var(--mr-cyan)",
    title: "Client Revenue Influenced",
    desc: "Direct commercial revenue generated through high-intent search rankings, conversion web platforms and paid ad campaigns."
  },
  {
    stat: "+318%",
    tag: "ORGANIC",
    bg: "var(--mr-magenta)",
    title: "Average Organic Traffic Surge",
    desc: "Average organic search impression and click growth delivered within 90 days of technical deployment."
  },
  {
    stat: "< 1.2s",
    tag: "SPEED",
    bg: "var(--mr-yellow)",
    title: "Page Load Speed",
    desc: "Sub-second average mobile render speed across our client portfolio, maintaining Google Lighthouse 90+."
  },
  {
    stat: "4.8x",
    tag: "ROAS",
    bg: "var(--mr-green)",
    title: "Average Return on Ad Spend",
    desc: "High-intent Google and Meta ad funnels engineered for profitable customer acquisition."
  }
];

export const CASE_STUDIES = [
  {
    jobNo: "INR-2604",
    year: "2026",
    pill: "SEO & WEB",
    category: "LANDSCAPE ARCHITECTURE · PUNE",
    title: "Greytothegreen Environmental Platform",
    desc: "Engineered sub-second web architecture and dominated competitive Pune landscaping search rankings.",
    metric: "+340% Organic Reach",
    img: "/portfolio/screenshots/greytothegreen.webp",
    alt: "Greytothegreen Case Study",
    href: "/work/greytothegreen"
  },
  {
    jobNo: "INR-2598",
    year: "2026",
    pill: "E-COMMERCE & ADS",
    category: "AGRI-EXPORT & D2C · MAHARASHTRA",
    title: "Shetkari Foodstuff Direct Storefront",
    desc: "Turned wholesale agro products into a thriving direct-to-consumer digital ordering channel with high-ROAS ads.",
    metric: "₹4.2L New Sales / Mo",
    img: "/portfolio/screenshots/shetkarifoodstuff.webp",
    alt: "Shetkari Foodstuff Case Study",
    href: "/work/shetkarifoodstuff"
  },
  {
    jobNo: "INR-2571",
    year: "2025",
    pill: "REACT 18 & B2B SEO",
    category: "PRECISION CNC MACHINERY · PUNE",
    title: "CyTOS Machines Pune",
    desc: "Sub-second React 18 SPA with live specification filtering, interactive machine wizard and industrial RFQ generation for laboratory CNC machines.",
    metric: "+314% Monthly RFQs",
    img: "/portfolio/screenshots/cytos.webp",
    alt: "CyTOS Machines Case Study",
    href: "/work/cytos"
  },
  {
    jobNo: "INR-2560",
    year: "2025",
    pill: "HIGH-PERFORMANCE WEB",
    category: "ARCHITECTURAL DESIGN · PUNE",
    title: "Fludio Architectural Waterscapes",
    desc: "Architectural musical fountains and water choreography portfolio engineered for high-ticket commercial inquiries.",
    metric: "+240% Inbound Inquiries",
    img: "/portfolio/screenshots/fludio.webp",
    alt: "Fludio Design Waterscapes Case Study",
    href: "/work/fludio"
  }
];

export const COMPARISON_ROWS = [
  {
    metric: "Code & Asset Ownership",
    inrank: "100% Client Owned",
    traditional: "Held hostage on proprietary CMS / lock-in",
    freelancer: "Scattered across personal accounts"
  },
  {
    metric: "Account Accountability",
    inrank: "Direct Senior Engineers",
    traditional: "Handed to junior interns / account reps",
    freelancer: "Solo operator with limited scope"
  },
  {
    metric: "Speed & Performance",
    inrank: "Sub-second / 90+ Lighthouse",
    traditional: "Heavy, bloated WordPress templates",
    freelancer: "Inconsistent code quality"
  },
  {
    metric: "Search & AI Dominance",
    inrank: "Technical SEO + GMB 3-Pack + GEO",
    traditional: "Basic keyword stuffing in meta tags",
    freelancer: "Rarely addressed"
  },
  {
    metric: "Deployment Turnaround",
    inrank: "5 - 7 Days Guaranteed Sprint",
    traditional: "6 to 12 weeks of committee meetings",
    freelancer: "Unpredictable delays & ghosting"
  },
  {
    metric: "Pricing Model",
    inrank: "Fixed Transparent Sprints (from ₹11,999)",
    traditional: "Expensive recurring retainers + markups",
    freelancer: "Cheap upfront, expensive to rewrite"
  }
];

export const TESTIMONIALS = [
  {
    quote:
      "\"Finally an agency that ships fast and reports honestly. The SEO work alone brought us 38 buyer-intent keywords into the top 3 of Google for our Pune landscape architecture firm.\"",
    name: "Dr. Neha Patil",
    role: "Co-Founder, Greytothegreen",
    avatar: "/images/client-neha-patil.jpg"
  },
  {
    quote:
      "\"Inrank transformed our web presence completely. Within 60 days of launching the new site, our inbound inquiries from Pune and Mumbai tripled. The speed difference alone is night and day.\"",
    name: "Aditya Shah",
    role: "Marketing Head, Real Estate Developer",
    avatar: "/images/client-aditya-shah.jpg"
  },
  {
    quote:
      "\"Their fixed pricing and 7-day turnaround are unheard of in Pune. Prasad and his team delivered an e-commerce platform that generated sales in its very first month.\"",
    name: "Rhea Kulkarni",
    role: "Director, E-Commerce Brand",
    avatar: "/images/client-rhea-kulkarni.jpg"
  }
];

export const PRICING_TAB_GROUPS: PricingTabGroup[] = [
  {
    id: "tab-web",
    label: "Website Development",
    tiers: [
      {
        kicker: "STARTER WEBSITE",
        name: "Starter Website",
        desc: "Ideal for new and local service businesses needing a professional, Google-ready online presence quickly.",
        price: "₹11,999",
        period: "/ one-time · 5-7 days",
        features: [
          "Up to 10 custom mobile-first pages",
          "Free 1st-year NVMe Cloud Hosting & SSL",
          "2 Business Email Addresses included",
          "Google Business Profile local map sync",
          "WhatsApp chat & click-to-call buttons",
          "Speed-optimized build (95+ PageSpeed)",
          "365 Days of Post-Launch Support"
        ],
        ctaText: "Choose Starter Website",
        ctaHref: "https://inranktech.com/contact?plan=Starter-Website"
      },
      {
        kicker: "MOST POPULAR IN PUNE",
        name: "Growth Business",
        desc: "For established businesses, doctors and consultancies wanting to generate inbound inquiries from Pune searchers.",
        price: "₹16,999",
        period: "/ one-time · 7-10 days",
        featured: true,
        features: [
          "Up to 20 custom responsive pages",
          "Free 1st-year NVMe Cloud Hosting & SSL",
          "5 Business Email Addresses included",
          "On-page Technical SEO & Pune Schema Markup",
          "Dynamic Blog / News management CMS",
          "Google Analytics 4 & Conversion Event tracking",
          "365 Days Dedicated Senior Support"
        ],
        ctaText: "Choose Growth Business ↗",
        ctaHref: "https://inranktech.com/contact?plan=Growth-Business"
      },
      {
        kicker: "COMMERCIAL SCALE",
        name: "Custom E-Commerce",
        desc: "Full-featured online stores, catalog portals, or custom platforms with complete payment integration.",
        price: "₹21,999",
        period: "/ one-time · 10-15 days",
        features: [
          "Unlimited Products & Category layout",
          "Razorpay, Stripe, UPI & COD payment gateways",
          "Customer Accounts, Cart & Order tracking",
          "E-commerce SEO Architecture & Product Schema",
          "Abandoned Cart recovery via WhatsApp",
          "Inventory Management & Invoicing setup",
          "365 Days Post-Launch SLA Support"
        ],
        ctaText: "Choose Custom E-Commerce",
        ctaHref: "https://inranktech.com/contact?plan=Custom-Ecommerce"
      }
    ]
  },
  {
    id: "tab-seo",
    label: "SEO Retainers",
    tiers: [
      {
        kicker: "LOCAL DOMINANCE",
        name: "Local SEO",
        desc: 'For clinics, retail stores and service companies looking to dominate local Google Maps & "near me" searches.',
        price: "₹11,999",
        period: "/ month · zero lock-in",
        features: [
          "Google Business Profile (GBP) 3-Pack Optimization",
          "15 Target local keywords tracked & optimized",
          "25+ High-authority Pune directory citations",
          "Monthly Google Maps reviews & citation building",
          "On-page technical SEO tune-ups",
          "Monthly Rankings & Direct Call Report"
        ],
        ctaText: "Start Local SEO",
        ctaHref: "https://inranktech.com/contact?plan=Local-SEO"
      },
      {
        kicker: "MOST POPULAR RETAINER",
        name: "Growth SEO",
        desc: "Scaling organic traffic, inbound leads and commercial search queries across Pune & Maharashtra.",
        price: "₹18,999",
        period: "/ month · zero lock-in",
        featured: true,
        features: [
          "Everything in Local SEO Plan included",
          "35 Target commercial & long-tail keywords",
          "2 High-Authority Long-Form SEO Articles (1,500+ w) / mo",
          "Technical Core Web Vitals maintenance & schema",
          "Competitor backlink gap analysis & outreach",
          "AI Search & GEO optimization (ChatGPT, Perplexity citations)",
          "Bi-weekly ranking reports & strategist check-ins"
        ],
        ctaText: "Start Growth SEO ↗",
        ctaHref: "https://inranktech.com/contact?plan=Growth-SEO"
      },
      {
        kicker: "PAN-INDIA DOMINANCE",
        name: "Market Authority SEO",
        desc: "State-wide or pan-India market share across high-volume search queries and competitive verticals.",
        price: "₹27,999",
        period: "/ month · zero lock-in",
        features: [
          "Everything in Growth SEO Plan included",
          "75+ Pan-India & high-difficulty keywords",
          "4 Premium Long-Form Articles + Case Studies / mo",
          "High-authority PR & contextual editorial backlinks",
          "Full Schema Graph (Org, Article, LocalBusiness, FAQ)",
          "Answer Engine Optimization (AEO) for AI engines",
          "Dedicated Senior Growth Lead & weekly sprints"
        ],
        ctaText: "Start Market Authority",
        ctaHref: "https://inranktech.com/contact?plan=Market-Authority-SEO"
      }
    ]
  },
  {
    id: "tab-social",
    label: "Social Media & Reels",
    tiers: [
      {
        kicker: "ORGANIC LAUNCH",
        name: "Social Launch",
        desc: "For businesses wanting an active, professional presence across Instagram and Facebook.",
        price: "₹11,499",
        period: "/ month · zero lock-in",
        features: [
          "12 Custom On-Brand Creatives / month",
          "Monthly Content Calendar & Researched Hashtags",
          "Profile & Bio Conversion Audit",
          "Caption copywriting & comment monitoring",
          "Monthly Performance & Engagement Report"
        ],
        ctaText: "Start Social Launch",
        ctaHref: "https://inranktech.com/contact?plan=Social-Launch"
      },
      {
        kicker: "MOST POPULAR RETAINER",
        name: "Social & Reels Growth",
        desc: "For brands wanting consistent organic customer inquiries and high-reach Instagram Reels.",
        price: "₹16,999",
        period: "/ month · zero lock-in",
        featured: true,
        features: [
          "15 Custom Posts + 6 Trending Reels / mo",
          "Hook Writing, Video Editing & Audio Selection",
          "Google Business Profile SEO updates",
          "Community DM & Lead Comment Engagement",
          "Paid Ad Campaign Setup & A/B testing (Ad spend extra)",
          "Bi-weekly content review & performance check-ins"
        ],
        ctaText: "Start Social & Reels ↗",
        ctaHref: "https://inranktech.com/contact?plan=Social-Reels-Growth"
      },
      {
        kicker: "MULTI-CHANNEL DOMINANCE",
        name: "Brand Scale",
        desc: "Full multi-channel management across Instagram, LinkedIn, Facebook and YouTube Shorts.",
        price: "₹26,999",
        period: "/ month · zero lock-in",
        features: [
          "22 Custom Posts + 10 High-Retention Reels / mo",
          "Multi-channel posting (Instagram, LinkedIn, FB, Shorts)",
          "Full Meta & LinkedIn Ad Strategy Execution",
          "High-converting sales funnel creatives",
          "Fortnightly Growth & Creative Strategy Call"
        ],
        ctaText: "Start Brand Scale",
        ctaHref: "https://inranktech.com/contact?plan=Brand-Scale"
      }
    ]
  }
];

export const FAQS: FaqItem[] = [
  {
    q: "How quickly can Inrank launch our new website?",
    a: "Our Starter Sprint is deployed within 5 to 7 business days. Complex custom builds with e-commerce or dynamic CMS integrations take between 10 and 14 days. We work in dedicated, uninterrupted sprints to meet every launch deadline guaranteed."
  },
  {
    q: "Do we own the website source code and ad accounts?",
    a: "100% yes. From Day 1, you own every line of HTML, CSS, JavaScript, media assets, domain DNS and advertising accounts. We never hold your digital assets hostage or use proprietary lock-in platforms."
  },
  {
    q: "How does Inrank help our business rank #1 on Google in Pune?",
    a: "We combine sub-second page performance (90+ Core Web Vitals) with Google Business Profile 3-Pack optimization, high-authority localized Pune citation building and structured schema graphs. This dual-engine approach ensures Google and generative AI engines (ChatGPT, Perplexity) reward your site over slow competitor templates."
  },
  {
    q: "What is included in the ₹11,999 Starter Sprint?",
    a: "It includes up to 10 custom mobile-first pages, free 1st-year NVMe Cloud Hosting & SSL, 2 business emails, 95+ PageSpeed build, complete technical on-page SEO tags, WhatsApp chat integration, Google Business Profile sync and 365 days of post-launch engineering support."
  },
  {
    q: "Can you manage our Google Ads and Meta campaigns too?",
    a: "Yes. We build high-converting dedicated landing pages and manage paid ad campaigns with strict focus on ROAS and cost-per-qualified-lead. We filter out junk search terms and tune conversion funnels to maximize sales efficiency."
  },
  {
    q: "Where is Inrank located and can we meet in person?",
    a: "Our primary engineering lab is in Baner, Pune, with client meeting desks at FC Road, Shivaji Nagar. We welcome in-person consultations or rapid Google Meet strategy calls at your convenience."
  }
];

export interface ServiceDetailCard {
  idx: string;
  title: string;
  desc: string;
  tags: string[];
  href: string;
}

export interface ServicePillarSection {
  id: string;
  code: "SEO" | "WEB" | "ADS" | "CRO";
  kicker: string;
  statBadge: string;
  countLabel: string;
  title: string;
  desc: string;
  accentBg: string;
  accentFg: string;
  darkSheet?: boolean;
  services: ServiceDetailCard[];
}

export const SERVICE_PILLARS_FULL: ServicePillarSection[] = [
  {
    id: "pillar-1",
    code: "SEO",
    kicker: "PILLAR 01",
    statBadge: "+318% Average Organic Traffic Surge",
    countLabel: "7 Specialized Services",
    title: "Search Engine & AI Discovery Engineering",
    desc: "Dominate Google search results and emerging generative AI answer engines. We execute high-authority local SEO in Pune, Generative Engine Optimization (GEO), Google Business Profile 3-Pack optimization and technical backlink acquisition.",
    accentBg: "var(--mr-cyan)",
    accentFg: "var(--mr-ink)",
    services: [
      {
        idx: "01 / 07",
        title: "SEO Services",
        desc: "Technical search engineering, Core Web Vitals speed optimization and commercial ranking dominance for high-intent queries.",
        tags: ["Technical SEO", "Core Web Vitals", "High-Intent Rank"],
        href: "/services/seo-services"
      },
      {
        idx: "02 / 07",
        title: "AI SEO Services",
        desc: "Optimize your brand to be cited and recommended by ChatGPT, Google AI Overviews, Gemini and Perplexity with verified entity graphs.",
        tags: ["AI Overviews", "Entity Authority", "Generative Search"],
        href: "/services/ai-seo-services"
      },
      {
        idx: "03 / 07",
        title: "GEO & Answer Engines",
        desc: "Specialized Generative Engine Optimization (GEO) engineering structured entity schemas and citations to lead conversational answers.",
        tags: ["Perplexity AI", "Knowledge Graphs", "Zero-Click Answers"],
        href: "/services/geo-seo-agency"
      },
      {
        idx: "04 / 07",
        title: "Google Business Profile (GMB) Optimization",
        desc: "Google Business Profile & Google My Business optimization in Baner, Hinjewadi and Pune to rank top-3 on Google Maps and drive phone calls and walk-ins.",
        tags: ["Google Business Profile", "GMB Optimization", "Google Maps Ranking"],
        href: "/services/google-my-business-services"
      },
      {
        idx: "05 / 07",
        title: "Authority Link Building",
        desc: "Secure high-authority, editorial backlinks that permanently boost your domain rating with zero spam, zero toxic networks and zero PBN risk.",
        tags: ["Editorial Backlinks", "Domain Authority", "Digital PR"],
        href: "/services/link-building-services"
      },
      {
        idx: "06 / 07",
        title: "AI Citations & Entity Graphs",
        desc: "Build authoritative AI ranking citations and structured entity schemas that feed LLM knowledge bases and answer engine discovery.",
        tags: ["Entity Graphs", "Schema.org", "LLM Ingestion"],
        href: "/services/ai-ranking-citations"
      },
      {
        idx: "07 / 07",
        title: "Content Marketing",
        desc: "Authoritative B2B whitepapers, technical articles and SEO content that establish industry authority and convert readers into buyers.",
        tags: ["Technical Whitepapers", "Commercial Copy", "B2B Thought Leadership"],
        href: "/services/content-marketing-services"
      }
    ]
  },
  {
    id: "pillar-2",
    code: "WEB",
    kicker: "PILLAR 02",
    statBadge: "< 1.2s Core Web Vitals Speed",
    countLabel: "7 Specialized Services",
    title: "High-Performance Web Architecture & Engineering",
    desc: "Sub-second web architectures built with semantic HTML5, modern Next.js/React and lightweight WordPress. Engineered to convert casual traffic into qualified buyers with zero layout shift and 90+ Lighthouse scores.",
    accentBg: "var(--mr-magenta)",
    accentFg: "var(--mr-paper)",
    services: [
      {
        idx: "01 / 07",
        title: "Custom Web Development",
        desc: "Sub-second Next.js and modern React web architecture engineered for speed, clean security and 90+ Google Lighthouse performance.",
        tags: ["Next.js / React", "90+ Lighthouse", "API Integration"],
        href: "/services/custom-website-development"
      },
      {
        idx: "02 / 07",
        title: "WordPress Development",
        desc: "Fast, secure enterprise WordPress portals built with lightweight custom themes, zero page-builder bloat and hardened architectures.",
        tags: ["Custom Themes", "Zero Bloat", "Enterprise Security"],
        href: "/services/wordpress-development-services"
      },
      {
        idx: "03 / 07",
        title: "E-Commerce Development",
        desc: "High-conversion online stores engineered for scale, instant search, frictionless checkout funnels and multi-currency global sales.",
        tags: ["Custom Checkout", "Payment Gateways", "High GMV Scale"],
        href: "/services/ecommerce-website-development-company"
      },
      {
        idx: "04 / 07",
        title: "Shopify Store Development",
        desc: "Shopify & Shopify Plus storefronts optimized for mobile conversion speed, custom Liquid engineering and maximum Average Order Value.",
        tags: ["Shopify Plus", "Liquid Architecture", "AOV Optimization"],
        href: "/services/shopify-store-development"
      },
      {
        idx: "05 / 07",
        title: "Mobile App Engineering",
        desc: "Fluid cross-platform iOS and Android mobile applications built with Flutter, offline caching and clean microservice backends.",
        tags: ["Flutter iOS & Android", "Offline First", "Sub-Second Native"],
        href: "/services/mobile-app-development"
      },
      {
        idx: "06 / 07",
        title: "Website Maintenance",
        desc: "Proactive 24/7 security monitoring, daily automated cloud backups, Core Web Vitals speed tuning and SLA-backed engineering updates.",
        tags: ["24/7 Monitoring", "Core Web Vitals SLA", "Daily Backups"],
        href: "/services/website-maintenance-services"
      },
      {
        idx: "07 / 07",
        title: "Landing Page Sprints",
        desc: "Rapid high-conversion landing page sprints engineered specifically for Google Ads and Meta campaigns with sub-second LCP speed.",
        tags: ["Ad Lead Sprints", "A/B Split Testing", "Sub-Second LCP"],
        href: "/services/landing-page-design-services"
      }
    ]
  },
  {
    id: "pillar-3",
    code: "ADS",
    kicker: "PILLAR 03",
    statBadge: "4.8x Average Return on Ad Spend",
    countLabel: "6 Specialized Services",
    title: "Performance Marketing & Paid Acquisition",
    desc: "High-intent paid ad funnels engineered for profitable customer acquisition across Google Search, Performance Max, Meta Ads and LinkedIn with end-to-end CRM attribution and zero wasted ad spend.",
    accentBg: "var(--mr-yellow)",
    accentFg: "var(--mr-ink)",
    services: [
      {
        idx: "01 / 06",
        title: "PPC Management",
        desc: "High-ROI pay-per-click advertising across Google Search, Meta Ads and LinkedIn with profit-first budget allocation and zero waste.",
        tags: ["Multi-Channel PPC", "Server-Side Tracking", "Profit-First ROI"],
        href: "/services/ppc-services"
      },
      {
        idx: "02 / 06",
        title: "Google Ads Agency",
        desc: "Precision Google Search, Performance Max and YouTube Ads management engineered to eliminate junk clicks and harvest buyer intent.",
        tags: ["Google Search Ads", "Performance Max", "Negative Keywords"],
        href: "/services/google-ads-agency"
      },
      {
        idx: "03 / 06",
        title: "Meta & Instagram Ads",
        desc: "High-converting visual ad creatives, lookalike audiences and Conversions API (CAPI) tracking for Instagram & Facebook lead funnels.",
        tags: ["Instagram Lead Gen", "Meta CAPI Tracking", "Creative Velocity"],
        href: "/services/meta-ads-agency"
      },
      {
        idx: "04 / 06",
        title: "LinkedIn B2B Marketing",
        desc: "Account-based marketing (ABM) and thought leadership ads reaching verified enterprise directors and corporate decision-makers.",
        tags: ["B2B Lead Generation", "Account-Based Marketing", "C-Suite Targeting"],
        href: "/services/linkedin-marketing-agency"
      },
      {
        idx: "05 / 06",
        title: "Social Media Growth",
        desc: "Consistent, high-impact brand visual storytelling, video reels and organic audience engagement across LinkedIn and Instagram.",
        tags: ["Brand Storytelling", "Organic Reach", "Reels Production"],
        href: "/services/social-media-marketing-services"
      },
      {
        idx: "06 / 06",
        title: "Influencer Campaigns",
        desc: "Vetted B2B industry voices and niche creator partnerships managed end-to-end for authentic brand endorsement and high attribution.",
        tags: ["Creator Partnerships", "Niche Whitelisting", "Attribution Tracking"],
        href: "/services/influencer-marketing-agency"
      }
    ]
  },
  {
    id: "pillar-4",
    code: "CRO",
    kicker: "PILLAR 04",
    statBadge: "+42% Average Conversion Rate Lift",
    countLabel: "7 Specialized Services",
    title: "Brand Identity & Conversion Rate Optimization (CRO)",
    desc: "Eliminating bounce rates and friction points with high-fidelity Figma user journey prototypes, strategic copywriting and brand identity systems that establish immediate commercial trust and premium market positioning.",
    accentBg: "var(--mr-paper)",
    accentFg: "var(--mr-ink)",
    darkSheet: true,
    services: [
      {
        idx: "01 / 07",
        title: "UI/UX Design Systems",
        desc: "User-tested Figma design systems, interactive prototypes and high-converting wireframes built for enterprise applications.",
        tags: ["Figma Design Systems", "Wireframing", "User Research"],
        href: "/services/ui-ux-design-services"
      },
      {
        idx: "02 / 07",
        title: "Conversion Optimization (CRO)",
        desc: "Data-driven CRO audits, heatmap session recordings and rigorous multivariate A/B testing that lift leads without increasing ad spend.",
        tags: ["A/B Testing", "Heatmap Diagnostics", "Form Friction Fixes"],
        href: "/services/conversion-rate-optimization-services"
      },
      {
        idx: "03 / 07",
        title: "Corporate Logo Design",
        desc: "Distinctive vector logos, typographic systems and comprehensive corporate brand guideline books that command immediate market trust.",
        tags: ["Vector Brand Marks", "Color Systems", "Brand Guidelines"],
        href: "/services/corporate-logo-design"
      },
      {
        idx: "04 / 07",
        title: "Brand Naming Agency",
        desc: "Strategic corporate naming, domain acquisition vetting, linguistic screening and Indian trademark clearance readiness.",
        tags: ["Trademark Screening", "Domain Acquisition", "Brand Positioning"],
        href: "/services/brand-naming-agency"
      },
      {
        idx: "05 / 07",
        title: "Brochure & Collateral",
        desc: "High-impact corporate capability profiles, product catalog architectures and executive sales pitchbooks engineered to close high-ticket deals.",
        tags: ["Corporate Profiles", "Sales Pitchbooks", "Product Catalogs"],
        href: "/services/brochure-design-services"
      },
      {
        idx: "06 / 07",
        title: "Letterhead & Stationery",
        desc: "Professional executive letterheads, digital Microsoft Word templates, invoicing suites and branded corporate envelopes.",
        tags: ["Executive Stationery", "Digital Word Templates", "Invoice Design"],
        href: "/services/letterhead-stationery-design"
      },
      {
        idx: "07 / 07",
        title: "Luxury Business Cards",
        desc: "Tactile, ultra-premium executive visiting cards crafted with 450+ GSM stocks, metallic foil stamping, embossing and spot UV finishes.",
        tags: ["450+ GSM Stocks", "Foil Stamping", "Tactile Finishes"],
        href: "/services/luxury-business-card-design"
      }
    ]
  }
];

export const PRICING_FAQS: FaqItem[] = [
  {
    q: "How fast can you launch our website?",
    a: "Our standard performance-first conversion landing pages go live in 5-7 days. Robust custom marketing websites or Shopify stores are typically completed and launched within 10-14 days with zero quality compromise."
  },
  {
    q: "Do you handle ads, SEO and the website together?",
    a: "Yes. By coordinating search advertising, on-page technical SEO and conversion optimization under one unified development architecture, we eliminate disconnected handoffs so that your entire funnel compounds faster."
  },
  {
    q: "What is the minimum engagement for SEO and Social Retainers?",
    a: "We work on simple 30-day rolling monthly retainers. We do not lock you into rigid annual commitments. We earn your business month-over-month through transparent reporting and measurable ranking gains."
  },
  {
    q: "Do I own the source code, design and domain?",
    a: "100% yes. You retain full intellectual property ownership of all custom code, assets, graphics and domain registrations from day one. We never hold your digital assets hostage."
  },
  {
    q: "Are there any hidden costs, hosting renewals, or extra fees?",
    a: "Zero hidden fees. Every website package includes free 1st-year high-speed cloud hosting and SSL. Renewal after year one is a flat, transparent ₹3,999/year. Additional custom pages are ₹999/page."
  },
  {
    q: "Who will actually build and manage my project?",
    a: "Your project is engineered directly by our senior team in Pune led by Prasad Mhaske. We do not outsource to junior freelancers or non-technical account managers."
  }
];

export interface ColorToken {
  name: string;
  hex: string;
  usage: string;
}

export interface TypographyScaleItem {
  role: string;
  spec: string;
  sample: string;
  note: string;
}

export interface WorkProject {
  slug: string;
  jobNo: string;
  brandName: string;
  sector:
    | "E-Commerce & D2C"
    | "Manufacturing & Engineering"
    | "Healthcare & Medical"
    | "Corporate Finance"
    | "Education & Academics";
  kicker: string;
  title: string;
  subtitle: string;
  desc: string;
  vertical: string;
  deliverables: string;
  metric: string;
  secondaryMetric: string;
  roiSummary: string;
  img: string;
  liveUrl: string;
  caseUrl: string;
  fontFamily: string;
  colors: ColorToken[];
  typography: TypographyScaleItem[];
  quote: string;
  quoteAuthor: string;
  quoteOrg: string;
}

export const WORK_PORTFOLIO: WorkProject[] = [
  {
    slug: "greytothegreen",
    jobNo: "INR-2604",
    brandName: "Grey To The Green",
    sector: "E-Commerce & D2C",
    kicker: "Plant-Powered Biotech & Eco Care",
    title: "Grey To The Green: Plant-Powered Home Care & Biotech Formulations",
    subtitle: "Plant-Powered Home Care, Eco-Friendly Formulations & US EPA-Registered Botanical Solutions",
    desc: "Translating cutting-edge molecular biology (US EPA-registered neem dust-mite eliminator Checkmite) into a high-converting eco-luxury D2C storefront and B2B distributor portal.",
    vertical: "Consumer Packaged Goods (CPG) & Sustainable Bio-Formulations",
    deliverables: "UI/UX Design · Design System · Responsive Web",
    metric: "+340% Inquiries",
    secondaryMetric: "4.8x Avg ROAS",
    roiSummary:
      "Generated 4.8x Average Meta/Google ROAS, secured 3,200+ orders & distributor leads and boosted paid ad conversion rate from 1.2% to 3.8% in 45 days.",
    img: "/portfolio/screenshots/greytothegreen.webp",
    liveUrl: "https://greytothegreen.com/",
    caseUrl: "/work/greytothegreen",
    fontFamily: "Rajdhani & Open Sans",
    colors: [
      { name: "Bio Leaf Lime", hex: "#80b500", usage: "Active Plant Enzymes & Conversion Action (--ltn__secondary-color)" },
      { name: "Botanical Pine Obsidian", hex: "#071c1f", usage: "Natural Brand Authority & Primary Headings (--ltn__primary-color)" },
      { name: "Active Herbal Red", hex: "#cb3421", usage: "EPA Certification Badges & Odor-Off Accents" },
      { name: "Linen Plant Mint", hex: "#acd2d8", usage: "Clean Non-Toxic Storefront Canvas & Surface" }
    ],
    typography: [
      {
        role: "Display Scale",
        spec: "Rajdhani 700 (Botanical Technical Bold)",
        sample: "Aa Bb Cc Dd Ee Ff Gg Hh 0123456789",
        note: "Square-shouldered technical grotesque conveying bio-enzyme engineering and non-toxic efficacy."
      },
      {
        role: "Editorial Body",
        spec: "Open Sans 400/500 (Clean Consumer Reading)",
        sample: "Optimized 1.65 line-height for effortless mobile reading.",
        note: "Friendly neutral typography conveying ingredient transparency and child/pet safety reassurance."
      },
      {
        role: "Technical Data",
        spec: "JetBrains Mono (EPA Bio-Registration Numbers)",
        sample: "0.85s LCP · 99 Perf · 100% Core Web Vitals",
        note: "Monospace clarity for EPA registration numbers, pH indices and active plant enzyme percentages."
      }
    ],
    quote:
      "Inrank bridged scientific rigor with commercial consumer trust. The EPA registration badges and active compound modules increased our paid ad conversion rate from 1.2% to 3.8% within 45 days.",
    quoteAuthor: "Head of Commercial Operations",
    quoteOrg: "Grey To The Green Bangalore"
  },
  {
    slug: "vasroventures",
    jobNo: "INR-2601",
    brandName: "Vasro Ventures",
    sector: "E-Commerce & D2C",
    kicker: "Contemporary Fashion & Lifestyle Apparel",
    title: "Vasro Ventures: Contemporary Fashion & Apparel Storefront",
    subtitle: "D2C Contemporary Apparel & Modern Fashion E-Commerce Storefront",
    desc: "Chic editorial fashion lookbook and digital apparel storefront with fluid category transitions, responsive silhouette guides and Instagram shopping funnels.",
    vertical: "Fashion E-Commerce & Contemporary D2C Apparel",
    deliverables: "UI/UX Design · Design System · Responsive Web",
    metric: "₹120Cr Inventory Scaled",
    secondaryMetric: "4.2x Meta/IG ROAS",
    roiSummary:
      "Generated 4.2x Meta/Instagram ROAS, secured 2,800+ orders and delivered 0.8s mobile performance.",
    img: "/portfolio/screenshots/vasroventures.webp",
    liveUrl: "https://vasroventures.com/",
    caseUrl: "/work/vasroventures",
    fontFamily: "Jost (Futura-Inspired Editorial)",
    colors: [
      { name: "Slate Contemporary Navy", hex: "#27374d", usage: "Editorial Primary Action & Modern Brand Anchor" },
      { name: "Ice Chambray Canvas", hex: "#dde6ed", usage: "Button Contrast Typography & Lookbook Field" },
      { name: "Muted Denim Steel", hex: "#526d82", usage: "Menswear Lookbook Accents & Sub-Navigation" },
      { name: "Editorial Charcoal Noir", hex: "#111111", usage: "Monogram Brand Header & Minimalist Runway Contrast" }
    ],
    typography: [
      {
        role: "Display Scale",
        spec: "Jost 700/800 (High-Impact Fashion Editorial)",
        sample: "Aa Bb Cc Dd Ee Ff Gg Hh 0123456789",
        note: "Refined Futura-inspired proportions tailored for modern menswear & womenswear lookbook titles."
      },
      {
        role: "Editorial Body",
        spec: "Jost 400/500 (Fluid Lookbook Narratives)",
        sample: "Optimized 1.65 line-height for effortless mobile reading.",
        note: "Minimalist letterforms with airy tracking supporting high-aesthetic product narratives and size guides."
      },
      {
        role: "Technical Data",
        spec: "Monaco / Space Mono (SKU Sizes & Garment Codes)",
        sample: "0.85s LCP · 99 Perf · 100% Core Web Vitals",
        note: "Clean monospace alignment for garment barcode IDs, European size matrices (XS-XXL) and inventory SKUs."
      }
    ],
    quote:
      "Inrank built a fluid, mobile-first apparel storefront that showcases our collections with editorial sophistication. Our mobile checkout speed doubled and Instagram ad conversion surged.",
    quoteAuthor: "Founder & Creative Director",
    quoteOrg: "Vasro Ventures"
  },
  {
    slug: "shetkarifoodstuff",
    jobNo: "INR-2598",
    brandName: "Shetkari Foodstuff Pvt Ltd",
    sector: "E-Commerce & D2C",
    kicker: "Agro Commodity Export & International Trade",
    title: "Shetkari Foodstuff: Export E-Commerce Infrastructure",
    subtitle: "Farm-Fresh Produce Export, Cold-Chain Procurement & International Trading (India & Dubai)",
    desc: "Multi-currency farm-fresh produce export infrastructure with targeted GCC search ads and Generative Engine Optimization (GEO) across UAE, Saudi Arabia and Oman.",
    vertical: "Agro Commodity Export & International Cold-Chain Trade",
    deliverables: "UI/UX Design · Design System · Responsive Web",
    metric: "₹18L+ Export GMV",
    secondaryMetric: "₹4.2Cr+ Export Orders",
    roiSummary:
      "Generated ₹4.2Cr+ Export Orders Facilitated, secured 85+ GCC buyer accounts and delivered 1.0s performance.",
    img: "/portfolio/screenshots/shetkarifoodstuff.webp",
    liveUrl: "https://shetkarifoodstuff.com/",
    caseUrl: "/work/shetkarifoodstuff",
    fontFamily: "Roboto Slab & Roboto",
    colors: [
      { name: "Trade Saffron Amber", hex: "#f59e0b", usage: "Primary Export RFQ CTAs & Citrus Commodity Accents" },
      { name: "Deep Agro Forest Green", hex: "#022c22", usage: "APEDA Certification Seal & Agricultural Heritage" },
      { name: "Organic Soil Parchment", hex: "#fdf8ee", usage: "Soil-to-Souk Export Canvas & Card Atmosphere" },
      { name: "Fresh Harvest Green", hex: "#16a34a", usage: "Cold-Chain Reefer Verification & Quality Inspection Marks" }
    ],
    typography: [
      {
        role: "Display Scale",
        spec: "Roboto Slab 700/800 (Agro Commodity Scale)",
        sample: "Aa Bb Cc Dd Ee Ff Gg Hh 0123456789",
        note: "Sturdy slab serifs anchoring international agro trade credibility and farm-to-table export legacy."
      },
      {
        role: "Editorial Body",
        spec: "Roboto 400/500 (Phytosanitary & Export Data)",
        sample: "Optimized 1.65 line-height for effortless mobile reading.",
        note: "Industrial clarity for international cold-chain logistics, APEDA certifications and customs documentation."
      },
      {
        role: "Technical Data",
        spec: "JetBrains Mono (Reefer Tonnage & TEU Codes)",
        sample: "0.85s LCP · 99 Perf · 100% Core Web Vitals",
        note: "Standardized monospace for container metric tons, transit temperatures (+2°C to +4°C) and Dubai port bills."
      }
    ],
    quote:
      "Inrank gave us an international-standard export portal that directly opened doors with supermarket distributors in Dubai and Muscat. The speed and professionalism gave overseas buyers immediate confidence.",
    quoteAuthor: "Managing Director",
    quoteOrg: "Shetkari Foodstuff Trading LLC"
  },
  {
    slug: "cytos",
    jobNo: "INR-2571",
    brandName: "CyTOS Machines",
    sector: "Manufacturing & Engineering",
    kicker: "Precision CNC Machinery & Turnkey SPMs",
    title: "CyTOS Machines: Laboratory PCB CNC Milling Systems",
    subtitle: "Chemical-Free Laboratory PCB CNC Milling Machines & Turnkey SPMs",
    desc: "Chemical-free laboratory PCB milling machines & turnkey SPMs with sub-second React architecture, interactive machine recommendation wizard and technical B2B SEO ranking dominance.",
    vertical: "Precision CNC Machinery & Hardware Automation",
    deliverables: "UI/UX Design · Design System · Responsive Web",
    metric: "+314% Industrial RFQs",
    secondaryMetric: "180+ Machine RFQs",
    roiSummary:
      "Generated 180+ Industrial Machine RFQs, secured #1 Rank across core PCB milling keywords and delivered 0.9s performance.",
    img: "/portfolio/screenshots/cytos.webp",
    liveUrl: "https://cytos.in/",
    caseUrl: "/work/cytos",
    fontFamily: "Roboto & Roboto Mono",
    colors: [
      { name: "Precision Amber Gold", hex: "#d97706", usage: "Primary Tooling CTA & Engineering Accents (--brand-gold)" },
      { name: "Industrial Slate Navy", hex: "#1e293b", usage: "CNC Machine Chassis & Technical Typography" },
      { name: "Gerber Spec Cyan", hex: "#0284c7", usage: "CAD Vector Lines & Spindle RPM Specs (--accent-cyan)" },
      { name: "Cleanroom Laboratory Light", hex: "#f8fafc", usage: "High-Contrast Laboratory Surface Field" }
    ],
    typography: [
      {
        role: "Display Scale",
        spec: "Roboto 900 (Heavy Industrial Sans)",
        sample: "Aa Bb Cc Dd Ee Ff Gg Hh 0123456789",
        note: "Heavyweight geometric sans engineered for high-impact CNC machine series branding and laboratory headlines."
      },
      {
        role: "Editorial Body",
        spec: "Roboto 400/500 (Technical Reading)",
        sample: "Standardized 1.6 line-height for CAD descriptions.",
        note: "Standardized 1.6 line-height engineered for technical CAD descriptions and laboratory specifications."
      },
      {
        role: "Technical Data",
        spec: "Roboto Mono (G-Code & Tolerances)",
        sample: "0.85s LCP · 99 Perf · 100% Core Web Vitals",
        note: "Fixed-width precision for spindle RPM, travel axes (X/Y/Z) and ISO tolerance matrices."
      }
    ],
    quote:
      "Inrank understood our technical buyer mindset. Our CNC and PCB milling machine RFQs tripled within two months and procurement teams from major electronics labs and tier-3 suppliers now reach out directly.",
    quoteAuthor: "Director of Technical Operations",
    quoteOrg: "CyTOS Machines Pune"
  },
  {
    slug: "fludio",
    jobNo: "INR-2560",
    brandName: "Fludio Design",
    sector: "Manufacturing & Engineering",
    kicker: "Architectural Fountains & Aquatic Engineering",
    title: "Fludio Water Solutions: Architectural Fountains & Aquatic Systems",
    subtitle: "Premier Architectural Musical Fountains, DMX 512 Water Features & Municipal Consulting",
    desc: "High-speed architectural fountain catalog with automated DMX 512 dancing water showcases, B2B quotation builder and municipal engineering credibility.",
    vertical: "Architectural Aquatic Engineering & Civic Installations",
    deliverables: "UI/UX Design · Design System · Responsive Web",
    metric: "99 Lighthouse Score",
    secondaryMetric: "₹2.8Cr+ Projects Won",
    roiSummary:
      "Generated ₹2.8Cr+ Commercial Projects Won, secured 45+ civic & developer tenders and delivered 100% mobile performance.",
    img: "/portfolio/screenshots/fludio.webp",
    liveUrl: "https://fludio.in/",
    caseUrl: "/work/fludio",
    fontFamily: "Manrope & Hanken Grotesk",
    colors: [
      { name: "Hydro Wave Cyan", hex: "#58e6ff", usage: "Musical Fountain Waves & Neon Water Accents" },
      { name: "Abyssal Oceanic Navy", hex: "#003345", usage: "Primary Action CTAs & Architectural Depth" },
      { name: "Aquatic Marine Teal", hex: "#006876", usage: "Water Engineering Specs & Secondary Highlights" },
      { name: "Frosted Ice Mist", hex: "#a1efff", usage: "Frosted Glass Cards & Atmospheric Ground" }
    ],
    typography: [
      {
        role: "Display Scale",
        spec: "Manrope 700/800 (Architectural Geometric)",
        sample: "Aa Bb Cc Dd Ee Ff Gg Hh 0123456789",
        note: "Sculptural geometric curves echoing kinetic water fountains and civic musical architecture."
      },
      {
        role: "Editorial Body",
        spec: "Hanken Grotesk 400/500 (Fluid Editorial)",
        sample: "Optimized 1.65 line-height for municipal briefs.",
        note: "Fluid neo-grotesque rhythm providing clean scannability for municipal installation project briefs."
      },
      {
        role: "Technical Data",
        spec: "Space Mono (DMX 512 Nozzle & Flow Specs)",
        sample: "0.85s LCP · 99 Perf · 100% Core Web Vitals",
        note: "Accurate tabular columns for DMX 512 channel addressing, pump horsepower and nozzle choreography."
      }
    ],
    quote:
      "The site Inrank built looks like an international architectural journal. Our clients constantly mention how polished and fast the fountain project portfolio loads during presentation pitches.",
    quoteAuthor: "Principal Architect & Founder",
    quoteOrg: "Fludio Design Pune"
  },
  {
    slug: "hiragrafix",
    jobNo: "INR-2554",
    brandName: "Hira Grafix Solutions",
    sector: "Manufacturing & Engineering",
    kicker: "Luxury Packaging & Commercial Printing",
    title: "HIRAGRAFIX™: Luxury Packaging & Commercial Printing",
    subtitle: "Commercial Printing, Custom Packaging & Corporate Branding Hub (Mumbai Est. 1970)",
    desc: "Luxury rigid box & mono carton packaging portfolio with custom finish previews and B2B corporate procurement lead funnels (Est. 1970 Mumbai).",
    vertical: "Commercial Printing, Rigid Luxury Boxes & B2B Packaging",
    deliverables: "UI/UX Design · Design System · Responsive Web",
    metric: "98/100 Core Web Vitals",
    secondaryMetric: "250+ Corporate Clients",
    roiSummary:
      "Generated 250+ Active Corporate Clients, secured +185% B2B procurement inquiries and delivered 1.1s load speed.",
    img: "/portfolio/screenshots/hiragrafix.webp",
    liveUrl: "https://hiragrafix.com/",
    caseUrl: "/work/hiragrafix",
    fontFamily: "Inter & Open Sans",
    colors: [
      { name: "Electric Print Violet", hex: "#6528f7", usage: "Primary Quote Actions & 3D Offset Press Accents" },
      { name: "Process Cyan Blue", hex: "#44c4d9", usage: "Direct Call CTAs & Precision Plotter Accents" },
      { name: "Industrial Carbon Black", hex: "#0f172a", usage: "Est. 1970 Heritage Badge & Deep Contrast Typography" },
      { name: "Paperboard Iris White", hex: "#f2f0fe", usage: "Luxury Rigid Packaging Canvas Field" }
    ],
    typography: [
      {
        role: "Display Scale",
        spec: "Inter 800 (Craftsman Precision Display)",
        sample: "Aa Bb Cc Dd Ee Ff Gg Hh 0123456789",
        note: "Tight tracking and tall x-height conveying modern commercial printing and luxury packaging authority."
      },
      {
        role: "Editorial Body",
        spec: "Open Sans 400/500 (Finishing & Paper Specs)",
        sample: "Optimized 1.65 line-height for effortless mobile reading.",
        note: "Highly legible neutral letterforms outlining offset, digital and rigid box manufacturing capabilities."
      },
      {
        role: "Technical Data",
        spec: "Space Mono (Paper GSM & Die-Cut Specs)",
        sample: "0.85s LCP · 99 Perf · 100% Core Web Vitals",
        note: "Technical monospacing for paperboard GSM (300-800 GSM), UV foil dimensions and die-line coordinates."
      }
    ],
    quote:
      "Luxury packaging procurement demands flawless visual presentation and material credibility. Inrank gave us a digital platform that honors our 50-year legacy while delivering steady enterprise contracts.",
    quoteAuthor: "Managing Partner",
    quoteOrg: "Hira Grafix Solutions Mumbai"
  },
  {
    slug: "hcpnest",
    jobNo: "INR-2548",
    brandName: "HCP Nest",
    sector: "Healthcare & Medical",
    kicker: "Healthcare Staffing & Medical Recruitment",
    title: "HCPNest: Medical Staffing & Healthcare Talent Network",
    subtitle: "Healthcare Professional (HCP) Recruitment, Medical Careers & Clinical Talent Portal",
    desc: "Dual-sided clinical staffing portal with verified credential intake, candidate onboarding automation and 4-day placement turnaround for hospitals.",
    vertical: "Healthcare Recruitment & Clinical Talent Networks",
    deliverables: "UI/UX Design · Design System · Responsive Web",
    metric: "4.8x Lead Flow",
    secondaryMetric: "1,400+ Applications",
    roiSummary:
      "Generated 1,400+ Clinical Applications, secured 180+ hospital partner intakes and achieved #1 Rank visibility.",
    img: "/portfolio/screenshots/hcpnest.webp",
    liveUrl: "https://hcpnest.com/",
    caseUrl: "/work/hcpnest",
    fontFamily: "Montserrat & Jost",
    colors: [
      { name: "Hospital Royal Blue", hex: "#1967d2", usage: "Primary Portal Action CTAs & Medical Careers" },
      { name: "Verified Medical Green", hex: "#34a853", usage: "Verified Clinical Credentials & Shift Indicators" },
      { name: "Clinical Charcoal Slate", hex: "#202124", usage: "Healthcare Typography & Institutional Headings" },
      { name: "Sterile Ice Blue", hex: "#f0f5f7", usage: "Medical Candidate Grid & Dashboard Canvas Field" }
    ],
    typography: [
      {
        role: "Display Scale",
        spec: "Montserrat 700/800 (Clinical Authority)",
        sample: "Aa Bb Cc Dd Ee Ff Gg Hh 0123456789",
        note: "High-visibility geometric sans commanding clinical authority for healthcare career portals and hospitals."
      },
      {
        role: "Editorial Body",
        spec: "Montserrat 400/500 (Medical Role Specifications)",
        sample: "Optimized 1.65 line-height for effortless mobile reading.",
        note: "Clear typographic hierarchy for doctor shift rotations, nurse vacancies and hospital credential tables."
      },
      {
        role: "Technical Data",
        spec: "Jost / Space Mono (Shift Codes & Licensing)",
        sample: "0.85s LCP · 99 Perf · 100% Core Web Vitals",
        note: "Standardized tabular format for hospital department codes (ICU, CCU), shift stipends and license IDs."
      }
    ],
    quote:
      "Inrank completely transformed our healthcare placement pipeline. Hospital staffing inquiries surged and clinical candidates can apply directly from their phone during hospital break rotations.",
    quoteAuthor: "Head of Talent Acquisition",
    quoteOrg: "HCP Nest India"
  },
  {
    slug: "orthopedicanklefootspecialist",
    jobNo: "INR-2541",
    brandName: "Dr. Shyam Thakkar: ARTICUL8 Clinic",
    sector: "Healthcare & Medical",
    kicker: "Orthopedic Foot & Ankle Surgical Practice",
    title: "Dr. Shyam Thakkar: Orthopedic Foot & Ankle Clinic",
    subtitle: "Advanced Foot & Ankle Reconstruction, Sports Arthroscopy & Deformity Surgery in Pune & Mumbai",
    desc: "Clinical authority portal with surgical schema markup, direct patient WhatsApp appointment booking and top 3 local rankings across Pune & Mumbai.",
    vertical: "Orthopedic Surgery, Sports Medicine & Subspecialized Clinical Practice",
    deliverables: "UI/UX Design · Design System · Responsive Web",
    metric: "Top 3 Google Rankings",
    secondaryMetric: "3,500+ Surgeries",
    roiSummary:
      "Highlighted 3,500+ Successful Surgeries, secured #1 Rank across foot & ankle queries and delivered 0.9s mobile load speed.",
    img: "/portfolio/screenshots/orthopedicanklefootspecialist.webp",
    liveUrl: "https://orthopedicanklefootspecialist.com/",
    caseUrl: "/work/orthopedicanklefootspecialist",
    fontFamily: "Plus Jakarta Sans & Source Sans 3",
    colors: [
      { name: "Surgical Ocean Teal", hex: "#008bb0", usage: "Primary Clinic Booking & Arthroscopy Treatment Signals" },
      { name: "Primary Surgeon Navy", hex: "#1d3557", usage: "Fellowship Surgeon Authority & Hospital Affiliations" },
      { name: "Deep Clinical Slate", hex: "#14243b", usage: "Anatomical Condition Guides & Header Typography" },
      { name: "Sterile Ice Canvas", hex: "#eef8fa", usage: "Orthopedic Recovery Timelines & Accessible Patient Field" }
    ],
    typography: [
      {
        role: "Display Scale",
        spec: "Plus Jakarta Sans 700/800 (Empathetic Medical)",
        sample: "Aa Bb Cc Dd Ee Ff Gg Hh 0123456789",
        note: "Warm contemporary geometry instilling patient calm and surgical confidence for specialized orthopedics."
      },
      {
        role: "Editorial Body",
        spec: "Source Sans 3 400/500 (Accessible Patient Text)",
        sample: "Optimized 1.65 line-height for effortless mobile reading.",
        note: "Engineered specifically for clinical readability, recovery protocols and post-operative instructions."
      },
      {
        role: "Technical Data",
        spec: "Space Mono (Surgical Codes & Clinic Hours)",
        sample: "0.85s LCP · 99 Perf · 100% Core Web Vitals",
        note: "Tabular accuracy for surgery procedure codes, consultation time slots and emergency clinic lines."
      }
    ],
    quote:
      "Patients frequently tell me how easy it was to find my clinic on Google and book an appointment with one tap. Inrank understood how to build trust for a specialized surgical practice.",
    quoteAuthor: "Dr. Shyam Thakkar",
    quoteOrg: "Consultant Foot & Ankle Surgeon, Pune & Mumbai"
  },
  {
    slug: "dravyafinancial",
    jobNo: "INR-2532",
    brandName: "Dravya Financial Solutions",
    sector: "Corporate Finance",
    kicker: "Corporate Capital & Structured Debt Advisory",
    title: "Dravya Financial Solutions: Enterprise Capital Advisory Portal",
    subtitle: "Corporate Financial Services, Structured Debt Syndication & Working Capital Advisory",
    desc: "Institutional financial architecture for corporate debt syndication, JDA funding and working capital advisory with automated deal qualification filters.",
    vertical: "Institutional Corporate Finance & Capital Syndication",
    deliverables: "UI/UX Design · Design System · Responsive Web",
    metric: "₹45Cr+ Inquiries",
    secondaryMetric: "₹120Cr+ Pipeline",
    roiSummary:
      "Generated ₹45Cr+ Capital Inquiries Influenced and ₹120Cr+ institutional deal pipeline.",
    img: "/portfolio/screenshots/dravyafinancial.webp",
    liveUrl: "https://dravyafinancial.com/",
    caseUrl: "/work/dravyafinancial",
    fontFamily: "Work Sans & JetBrains Mono",
    colors: [
      { name: "Deep Forest Teal", hex: "#1c4b42", usage: "Institutional Authority & Primary Button Ground" },
      { name: "Chartreuse Action Lime", hex: "#b4e717", usage: "Executive Consultation CTA & High-Conversion Funnel" },
      { name: "Boardroom Cream Canvas", hex: "#f6f5f2", usage: "Tabular Capital Sheets & Institutional Surface" },
      { name: "Executive Obsidian", hex: "#181512", usage: "Wood-Grain Corporate Ground & Dark Navigation" }
    ],
    typography: [
      {
        role: "Display Scale",
        spec: "Work Sans 700/800 (Executive Authority)",
        sample: "Aa Bb Cc Dd Ee Ff Gg Hh 0123456789",
        note: "Clean grotesque letterforms projecting institutional trust and corporate debt syndication leadership."
      },
      {
        role: "Editorial Body",
        spec: "Work Sans 400/500 (Institutional Reading)",
        sample: "Optimized 1.65 line-height for advisory briefings.",
        note: "Modern geometric proportions ensuring maximum legibility across advisory service briefings and client agreements."
      },
      {
        role: "Technical Data",
        spec: "JetBrains Mono (Crores & Syndicate Capital Data)",
        sample: "0.85s LCP · 99 Perf · 100% Core Web Vitals",
        note: "Tabular lining figures for multi-crore working capital ranges, NBFC debt matrices and loan yields."
      }
    ],
    quote:
      "Inrank gave Dravya an institutional-grade digital touchpoint that immediately commands respect from corporate promoters and banking consortiums. The quality of our deal pipeline increased tenfold.",
    quoteAuthor: "Managing Director",
    quoteOrg: "Dravya Financial Solutions Mumbai"
  },
  {
    slug: "riituinstitution",
    jobNo: "INR-2525",
    brandName: "Riitu Institution",
    sector: "Education & Academics",
    kicker: "CA, Commerce & Academic Coaching Academy",
    title: "Riitu Institution: Student Admissions & Coaching Academy",
    subtitle: "Concept-Based Academic Coaching for CA Foundation, Commerce & School Boards in Navi Mumbai",
    desc: "Scalable education portal for CA Foundation, CS and commerce coaching with course discovery, entrance exam prep funnels and 12,000+ student inquiries.",
    vertical: "Professional Education, CA Coaching & Academic Excellence",
    deliverables: "UI/UX Design · Design System · Responsive Web",
    metric: "12,000+ Enrolment Inquiries",
    secondaryMetric: "98% Pass Distinction",
    roiSummary:
      "Achieved 98% Pass Distinction Rate showcase, 650+ demo batch bookings and 3.8x campaign performance.",
    img: "/portfolio/screenshots/riituinstitution.webp",
    liveUrl: "https://riituinstitution.com/",
    caseUrl: "/work/riituinstitution",
    fontFamily: "Poppins & Inter",
    colors: [
      { name: "Scholastic Gold Ochre", hex: "#dca416", usage: "Primary Demo Booking CTA & Batch Distinction Accents" },
      { name: "Academic Pine Green", hex: "#083f20", usage: "Institutional Crest Shield & Academic Authority Anchor" },
      { name: "Bronze Amber Wood", hex: "#85550e", usage: "Faculty Profiles & Course Curriculum Headings" },
      { name: "Campus Warm Ivory", hex: "#fdf8ee", usage: "Admissions Banner Ground & Ranker Callout Background" }
    ],
    typography: [
      {
        role: "Display Scale",
        spec: "Poppins 600/700 (Academic Distinction)",
        sample: "Aa Bb Cc Dd Ee Ff Gg Hh 0123456789",
        note: "Open geometric circles and friendly presence tailored for student motivation and CA coaching leadership."
      },
      {
        role: "Editorial Body",
        spec: "Inter 400/500 (Syllabus & Commerce Modules)",
        sample: "Optimized 1.65 line-height for effortless mobile reading.",
        note: "Dense, clear structural rhythm for comprehensive CA Foundation exam modules and batch timetables."
      },
      {
        role: "Technical Data",
        spec: "Space Mono (Batch Timings & Passing Scores)",
        sample: "0.85s LCP · 99 Perf · 100% Core Web Vitals",
        note: "Precision digits for student rank percentages, demo batch hours and scholarship qualification cutoffs."
      }
    ],
    quote:
      "Our admissions team had their most successful intake season thanks to Inrank’s conversion-engineered landing pages and hyper-targeted local ad management.",
    quoteAuthor: "Academic Director",
    quoteOrg: "Riitu Institution Navi Mumbai"
  }
];
