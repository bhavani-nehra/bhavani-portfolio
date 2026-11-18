export const portfolio = {
  person: {
    name: "Bhavani Nehra",
    role: "Full Stack Web Developer",
    location: "Kalyan, Maharashtra, India",
    email: "bhavaninehra@gmail.com",
    resumeHref: "/Bhavani_Nehra_9892603731.pdf",
    headline: "I turn messy business workflows into products people trust.",
    subheadline:
      "Full-stack developer blending product thinking, interface design, and system building to turn offline chaos into clear digital experiences.",
    intro:
      "Bhavani is a Computer Engineering graduate who works best where the problem is still fuzzy, the workflow is still broken, and the product still has to earn trust.",
    availability:
      "Open to full-time roles, freelance builds, and product-minded engineering teams.",
  },
  heroSignals: [
    {
      label: "Offline to live",
      value: "20 years",
      detail:
        "Sanjeevani's paper-based operations mapped into one working dashboard.",
    },
    {
      label: "Engagement lift",
      value: "35%",
      detail:
        "OMG Store launched as a responsive commerce channel instead of DM-based sales.",
    },
    {
      label: "Rooms led",
      value: "100+",
      detail:
        "Students trained in electronics, robotics, and innovation storytelling.",
    },
  ],
  storyPanels: [
    {
      step: "01",
      title: "See friction before writing code",
      copy: "The work starts with observing how people already operate: where time is lost, where information breaks, and where trust disappears.",
      accent: "Operations mapping",
    },
    {
      step: "02",
      title: "Design the system around behavior",
      copy: "Interfaces are shaped around habits, not around feature wishlists. The goal is adoption, not just shipping.",
      accent: "UI with intent",
    },
    {
      step: "03",
      title: "Build for momentum, not novelty",
      copy: "From dashboards to commerce flows, the stack is chosen to reduce friction and make the next release easier.",
      accent: "Full-stack execution",
    },
    {
      step: "04",
      title: "Translate complexity into clarity",
      copy: "Teaching, client collaboration, and product delivery all rely on the same skill: making technical decisions legible to real people.",
      accent: "Communication under pressure",
    },
  ],
  principles: [
    "Understand the workflow before proposing the interface.",
    "Use visual hierarchy to guide action, not decorate emptiness.",
    "Make each feature prove its value through speed, clarity, or control.",
  ],
  projects: [
    {
      id: "giantzfly-exim",
      index: "01",
      name: "Giantzfly Exim LLP",
      label: "B2B export catalog and quote platform",
      timeframe: "2026",
      status: "Launching soon",
      tagline: "Export catalog and quote platform for an Indian spice and food exporter.",
      hook: "An India-based export startup had certified products, real buyers in the Gulf and South Asia, and no way for an importer to browse a catalogue and ask for a quote. The brief was a trade-grade site, not a retail store.",
      summary:
        "Built the export catalogue and quote-request website for Giantzfly Exim LLP: 85 products across nine categories, a quote cart instead of a shopping cart, validated enquiry flows delivered by email and WhatsApp, a certificate gallery, an export-markets map, and a Sanity CMS the team manages on its own.",
      preview: "/previews/giantzfly.webp",
      previewAlt:
        "Giantzfly Exim LLP homepage with the headline From Indian Origins to Global Markets, an export routes map from Mumbai to seven markets, and shipping containers.",
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Sanity CMS",
        "Brevo",
        "Tailwind CSS",
        "Framer Motion",
        "GSAP",
        "Vercel",
      ],
      liveUrl: "https://giantzfly.com",
      metrics: [
        { value: "85", label: "export products cataloged" },
        { value: "9", label: "product categories" },
        { value: "7", label: "target export markets" },
      ],
      problem: [
        "The company exports Indian spices, sprouted atta, dehydrated fruits and makhana to importers, distributors and supermarket buyers, but buyers had nowhere to check grades, MOQs, packaging and certifications before writing in.",
        "A normal store would have been the wrong tool: there are no payments and no buyer accounts. Every sale starts as a negotiated trade enquiry.",
      ],
      thinking: [
        "Treated the site as a sales-support tool for overseas trade buyers. Every product shows grade, origin, MOQ, packaging and certifications, so a buyer can qualify a product in seconds.",
        "Replaced the shopping cart with a quote cart: buyers add products, set quantities with the minimum order enforced, and send one enquiry. Email and WhatsApp are the conversion channels.",
      ],
      system: [
        "Product catalogue with 85 products in nine categories, with per-kg pricing where available, plus category and product pages built on the Next.js App Router.",
        "Quote cart with server-side validated enquiry and newsletter forms, delivered through the Brevo transactional email API.",
        "Sanity Studio embedded at /studio so the team edits products, certificates, reviews and contact details, with changes live in about a minute.",
        "Certificate gallery for IEC, FSSAI, GST, ICEGATE, Udyam and RCMC using redacted public copies, and an interactive d3-geo map of export markets with entry notes.",
        "Offline fallback: if Sanity is not configured, the site serves the local catalogue, certificates and contact defaults.",
      ],
      impact: [
        "Gives the company a credible, compliance-forward storefront for importers in the UAE, Saudi Arabia, Oman, Singapore, Sri Lanka, Nepal and Bangladesh.",
        "The team can add products, update pricing and publish certificates without a developer. The site launches alongside the startup.",
      ],
      architecture: [
        "Catalogue layer: nine categories, 85 products, MOQ, grade and certification data on every card",
        "Quote cart replaces checkout: quantities, minimum orders, one enquiry",
        "Brevo email and WhatsApp deliver enquiries to the sales team",
        "Sanity CMS with a local-data fallback keeps the site running and editable",
      ],
      insight:
        "This project showed that a B2B site wins on trust and speed of qualification: the right data on every product card and a quote flow that matches how trade actually works.",
    },
    {
      id: "mms-water-diviners",
      index: "02",
      name: "M.M.S Water Diviners",
      label: "Business website with CMS",
      tagline: "A scroll-driven website and owner-run CMS for a groundwater survey business.",
      timeframe: "Feb 2026",
      hook: "A geophysical water survey expert with 10 years of field credibility had no digital presence. The challenge was to build a site that earned trust before a single call was made.",
      summary:
        "Designed and built a full-stack marketing website for a groundwater survey business, featuring a scroll-driven animated hero, owner-controlled CMS, live customer reviews, and SEO infrastructure — turning a word-of-mouth operation into a credible digital service.",
      preview: "/previews/mmswaterdiviners.webp",
      previewAlt:
        "A professional website for a geophysical water survey company with animated hero, services section, and contact interface.",
      stack: [
        "Next.js",
        "MongoDB",
        "NextAuth",
        "UploadThing",
        "App Router",
        "CSS Modules",
        "Responsive UI",
      ],
      liveUrl: "https://mmswaterdiviners.in",
      metrics: [
        { value: "10yr", label: "expertise made visible" },
        { value: "5", label: "service offerings showcased" },
        { value: "1", label: "owner-managed CMS" },
      ],
      problem: [
        "The business had a decade of successful borewell projects and strong local reputation, but no way for potential clients to find or evaluate them online.",
        "Without a credible web presence, trust had to be built entirely through referrals — limiting reach and making every new client relationship start from zero.",
      ],
      thinking: [
        "Identified that trust and locality were the two things a client needed to feel before making a call — so the site was structured to establish both immediately.",
        "Chose scroll-driven animation for the hero to turn the underground scanning process into a visual experience, making an invisible service feel tangible and scientific.",
      ],
      system: [
        "Scroll-triggered geophysical animation hero built with canvas and CSS, simulating soil layers, drill depth, and water detection to explain the service without words.",
        "Admin CMS with NextAuth-protected login, allowing the owner to update content, manage customer reviews, and upload assets without touching code.",
        "MongoDB-backed review system with a moderation layer so only approved testimonials appear publicly.",
        "UploadThing integration for image handling, next-sitemap for SEO, and a structured contact flow with WhatsApp CTA for direct lead conversion.",
      ],
      impact: [
        "Transformed a referral-only business into one with a searchable, credible online presence covering Kankavli and surrounding areas.",
        "The owner can independently manage site content and reviews through a protected dashboard, removing any ongoing developer dependency.",
      ],
      architecture: [
        "Animated hero communicates the service before any text is read",
        "CMS layer gives the owner full editorial control post-launch",
        "Review pipeline handles submission, moderation, and display",
        "SEO and sitemap infrastructure built for local search visibility",
      ],
      insight:
        "This project proved that a technically invisible service — finding water underground — can be made legible and trustworthy through the right combination of animation, structure, and content ownership.",
    },
    {
      id: "trio-eyewear",
      index: "03",
      name: "Trio Eyewear",
      label: "E-commerce showcase with admin CMS",
      tagline: "A full e-commerce showcase and admin panel, shipped in one week.",
      timeframe: "Nov 2025",
      hook: "A sunglasses retailer had a physical store full of premium frames but no way to show them online. The brief was to build something that looked and felt like a real e-commerce store — without checkout.",
      summary:
        "Designed and developed a full e-commerce showcase website for a sunglasses brand, featuring animated product browsing, gender and frame-type filtering, promotional banners, and an admin panel for complete inventory and content management — shipped in under one week.",
      preview: "/previews/trio-eyewear.webp",
      previewAlt:
        "A premium eyewear e-commerce website with animated hero, gender category cards, frame type filters, and a product showcase grid.",
      stack: [
        "Next.js",
        "MongoDB",
        "Framer Motion",
        "Cloudinary",
        "CSS Modules",
        "Mongoose",
        "App Router",
        "Responsive UI",
      ],
      liveUrl: "https://trioeyewear.vercel.app",
      metrics: [
        { value: "1wk", label: "concept to deployment" },
        { value: "100+", label: "frames showcased" },
      ],
      problem: [
        "The client had an active sunglasses retail business with a wide inventory but no digital presence to display it — customers had no way to browse collections before visiting the store.",
        "They needed something that looked and performed like a real e-commerce platform, but without payment or delivery infrastructure — purely a showcase with admin control over content.",
      ],
      thinking: [
        "Chose to build the full e-commerce visual experience first — hero, category cards, filter browsing, product grid — so the site felt credible and professional before a single product was added.",
        "Structured the admin panel to give the client complete independence: add products, update inventory, push banners, and run promotions without ever needing a developer.",
      ],
      system: [
        "Animated hero section with stats (100+ frames, 50+ brands, 10K+ customers) and dual CTAs driving users into the catalogue.",
        "Gender-based category cards (Men's, Women's, Unisex) and frame-type grid (Aviator, Wayfarer, Round, Rectangle, Square, Oval, Cat-Eye, Oversized) with URL-based filtering.",
        "Promotional banner system with hero, promo, and feature banner types — fully manageable from the admin panel.",
        "Admin panel with product CRUD, bulk upload via Cloudinary (auto-converted to WebP), banner management, and a database seeder for quick setup.",
        "5 switchable CSS color palettes and a persistent light/dark mode toggle for brand customization without code changes.",
      ],
      impact: [
        "The client went from zero digital presence to a fully browsable, professional online catalogue live within one week.",
        "The owner independently manages the entire product inventory, banners, and promotions through a protected admin dashboard.",
      ],
      architecture: [
        "Hero and category sections drive discovery before product browsing begins",
        "Filter system uses URL params — shareable and bookmark-friendly product views",
        "Admin CMS handles products, banners, and promotions as separate managed layers",
        "Cloudinary pipeline handles image upload, optimization, and WebP conversion automatically",
      ],
      insight:
        "This project showed that the line between a showcase site and a commerce platform is thinner than it looks — the right structure and admin tooling can deliver the full retail experience without a single transaction.",
    },
    {
      id: "sanjeevani",
      index: "04",
      name: "Sanjeevani Service",
      label: "Operations dashboard",
      tagline: "Twenty years of paper operations moved into one live dashboard.",
      timeframe: "July 2025 - August 2025",
      hook: "A service business ran for 20 years on paper. The challenge was to digitize operations without breaking the team's habits.",
      summary:
        "Built a role-aware service management dashboard that connected clients, reminders, expenses, labour, invoices, and property timelines into one operating system.",
      preview: "/previews/sanjeevani-dashboard.webp",
      previewAlt:
        "A dashboard interface for service management with clients, reminders, invoices, and operational metrics.",
      stack: ["Next.js", "MongoDB", "API", "App Router", "Responsive UI"],
      liveUrl: "https://sanjeeevani-services-demo.vercel.app",
      metrics: [
        { value: "40%", label: "efficiency gain" },
        { value: "20yr", label: "offline history digitized" },
        { value: "1", label: "shared source of truth" },
      ],
      problem: [
        "Client histories, reminders, labour records, expenses, and invoices lived across paper files and fragmented memory.",
        "Manual quotation and invoice generation slowed daily operations and made reporting unreliable.",
      ],
      thinking: [
        "Started by shadowing the team to map how work actually moved from reminder to execution to payment.",
        "Structured the product around existing business nouns so the interface felt familiar on day one.",
      ],
      system: [
        "Modular dashboard architecture split into clients, services, reminders, labour, expenses, and billing.",
        "Persistent data in MongoDB with Firebase-powered real-time cues for time-sensitive operations.",
        "Automation for reports, invoices, and quotations to reduce repeat admin work.",
      ],
      impact: [
        "Operational efficiency improved by 40% through automated records and faster retrieval of service history.",
        "The business moved from scattered offline processes to a trackable digital workflow that could scale.",
      ],
      architecture: [
        "Client + property records feed service timelines",
        "Reminder engine triggers operational follow-ups",
        "Billing layer generates invoices and quotations from live data",
      ],
      insight:
        "The success of this project came from translating an old-world workflow into a modern interface without forcing the team to relearn their job.",
    },
    {
      id: "omg-store",
      index: "05",
      name: "OMG Store E-Commerce",
      label: "E-commerce platform",
      timeframe: "November 2024 - March 2025",
      status: "Rebuilding",
      tagline: "A mobile-first storefront that replaced selling through DMs.",
      hook: "A clothing brand had demand on social, but no store to capture it. The brief was simple: turn attention into a buying experience.",
      summary:
        "Designed and developed a full-stack storefront that helped the brand shift from manual DM selling to a polished digital commerce channel.",
      preview: "/previews/omg-store.webp",
      previewAlt:
        "A modern ecommerce interface showing product collections, shopping actions, and a mobile checkout preview.",
      stack: [
        "React.js",
        "Node.js",
        "Firebase",
        "REST APIs",
        "Responsive Design",
      ],
      metrics: [
        { value: "35%", label: "engagement lift" },
        { value: "4 mo", label: "from brief to launch" },
        { value: "100%", label: "mobile-first journey" },
      ],
      problem: [
        "Customers discovered products through social media but had no direct, structured buying flow.",
        "The brand needed a storefront that felt credible, easy to browse on mobile, and aligned with its visual identity.",
      ],
      thinking: [
        "Worked closely with the client to understand brand tone, catalogue structure, and where people dropped off in the buying journey.",
        "Prioritized product discovery, responsive browsing, and a friction-light purchase path over unnecessary features.",
      ],
      system: [
        "React frontend for a fast catalogue and shopping experience, backed by Node.js APIs and MongoDB data models.",
        "Product browsing, cart flow, and purchase interactions designed to stay legible across mobile and desktop.",
      ],
      impact: [
        "Customer engagement improved by 35% after launch.",
        "The brand gained a dedicated revenue channel instead of relying on message-based selling.",
      ],
      architecture: [
        "Catalogue layer structures collections and product detail pages",
        "Cart and order APIs manage transactions and customer intent",
        "Responsive UI keeps the brand consistent from landing to checkout",
      ],
      insight:
        "This build proved that conversion is as much about confidence and clarity as it is about code.",
    },
    {
      id: "robokart",
      index: "06",
      name: "Robokart Training Labs",
      label: "Technical training program",
      tagline: "Four-day robotics workshops for rooms of 60 to 100 students.",
      timeframe: "August 2024",
      hook: "Teaching 60-100 students at a time required more than technical knowledge. It required pacing, clarity, and energy.",
      summary:
        "Led 4-day technical workshops across colleges, combining storytelling, live demos, and hands-on exercises around robotics and electronics.",
      preview: "/previews/robokart-lab.svg",
      previewAlt:
        "A training program visual with stage presentation, workshop agenda, and cohort metrics.",
      stack: [
        "Technical Training",
        "Public Speaking",
        "Workshop Design",
        "Robotics",
      ],
      metrics: [
        { value: "100+", label: "students per cohort" },
        { value: "4", label: "days of immersion" },
        { value: "3+", label: "core topics delivered" },
      ],
      problem: [
        "Students had theoretical knowledge but limited hands-on intuition around electronics and robotics.",
        "Sessions had to keep large rooms engaged while still making technical concepts feel accessible.",
      ],
      thinking: [
        "Opened with real-world problems before introducing the underlying technical concept.",
        "Used demonstrations and pacing shifts to keep the room attentive and involved.",
      ],
      system: [
        "Structured each workshop as a sequence of concept framing, live explanation, and practical application.",
        "Adapted presentation style in real time based on room energy and student confidence.",
      ],
      impact: [
        "Delivered workshops for 60-100 students across multiple colleges.",
        "Strengthened the communication muscle that now feeds client work, product demos, and engineering collaboration.",
      ],
      architecture: [
        "Session arc designed for attention, not just information density",
        "Hands-on modules paired theory with visible outcomes",
        "Communication became a product skill, not a side skill",
      ],
      insight:
        "The training work sharpened the ability to explain complex systems simply, which now shows up in product delivery and client communication.",
    },
  ],
  capabilities: [
    {
      name: "Content ownership systems",
      outcome:
        "Hands non-technical clients full control over their site after launch, with no developer dependency.",
      proof:
        "M.M.S Water Diviners ships with a NextAuth-protected CMS so the owner manages content, reviews, and media independently.",
      relatedProject: "M.M.S Water Diviners",
      preview: "/previews/mmswaterdiviners.webp",
      tags: ["CMS", "NextAuth", "Admin dashboard"],
    },
    {
      name: "Rapid client delivery",
      outcome:
        "Ships complete, polished products under tight deadlines without cutting corners on design or functionality.",
      proof:
        "Trio Eyewear went from brief to deployed e-commerce showcase in under one week, with admin panel, animations, and mobile responsiveness all included.",
      relatedProject: "Trio Eyewear",
      preview: "/previews/trio-eyewear.webp",
      tags: ["Fast delivery", "Framer Motion", "Admin CMS"],
    },
    {
      name: "Product framing",
      outcome:
        "Maps vague business problems into product decisions people can actually adopt.",
      proof:
        "Sanjeevani's interface mirrored how the team already worked, which reduced adoption friction.",
      relatedProject: "Sanjeevani Service",
      preview: "/previews/sanjeevani-dashboard.svg",
      tags: ["Discovery", "Workflow mapping", "Information architecture"],
    },
    {
      name: "Interface systems",
      outcome:
        "Builds responsive interfaces that feel intentional on both mobile and desktop.",
      proof:
        "OMG Store focused on fast product discovery and a clearer path from interest to transaction.",
      relatedProject: "OMG Store Commerce",
      preview: "/previews/omg-store.svg",
      tags: ["Responsive UI", "Visual hierarchy", "Conversion flow"],
    },
    {
      name: "Backend execution",
      outcome:
        "Connects frontend flows to real data models, APIs, and business logic.",
      proof:
        "Dashboard modules, billing automation, and ecommerce flows were shipped as end-to-end systems.",
      relatedProject: "Sanjeevani Service ",
      preview: "/previews/sanjeevani-dashboard.svg",
      tags: ["MongoDB", "Firebase", "REST APIs"],
    },
    {
      name: "Client collaboration",
      outcome:
        "Works closely with stakeholders to turn goals into shipped outcomes without losing the brief.",
      proof:
        "OMG Store moved from concept to launch through direct client collaboration over four months.",
      relatedProject: "OMG Store Commerce",
      preview: "/previews/omg-store.svg",
      tags: ["Alignment", "Iteration", "Delivery"],
    },
    {
      name: "Technical storytelling",
      outcome:
        "Explains complex ideas clearly, whether the audience is a client, team, or a room full of students.",
      proof:
        "Robokart workshops trained large cohorts while keeping technical concepts understandable and energizing.",
      relatedProject: "Robokart Training Labs",
      preview: "/previews/robokart-lab.svg",
      tags: ["Teaching", "Presentation", "Systems thinking"],
    },
  ],
  experience: [
    {
      timeframe: "2026",
      role: "Freelance Full Stack Developer",
      company: "Giantzfly Exim LLP",
      built:
        "Built a B2B export catalogue and quote-request website with 85 products, a quote cart, validated enquiry flows, a certificate gallery and a Sanity CMS.",
      changed:
        "An export startup gets a trade-grade storefront for overseas buyers, launching with the business.",
    },
    {
      timeframe: "2025",
      role: "Freelance Full Stack Developer",
      company: "M.M.S Water Diviners",
      built:
        "Built a full-stack marketing website with scroll-driven animation, owner-managed CMS, review moderation, and local SEO infrastructure.",
      changed:
        "A referral-only business gained a credible digital presence, enabling new clients to discover and evaluate the service before making contact.",
    },
    {
      timeframe: "Nov 2025",
      role: "Freelance Full Stack Developer",
      company: "Trio Eyewear",
      built:
        "Built a full e-commerce showcase platform for a sunglasses brand — animated storefront, gender and frame-type filtering, promotional banner system, and a complete admin panel for inventory and content management.",
      changed:
        "The client gained a professional digital storefront to showcase their entire inventory, with full independent control over products, banners, and promotions — delivered in under one week.",
    },
    {
      timeframe: "Feb 2026",
      role: "Web Developer",
      company: "Sanjeevani Services",
      built:
        "Designed and shipped a service management dashboard covering reminders, labour, expenses, property history, and billing.",
      changed:
        "Manual operational overhead dropped, reporting became faster, and the business gained a digital operating layer.",
    },

    {
      timeframe: "2024 - 2025",
      role: "Freelance Full Stack Developer",
      company: "OMG Store",
      built:
        "Created a responsive full-stack ecommerce platform for a clothing brand from concept through launch.",
      changed:
        "The brand gained a dedicated online sales channel and saw a measurable lift in customer engagement.",
    },
    {
      timeframe: "2024",
      role: "Technical Trainer",
      company: "Robokart Company",
      built:
        "Led high-energy workshops on robotics, electronics, and innovation across degree colleges in Mumbai.",
      changed:
        "Large groups of students received clearer, more practical exposure to technical concepts and applied learning.",
    },
    {
      timeframe: "2022",
      role: "Developer",
      company: "Sahu Technologies",
      built:
        "Developed foundation skills across web development, Python, digital marketing, and design while delivering real assignments.",
      changed:
        "Built the professional discipline to ship under deadlines and collaborate across functions early in the career.",
    },
  ],
  education: [
    {
      title: "B.E. in Computer Engineering",
      school: "KC College of Engineering & Management Studies & Research",
      timeframe: "2022 - 2025",
    },
    {
      title: "High School Diploma in Computer Science",
      school: "K.M. Agrawal College",
      timeframe: "2018 - 2020",
    },
  ],
  insights: [
    {
      label: "Behind the build",
      title: "Workflow first",
      copy: "The strongest products here started with observing how work already happened before choosing UI patterns or stack decisions.",
    },
    {
      label: "Delivery instinct",
      title: "Clarity scales trust",
      copy: "Whether it is a dashboard, a storefront, or a workshop, clear communication is part of the product experience.",
    },
    {
      label: "Creative edge",
      title: "Design is leverage",
      copy: "UI/UX thinking, responsive design, and visual presentation are used as strategic tools to drive action, not decoration.",
    },
  ],
};
