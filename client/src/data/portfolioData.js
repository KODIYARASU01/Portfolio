import resume from "../data/Kodiyarasu-Resume.pdf";
import logo from "../assets/profile.jpg";
import ecommercePreview from "../assets/projects/Onlineshop4u.png";
import virtualVisitingCardPreview from "../assets/projects/VirtualVisitingCard.png";
import crmPreview from "../assets/projects/crm.png";
export const portfolioData = {
  brandLogo: "kodi.dev",
  firstName: "Kodiyarasu",
  fullName: "KODIYARASU C",
  initials: "KC",
  logo: logo,
  roleTitle: "Full Stack Developer (MERN)",
  tagline: "Architecting multi-tenant web platforms from UI to VPS",
  availability: "Available for opportunities",
  freelanceStatus: "Open for full-time & freelance roles",
  email: "kodiyarasu2618@gmail.com",
  phone: "+91 8825457794",
  whatsappNumber: "918825457794",
  location: "Coimbatore, Tamil Nadu, India",
  resumePath: resume,

  socials: {
    github: "https://github.com/KODIYARASU01",
    linkedin: "https://linkedin.com/in/kodiyarasu-c",
    instagram: "https://instagram.com/__kodi__001",
  },

  hero: {
    roles: [
      { top: "MERN STACK", bottom: "DEVELOPER" },
      { top: "FULL-STACK", bottom: "ENGINEER" },
      { top: "MULTI-TENANT", bottom: "ARCHITECT" },
    ],
    description:
      "Full Stack Developer with 3+ years of experience delivering production web applications end to end—from requirement analysis and MongoDB schema design to Nginx VPS deployment and ongoing support.",
    stats: [
      { label: "Production Experience", value: "3+ Yrs" },
      { label: "Live Multi-Tenant Apps", value: "3+ Platforms" },
      { label: "End-to-End Ownership", value: "UI → API → VPS" },
    ],
    aboutJson: [
      { key: '"role"', value: '"Full Stack MERN Developer"', tone: "cyan" },
      {
        key: '"frontend"',
        value: '"React.js + Tailwind CSS"',
        tone: "emerald",
      },
      { key: '"backend"', value: '"Node.js + Express.js"', tone: "emerald" },
      { key: '"database"', value: '"MongoDB + Mongoose"', tone: "emerald" },
      {
        key: '"payments"',
        value: '"Razorpay + Custom Domains"',
        tone: "violet",
      },
      { key: '"infra"', value: '"Linux VPS + Nginx + SSL"', tone: "cyan" },
    ],
    pills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Razorpay",
      "Nginx",
    ],
  },

  about: {
    paragraphs: [
      "I'm a Full Stack Developer based in Coimbatore, Tamil Nadu, with 3 years of experience building and maintaining live, client-facing multi-tenant platforms across eCommerce, CRM, and digital business card systems.",
      "At AristosTech India Private Limited, I own features across the entire lifecycle—designing secure Node.js/Express REST APIs with JWT and RBAC, crafting reusable React.js component systems, integrating Razorpay payments, and managing Linux VPS & Nginx reverse-proxy deployments.",
    ],
    aiTools: [
      "Cursor / AI Coding",
      "ChatGPT & Claude",
      "GitHub Copilot",
      "AI Code Review & Debugging",
    ],
    interests: [
      "Multi-Tenant SaaS Platforms",
      "JWT & Granular RBAC Security",
      "Razorpay Checkout & Webhooks",
      "Nginx Custom Domain Mapping",
      "MongoDB Indexing & Aggregation",
      "Reusable React UI Systems",
    ],
    pillars: [
      {
        title: "Frontend Engineering",
        subtitle: "React.js (Hooks, Context, Router), Tailwind CSS, Bootstrap",
        icon: "Layout",
      },
      {
        title: "Backend & Security",
        subtitle: "Node.js, Express.js, RESTful APIs, JWT Auth & RBAC",
        icon: "Server",
      },
      {
        title: "Database & Payments",
        subtitle: "MongoDB Schema Design, Indexing, Razorpay & Domains",
        icon: "Database",
      },
      {
        title: "VPS & Deployment",
        subtitle: "Linux VPS, Nginx Reverse Proxy, SSL Setup, Git/GitHub",
        icon: "Cloud",
      },
    ],
    experience: {
      company: "AristosTech India Private Limited",
      role: "Full Stack MERN Developer",
      period: "Dec 2023 – Present",
      location: "Chennai, Tamil Nadu",
      highlights: [
        "Designed secure RESTful APIs with Node.js, Express.js, and MongoDB/Mongoose, implementing JWT authentication, granular RBAC, and schema indexing.",
        "Engineered multi-tenant custom domain mapping via Nginx and integrated Razorpay checkout, letting independent sellers launch branded storefronts with automated payments.",
        "Built a reusable React.js component library with Tailwind CSS and Bootstrap, improving UI consistency and accelerating frontend delivery.",
        "Manage Linux VPS hosting, Nginx reverse proxy, SSL/domain setup, and production deployments.",
      ],
    },
    education: {
      degree: "Bachelor of Engineering (B.E.) in Mechanical Engineering",
      score: "77%",
      college: "Shivani Engineering College, Trichy, Tamil Nadu",
      period: "2017 – 2021",
      certifications: [
        "Meta Front-End Developer Professional Certificate — Coursera",
        "Meta Back-End Developer Professional Certificate — Coursera",
        "Frontend Development Internship — Senchola Technology Solutions",
      ],
    },
  },

  skills: {
    categories: [
      "Frontend",
      "Backend",
      "Database",
      "Integrations",
      "Tools & DevOps",
    ],
    barsByCategory: {
      Frontend: [
        { name: "React.js (Hooks, Context API, Router)", level: 95 },
        { name: "JavaScript (ES6+, Async/Await)", level: 94 },
        { name: "Tailwind CSS", level: 95 },
        { name: "HTML5 & CSS3", level: 96 },
        { name: "Bootstrap & Responsive Design", level: 92 },
      ],
      Backend: [
        { name: "Node.js", level: 93 },
        { name: "Express.js", level: 94 },
        { name: "RESTful API Architecture", level: 95 },
        { name: "JWT Authentication", level: 92 },
        { name: "Role-Based Access Control (RBAC)", level: 91 },
      ],
      Database: [
        { name: "MongoDB", level: 93 },
        { name: "Mongoose ODM", level: 94 },
        { name: "Schema Design & Modeling", level: 92 },
        { name: "Database Indexing", level: 89 },
        { name: "Aggregation Pipelines", level: 88 },
      ],
      Integrations: [
        { name: "Razorpay Payment Gateway", level: 93 },
        { name: "Custom Domain Mapping (DNS + Nginx)", level: 91 },
        { name: "Third-Party REST APIs", level: 92 },
      ],
      "Tools & DevOps": [
        { name: "Nginx Reverse Proxy & SSL", level: 91 },
        { name: "Linux VPS Hosting", level: 89 },
        { name: "Git & GitHub", level: 94 },
        { name: "Postman API Testing", level: 95 },
      ],
    },
    tileGrid: [
      { name: "HTML5", short: "HTML", category: "Frontend", level: "96%" },
      { name: "CSS3", short: "CSS", category: "Frontend", level: "95%" },
      { name: "JavaScript", short: "JS", category: "Frontend", level: "94%" },
      { name: "React.js", short: "Re", category: "Frontend", level: "95%" },
      { name: "Tailwind CSS", short: "TW", category: "Frontend", level: "95%" },
      { name: "Bootstrap", short: "BS", category: "Frontend", level: "92%" },
      { name: "React Router", short: "RR", category: "Frontend", level: "93%" },
      { name: "Context API", short: "Ctx", category: "Frontend", level: "92%" },
      { name: "Node.js", short: "Node", category: "Backend", level: "93%" },
      { name: "Express.js", short: "EX", category: "Backend", level: "94%" },
      { name: "REST APIs", short: "API", category: "Backend", level: "95%" },
      { name: "JWT Auth", short: "JWT", category: "Backend", level: "92%" },
      { name: "RBAC", short: "RBAC", category: "Backend", level: "91%" },
      {
        name: "Multi-Tenant",
        short: "SaaS",
        category: "Backend",
        level: "90%",
      },
      { name: "MongoDB", short: "MDB", category: "Database", level: "93%" },
      { name: "Mongoose", short: "MGS", category: "Database", level: "94%" },
      { name: "Indexing", short: "IDX", category: "Database", level: "89%" },
      { name: "Aggregation", short: "AGG", category: "Database", level: "88%" },
      {
        name: "Razorpay",
        short: "RZP",
        category: "Integrations",
        level: "93%",
      },
      { name: "Domains", short: "DNS", category: "Integrations", level: "91%" },
      {
        name: "3rd-Party API",
        short: "3RD",
        category: "Integrations",
        level: "92%",
      },
      { name: "Webhooks", short: "WH", category: "Integrations", level: "90%" },
      { name: "Nginx", short: "NGX", category: "Tools & DevOps", level: "91%" },
      {
        name: "Linux VPS",
        short: "VPS",
        category: "Tools & DevOps",
        level: "89%",
      },
      {
        name: "SSL / TLS",
        short: "SSL",
        category: "Tools & DevOps",
        level: "91%",
      },
      { name: "Git", short: "Git", category: "Tools & DevOps", level: "94%" },
      { name: "GitHub", short: "GH", category: "Tools & DevOps", level: "94%" },
      {
        name: "Postman",
        short: "PM",
        category: "Tools & DevOps",
        level: "95%",
      },
    ],
    marqueeItems: [
      { label: "React.js", badge: "Re" },
      { label: "Node.js", badge: "Node" },
      { label: "Express.js", badge: "EX" },
      { label: "MongoDB", badge: "MDB" },
      { label: "JavaScript ES6+", badge: "JS" },
      { label: "Tailwind CSS", badge: "TW" },
      { label: "JWT & RBAC", badge: "JWT" },
      { label: "Razorpay", badge: "RZP" },
      { label: "Nginx", badge: "NGX" },
      { label: "Linux VPS", badge: "VPS" },
      { label: "Git & GitHub", badge: "GH" },
      { label: "Postman", badge: "PM" },
    ],
  },

  projects: [
    {
      number: "01",
      tag: "Multi-Vendor eCommerce Platform",
      title: "OnlineShop4U.",
      liveUrl: "https://onlineshop4u.in",
      githubUrl: "https://github.com/KODIYARASU01",
      isPrivate: true,
      accent: "cyan",
      image: ecommercePreview,
      previewHeader: "onlineshop4u.in",
      previewHeadline: "Your store, your custom domain.",
      previewSub:
        "Multi-vendor marketplace with seller dashboards, dynamic catalog filtering, Razorpay checkout & Nginx domain mapping.",
      previewMetrics: [
        { label: "Architecture", value: "Multi-Tenant" },
        { label: "Checkout", value: "Razorpay API" },
        { label: "Domains", value: "Nginx Mapped" },
      ],
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "Razorpay",
        "Nginx",
      ],
      problem:
        "Independent sellers needed a streamlined way to launch branded online storefronts with custom domains and automated payment collection without requiring developer intervention for each onboarding.",
      contribution:
        "Built a multi-vendor marketplace with seller dashboards for storefront customization, product catalog & inventory management, dynamic customer filtering, cart state management, Razorpay checkout, and order tracking via REST APIs.",
      outcomes:
        "Enabled sellers to launch independent branded storefronts autonomously with real-time order tracking and automated payment processing.",
    },

    {
      number: "02",
      tag: "Digital Business Card Platform",
      title: "VirtualVisitingCard.",
      liveUrl: "https://virtualvisitingcard.com",
      githubUrl: "https://github.com/KODIYARASU01",
      image: virtualVisitingCardPreview,
      isPrivate: true,
      accent: "emerald",
      previewHeader: "virtualvisitingcard.com",
      previewHeadline: "One-tap digital business identity.",
      previewSub:
        "Customizable mobile-first business cards with instant Call, WhatsApp, Email, Website & Maps actions.",
      previewMetrics: [
        { label: "Actions", value: "Call / WA / Maps" },
        { label: "Admin", value: "Reseller Panels" },
        { label: "Experience", value: "Mobile-First" },
      ],
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
        "Tailwind CSS",
      ],
      problem:
        "Paper visiting cards quickly become outdated and cannot trigger instant mobile actions like one-tap WhatsApp chats, calls, or Google Maps navigation.",
      contribution:
        "Created customizable digital business cards with dynamic business profiles and one-tap actions (Call, WhatsApp, Email, Website, Google Maps Directions), plus customer management and reseller administration panels.",
      outcomes:
        "Delivered responsive, mobile-first digital profiles that business owners can update in real time and resellers can manage at scale.",
    },
    {
      number: "03",
      tag: "Lead Management Platform",
      title: "CRM System.",
      isPrivate: true,
      liveUrl: "https://crm.onlineshop4u.in",
      githubUrl: "https://github.com/KODIYARASU01",
      accent: "violet",
      image: crmPreview,
      previewHeader: "crm.onlineshop4u.in",
      previewHeadline: "Visual pipeline & automated follow-ups.",
      previewSub:
        "Centralized lead capture, customer records, sales activity logs, and role-based React dashboards.",
      previewMetrics: [
        { label: "Roles", value: "Owner / Sales / Team" },
        { label: "Pipeline", value: "Visual Stages" },
        { label: "Security", value: "JWT + RBAC" },
      ],
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JWT",
        "RBAC",
      ],
      problem:
        "Sales teams lacked a unified platform to track lead status, schedule automated follow-ups, assign leads across reps, and enforce role-specific data boundaries.",
      contribution:
        "Developed a CRM for lead capture, customer records, sales activities, automated follow-up tracking, lead assignment, and visual pipeline management with JWT authentication and RBAC for Owner, Sales, and Team Member roles.",
      outcomes:
        "Improved team accountability and follow-up consistency through interactive React sales dashboards and strict role-based permissions.",
    },
  ],
  projectTypes: [
    "Portfolio / Personal Website",
    "Static / Landing Page Website",
    "Digital Visiting Card / Microsite",
    "Business Website + Admin Panel",
    "REST API & Backend Architecture",
    "Full-Stack Web Application",
    "Custom CRM / Admin Dashboard",
    "Multi-Vendor eCommerce Platform",
    "Full-Time / Contract Opportunity",
  ],

  budgetRanges: [
    "₹8,000 – ₹18,000 ($100 – $220) • Starter / Portfolio",
    "₹18,000 – ₹35,000 ($220 – $420) • Static / Landing / Card",
    "₹35,000 – ₹65,000 ($420 – $800) • Business / API / Small App",
    "₹65,000 – ₹1,25,000 ($800 – $1,500) • Full-Stack / CRM",
    "₹1,25,000+ ($1,500+) • Multi-Tenant / SaaS Platform",
    "Full-Time / Monthly Retainer",
  ],
};
