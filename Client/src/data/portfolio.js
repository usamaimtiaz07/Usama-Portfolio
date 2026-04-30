/**
 * Portfolio - Usama Imtiaz | Single source of truth for all content.
 * Data aligned with LinkedIn: linkedin.com/in/usama-imtiaz-bb3b71366
 */

export const portfolio = {
  // Personal / Hero (from LinkedIn)
  personal: {
    name: "Usama Imtiaz",
    title: "Software Engineer",
    tagline:
      "AL Developer at TMR Consulting. Building intelligent, data-driven business solutions with ERP systems, AI, and full-stack development. Passionate about process automation and scalable web applications.",
    image: "/assets/avatar.png",
    resumeUrl: "#",
    github: "https://github.com",
    linkedin: "https://www.linkedin.com/in/usama-imtiaz-bb3b71366",
    twitter: "",
  },

  // About section (from LinkedIn – Total Experience: 7 months)
  about: {
    heading: "About Me",
    body: `Motivated ERP Systems and AI Development enthusiast with a strong interest in building intelligent, data-driven business solutions. Currently learning and working on: ERP systems fundamentals, business process automation, AI basics for ERP optimization, and data analytics using Python & SQL.

I aim to contribute to ERP implementations enhanced with AI: demand & sales forecasting, inventory optimization, automated reporting & decision support, and process efficiency improvement. I have hands-on experience as a Full-Stack Developer (MERN Stack)—building scalable web applications with React, Redux, TypeScript, Node.js, Express, and MongoDB/PostgreSQL—and I continuously improve through self-learning and small projects. Open to entry-level roles, internships, and remote opportunities in ERP, AI, or data-driven systems.`,
  },

  // Work experience (from LinkedIn – TMR Consulting + CodersGlobe)
  experience: [
    {
      company: "TMR Consulting",
      role: "AL Developer",
      location: "Islamabad, Pakistan",
      period: "Apr 2025 – Present",
      website: "https://www.linkedin.com/company/tmr-consulting-pvt.-limited",
      logo: "/assets/tmr-logo.png",
      points: [
        "Working on ERP systems and AI development for business solutions.",
        "Learning and applying business process automation and AI basics for ERP optimization.",
        "Using Python & SQL for data analytics and building intelligent, data-driven solutions.",
        "Contributing to goals: demand & sales forecasting, inventory optimization, automated reporting & decision support, process efficiency improvement.",
        "Improving skills through self-learning, hands-on practice, and small projects in Engineering and Technical (Specialist level).",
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

  // Skills (from LinkedIn – technical + ERP/AI), grouped for display
  skills: [
    "React",
    "Redux",
    "TypeScript",
    "Node.js",
    "Express",
    "MongoDB",
    "PostgreSQL",
    "Python",
    "SQL",
    "RESTful APIs",
    "Material UI",
    "Tailwind CSS",
    "ShadCN",
    "UI/UX",
    "JWT",
    "OAuth2",
    "Agile",
    "CI/CD",
    "ERP",
    "Process Optimization",
    "Demand Forecasting",
    "Inventory Optimization",
    "Automated Reporting",
    "Decision Support",
  ],

  // Optional: group skills by category (LinkedIn-style). If not set, all skills show in one list.
  skillsByCategory: {
    Frontend: [
      "React",
      "Redux",
      "TypeScript",
      "Material UI",
      "Tailwind CSS",
      "ShadCN",
      "UI/UX",
    ],
    "Backend & APIs": [
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "RESTful APIs",
      "JWT",
      "OAuth2",
    ],
    "ERP & Business": [
      "ERP",
      " Microsoft Dynamics 365",
      " Business Central APIs",
      " AL Language",
      "Inventory Optimization",
    ],
    "Data & AI": ["SQL", "Data Analytics"],
    "Tools & Methods": ["Agile", "CI/CD"],
  },

  // Projects (placeholder – add your real projects when ready)
  projects: [
    {
      title: "Full-Stack Web Application",
      description:
        "Scalable MERN stack app with React, Node.js, Express, and MongoDB. RESTful APIs, JWT auth, and responsive UI with Tailwind.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
      tags: ["React", "Node.js", "MongoDB", "Tailwind"],
      link: "#",
      github: "#",
    },
    {
      title: "SPA with Next.js",
      description:
        "Single Page Application built with Next.js and TypeScript. Server-side rendering and modern UI with ShadCN components.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop",
      tags: ["Next.js", "TypeScript", "ShadCN"],
      link: "#",
      github: "#",
    },
    {
      title: "API & Backend Services",
      description:
        "RESTful API design with Express, PostgreSQL, and Docker. Authentication, validation, and CI/CD pipeline integration.",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop",
      tags: ["Express", "PostgreSQL", "Docker", "CI/CD"],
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
