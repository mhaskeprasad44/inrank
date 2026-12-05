export interface CaseBenchmark {
  label: string;
  before: string;
  after: string;
  delta: string;
}

export interface CaseTier {
  tier: string;
  title: string;
  desc: string;
}

export interface CaseStudyReport {
  bottleneck: string;
  scope: string[];
  tiers: CaseTier[];
  benchmarks: CaseBenchmark[];
  bottomLine: string;
}

export const CASE_STUDY_REPORTS: Record<string, CaseStudyReport> = {
  greytothegreen: {
    bottleneck:
      "Consumer skepticism around 'greenwashing' caused a 78% drop-off on product pages. Customers didn't believe the formulations were truly chemical-free and slow mobile Shopify themes dragged conversion rates down to 1.1% on paid Instagram traffic.",
    scope: [
      "High-speed responsive D2C storefront with instant add-to-cart flows",
      "Product & Review JSON-LD schema for rich Google search snippets",
      "Active compound transparency modules & EPA registration display",
      "Omnichannel conversion rate optimization (CRO) funnel",
      "Meta CAPI & Google Ads high-ROAS attribution telemetry"
    ],
    tiers: [
      {
        tier: "Tier 01",
        title: "Bio-Trust Schema Tier",
        desc: "Product & Review JSON-LD schema showing authentic EPA registration badges and star ratings in Google search."
      },
      {
        tier: "Tier 02",
        title: "Headless Commerce Speed",
        desc: "Sub-second mobile commerce storefront with instant slide-out cart and sticky buy CTA eliminating checkout friction."
      },
      {
        tier: "Tier 03",
        title: "Ingredient Transparency",
        desc: "Scientific breakdown modules highlighting active bio-enzymes, safety certifications and child/pet safety."
      },
      {
        tier: "Tier 04",
        title: "Full Funnel Attribution",
        desc: "Meta Ads conversion API (CAPI) & GA4 e-commerce attribution tracking cohort repeat purchase rates."
      }
    ],
    benchmarks: [
      { label: "Largest Contentful Paint (LCP)", before: "4.1s", after: "0.92s", delta: "+77% Faster" },
      { label: "Mobile PageSpeed Score", before: "41 / 100", after: "98 / 100", delta: "+139% Boost" },
      { label: "Storefront Conversion Rate", before: "1.1%", after: "3.8%", delta: "+245% Lift" },
      { label: "Blended Paid ROAS", before: "1.9x", after: "4.8x", delta: "+152% Margin" }
    ],
    bottomLine:
      "Grey To The Green achieved profitability on first-order customer acquisition, scaling from ₹4L to ₹26L in monthly gross merchandise volume while generating over 3,200 recurring consumer orders."
  },
  vasroventures: {
    bottleneck:
      "Fashion e-commerce requires emotional visual pull and effortless mobile shopping. Vasro's previous Shopify theme suffered from layout shifts, blurry product zoom and sluggish category filtering, resulting in high shopping cart abandonment on mobile Instagram traffic.",
    scope: [
      "High-performance mobile e-commerce catalog with instant category filtering",
      "Product & Offer JSON-LD schema for Google Shopping & rich search snippets",
      "Sub-second image CDN optimization with WebP/AVIF asset compression",
      "Friction-free slide-out cart and accelerated checkout funnel",
      "Meta Ads CAPI & Instagram conversion tracking integration"
    ],
    tiers: [
      {
        tier: "Tier 01",
        title: "Product Rich Schema",
        desc: "Product, Offer & AggregateRating JSON-LD schema showing real-time price and stock status in Google Shopping."
      },
      {
        tier: "Tier 02",
        title: "Zero-CLS Lookbook Engine",
        desc: "Zero-layout-shift (CLS: 0.00) responsive lookbook loading high-resolution apparel imagery in 0.8s."
      },
      {
        tier: "Tier 03",
        title: "Accelerated Mobile Cart",
        desc: "1-Tap size selector and slide-out checkout reducing cart drop-off by 38% across mobile viewports."
      },
      {
        tier: "Tier 04",
        title: "Instagram Attribution",
        desc: "Meta Pixel, Conversions API (CAPI) and Google Analytics 4 integration tracking visual lookbook engagement."
      }
    ],
    benchmarks: [
      { label: "Largest Contentful Paint (LCP)", before: "4.8s", after: "0.82s", delta: "+82% Faster" },
      { label: "Mobile PageSpeed Score", before: "36 / 100", after: "99 / 100", delta: "+175% Boost" },
      { label: "Checkout Abandonment Rate", before: "72%", after: "44%", delta: "-38% Drop-off" },
      { label: "Blended Paid ROAS", before: "1.8x", after: "4.2x", delta: "+133% Profitability" }
    ],
    bottomLine:
      "Vasro Ventures scaled into a multi-crore contemporary fashion brand, shipping over 2,800 monthly orders nationwide with a 4.2x blended ROAS across Instagram and Google Performance Max campaigns."
  },
  shetkarifoodstuff: {
    bottleneck:
      "Middle East supermarket chains and commodity brokers in Dubai's Al Aweer market require verified APEDA certifications, cold-chain temperature logs and phytosanitary documentation. Shetkari's previous site had no international edge CDN, loading too slowly in Dubai and lacking credibility.",
    scope: [
      "Global fresh produce export catalog with cold-chain specifications",
      "Multi-currency RFQ intake funnel with container volume calculators",
      "Global Edge CDN acceleration for instant Middle East load speeds",
      "APEDA & international food safety compliance presentation",
      "Multi-language export brochure downloads and documentation desk"
    ],
    tiers: [
      {
        tier: "Tier 01",
        title: "Global Trade Schema",
        desc: "Corporation & WholesaleStore JSON-LD schema showcasing international trade credentials and APEDA certification."
      },
      {
        tier: "Tier 02",
        title: "Gulf Edge Acceleration",
        desc: "Cloudflare Edge CDN deployment ensuring under 1.0s page load times across Dubai, Sharjah and Gulf regions."
      },
      {
        tier: "Tier 03",
        title: "Bulk Container Calculator",
        desc: "Multi-currency bulk RFQ calculator estimating metric tons, reefer container configurations and shipping windows."
      },
      {
        tier: "Tier 04",
        title: "Direct Trade Desk",
        desc: "Direct WhatsApp Business API routing connecting buyers directly with Shetkari's export trade desk."
      }
    ],
    benchmarks: [
      { label: "LCP in Dubai", before: "5.2s", after: "0.92s", delta: "+82% Faster" },
      { label: "Mobile PageSpeed Score", before: "40 / 100", after: "98 / 100", delta: "+145% Boost" },
      { label: "Overseas Bulk RFQs", before: "2 / mo", after: "24+ / mo", delta: "+1,100% Lift" },
      { label: "Export Container Throughput", before: "8 / mo", after: "32 / mo", delta: "4x Growth" }
    ],
    bottomLine:
      "Shetkari quadrupled its monthly reefer container shipments to UAE, Oman and Qatar ports, securing recurring annual supply contracts worth over ₹4.2Cr with major Gulf hypermarket chains."
  },
  cytos: {
    bottleneck:
      "Hardware procurement engineers from aerospace, defense and IoT research labs previously had to download bulky 40MB PDF catalogs to view spindle RPM, drilling tolerances and working area specs. Mobile usability was 0%, leading to an 82% bounce rate and invisible organic search placement.",
    scope: [
      "Technical B2B machine catalog with Gerber/CAD specification matrix",
      "1-click RFQ generator with instant engineering WhatsApp routing",
      "Product & IndustrialEngineering JSON-LD structured data architecture",
      "Hyperlocal and national B2B SEO targeting electronics manufacturing clusters",
      "Fast interactive machine comparison engine with zero bloat"
    ],
    tiers: [
      {
        tier: "Tier 01",
        title: "Entity & Discovery Layer",
        desc: "IndustrialEngineering & Product JSON-LD schema linking ISO tolerances and machine classes to Google's knowledge graph."
      },
      {
        tier: "Tier 02",
        title: "Edge Performance Engine",
        desc: "Edge-rendered interactive CAD/Gerber comparison engine with optimized WebP imagery loading in 0.9s with zero CLS."
      },
      {
        tier: "Tier 03",
        title: "High-Intent RFQ Routing",
        desc: "1-Click RFQ configurator routing technical specifications directly to CyTOS machine tooling engineers on WhatsApp."
      },
      {
        tier: "Tier 04",
        title: "Attribution Telemetry",
        desc: "GA4 custom event funnels tracking specification downloads, drawing submissions and Pan-India manufacturing cluster visits."
      }
    ],
    benchmarks: [
      { label: "Largest Contentful Paint (LCP)", before: "4.2s", after: "0.9s", delta: "+78% Faster" },
      { label: "Mobile PageSpeed Score", before: "38 / 100", after: "98 / 100", delta: "+157% Boost" },
      { label: "Interaction to Next Paint (INP)", before: "310ms", after: "12ms", delta: "Sub-15ms Real-Time" },
      { label: "Organic Search Visibility", before: "Unranked", after: "#1 Pan-India", delta: "Dominant Position" }
    ],
    bottomLine:
      "Within 60 days of deploying the Inrank 2.0 architecture, CyTOS Machines closed 14 high-ticket laboratory SPM contracts across Pune, Bangalore and Hyderabad hardware corridors, recovering 100% of their digital investment in the first cycle."
  },
  fludio: {
    bottleneck:
      "Fludio's kinetic musical water installations represent multi-crore civic investments, yet their previous web presence suffered from heavy video files taking 8+ seconds to load on mobile. Municipal tender officers and resort developers abandoned the page before witnessing their DMX 512 choreography.",
    scope: [
      "High-performance visual project showcase with smooth media playback",
      "Commercial proposal intake funnel with project specification filters",
      "Architectural & Engineering structured data architecture",
      "National SEO targeting municipal and commercial landscape architects",
      "Sub-second mobile media optimization engine"
    ],
    tiers: [
      {
        tier: "Tier 01",
        title: "Municipal Schema Tier",
        desc: "ArchitecturalService JSON-LD schema targeting civic tenders, smart cities and municipal authorities."
      },
      {
        tier: "Tier 02",
        title: "Edge Media Pipeline",
        desc: "Adaptive WebP/AVIF media pipeline streaming architectural video frames with zero CLS or mobile buffering."
      },
      {
        tier: "Tier 03",
        title: "Specification Intake Desk",
        desc: "Project specification intake wizard filtering water body dimensions, nozzle counts and DMX automation."
      },
      {
        tier: "Tier 04",
        title: "Direct Engineering Line",
        desc: "Direct architectural WhatsApp channel linking civic contractors with Fludio's chief engineering lead."
      }
    ],
    benchmarks: [
      { label: "Largest Contentful Paint (LCP)", before: "5.4s", after: "0.8s", delta: "+85% Faster" },
      { label: "Mobile PageSpeed Score", before: "31 / 100", after: "99 / 100", delta: "+219% Boost" },
      { label: "Video Portfolio Load Delay", before: "8.2s", after: "0.3s", delta: "Near Instant" },
      { label: "Municipal Tender Shortlists", before: "1-2 / yr", after: "9 won", delta: "+350% Growth" }
    ],
    bottomLine:
      "Fludio secured ₹2.8Cr+ in confirmed municipal and luxury hospitality contracts within 90 days of launch, including landmark musical fountain projects for smart city developments."
  },
  hiragrafix: {
    bottleneck:
      "Despite 50 years of heritage in South Mumbai, Hira Grafix had zero digital organic visibility. Next-generation brand procurement managers from FMCG, cosmetics and jewelry were choosing inferior online printers because Hira's offline reputation was invisible on Google.",
    scope: [
      "B2B print capability showcase covering digital, offset, packaging & gifting",
      "Instant quotation request module with blueprint and artwork upload",
      "High-speed offset & digital material catalog with GSM selectors",
      "Local Google 3-Pack domination across Mumbai commercial hubs",
      "Legacy heritage timeline and manufacturing facility video showcase"
    ],
    tiers: [
      {
        tier: "Tier 01",
        title: "Local Authority Schema",
        desc: "LocalBusiness & Manufacturing JSON-LD schema establishing historic entity authority in Mumbai & Pan-India."
      },
      {
        tier: "Tier 02",
        title: "Digital Showroom Pipeline",
        desc: "Interactive packaging showroom showcasing rigid boxes, UV foil stamping and mono-cartons in sub-second WebP."
      },
      {
        tier: "Tier 03",
        title: "Blueprint Intake Desk",
        desc: "Instant blueprint & artwork upload funnel generating automated technical quotation requests."
      },
      {
        tier: "Tier 04",
        title: "B2B Search Dominance",
        desc: "Targeted B2B search campaigns capturing pharmaceutical packaging and corporate festive gifting queries."
      }
    ],
    benchmarks: [
      { label: "Largest Contentful Paint (LCP)", before: "4.5s", after: "1.0s", delta: "+77% Faster" },
      { label: "Mobile PageSpeed Score", before: "39 / 100", after: "98 / 100", delta: "+151% Boost" },
      { label: "Monthly Search Impressions", before: "1.2k", after: "38k", delta: "+3,060% Lift" },
      { label: "High-Ticket Packaging RFQs", before: "3 / mo", after: "35+ / mo", delta: "+1,066% Growth" }
    ],
    bottomLine:
      "The platform secured over 250 active enterprise corporate contracts, cementing Hira Grafix as the premier packaging partner for leading luxury perfume, jewelry and confectionery brands."
  },
  hcpnest: {
    bottleneck:
      "Hospitals facing acute nursing and doctor shortages needed qualified resumes in under 48 hours. HCP Nest's legacy job board was slow, had poor mobile filters and lost 65% of medical applicants midway through multi-page registration forms.",
    scope: [
      "Interactive medical job search engine with specialty and location filtering",
      "1-click candidate application workflow with resume parsing integration",
      "Google Jobs structured data architecture",
      "Hospital HR talent inquiry desk with automated SMS alerts",
      "Healthcare compliance & credential verification badge system"
    ],
    tiers: [
      {
        tier: "Tier 01",
        title: "Google Jobs Schema",
        desc: "MedicalOrganization & JobPosting JSON-LD schema indexing open hospital positions directly into Google Jobs."
      },
      {
        tier: "Tier 02",
        title: "1-Click Mobile Intake",
        desc: "1-click mobile resume submission with automated WhatsApp credential verification for busy clinical staff."
      },
      {
        tier: "Tier 03",
        title: "Real-Time Specialty Filter",
        desc: "Instant specialty & city filter (ICU, Cardiology, Orthopedics) loading results in under 1 second."
      },
      {
        tier: "Tier 04",
        title: "Hospital HR Desk",
        desc: "Employer dashboard allowing hospital HR teams to review verified credentials and request interviews directly."
      }
    ],
    benchmarks: [
      { label: "Largest Contentful Paint (LCP)", before: "3.9s", after: "0.95s", delta: "+75% Faster" },
      { label: "Mobile PageSpeed Score", before: "44 / 100", after: "97 / 100", delta: "+120% Boost" },
      { label: "Application Completion Rate", before: "18%", after: "64%", delta: "+255% Lift" },
      { label: "Hospital Placement Turnaround", before: "14 days", after: "4 days", delta: "-71% Delay" }
    ],
    bottomLine:
      "HCP Nest grew its hospital employer network from 30 to over 180 leading tertiary care centers and diagnostic laboratories, processing over 1,400 verified clinical applications per quarter."
  },
  orthopedicanklefootspecialist: {
    bottleneck:
      "Patients suffering from complex ankle fractures, flatfoot deformities and diabetic foot complications were struggling to find dedicated subspecialists, frequently ending up with general practitioners. Dr. Thakkar's website lacked medical structured schema, making his clinic invisible in local map packs.",
    scope: [
      "Mobile-first medical clinic layout with 1-tap phone and direct WhatsApp consultation",
      "Physician & MedicalCondition JSON-LD schema for Google Medical Knowledge Graph",
      "Comprehensive surgical condition directory with recovery timelines",
      "Local Google 3-Pack and Google Maps authority optimization",
      "Multilingual patient inquiry routing and location finder"
    ],
    tiers: [
      {
        tier: "Tier 01",
        title: "Medical Schema Tier",
        desc: "Physician, MedicalCondition & MedicalClinic JSON-LD schema integrating with Google's Medical Knowledge Graph."
      },
      {
        tier: "Tier 02",
        title: "Patient-First Ergonomics",
        desc: "1-Tap mobile appointment desk connecting patients with clinical reception via WhatsApp and direct call."
      },
      {
        tier: "Tier 03",
        title: "Condition Education Hub",
        desc: "Condition-specific recovery guides and patient education modules answering common surgical FAQs."
      },
      {
        tier: "Tier 04",
        title: "Google 3-Pack Capture",
        desc: "Google 3-Pack optimization targeting Pune (Baner, Aundh, Kothrud) and Mumbai (Dadar, Bandra) medical clusters."
      }
    ],
    benchmarks: [
      { label: "Largest Contentful Paint (LCP)", before: "3.8s", after: "0.88s", delta: "+76% Faster" },
      { label: "Mobile PageSpeed Score", before: "42 / 100", after: "99 / 100", delta: "+135% Boost" },
      { label: "Google Map Call Volume", before: "18 / mo", after: "145+ / mo", delta: "+705% Lift" },
      { label: "Surgical Consultations", before: "12 / mo", after: "68+ / mo", delta: "+466% Growth" }
    ],
    bottomLine:
      "Dr. Thakkar achieved undisputed #1 search rankings across Pune and Mumbai for specialized foot and ankle surgical queries, expanding his clinical operating schedule to full surgical capacity."
  },
  dravyafinancial: {
    bottleneck:
      "Mid-market corporate promoters and industrial CEOs seeking ₹5Cr to ₹50Cr working capital or debt syndication were arriving at a slow, generic corporate site that looked like an unverified broker. High-net-worth deal inquiries leaked to Big-4 advisors due to a lack of institutional digital authority.",
    scope: [
      "High-speed responsive institutional finance portal with corporate loan qualification desk",
      "FinancialService & Organization JSON-LD entity schema",
      "Encrypted deal briefing intake funnel with instant executive routing",
      "B2B commercial search optimization across key industrial belts",
      "Executive brand identity and presentation system"
    ],
    tiers: [
      {
        tier: "Tier 01",
        title: "Entity Authority Tier",
        desc: "FinancialService & Organization JSON-LD entity schema validating RBI and banking consortium syndication credentials."
      },
      {
        tier: "Tier 02",
        title: "Institutional Performance",
        desc: "Sub-second responsive institutional portal featuring a confidential, encrypted corporate debt qualification desk."
      },
      {
        tier: "Tier 03",
        title: "Executive Intake Funnel",
        desc: "Direct routing to senior investment bankers via confidential 15-minute scheduled briefing workflows."
      },
      {
        tier: "Tier 04",
        title: "Regional Search Capture",
        desc: "High-intent B2B search campaigns targeting CFOs and treasury heads across Mumbai, Pune and Gujarat corridors."
      }
    ],
    benchmarks: [
      { label: "Largest Contentful Paint (LCP)", before: "3.6s", after: "0.85s", delta: "+76% Faster" },
      { label: "Mobile PageSpeed Score", before: "45 / 100", after: "99 / 100", delta: "+120% Boost" },
      { label: "Interaction to Next Paint (INP)", before: "210ms", after: "15ms", delta: "Sub-20ms Response" },
      { label: "High-Net-Worth Deal Inquiries", before: "2-3 / mo", after: "28+ / mo", delta: "+833% Inflow" }
    ],
    bottomLine:
      "The institutional redesign established Dravya as an authoritative syndication partner in West India, directly influencing ₹45Cr+ in active corporate mandate discussions with private industrial conglomerates."
  },
  riituinstitution: {
    bottleneck:
      "Education coaching in Navi Mumbai is intensely competitive. During admission cycles, parents and students research coaching centers late at night on mobile phones. Riitu's previous website took 6 seconds to load and had no clear demo booking CTA, causing massive ad spend wastage.",
    scope: [
      "Interactive course catalog with curriculum breakdown and demo booking",
      "Lead generation funnel with automated WhatsApp counseling alerts",
      "EducationalOrganization JSON-LD structured data architecture",
      "Geo-targeted local PPC and Meta Ads student acquisition funnels",
      "Student testimonial and ranker hall-of-fame showcase"
    ],
    tiers: [
      {
        tier: "Tier 01",
        title: "Education Schema Tier",
        desc: "EducationalOrganization & Course JSON-LD schema showing course timetables and teacher qualifications in search results."
      },
      {
        tier: "Tier 02",
        title: "Sub-Second Admissions Flow",
        desc: "1-Click 'Book Free Concept Demo Class' landing page funnel engineered for sub-second mobile interactions."
      },
      {
        tier: "Tier 03",
        title: "Counselor Alert System",
        desc: "Automated WhatsApp notification connecting parents with senior academic counselors within 5 minutes."
      },
      {
        tier: "Tier 04",
        title: "Hyperlocal Ad Targeting",
        desc: "Hyperlocal Google Ads and Meta campaigns geo-fenced to high-density student residential hubs in Navi Mumbai."
      }
    ],
    benchmarks: [
      { label: "Largest Contentful Paint (LCP)", before: "4.6s", after: "0.98s", delta: "+78% Faster" },
      { label: "Mobile PageSpeed Score", before: "35 / 100", after: "97 / 100", delta: "+177% Boost" },
      { label: "Cost Per Qualified Lead", before: "₹850", after: "₹240", delta: "-71% Reduction" },
      { label: "Admission Batch Capacity", before: "65%", after: "100% Full", delta: "Sold Out Batches" }
    ],
    bottomLine:
      "Riitu Institution filled all CA Foundation and Commerce batches to 100% capacity within 3 weeks of the admissions campaign launch while slashing their lead acquisition cost by 71%."
  }
};
