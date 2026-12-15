/**
 * Portfolio - Usama Imtiaz | Single source of truth for all content.
 * Data aligned with LinkedIn: linkedin.com/in/usama-imtiaz-bb3b71366
 */

export const portfolio = {
  // Personal / Hero
  personal: {
    name: "Usama Imtiaz",
    title: "Business Central Technical Developer",
    tagline:
      "Dynamics 365 Business Central, Power Automate, Agentic AI, and .NET — ERP extensions, CRM, workflows, and intelligent automation for local and international clients.",
    image: "/assets/avatar.png",
    resumeUrl: "#",
    github: "https://github.com",
    linkedin: "https://www.linkedin.com/in/usama-imtiaz-bb3b71366",
    twitter: "",
  },

  // About section
  about: {
    heading: "About Me",
    body: `Business Central Technical Developer at TMR Consulting (Microsoft Gold Partner / TMRC), focused on Microsoft Dynamics 365 Business Central—AL extensions, RDLC/Word reports, Power Automate workflows, Agentic AI, and .NET solutions including a custom CRM built for sales pipelines, contacts, and client operations.

I deliver client-driven ERP, CRM, and automation solutions for organizations such as Exotic City, PLRA, NetCom, Intek, and ETSL (Dubai), including new modules like Payroll, cloud migrations, and intelligent process automation. I also bring full-stack MERN experience (React, Node.js, .NET / .NET Core APIs) to bridge ERP with modern web services.`,
  },

  // Work experience
  experience: [
    {
      company: "TMR Consulting (TMRC) · Microsoft Gold Partner",
      role: "Business Central Technical Developer",
      location: "Islamabad, Pakistan",
      period: "Apr 2025 – Present",
      website: "https://www.linkedin.com/company/tmr-consulting-pvt.-limited",
      logo: "/assets/tmr-logo.png",
      points: [
        "Building Power Automate flows that connect Dynamics 365 Business Central with Microsoft 365, Teams, SharePoint, and Outlook—cutting manual handoffs across finance and ops.",
        "Designing and shipping Agentic AI solutions that assist with business processes—guided workflows, smarter approvals, and AI-assisted tasks inside the Microsoft stack.",
        "Built a custom CRM on .NET—contacts, leads, pipelines, and deal tracking tailored to client sales and service workflows.",
        "Developing and customizing AL extensions for local and international clients, including Exotic City, PLRA, NetCom, Intek, and ETSL (Dubai).",
        "Integrating Business Central with third-party applications using REST APIs and OAuth 2.0, plus .NET / .NET Core services where custom bridges are needed.",
        "Delivering new modules (including Payroll), RDLC/Word reports, on-prem ↔ cloud migrations, and BC upgrades with minimal downtime.",
        "Installing, configuring, and maintaining Business Central On-Premises environments; supporting upgrades and system enhancements.",
        "Creating and maintaining reports with RDLC, Word layouts, and SQL Server Reporting Services (SSRS).",
        "Working in Visual Studio Code and Azure DevOps for development, testing, documentation, and delivery.",
        "Partnering with clients in solution design meetings—translating business requirements into ERP, CRM, automation, and AI-ready architectures.",
      ],
    },
    {
      company: "CodersGlobe",
      role: "Software Developer (Full-Stack MERN)",
      location: "Islamabad, Pakistan",
      period: "May 2024 – Jan 2025 · 09 months",
      website: "https://www.linkedin.com/company/codersglobe",
      logo: "/assets/codersglobe-logo.png",
      points: [
        "Developed scalable web applications with reusable frontend components using React, Redux, and TypeScript.",
        "Built and integrated RESTful APIs using Node.js and Express, ensuring smooth data flow across the app.",
        "Translated UI/UX designs into responsive interfaces with Material UI, Tailwind CSS, and ShadCN.",
        "Implemented secure authentication (JWT, OAuth2), handled database logic (MongoDB/PostgreSQL), and optimized backend performance.",
        "Collaborated in Agile teams, conducted code reviews, mentored juniors, and ensured on-time delivery through CI/CD practices.",
      ],
    },
  ],

  // Education (from LinkedIn – Riphah International University)
  education: [
    {
      degree: "BS Software Engineering",
      school: "Riphah International University",
      location: "Islamabad, Pakistan",
      year: "2024",
      link: "https://riphah.edu.pk/",
      logo: "/assets/riphah-logo.png",
    },
  ],

  // Skills, grouped for display
  skills: [
    "Microsoft Dynamics 365 Business Central",
    "AL Language",
    "AL Extensions",
    "Power Automate",
    "Agentic AI",
    "Power Platform",
    ".NET",
    ".NET Core",
    "CRM",
    "RDLC Reports",
    "Word Reports",
    "SSRS",
    "Business Central On-Premises",
    "Azure DevOps",
    "OAuth 2.0",
    "REST APIs",
    "SQL",
    "React",
    "Redux",
    "TypeScript",
    "Node.js",
    "Express",
    "MongoDB",
    "PostgreSQL",
    "Material UI",
    "Tailwind CSS",
    "ShadCN",
    "JWT",
    "Agile",
    "CI/CD",
  ],

  skillsByCategory: {
    "Business Central & ERP": [
      "Dynamics 365 Business Central",
      "AL Language",
      "AL Extensions",
      "RDLC / Word Reports",
      "SSRS",
      "BC On-Premises & Cloud",
      "Payroll Modules",
    ],
    "Automation & AI": [
      "Power Automate",
      "Agentic AI",
      "Power Platform",
      "Microsoft 365 Workflows",
      "Intelligent Process Automation",
    ],
    ".NET & CRM": [
      ".NET",
      ".NET Core",
      "Custom CRM",
      "Sales Pipelines",
      "Contacts & Leads",
      "ASP.NET / Web APIs",
    ],
    "Integrations & APIs": [
      "REST APIs",
      "OAuth 2.0",
      ".NET Core",
      "Business Central APIs",
    ],
    Frontend: [
      "React",
      "Redux",
      "TypeScript",
      "Material UI",
      "Tailwind CSS",
      "ShadCN",
    ],
    "Backend & Data": [
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "SQL",
      "JWT",
    ],
    "Tools & Methods": ["Visual Studio Code", "Azure DevOps", "Agile", "CI/CD"],
  },

  // Featured sticky case study (scroll story)
  featured: {
    eyebrow: "Featured case study",
    title: "Payroll Module for Business Central",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&h=800&fit=crop",
    url: "business-central / payroll",
    steps: [
      {
        label: "Problem",
        heading: "Payroll that didn't fit the ERP.",
        body: "Clients needed compliant payroll inside Dynamics 365 Business Central — not a bolted-on spreadsheet workflow.",
      },
      {
        label: "Approach",
        heading: "AL extension, end to end.",
        body: "Designed and shipped a Business Central extension covering employee processing, calculations, and RDLC reporting tailored to local compliance.",
      },
      {
        label: "Result",
        heading: "One system. Cleaner ops.",
        body: "Unified payroll inside BC — fewer handoffs, clearer reports, and a foundation teams could extend without leaving the ERP.",
      },
    ],
  },

  // Projects – Business Central / Automation / .NET CRM (TMRC) + Full-Stack MERN (CodersGlobe)
  projects: [
    {
      title: "Power Automate & Agentic AI Workflows",
      description:
        "End-to-end automation at TMRC—Power Automate flows and Agentic AI solutions that connect Business Central with Microsoft 365 (Teams, SharePoint, Outlook) for approvals, notifications, and intelligent process assistance.",
      image: "/assets/power-automate-ai.jpg",
      tags: ["Power Automate", "Agentic AI", "Business Central", "Power Platform"],
      category: "bc",
      link: "#",
      github: "#",
    },
    {
      title: ".NET CRM Platform",
      description:
        "Custom CRM built with .NET at TMRC—contacts, leads, sales pipelines, and deal tracking with a clean dashboard for day-to-day client operations and follow-ups.",
      image: "/assets/crm-dashboard.jpg",
      tags: [".NET", "CRM", "Web APIs", "SQL"],
      category: "dotnet",
      link: "#",
      github: "#",
    },
    {
      title: "Business Central AL Extensions",
      description:
        "Custom AL extensions for Dynamics 365 Business Central serving local and international clients including Exotic City, PLRA, NetCom, Intek, and ETSL (Dubai)—new modules, process automation, and client-specific workflows.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
      tags: ["AL", "Business Central", "Dynamics 365", "Azure DevOps"],
      category: "bc",
      link: "#",
      github: "#",
    },
    {
      title: "Payroll Module for Business Central",
      description:
        "Designed and developed a Payroll solution as a Business Central extension—employee processing, calculations, and reporting tailored to client compliance and operational needs.",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop",
      tags: ["AL", "Payroll", "Business Central", "RDLC"],
      category: "bc",
      link: "#",
      github: "#",
    },
    {
      title: "BC Integrations & .NET APIs",
      description:
        "Integrated Business Central with third-party apps using REST APIs and OAuth 2.0. Built .NET / .NET Core RESTful services, supported on-prem to cloud migrations, and BC upgrades with minimal downtime.",
      image: "/assets/dotnet-apis.jpg",
      tags: [".NET", ".NET Core", "REST APIs", "OAuth 2.0"],
      category: "dotnet",
      link: "#",
      github: "#",
    },
    {
      title: "Musafirnama",
      description:
        "Full-stack travel and tours platform built with the MERN stack—tour packages, bookings, and a responsive customer experience for Musafirnama Travels & Tours.",
      image:
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=500&fit=crop",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      category: "mern",
      link: "#",
      github: "#",
    },
    {
      title: "Insaf Rent A Car",
      description:
        "Car rental web application with vehicle listings, booking flow, and admin management—scalable MERN stack UI and REST APIs for day-to-day rental operations.",
      image:
        "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=500&fit=crop",
      tags: ["React", "Redux", "Node.js", "MongoDB"],
      category: "mern",
      link: "#",
      github: "#",
    },
    {
      title: "Real CountDown",
      description:
        "Real-time countdown web app with a clean UI—event timers, live updates, and responsive layout built as a full-stack MERN project.",
      image:
        "https://images.unsplash.com/photo-1501139083538-0139583c060f?w=800&h=500&fit=crop",
      tags: ["React", "TypeScript", "Node.js", "Tailwind"],
      category: "mern",
      link: "#",
      github: "#",
    },
  ],

  // Contact (from CV)
  contact: {
    heading: "Get In Touch",
    subtext:
      "Open to new opportunities and collaborations. Feel free to reach out.",
    email: "usamaimtiaz183@gmail.com",
    phone: "+92 349 9655567",
    location: "I-14/3, 46000 Islamabad, Pakistan",
    linkedin: "https://www.linkedin.com/in/usama-imtiaz-bb3b71366",
  },

  nav: [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#education", label: "Education" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ],

  footer: {
    text: "© {year} Usama Imtiaz. All rights reserved.",
    showCredits: false,
  },
};

export default portfolio;
