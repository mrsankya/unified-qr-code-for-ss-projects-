// =========================================================================
// SAS PROJECTS & TECH SOLUTIONS — UNIFIED DIGITAL PORTAL & SMART QR SYSTEM DATA
// Founders: Sanket Bhende (Lead Architect) & Sakshi Patil (Tech Specialist)
// =========================================================================

const PORTAL_CONFIG = {
  brandName: "SAS Projects & Tech Solutions",
  brandBadge: "Digital Studio & Tech Solutions",
  tagline: "High-Conversion 3D Websites, Smart QR Systems & Next-Gen Tech Solutions",
  bio: "We craft immersive 3D digital experiences, table-to-cloud QR ecosystems, and custom tech solutions that accelerate modern brands.",
  location: "Maharashtra, India • Global Remote",
  availability: "Available for New Projects & Collaborations",
  livePortalUrl: "https://ss-projects.pages.dev",
  upiId: "sanketbhende0@okhdfcbank",
  upiName: "Sanket Bhende (SAS Projects & Tech Solutions)",
  portfolioUrl: "https://sanket-portfolio-211.pages.dev/",

  // Two Founders (Sakshi Patil first, Sanket Bhende Founder)
  founders: [
    {
      id: "sakshi",
      name: "Sakshi Patil",
      title: "Co-Founder & Tech Specialist",
      specialty: "Computer Science Engineering • Software Systems",
      phone: "+91 9579453006",
      phoneRaw: "9579453006",
      whatsapp: "919579453006",
      email: "",
      linkedin: "https://www.linkedin.com/in/sakshipatil-cse",
      instagram: "",
      instagramHandle: "",
      portfolio: "",
      image: "assets/sakshi_patil.jpg",
      badge: "Co-Founder"
    },
    {
      id: "sanket",
      name: "Sanket Bhende",
      title: "Founder & Web Architect",
      specialty: "Full-Stack • 3D Creative Dev • System Architecture",
      phone: "+91 9822725265",
      phoneRaw: "9822725265",
      whatsapp: "919822725265",
      email: "sanketbhende0@gmail.com",
      linkedin: "https://www.linkedin.com/in/mrsankya/",
      instagram: "https://www.instagram.com/sankya.ai",
      instagramHandle: "@sankya.ai",
      portfolio: "https://sanket-portfolio-211.pages.dev/",
      image: "assets/sanket_bhende.jpeg",
      badge: "Founder"
    }
  ],

  // Expert Developers
  experts: [
    {
      id: "shreyansh",
      name: "Shreyansh Dixit",
      title: "Expert Full-Stack & AI Developer",
      specialty: "PERN • Python • RAG & LangGraph • PostgreSQL • Docker",
      phone: "+91 99367103853",
      phoneRaw: "99367103853",
      whatsapp: "9199367103853",
      email: "krishnadixit0808@gmail.com",
      github: "https://github.com/Shreyansh927",
      linkedin: "https://www.linkedin.com/in/shreyanshdixit0808/",
      portfolio: "https://shreyansh-portfolio-sw0a.onrender.com/",
      image: "assets/shreyansh_dixit.jpg",
      badge: "Expert Dev"
    }
  ]
};

const SERVICES_DATA = [
  {
    id: "smart-qr",
    title: "Smart All-in-One QR Systems",
    icon: "qr-code",
    desc: "Custom QR landing hubs for cafés, restaurants & businesses. Seamlessly integrates digital menu, 1-tap UPI payment, Wi-Fi auto-connect, and Google Review boosters.",
    badge: "High Demand 🔥"
  },
  {
    id: "3d-web",
    title: "3D & Interactive Web Experiences",
    icon: "box",
    desc: "Next-gen immersive 3D websites using Three.js, Spline, and WebGL that captivate visitors and multiply client engagement.",
    badge: "Signature"
  },
  {
    id: "full-stack",
    title: "Full-Stack Web & SaaS Apps",
    icon: "layers",
    desc: "Modern React, Node.js, Vite & Tailwind applications with clean database architectures, seamless APIs, and blazing speed.",
    badge: "Scalable"
  },
  {
    id: "business-growth",
    title: "AI Review & Rating Boosters",
    icon: "sparkles",
    desc: "Frictionless rating engines that skyrocket business Google Reviews and shield establishments from negative public feedback.",
    badge: "Growth Hack"
  }
];

// All 10 Deployed Cloudflare Pages Projects Available for Live Embedding & Interactive Preview
const ALL_PROJECTS_DATA = [
  {
    id: "sanket-3d-portfolio",
    title: "Sanket Bhende — 3D Interactive Portfolio",
    category: "3D & Interactive",
    featured: true,
    description: "Flagship 3D creative developer portfolio featuring custom GLSL shaders, dynamic Three.js canvas, and smooth interactive navigation.",
    tags: ["3D Web", "Three.js", "WebGL", "Cloudflare"],
    liveUrl: "https://sanket-portfolio-211.pages.dev/",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=700&auto=format&fit=crop&q=80",
    stats: "3D Shader & Physics Engine"
  },
  {
    id: "hidden-cafe-qr",
    title: "Hidden Café — Smart All-in-One QR Hub",
    category: "Smart QR Systems",
    featured: true,
    description: "Complete table-to-cloud QR experience for Hidden Café featuring digital menu, instant UPI pay, auto Wi-Fi connect, and direct Google Review launcher.",
    tags: ["Smart QR", "UPI Pay", "Wi-Fi Intent", "Live"],
    liveUrl: "https://hiddencafe-jalgaon.pages.dev",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=700&auto=format&fit=crop&q=80",
    stats: "1-Tap UPI & Auto Wi-Fi"
  },
  {
    id: "pastora",
    title: "Pastora — Luxury Italian Dining Experience",
    category: "3D & Interactive",
    featured: true,
    description: "Artisanal gourmet restaurant digital web experience featuring fluid kinetic typography, reservations, and luxury Italian ambiance.",
    tags: ["Luxury UI", "Kinetic Design", "Cloudflare Pages"],
    liveUrl: "https://pastora-restaurant.pages.dev",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&auto=format&fit=crop&q=80",
    stats: "Luxury Fine-Dining UI"
  },
  {
    id: "velora-cafe",
    title: "Velora Café Jalgaon — Artisanal Coffee Experience",
    category: "Full-Stack Web App",
    featured: true,
    description: "Modern, high-performance coffee house digital ordering and menu portal built with React, Vite, and responsive mobile-first architecture.",
    tags: ["React", "Vite", "Tailwind", "Production"],
    liveUrl: "https://velora-cafe-jalgaon.pages.dev",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=700&auto=format&fit=crop&q=80",
    stats: "React + Vite Mobile App"
  },
  {
    id: "velora-brewbeans",
    title: "Brew & Beans Café — Crafted Coffee Roastery",
    category: "Full-Stack Web App",
    featured: false,
    description: "Specialty coffee roastery storefront with rich product showcasing, interactive brew guides, and dark roast aesthetics.",
    tags: ["React", "Tailwind", "Dark Mode", "High Performance"],
    liveUrl: "https://velora-cafe-brewbeans.pages.dev",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&auto=format&fit=crop&q=80",
    stats: "Artisanal Coffee Storefront"
  },
  {
    id: "aveline",
    title: "Aveline — Architecture & Modern Living",
    category: "Multi-Page Architecture",
    featured: true,
    description: "Comprehensive 32-page luxury architectural studio and interior design showcase with smooth page transitions and rich editorial layouts.",
    tags: ["32 Pages", "Architecture", "Luxury Design"],
    liveUrl: "https://aveline.pages.dev",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&auto=format&fit=crop&q=80",
    stats: "32 Complete Pages"
  },
  {
    id: "slice-town",
    title: "Slice Town — Artisanal Pizzeria & Bar",
    category: "Food & Hospitality",
    featured: false,
    description: "Vibrant, high-energy modern pizzeria & cocktail lounge digital ordering menu with dynamic cart and crust customization.",
    tags: ["E-Commerce", "Food Tech", "Mobile First"],
    liveUrl: "https://slice-town.pages.dev",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700&auto=format&fit=crop&q=80",
    stats: "Interactive Pizza Menu"
  },
  {
    id: "kafe-milano",
    title: "Kafe Milano — European Roastery & Bistro",
    category: "Multi-Page Experience",
    featured: false,
    description: "13-page Italian coffee house & bistro web experience with table reservations, daily specials, and European ambiance.",
    tags: ["13 Pages", "Bistro", "Storytelling"],
    liveUrl: "https://kafe-milano.pages.dev",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=700&auto=format&fit=crop&q=80",
    stats: "13 Full Pages"
  },
  {
    id: "deuxbakery",
    title: "Deux Bakery — Parisian Artisanal Pâtisserie",
    category: "Multi-Page Experience",
    featured: false,
    description: "31-page French pastry & sourdough bakery experience with morning menus, catering inquiries, and delicate bakery aesthetics.",
    tags: ["31 Pages", "French Bakery", "Catering"],
    liveUrl: "https://deuxbakery.pages.dev",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700&auto=format&fit=crop&q=80",
    stats: "31 Complete Pages"
  },
  {
    id: "menuthere-chokolade",
    title: "Café Chokolade — Digital Menu System",
    category: "Smart QR Systems",
    featured: false,
    description: "Interactive digital menu platform designed for fast table ordering, dish imagery, and zero-contact menu browsing.",
    tags: ["Digital Menu", "Touch Friendly", "Instant QR"],
    liveUrl: "https://menuthere-cafechokolade.pages.dev",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&auto=format&fit=crop&q=80",
    stats: "Smart Menu System"
  }
];

// For backwards compatibility
const PORTFOLIO_PROJECTS = ALL_PROJECTS_DATA.filter(p => p.featured);

// =========================================================================
// INTERACTIVE QUOTATION BUILDER CATALOG (ENGINEERING & SERVICE PROPOSAL)
// =========================================================================
const QUOTATION_CATALOG = {
  currencySymbol: "₹",
  pdfCurrency: "Rs.",
  validityDays: 15,
  proposalCodePrefix: "SAS-2026-Q",
  contact: {
    website: "ss-projects.skillpods.in",
    websiteUrl: "https://ss-projects.skillpods.in",
    directEmail: "sanketbhende0@gmail.com",
    officialEmail: "contact@skillpods.in",
    phones: "+91 95794 53006 / +91 98227 25265"
  },
  verifiedDeployments: [
    { label: "AI Demo", text: "dermascan-ai-eta.vercel.app", url: "https://dermascan-ai-eta.vercel.app" },
    { label: "Client Work", text: "abhinavtech.in", url: "https://abhinavtech.in" },
    { label: "Client Work", text: "hiddencafe-jalgaon.pages.dev", url: "https://hiddencafe-jalgaon.pages.dev" },
    { label: "Engineer Portfolio", text: "sanket-portfolio-211.pages.dev", url: "https://sanket-portfolio-211.pages.dev" },
    { label: "LinkedIn", text: "linkedin.com/in/mrsankya", url: "https://www.linkedin.com/in/mrsankya/" }
  ],
  tiers: [
    {
      id: "basic",
      name: "BASIC",
      tag: "INFORMATIONAL • FAST",
      subtitle: "Starter Web Presence",
      recommended: false,
      minPrice: 2500,
      maxPrice: 5000,
      timeline: "3–5 Days",
      revisions: "2 Design Revisions",
      warranty: "7-Day Bug Warranty",
      features: [
        "Up to 5 Pages: Home, About, Services, Gallery & Contact",
        "Responsive UI: Mobile, tablet & desktop layout",
        "Lead Capture: Form validation + email forwarding",
        "SEO & Social: Meta tags, OG previews & sitemap",
        "Zero Server Cost: Free global edge CDN hosting"
      ]
    },
    {
      id: "standard",
      name: "STANDARD",
      tag: "DYNAMIC • ADMIN PANEL",
      subtitle: "Full-Stack Business App",
      recommended: true,
      minPrice: 8000,
      maxPrice: 15000,
      timeline: "10–14 Days",
      revisions: "3 Design Revisions",
      warranty: "14-Day Bug Warranty",
      features: [
        "Up to 10 Pages: Custom UI + dynamic detail views",
        "Admin CMS: Manage blogs, leads & content in real time",
        "Backend API & DB: Relational / NoSQL database schema",
        "Secure Auth: Password-protected staff login",
        "Automated Mailers: Instant transactional form alerts"
      ]
    },
    {
      id: "premium",
      name: "PREMIUM",
      tag: "AI WORKFLOWS • CUSTOM APP",
      subtitle: "AI & Enterprise Scale",
      recommended: false,
      minPrice: 18000,
      maxPrice: 30000,
      timeline: "2–4 Weeks",
      revisions: "3 Design Revisions",
      warranty: "21-Day Bug Warranty",
      features: [
        "Full-Stack Application: Custom role-based dashboards",
        "AI / LLM Integration: 1 custom automated AI workflow",
        "Admin Analytics: Metric charts, reporting & logs",
        "CI/CD Pipelines: Automated testing & staging deploys",
        "Payment Ready: Razorpay / Stripe gateway integration"
      ]
    }
  ],
  serviceCategories: [
    {
      id: "pages-design",
      title: "Pages & Visual Design",
      subtitle: "Responsive pages, UI modernization, 3D WebGL & brand identity",
      icon: "layout-template",
      accent: "blue",
      items: [
        {
          id: "single-landing-page",
          name: "Single Landing Page",
          desc: "One responsive conversion page; content & assets supplied by client",
          minPrice: 1999,
          maxPrice: 3000
        },
        {
          id: "additional-webpages",
          name: "Additional Webpages",
          desc: "Extra custom-designed pages depending on layout and functionality",
          minPrice: 500,
          maxPrice: 1000,
          hasQuantity: true,
          minQty: 1,
          maxQty: 20,
          defaultQty: 1,
          unitLabel: "page"
        },
        {
          id: "website-redesign",
          name: "Website Redesign & UI Modernization",
          desc: "Modern UI/UX overhaul & responsiveness; final fee after reviewing existing site",
          minPrice: 3000,
          maxPrice: 6000
        },
        {
          id: "3d-webgl-hero",
          name: "3D & Interactive WebGL / Three.js Hero",
          desc: "Custom 3D scenes, Spline/Three.js animations & interactive shaders",
          minPrice: 4000,
          maxPrice: 8000
        },
        {
          id: "brand-logo-identity",
          name: "Custom Brand Logo & Visual Identity Kit",
          desc: "Vector logo mark, color system, typography guide & social media kit",
          minPrice: 1500,
          maxPrice: 3500
        }
      ]
    },
    {
      id: "backend-ai",
      title: "Backend, Admin & AI Automation",
      subtitle: "Dashboards, secure auth, LLM workflows, APIs & email automation",
      icon: "cpu",
      accent: "indigo",
      items: [
        {
          id: "admin-dashboard-cms",
          name: "Custom Admin Dashboard / CMS",
          desc: "Manage modules, leads & content in real time; depends on roles & data views",
          minPrice: 3000,
          maxPrice: 7000
        },
        {
          id: "role-based-auth",
          name: "Role-Based Auth & User Login",
          desc: "Secure login, session management & permission-controlled user roles",
          minPrice: 2000,
          maxPrice: 4500
        },
        {
          id: "ai-chatbot-llm",
          name: "AI Chatbot / Custom LLM Workflow",
          desc: "Automated AI assistant or RAG/LLM pipeline; API usage billed separately",
          minPrice: 3000,
          maxPrice: 8000
        },
        {
          id: "custom-api-integration",
          name: "Custom REST/GraphQL API & Integration",
          desc: "Scalable API endpoints, database sync & third-party webhook integrations",
          minPrice: 2500,
          maxPrice: 6000
        },
        {
          id: "transactional-email",
          name: "Automated Transactional Email Alerts",
          desc: "Instant automated email alerts for contact forms, leads & system events",
          minPrice: 1000,
          maxPrice: 2500
        }
      ]
    },
    {
      id: "growth-qr-payments",
      title: "Growth, Smart QR & Payments",
      subtitle: "WhatsApp funnels, payment gateways, Smart QR hubs & SEO",
      icon: "sparkles",
      accent: "emerald",
      items: [
        {
          id: "whatsapp-integration",
          name: "WhatsApp Click-to-Chat / Integration",
          desc: "Click-to-chat button, pre-filled lead routing or agreed basic integration",
          minPrice: 500,
          maxPrice: 1500
        },
        {
          id: "payment-gateway",
          name: "Payment Gateway Integration — Razorpay/Stripe/UPI",
          desc: "Checkout & webhook setup; provider approval, transaction fees & compliance excluded",
          minPrice: 2000,
          maxPrice: 5000
        },
        {
          id: "smart-qr-hub",
          name: "Smart All-in-One QR Hub",
          desc: "Digital menu, 1-tap UPI payment, Wi-Fi auto-connect & business info hub",
          minPrice: 2500,
          maxPrice: 4500
        },
        {
          id: "ai-review-booster",
          name: "AI Google Review & Rating Booster",
          desc: "Smart feedback routing engine to accelerate 5-star Google reviews",
          minPrice: 1500,
          maxPrice: 3000
        },
        {
          id: "seo-sitemap-setup",
          name: "Technical & On-Page SEO + Sitemap Setup",
          desc: "Meta tags, OpenGraph, structured data & sitemap; search ranking not guaranteed",
          minPrice: 1500,
          maxPrice: 3000
        }
      ]
    },
    {
      id: "academic-engineering",
      title: "Academic & Custom Engineering",
      subtitle: "BTech/CSE documentation kits & hardware-software integration",
      icon: "graduation-cap",
      accent: "amber",
      items: [
        {
          id: "academic-btech-kit",
          name: "BTech/CSE Project Report, PPT & Viva Kit",
          desc: "Complete technical report, PPT deck, UML/architecture diagrams & viva prep",
          minPrice: 1500,
          maxPrice: 3000
        },
        {
          id: "hardware-iot-bridge",
          name: "Hardware/IoT + Software Integration Bridge",
          desc: "Sensor/microcontroller telemetry connected to web dashboard, database & alerts",
          minPrice: 3000,
          maxPrice: 7000
        }
      ]
    }
  ],
  maintenancePlans: [
    {
      id: "none",
      name: "No Maintenance",
      desc: "Self-managed after bug-fix warranty period",
      minPrice: 0,
      maxPrice: 0,
      period: "mo"
    },
    {
      id: "basic-care",
      name: "Basic Care",
      desc: "Uptime check, dependency/security update review & weekly backup-status check where backups are configured",
      minPrice: 800,
      maxPrice: 1200,
      period: "mo"
    },
    {
      id: "standard-care",
      name: "Standard Care",
      desc: "Basic Care plus up to 2 minor content updates/month & priority response during business hours",
      minPrice: 2000,
      maxPrice: 3000,
      period: "mo"
    },
    {
      id: "premium-support",
      name: "Premium Support",
      desc: "Agreed API maintenance, up to 4 hrs/month small support tasks & target response within 4 business hours",
      minPrice: 4500,
      maxPrice: 6500,
      period: "mo"
    }
  ],
  hostingPlans: [
    {
      id: "none",
      name: "Static Hosting / Free Tier",
      desc: "Free tiers have provider limits and may change; no lifetime-free guarantee",
      minPrice: 0,
      maxPrice: 0,
      period: "mo"
    },
    {
      id: "starter-host",
      name: "Starter Hosting",
      desc: "Global CDN, automated edge caching & free SSL (or eligible free CDN tier)",
      minPrice: 500,
      maxPrice: 1000,
      period: "mo"
    },
    {
      id: "fullstack-db",
      name: "Full-Stack VPS + DB",
      desc: "Managed cloud container (Render/DigitalOcean) + PostgreSQL/Mongo; depends on compute & storage",
      minPrice: 1200,
      maxPrice: 2500,
      period: "mo"
    }
  ],
  domainAddon: {
    id: "custom-domain",
    name: "Domain (.com / .in)",
    desc: "Cloudflare / Namecheap / GoDaddy registration & DNS; depends on registrar & renewal price",
    minPrice: 600,
    maxPrice: 1500,
    period: "yr"
  },
  externalApisAddon: {
    id: "external-apis",
    name: "External APIs / Messaging (Billed at Actuals)",
    desc: "AI tokens (OpenAI/Anthropic), SMS gateways, WhatsApp Business API & payment-provider fees are client-paid",
    billingLabel: "At Actuals"
  },
  deliveryProcess: [
    { step: "01 Discovery", desc: "Confirm requirements, pages, user roles, integrations and acceptance criteria." },
    { step: "02 Design", desc: "Share layout/wireframe or visual direction for approval before full implementation." },
    { step: "03 Development", desc: "Build the agreed features and provide progress updates." },
    { step: "04 Review & Testing", desc: "Client reviews staging build; agreed bug fixes are completed." },
    { step: "05 Launch & Handover", desc: "Deploy after final payment and hand over agreed credentials/source assets." }
  ],
  paymentMilestones: [
    { pct: "50%", label: "Advance on project confirmation" },
    { pct: "30%", label: "After agreed development milestone / staging review" },
    { pct: "20%", label: "Before production launch and final handover" }
  ],
  commercialTerms: [
    {
      title: "Scope control",
      body: "Only features, pages, integrations and deliverables listed in the approved scope are included. Additional modules or major changes require a revised estimate."
    },
    {
      title: "Revisions",
      body: "A revision means a reasonable change to an approved design direction; new layouts, features or changed requirements are treated as additional work."
    },
    {
      title: "Client responsibilities",
      body: "Client supplies accurate text, logo, images, legal policies, product data and required approvals unless content creation is separately quoted."
    },
    {
      title: "Timeline",
      body: "Work starts after advance payment and receipt of required content/access. Delays in feedback, approvals or assets extend the delivery date."
    },
    {
      title: "Warranty",
      body: "The stated warranty covers reproducible defects in the delivered, agreed scope. It does not cover new features, third-party outages, client-side changes, misuse or unsupported platform changes."
    },
    {
      title: "Ownership & handover",
      body: "After full payment, the client receives the agreed project files/source code and admin credentials. Third-party libraries, fonts, themes and services remain subject to their own licences."
    },
    {
      title: "Cancellation",
      body: "The advance covers project booking and work already performed. If cancelled, completed work and non-refundable third-party costs are payable; any refund, if applicable, is calculated against the undelivered portion."
    },
    {
      title: "Taxes",
      body: "Prices are quoted exclusive of applicable GST unless the final invoice explicitly states otherwise. GST will be charged only as legally applicable and against a valid tax invoice."
    },
    {
      title: "Out-of-scope work",
      body: "Additional development is billed at Rs. 800/hour or a separately agreed fixed quote, after client approval."
    }
  ]
};
