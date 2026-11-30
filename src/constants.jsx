import React from 'react';
import { 
  Monitor, Server, Database, Globe, 
  Layout, Cpu, Settings, Github, 
  Terminal, Layers, Code, HardDrive,
  Shield, Zap, Chrome, Bot, Brain, Sparkles, Workflow, CreditCard, Smartphone
} from 'lucide-react';
// Cloudinary CDN Image URLs
const resume = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074836/portfolio/images/resume2.png';
const certificate1 = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074790/portfolio/images/Petros-Asmamaw-Udemy-Certificate.jpg';
const certificate2 = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074793/portfolio/images/PetrosAsmamawReact.jpg';

const shopping = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074850/portfolio/images/shopping.png';
const admin = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074247/portfolio/images/admin.png';
const game = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074260/portfolio/images/game.png';
const notertk = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074777/portfolio/images/note-rtk.png';
const movieSearching = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074769/portfolio/images/movie.png';
const car = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074249/portfolio/images/car.png';
const notesApp = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074781/portfolio/images/notes.png';
const college = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074252/portfolio/images/college.png';
const quiz = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074828/portfolio/images/quiz.png';
const portfolio = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074798/portfolio/images/portfolio.png';
const qandliai1 = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074802/portfolio/images/qandliai1.png';
const qandliai2 = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074807/portfolio/images/qandliai2.png';
const qandliai3 = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074813/portfolio/images/qandliai3.png';
const qandliai4 = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074817/portfolio/images/qandliai4.png';
const qandliai5 = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074821/portfolio/images/qandliai5.png';
const addisElectric1 = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074244/portfolio/images/addis_electric_ecommrce_site.png';
const addisElectric2 = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074245/portfolio/images/adiss_electric_2.png';
const addisElectric3 = 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074246/portfolio/images/adiss_electric_3.png';
const resumePdf = '/resume-petros-asmamaw.pdf';



export const EXPERTISE_CARDS = [
  {
    title: "Frontend Development",
    icon: <Layout className="w-5 h-5" />,
    tech: "HTML, CSS, JavaScript, React,next.js, Tailwind CSS",
    description: "Craft pixel-perfect, responsive interfaces with accessible React and Tailwind workflows."
  },
  {
    title: "Backend Development",
    icon: <Cpu className="w-5 h-5" />,
    tech: "Node.js, Express.js REST APIs, Authentication",
    description: "Build secure, scalable APIs and services using Node.js, Express, and best practices."
  },
  {
    title: "Database Management",
    icon: <HardDrive className="w-5 h-5" />,
    tech: "MongoDB / SQL databases, Supabase, Airtable",
    description: "Design resilient, high-performance data models and queries for scalable applications."
  },
  {
    title: "Deployment & Hosting",
    icon: <Globe className="w-5 h-5" />,
    tech: "Vercel, Netlify, Render, Cloud services",
    description: "Optimize CI/CD, deployments, and performance for fast, reliable production experiences."
  }
];

export const MOBILE_APP_CARDS = [
  {
    title: "React Native & Expo",
    icon: <Smartphone className="w-5 h-5" />,
    tech: "React Native, Expo, Redux Toolkit, EAS Build",
    description: "Build cross-platform Android and iOS apps that share logic and APIs with your web product."
  },
  {
    title: "Flutter Apps",
    icon: <Layers className="w-5 h-5" />,
    tech: "Flutter, Dart, Material 3, REST APIs",
    description: "Build smooth, natively compiled Flutter interfaces from a single codebase for every screen size."
  },
  {
    title: "Offline-first & PWA",
    icon: <Zap className="w-5 h-5" />,
    tech: "Service workers, sync queues, installable PWAs",
    description: "Keep apps working without internet and sync safely when the connection comes back."
  },
  {
    title: "Maps, GPS & Alerts",
    icon: <Globe className="w-5 h-5" />,
    tech: "Geolocation, live tracking, push notifications, SMS OTP",
    description: "Add real-time location, trip tracking, push alerts and secure phone OTP to mobile workflows."
  }
];

export const AI_POWERED_APPLICATIONS = [
  {
    title: 'AI Content Assistant',
    tech: 'LLM Integration',
    description:
      'Built smart writing workflows with prompt engineering, response refinement, and reusable templates for faster content production.',
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    title: 'Conversational Chat App',
    tech: 'Chatbot UX',
    description:
      'Designed context-aware chat interfaces with session memory, clear fallback flows, and user-friendly prompt handling.',
    icon: <Bot className="w-5 h-5" />,
  },
  {
    title: 'AI Search & Insights',
    tech: 'Semantic Search',
    description:
      'Implemented intelligent retrieval patterns to surface relevant information quickly using embeddings and ranking strategies.',
    icon: <Brain className="w-5 h-5" />,
  },
  {
    title: 'Automation Pipelines',
    tech: 'Agent Workflows',
    description:
      'Created AI-powered automation chains to connect tools, summarize outputs, and streamline repetitive product operations.',
    icon: <Workflow className="w-5 h-5" />,
  },
];

export const SKILL_GROUPS = [
  {
    title: "Frontend",
    skills: [
      { name: "React.js", icon: "react", desc: "Component-driven UI library" },
      { name: "Next.js", icon: "nextdotjs", desc: "React framework & SSR" },
      { name: "JavaScript", icon: "javascript", desc: "Dynamic logic" },
      { name: "TypeScript", icon: "typescript", desc: "Typed JavaScript" },
      { name: "HTML5", icon: "html5", desc: "Semantic structure" },
      { name: "CSS3", icon: "css3", desc: "Styling & layout", iconComponent: <Code className="w-5 h-5" /> },
      { name: "Tailwind CSS", icon: "tailwindcss", desc: "Utility-first CSS framework" },
      { name: "shadcn/ui", icon: "shadcnui", desc: "Accessible UI components" },
      { name: "Material UI (MUI)", icon: "mui", desc: "React component library" },
      { name: "Framer Motion", icon: "framer", desc: "UI animation library" },
      { name: "Redux", icon: "redux", desc: "State management" },
      { name: "Mobile-first design", icon: "responsive", desc: "Responsive layouts" },
      { name: "Figma", icon: "figma", desc: "Design handoff" },
      { name: "Vite", icon: "vite", desc: "Fast frontend tooling" },
      { name: "Chart.js", icon: "chartdotjs", desc: "Dashboards & analytics charts" },
      { name: "Leaflet Maps", icon: "leaflet", desc: "Interactive maps & routing" },
      { name: "i18n (EN / Amharic)", icon: "googletranslate", desc: "Multilingual interfaces" }
    ]
  },
  {
    title: "Mobile Development",
    skills: [
      { name: "React Native", icon: "react", desc: "Cross-platform mobile apps" },
      { name: "Expo", icon: "expo", desc: "React Native tooling & EAS builds" },
      { name: "Flutter", icon: "flutter", desc: "Cross-platform UI toolkit" },
      { name: "Dart", icon: "dart", desc: "Flutter programming language" },
      { name: "Android & iOS builds", icon: "android", desc: "APK / store-ready releases" },
      { name: "PWA & Offline-first", icon: "pwa", desc: "Installable apps with offline sync" },
      { name: "Push Notifications", icon: "expo", desc: "Real-time mobile alerts", iconComponent: <Smartphone className="w-5 h-5" /> },
      { name: "GPS & Geolocation", icon: "googlemaps", desc: "Live location & navigation" }
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: "nodedotjs", desc: "Server-side JS", iconComponent: <Cpu className="w-5 h-5" /> },
      { name: "Express.js", icon: "express", desc: "Web application framework" },
      { name: "PHP", icon: "php", desc: "Server-side scripting" },
      { name: "Laravel", icon: "laravel", desc: "PHP web framework" },
      { name: "REST APIs", icon: "postman", desc: "RESTful architecture" },
      { name: "API Development", icon: "fastapi", desc: "Backend services" },
      { name: "Socket.io", icon: "socketdotio", desc: "Real-time WebSockets" },
      { name: "Zod", icon: "zod", desc: "Schema validation" },
      { name: "Role-based access (RBAC)", icon: "auth0", desc: "Multi-role permissions", iconComponent: <Shield className="w-5 h-5" /> },
      { name: "Offline sync & queues", icon: "databricks", desc: "Reliable data sync", iconComponent: <Workflow className="w-5 h-5" /> }
    ]
  },
  {
    title: "Database",
    skills: [
      { name: "MongoDB", icon: "mongodb", desc: "NoSQL document database", iconComponent: <HardDrive className="w-5 h-5" /> },
      { name: "PostgreSQL", icon: "postgresql", desc: "Relational database" },
      { name: "Neon", icon: "neon", desc: "Serverless Postgres" },
      { name: "Prisma ORM", icon: "prisma", desc: "Type-safe database ORM" },
      { name: "Supabase", icon: "supabase", desc: "Backend-as-a-service" },
      { name: "Airtable", icon: "airtable", desc: "Low-code database platform" },
      { name: "Double-entry Ledger", icon: "postgresql", desc: "Financial-grade accounting data", iconComponent: <Database className="w-5 h-5" /> }
    ]
  },
  {
    title: "Authentication & Security",
    skills: [
      { name: "Authentication & Authorization", icon: "auth0", desc: "User access control", iconComponent: <Shield className="w-5 h-5" /> },
      { name: "JSON Web Tokens (JWT)", icon: "jwt", desc: "Secure token-based auth" },
      { name: "Supabase Auth", icon: "supabase", desc: "Modern auth solution" },
      { name: "Better Auth", icon: "auth0", desc: "Flexible auth framework" },
      { name: "SMS OTP Verification", icon: "twilio", desc: "Phone-based 2-step security", iconComponent: <Smartphone className="w-5 h-5" /> }
    ]
  },
  {
    title: "AI / Modern Tech",
    skills: [
      { name: "AI Application Development", icon: "openai", desc: "AI integration", iconComponent: <Zap className="w-5 h-5" /> },
      { name: "Generative AI Integration", icon: "openai", desc: "AI-powered features" },
      { name: "LLM APIs (Gemini API)", icon: "google", desc: "Large language models" },
      { name: "Prompt Engineering", icon: "openai", desc: "AI optimization" }
    ]
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "Git", icon: "git", desc: "Version control system" },
      { name: "GitHub", icon: "github", desc: "Code repository hosting" },
      { name: "Vercel", icon: "vercel", desc: "Deployment platform" },
      { name: "Netlify", icon: "netlify", desc: "Hosting & deployment" },
      { name: "Cloudinary", icon: "cloudinary", desc: "Media storage & CDN" },
      { name: "Google Cloud Platform", icon: "googlecloud", desc: "Cloud infrastructure" },
      { name: "Debugging", icon: "devto", desc: "Error resolution" },
      { name: "Chrome DevTools", icon: "googlechrome", desc: "Browser debugging", iconComponent: <Monitor className="w-5 h-5" /> }
    ]
  },
  {
    title: "Payments",
    skills: [
      { name: "Stripe", icon: "stripe", desc: "Online payments" },
      { name: "Telebirr", icon: "telebirr", desc: "Ethiopian mobile money", iconComponent: <Smartphone className="w-5 h-5" /> },
      { name: "Commercial Bank of Ethiopia", icon: "cbe", desc: "Bank payment integration", iconComponent: <CreditCard className="w-5 h-5" /> },
      { name: "Chapa", icon: "chapa", desc: "Ethiopian payment gateway", iconComponent: <CreditCard className="w-5 h-5" /> },
      { name: "CBE Birr & Amole", icon: "cbebirr", desc: "Mobile wallet payments", iconComponent: <Smartphone className="w-5 h-5" /> }
    ]
  }
];

export const CERTIFICATES = [
  {
    title: "My Professional Resume",
    image: resume,
    fileUrl: resumePdf,
    desc: "A comprehensive look at my professional journey.",
    url: "#"
  },
  {
    title: "Full-Stack Web Certification",
    image: certificate1,
    desc: "Advanced mastery in modern web architectures.",
    url: "#"
  },
  {
    title: "React Specialist Certificate",
    image: certificate2,
    desc: "Certification for deep expertise in React ecosystem.",
    url: "#"
  }
];

export const FULLSTACK_PROJECTS = [
  {
    id: 10,
    type: 'Web + Mobile',
    category: 'Logistics · Fleet',
    image: { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074871/portfolio/projects/tml-1.webp', alt: 'TMLogistx movement officer live dispatch map' },
    imageGallery: [
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074871/portfolio/projects/tml-1.webp', alt: 'Movement Officer: live dispatch map with ETA-ranked vehicles' },
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074872/portfolio/projects/tml-2.webp', alt: 'System Admin, Master Person and Logistics Coordinator: fleet, fuel and accident control' },
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074874/portfolio/projects/tml-3.webp', alt: 'Staff and Driver React Native app: Car is coming card and 5-step trip flow' },
    ],
    title: 'TMLogistx - Staff Movement & Fleet Platform',
    description:
      'Fleet and staff-transport platform for multi-country organisations. It has a live dispatch map with ETA-ranked cars, real-time GPS, fuel and accident tracking, Uber/RIDE fallback, and a bilingual React Native app.',
    roles: [
      { name: 'System Admin', desc: 'Countries, projects & audit' },
      { name: 'Master Person', desc: 'Budgets & executive reports' },
      { name: 'Logistics Coordinator', desc: 'Vehicles, fuel & repairs' },
      { name: 'Movement Officer', desc: 'Live dispatch & taxis' },
      { name: 'Driver', desc: 'Trips, GPS & incident reports' },
      { name: 'Staff', desc: 'Request & track rides' },
    ],
    tags: ['React Native', 'Expo', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Neon', 'Socket.io', 'Redux Toolkit', 'Geoapify Maps', 'Leaflet', 'Chart.js', 'JWT RBAC', 'i18n (EN/AM)'],
    repoLinks: [
      { label: 'GitHub Repo', url: 'https://github.com/petrosasmamaw/TMLogistx' },
    ],
  },
  {
    id: 11,
    type: 'Web + Mobile',
    category: 'FinTech · SACCO Banking',
    image: { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074864/portfolio/projects/sacco-1.webp', alt: 'Tila SACCO super admin head office dashboard' },
    imageGallery: [
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074864/portfolio/projects/sacco-1.webp', alt: 'Super Admin: branches, Axion products, payroll and bulk SMS' },
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074865/portfolio/projects/sacco-2.webp', alt: 'Branch Admin and Teller: withdrawal terminal with SMS OTP and double-entry ledger' },
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074866/portfolio/projects/sacco-3.webp', alt: 'Member mobile banking app: balance, digital receipts and Axion holdings' },
    ],
    title: 'Tila SACCO - Banking Platform & Member App',
    description:
      'Savings and credit co-op system with a double-entry ledger, SMS-OTP withdrawals, Axion investment units, multi-branch tellers, payroll and attendance on the Ethiopian calendar, plus a React Native member app.',
    roles: [
      { name: 'Super Admin', desc: 'Branches, products & payroll' },
      { name: 'Branch Admin', desc: 'Members, Axion sales & attendance' },
      { name: 'Teller', desc: 'Deposits & OTP withdrawals' },
      { name: 'Member', desc: 'Mobile balance & receipts' },
    ],
    tags: ['React Native', 'Expo', 'React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Neon', 'Redux Toolkit', 'SMS OTP', 'Cloudinary', 'Double-entry Ledger', 'Tailwind'],
  },
  {
    id: 12,
    type: 'Web + Mobile PWA',
    category: 'ERP · Business',
    image: { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074859/portfolio/projects/erp-1.webp', alt: 'Beyond ERP owner command center dashboard' },
    imageGallery: [
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074859/portfolio/projects/erp-1.webp', alt: 'Owner and Admin: revenue, profit, VAT and role-based access' },
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074861/portfolio/projects/erp-2.webp', alt: 'Manager: VAT invoices, P&L, approvals and payroll runs' },
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074862/portfolio/projects/erp-3.webp', alt: 'Staff: offline mobile PWA point of sale and sync queue' },
    ],
    title: 'Beyond ERP - Mobile-First ERP for Ethiopia',
    description:
      'Offline-first ERP for 12 business sectors, from retail and farms to clinics and hotels. Covers finance, payroll, invoices with 15% VAT, the Ethiopian calendar, Telebirr/CBE Birr payments, and four languages.',
    roles: [
      { name: 'Owner / Admin', desc: 'Full control, users & audit' },
      { name: 'Manager', desc: 'Finance, payroll & approvals' },
      { name: 'Staff', desc: 'Offline sales & records' },
      { name: 'Viewer', desc: 'Read-only reports' },
    ],
    tags: ['Next.js 15', 'React 19', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'PWA / Offline Sync', 'Telebirr', 'JWT RBAC', 'Zod', 'Vitest', 'Telegram Mini App'],
    repoLinks: [
      { label: 'GitHub Repo', url: 'https://github.com/petrosasmamaw/beyond-erp' },
    ],
  },
  {
    id: 13,
    type: 'Web',
    category: 'E-commerce · Grocery',
    image: { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074876/portfolio/projects/yenat-1.webp', alt: "Y'enat Market homepage" },
    imageGallery: [
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074876/portfolio/projects/yenat-1.webp', alt: 'Shoppers and families: bilingual homepage with hours, directions and payments' },
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074878/portfolio/projects/yenat-2.webp', alt: 'Event customers: Siga butchery and searchable aisle catalog' },
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074880/portfolio/projects/yenat-3.webp', alt: 'Restaurants and vendors: delivery van, wholesale supply and mobile view' },
    ],
    title: "Y'enat Market - Ethiopian Grocery, Las Vegas",
    description:
      'Bilingual English/Amharic storefront for an Ethiopian grocery and butchery in Las Vegas, with a searchable aisle catalog, product modals, a ceremony meat service, a delivery van and wholesale program, and a mobile quick bar.',
    roles: [
      { name: 'Shoppers', desc: 'Browse aisles, hours & directions' },
      { name: 'Event customers', desc: 'Whole sheep, goat & roasting' },
      { name: 'Restaurants & vendors', desc: 'Wholesale & delivery' },
    ],
    tags: ['React 19', 'Vite', 'Tailwind CSS', 'Motion', 'Express', 'Cloudinary', 'Gemini API', 'Responsive / Mobile-first', 'SEO'],
    repoLinks: [
      { label: 'GitHub Repo', url: 'https://github.com/petrosasmamaw/Yenat-market' },
    ],
  },
  {
    id: 0,
    type: 'Web',
    category: 'E-commerce',
    image: { src: addisElectric1, alt: 'Addis Electric ecommerce homepage' },
    imageGallery: [
      { src: addisElectric1, alt: 'Addis Electric trusted electrical supplier homepage' },
      { src: addisElectric2, alt: 'Addis Electric product browsing and catalog' },
      { src: addisElectric3, alt: 'Addis Electric store and category experience' },
    ],
    title: 'Ecommerce site for Addis Electric',
    description:
      'Online marketplace for an Ethiopian electrical supplier with product search, category browsing, admin tools, and phone ordering for industrial and home customers.',
    tags: ['React', 'Tailwind', 'Node.js', 'Express', 'JWT', 'PostgreSQL', 'Neon'],
    liveLinks: [
      { label: 'View Live', url: 'https://addiselectricshop.online/' },
    ],
    repoLinks: [
      { label: 'GitHub Repo', url: 'https://github.com/petrosasmamaw/Adiss-Electric-Online-Shop' },
    ],
  },
  {
    id: 1,
    type: 'Web',
    category: 'FinTech / AI',
    image: { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074867/portfolio/projects/tamagn-1.webp', alt: 'Tamagn Check merchant receipt verification screen' },
    imageGallery: [
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074867/portfolio/projects/tamagn-1.webp', alt: 'Merchant verifies a Telebirr receipt and gets a Genuine result' },
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074869/portfolio/projects/tamagn-2.webp', alt: 'Business dashboard with verification history and QR proof seal' },
      { src: 'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796074870/portfolio/projects/tamagn-3.webp', alt: 'Developer Verify API with keys, cURL request and JSON response' },
    ],
    title: 'Tamagn Check',
    description:
      'Stops fake payment receipts. It checks Telebirr, CBE, Dashen and BOA payments in under 5 seconds from a screenshot (OCR and tamper analysis), a transaction ID or a bank SMS, and issues a QR-sealed certificate for every genuine payment. A paid Verify API is included.',
    roles: [
      { name: 'Merchants', desc: 'Verify customer receipts before releasing goods' },
      { name: 'Business owners', desc: 'History, fraud alerts, credits & QR certificates' },
      { name: 'Developers', desc: 'REST Verify API, keys, webhooks & usage' },
    ],
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Cloudinary', 'Gemini', 'OCR', 'QR Code', 'Better Auth', 'Tailwind'],
    liveLinks: [
      { label: 'View Live', url: 'http://tamagncheck.online/' },
    ],
  },
  {
    id: 2,
    type: 'Web',
    category: 'EdTech / AI',
    image: { src: qandliai1, alt: 'qandil ai platform' },
    imageGallery: [
      { src: qandliai1, alt: 'qandil ai home and features' },
      { src: qandliai2, alt: 'qandil ai personalized tools' },
      { src: qandliai3, alt: 'qandil ai learning workflow' },
      { src: qandliai4, alt: 'qandil ai dashboard and profile' },
      { src: qandliai5, alt: 'qandil ai ai-tools experience' },
    ],
    title: 'Qandil AI - Personalized Learning Assistant',
    description:
      'AI learning platform that personalizes study help from student profiles, with document-to-notes tools, chat history, bilingual UI, and scalable backend services.',
    tags: ['Next.js', 'React', 'Redux Toolkit', 'Supabase', 'Node.js', 'MongoDB', 'AI Integration', 'Prompt Engineering', 'Multilingual UX', 'Tailwind/CSS'],
    liveLinks: [
      { label: 'Live Demo', url: 'https://qandil-ai-dep.vercel.app/' },
    ],
    repoLinks: [
      { label: 'GitHub Repo', url: 'https://github.com/petrosasmamaw/Qandil_Ai.git' },
    ],
  },
];

export const REACT_PROJECTS = [
  {   
    id: 1,
    type: 'Web',
    image: { src: shopping, alt: 'petershop' },
    title: 'Shopping -site',
    description: 'Peter-Shop is a modern React e-commerce experience where users can browse products, explore details, add items to cart, and interact through comments. The interface is built for speed and clarity with clean navigation and responsive layouts across devices. Guests can discover and explore freely, while authenticated users get personalized cart behavior and richer account-aware interactions that make the shopping flow more practical and engaging.',
    tags: ['HTML5', 'CSS3',  'React' ,'API' ,'Redux-toolkit','supabase auth','airtable database','axios','react router'],
    viewDetailsLink: 'https://peteshopping-web-fully-structured-new.netlify.app/',
    githubLink: 'https://github.com/petrosasmamaw/Shopping-Web-Fully-Structured-new.git',
  },
  {   
    id: 2,
    type: 'Web',
    image: { src: admin, alt: 'petershop' },
    title: 'Shopping-admin-dashboard',
    description: 'Peter-Shop Admin Dashboard is a React-based control center designed to run day-to-day store operations efficiently. It supports product CRUD workflows, comment moderation, and visibility into user and cart behavior through a clean, task-focused UI. Data remains synchronized via Supabase and Airtable integrations, giving administrators reliable control, faster decision-making, and a smoother operational process for managing the full storefront lifecycle.',
    tags: ['HTML5', 'CSS3',  'React' ,'API' ,'Redux-toolkit','supabase auth','airtable database','axios','react router'],
    viewDetailsLink: 'https://peter-shopping-web-admin-dashboar.netlify.app/',
    githubLink: 'https://github.com/petrosasmamaw/shopping-web-admin-dashboard-fully-structured.git',
  },
  {
    id: 3,
    type: 'Web',
    image: { src: game, alt: 'game discover' },
    title: 'Game-Discover',
    description: 'Game-Discover is a React gaming hub that helps users browse titles, view details, leave feedback, and curate favorites in one streamlined interface. The product emphasizes discoverability, smooth transitions, and clear interaction patterns so users can quickly move from exploration to engagement. With a clean visual system and responsive behavior, it provides an enjoyable experience for both casual browsing and deeper game tracking.',
    tags: ['HTML5', 'CSS3',  'React' ,'API' ,'Redux-toolkit', 'axios','react router'],
    viewDetailsLink: 'https://petros-game-discovery.netlify.app/',
    githubLink: 'https://github.com/petrosasmamaw/Game-discovery-.git',
  },
  {
    id: 4,
    type: 'Web',
    image: { src: notertk, alt: 'note taking app' },
    title: 'Updated Create Note',
    description: 'Updated Create Note is a modernized note application that was upgraded with Supabase authentication and persistent database capabilities, then migrated from Context API to Redux Toolkit for more scalable state management. The refactor improves performance, maintainability, and feature growth by centralizing key app logic and user state. The result is a cleaner developer architecture and a more reliable user experience for secure, personalized note management.',
    tags: ['HTML5', 'CSS',  'React', 'Redux-toolkit','supabase auth','supabase db'],
    viewDetailsLink: 'https://create-note-authentication.netlify.app/',
    githubLink: 'https://github.com/petrosasmamaw/Create-note-with-supbase-authentication.git',
  },
  {
    id: 5,
    type: 'Web',
    image: { src: movieSearching, alt: 'Movie Searching' },
    title: 'Movie-searching',
    description: 'Movie Searching is a responsive React application focused on fast title discovery and clean content browsing. Users can search and review movie information through an intuitive layout designed for both desktop and mobile usage. The product highlights simplicity, visual clarity, and speed, making it easy to explore content without friction.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React' ,'API' ,'context'],
    viewDetailsLink: 'https://petros-asmamaw-projects-1.netlify.app/',
    githubLink: 'https://github.com/petrosasmamaw/petros-asmamaw-movie-searching.git',
  },
  {
    id: 6,
    type: 'Web',
    image: { src: car, alt: 'car slider app' },
    title: 'The-car-slider',
    description: 'The Car Slider is a responsive React + Vite project focused on interactive image navigation with smooth transition behavior. It demonstrates polished carousel mechanics, clean component structure, and user-friendly controls for browsing visual content. The interface is intentionally simple, highlighting motion quality, usability, and strong responsiveness across different screen sizes.',
    tags: ['HTML5', 'CSS', 'JavaScript', 'React'],
    viewDetailsLink: 'https://petros-car-slider.netlify.app/',
    githubLink: 'https://github.com/petrosasmamaw/The-Car-Slide.git',
  },
  {
    id: 8,
    type: 'Web',
    image: { src: college, alt: 'college app' },
    title: 'College-web',
    description: 'College Web is a fully responsive React website designed to serve students, faculty, and visitors with a clear and structured digital experience. It provides modern section layouts, fast navigation patterns, and device-optimized performance to make information easy to find and consume. The project emphasizes readability, organized content presentation, and reliable UX across mobile, tablet, and desktop screens.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React'],
    viewDetailsLink: 'https://petros-college-web.netlify.app/',
    githubLink: 'https://github.com/petrosasmamaw/petros-college.git'
  },
];
