import { Icons } from "@/components/icons";
import { HomeIcon, FolderIcon, Award, BookOpen, ShieldCheck } from "lucide-react";
import { faReact, faNodeJs, faGitAlt, faTypescript, faDocker, faPython, faJava, faJs, faHtml5, faCss3Alt, faAws } from "@fortawesome/free-brands-svg-icons";
import { faLeaf, faDatabase, faServer, faBrain, faCode, faVial } from "@fortawesome/free-solid-svg-icons";

export const DATA = {
  name: "Yamuna B",
  initials: "YB",
  url: "https://yamuna-b.vercel.app",
  location: "Madurai, Tamil Nadu, India",
  locationLink: "https://www.google.com/maps/place/Madurai,+Tamil+Nadu",
  relocation: "Open to relocate across India",
  description: "Software Engineer | Backend, Cloud & AI/ML",
  summary:
    "Final-year Computer Science student at **Velammal College of Engineering and Technology** (graduating 2027), based in Madurai, India.\n\nI build dependable software: REST APIs, full-stack web apps, database-backed services, and ML-powered features. I containerize and deploy my work with Docker and GitHub Actions, and I add logging and health checks so it's easy to run and debug.\n\nCurrently strengthening my cloud skills with AWS, infrastructure as code, and observability.",

  avatarUrl: "/yamuna-portrait.webp",

  stats: [
    { value: "156", label: "GitHub contributions in the last year", href: "https://github.com/Yamuna-b" },
    { value: "327", label: "LeetCode problems solved", href: "https://leetcode.com/u/Yamuna_bsvy/" },
    { value: "IEEE 2025", label: "Conference Research Publication", href: "https://ieeexplore.ieee.org/document/10986878" },
    { value: "3 first-place wins:", label: "Designthon, Techathon (Gold Rank), DesignVerse", href: "https://www.linkedin.com/in/yamuna-bsvy/" },
  ],

  quotes: [
    "The people who are crazy enough to think they can change the world are the ones who do.",
    "So many movies to watch, languages to learn, instruments to play, places to visit, books to read, lives to live and so little time.",
    "It only takes one big win to erase all the losses. Just one!",
    "Consistency matters as much as a single breakthrough."
  ],

  systems: [
    { step: "01", name: "Idea", description: "Problem statement & design" },
    { step: "02", name: "Interface", description: "Responsive UI & prototypes" },
    { step: "03", name: "API", description: "REST & realtime endpoints" },
    { step: "04", name: "Backend services", description: "Business logic & auth" },
    { step: "05", name: "Database", description: "Relational & NoSQL schemas" },
    { step: "06", name: "Cloud deployment", description: "CI/CD & cloud infrastructure" },
    { step: "07", name: "Test & Monitor", description: "Pytest, health checks, structured logging" },
  ],

  skills: [
    { name: "Java", icon: faJava, category: "Languages" },
    { name: "Python", icon: faPython, category: "Languages" },
    { name: "C++", icon: faCode, category: "Languages" },
    { name: "JavaScript", icon: faJs, category: "Languages" },
    { name: "TypeScript", icon: faTypescript, category: "Languages" },
    { name: "FastAPI", icon: faServer, category: "Backend" },
    { name: "Node.js", icon: faNodeJs, category: "Backend" },
    { name: "Express.js", icon: faServer, category: "Backend" },
    { name: "REST APIs", icon: faServer, category: "Backend" },
    { name: "Pytest", icon: faVial, category: "Backend" },
    { name: "HTML5", icon: faHtml5, category: "Frontend" },
    { name: "CSS3", icon: faCss3Alt, category: "Frontend" },
    { name: "React", icon: faReact, category: "Frontend" },
    { name: "PostgreSQL", icon: faDatabase, category: "Databases" },
    { name: "MongoDB", icon: faLeaf, category: "Databases" },
    { name: "SQLite", icon: faDatabase, category: "Databases" },
    { name: "Docker", icon: faDocker, category: "DevOps & Cloud" },
    { name: "Git", icon: faGitAlt, category: "DevOps & Cloud" },
    { name: "GitHub Actions", customIcon: Icons.github, category: "DevOps & Cloud" },
    { name: "AWS (learning)", icon: faAws, category: "DevOps & Cloud" },
    { name: "scikit-learn", icon: faBrain, category: "ML/Data" },
  ],

  tools: [
    {
      name: "VS Code / Cursor",
      description: "Code editor and AI-assisted IDE for building backend APIs and web applications.",
      href: "https://code.visualstudio.com",
      customIcon: Icons.vscode,
    },
    {
      name: "Docker",
      description: "Containerization for consistent environment setup and microservice isolation.",
      href: "https://www.docker.com",
      icon: faDocker,
    },
    {
      name: "Git & GitHub",
      description: "Version control, code hosting, and automated CI/CD workflows via GitHub Actions.",
      href: "https://github.com/Yamuna-b",
      icon: faGitAlt,
    },
    {
      name: "AWS",
      description: "Cloud infrastructure learning path across compute, storage, IaC, and observability.",
      href: "https://aws.amazon.com",
      icon: faAws,
    },
    {
      name: "PostgreSQL & MongoDB",
      description: "Relational and document database storage for schema design and data modeling.",
      href: "https://www.postgresql.org",
      icon: faDatabase,
    },
  ],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#projects", icon: FolderIcon, label: "Projects" },
    { href: "/#achievements", icon: Award, label: "Achievements" },
    { href: "/#certifications", icon: ShieldCheck, label: "Certifications" },
    { href: "/#education", icon: BookOpen, label: "Education" },
  ],

  contact: {
    email: "yamuna.bsvy@gmail.com",
    phone: "+91 96291 63099",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Yamuna-b",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/yamuna-bsvy/",
        icon: Icons.linkedin,
        navbar: true,
      },
      LeetCode: {
        name: "LeetCode",
        url: "https://leetcode.com/u/Yamuna_bsvy/",
        icon: Icons.leetcode,
        navbar: true,
      },
      WhatsApp: {
        name: "WhatsApp",
        url: "https://wa.me/919629163099",
        icon: Icons.whatsapp,
        navbar: true,
      },
      Email: {
        name: "Send Email",
        url: "mailto:yamuna.bsvy@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Reccsar Private Limited",
      href: "https://github.com/Yamuna-b",
      badges: ["Internship"],
      location: "Madurai, India",
      title: "Full Stack Web Intern",
      logoUrl: "/stuffs/Logos/Reccsarlogo.jpg",
      start: "Jun 2025",
      end: "Jun 2025",
      impact: "Built real-time support chat widget & NammaOorFix civic portal",
      description:
        "Built a real-time support chat widget (Socket.io, Node.js, Express, Firebase) with authentication and agent assignment. Developed NammaOorFix, a full-stack civic issue portal with React, Node.js, MongoDB, JWT auth, geospatial clustering, and officer dashboards.",
      links: [
        {
          type: "NammaOorFix GitHub",
          href: "https://github.com/Yamuna-b/NammaOorFix",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Realtime Chat GitHub",
          href: "https://github.com/Yamuna-b/client-support-realtime-chat",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      company: "Kevell Corp",
      href: "https://github.com/Yamuna-b",
      badges: ["Internship"],
      location: "Madurai, India",
      title: "Web Development Intern",
      logoUrl: "/stuffs/Logos/kevelllogo.jpg",
      start: "Dec 2024",
      end: "Dec 2024",
      impact: "Built Petimony multi-page site & RailwayPorterSeva booking UI",
      description:
        "Built responsive front-end projects, including the Petimony multi-page site and the RailwayPorterSeva booking UI, using HTML, CSS, and JavaScript.",
      links: [
        {
          type: "Petimony GitHub",
          href: "https://github.com/Yamuna-b/Petimony",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Petimony Live",
          href: "https://petimony.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "PorterSeva GitHub",
          href: "https://github.com/Yamuna-b/PorterSeva",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
  ],

  education: [
    {
      school: "Velammal College of Engineering and Technology",
      href: "https://vcet.ac.in/",
      degree: "B.E. Computer Science and Engineering (Final-year, Graduating 2027)",
      logoUrl: "/stuffs/Logos/Vcetlogo.jpg",
      start: "2023",
      end: "2027",
    },
    {
      school: "Velammal Bodhi Campus",
      href: "",
      degree: "Higher Secondary Education",
      logoUrl: "/stuffs/Logos/Vbcalogo.jpg",
      start: "2017",
      end: "2023",
    },
    {
      school: "TVS Matriculation Higher Secondary School",
      href: "",
      degree: "Secondary School Education",
      logoUrl: "/stuffs/Logos/Tvslogo.jpg",
      start: "2011",
      end: "2017",
    },
  ],

  projects: [
    {
      title: "MoneyMirror",
      category: "featured" as const,
      href: "https://github.com/Yamuna-b/MoneyMirror",
      dates: "2024",
      active: true,
      description:
        "Personal finance digital twin that simulates cash flow, runway, and low-balance risk from salary, EMIs, savings, and expenses. FastAPI backend with PostgreSQL, containerized with Docker, tested and built through GitHub Actions, and deployed on AWS and Hugging Face Spaces.",
      technologies: [
        "Python",
        "FastAPI",
        "SQLAlchemy",
        "PostgreSQL",
        "SQLite",
        "Docker",
        "GitHub Actions",
        "Pytest",
        "AWS",
        "Hugging Face Spaces",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/Yamuna-b/MoneyMirror",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Demo Video",
          href: "https://drive.google.com/file/d/1H01AjMrU8kZ_mYTkO4IgUO7lQl5zsw2s/view?usp=sharing",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Live Website (AWS)",
          href: "http://moneymirror-prod-alb-2116618089.ap-south-1.elb.amazonaws.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Hugging Face Space",
          href: "https://yamunabalamurugan-moneymirror.hf.space/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/stuffs/Projects/MoneyMirror.png",
      video: "",
    },
    {
      title: "LogLens",
      category: "featured" as const,
      href: "https://github.com/Yamuna-b/LogLens",
      dates: "2024",
      active: true,
      description:
        "Log analysis platform that ingests structured logs, filters by time, level, service, and text, and links related entries into incidents with optional AI-powered debugging summaries. Built with Node.js, Express, PostgreSQL, Prisma, and Zod validation, with a React frontend.",
      technologies: [
        "React",
        "Vite",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "Zod",
        "Vercel",
        "Render",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/Yamuna-b/LogLens",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Demo Video",
          href: "https://drive.google.com/file/d/1VIW1KpCmgK-CLCpHbwdMd8BppwnZfHd-/view?usp=sharing",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Live Website",
          href: "https://log-lens-umber.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/stuffs/Projects/LogBeacon.png",
      video: "",
    },
    {
      title: "MarineTaxaAi",
      category: "featured" as const,
      href: "https://github.com/Yamuna-b/MarineTaxaAi",
      dates: "2024",
      active: true,
      description:
        "Machine learning pipeline that turns FASTQ/CSV sequence data into k-mer and GC-content features and predicts marine species with scikit-learn. Includes a FastAPI service, a Streamlit interface, and Plotly visualizations that make predictions easy to inspect.",
      technologies: [
        "Python",
        "FastAPI",
        "Streamlit",
        "scikit-learn",
        "NumPy",
        "pandas",
        "Biopython",
        "Plotly",
        "DBSCAN",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/Yamuna-b/MarineTaxaAi",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Demo Video",
          href: "https://drive.google.com/file/d/1aZN2iFA1QZwSP_ftBbqv21tr_xtpykPB/view?usp=sharing",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Live Website",
          href: "https://marine-taxa-ai.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Streamlit App",
          href: "https://marinetaxa-ai.streamlit.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/stuffs/Projects/MarineTaxaAI.png",
      video: "",
    },
    {
      title: "NammaOorFix",
      category: "featured" as const,
      href: "https://github.com/Yamuna-b/NammaOorFix",
      dates: "2025",
      active: true,
      description:
        "Full-stack civic issue reporting portal with React/Vite frontend and Node.js/Express + MongoDB backend, including JWT auth, geospatial clustering, and officer dashboards.",
      technologies: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "MongoDB",
        "JWT",
        "BcryptJS",
        "Multer",
        "ml-kmeans",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/Yamuna-b/NammaOorFix",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/stuffs/Experience/Internship 2/NammaOorFix.png",
      video: "",
    },
    {
      title: "Realtime Support Chat",
      category: "featured" as const,
      href: "https://github.com/Yamuna-b/client-support-realtime-chat",
      dates: "2025",
      active: true,
      description:
        "Real-time helpdesk widget with authentication, agent assignment, chat history, and live messaging between clients and support staff.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Node.js",
        "Express",
        "Socket.io",
        "Firebase",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/Yamuna-b/client-support-realtime-chat",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/stuffs/Experience/Internship 2/ClientSupportRealtimeChat.png",
      video: "",
    },
    {
      title: "Petimony",
      category: "other" as const,
      href: "https://github.com/Yamuna-b/Petimony",
      dates: "2024",
      active: true,
      description:
        "Designed and implemented a responsive multi-page pet products site with clean UI, mobile-friendly layout, and interactive elements like sliders and hover effects.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Git",
        "GitHub Pages",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/Yamuna-b/Petimony",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live Website",
          href: "https://petimony.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/stuffs/Experience/Internship 1/Petimony.png",
      video: "",
    },
    {
      title: "RailwayPorterSeva",
      category: "other" as const,
      href: "https://github.com/Yamuna-b/PorterSeva",
      dates: "2024",
      active: true,
      description:
        "Built a static booking UI for porter assistance at stations using HTML, CSS, and JavaScript, focusing on clear forms and simple flows for users.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Git",
        "GitHub Pages",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/Yamuna-b/PorterSeva",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/stuffs/Experience/Internship 1/RailwayPorterSystem.png",
      video: "",
    },
    {
      title: "ExoVision AI (Exoplanets)",
      category: "other" as const,
      href: "https://github.com/Yamuna-b/ExoVision-SpaceApp",
      dates: "NASA Space Apps",
      active: true,
      description:
        "Built an AI-powered platform for classifying exoplanet candidates from NASA Kepler, K2, and TESS datasets using Random Forest and SVM models, with interactive visualizations and explainable AI.",
      technologies: [
        "Python",
        "Streamlit",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Plotly",
        "LIME/SHAP",
        "SQLite",
        "Docker",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/Yamuna-b/ExoVision-SpaceApp",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/exovision-ai.png",
      video: "",
    },
  ],

  publication: {
    title: "IEEE AIDE 2025",
    description:
      "ECOSAUR: Carbon footprint awareness and mitigation research published and presented at IEEE AIDE 2025 (NMAM-IT).",
    link: "https://ieeexplore.ieee.org/document/10986878",
    image: "/stuffs/Experience/IEEE.png",
  },

  achievements: [
    {
      title: "Kalasalingam Academy of Research and Education — Designthon First Place",
      link: "https://www.linkedin.com/posts/yamuna-bsvy_designathon-euphoria2024-teamwork-activity-7252674792670023680-_OI7",
      image: "/stuffs/Certification/First price Awards/Kalasalingam.png",
    },
    {
      title: "Sri Ramakrishna Institute of Technology — Techathon Gold Rank",
      link: "https://www.linkedin.com/posts/yamuna-bsvy_projectexpo-ragmodel-menstrualhealth-activity-7252692597985394690-2fyw",
      image: "/stuffs/Certification/First price Awards/SriRamakrishna_project.png",
    },
    {
      title: "Velammal College of Engineering and Technology — DesignVerse First Place",
      link: "https://www.linkedin.com/in/yamuna-bsvy/",
      image: "/stuffs/Certification/First price Awards/VCET.png",
    },
  ],

  certificationsList: [
    {
      name: "Harness Certified Continuous Delivery & GitOps Developer",
      image: "/stuffs/Certification/Open Source Contributions/Harness Certified Continuous Delivery & GitOps Developer.jpg",
    },
    {
      name: "NVIDIA — Fundamentals of Deep Learning",
      image: "/stuffs/Certification/Certificates/NVIDIA.png",
    },
    {
      name: "Python for Everybody Specialization (University of Michigan)",
      image: "/stuffs/Certification/Certificates/Coursera Certificate 6.jpg",
    },
    {
      name: "IBM — Python Project for Data Science",
      image: "/stuffs/Certification/Certificates/Coursera Certificate 7.jpg",
    },
    {
      name: "MongoDB Basics for Students (Major League Hacking)",
      image: "/stuffs/Certification/Open Source Contributions/MLH_MongoDB_Basics_for_Students_Certificate.jpg",
    },
    {
      name: "Cybersecurity for Beginners (Tata STRIVE, 40 hours)",
      image: "/stuffs/Certification/Certificates/CYBERSECURITY.jpg",
    },
    {
      name: "National Programme on Technology Enhanced Learning (NPTEL) — Cloud Computing (Elite, 63%)",
      badgeText: "NPTEL · Cloud Computing (Elite)",
    },
    {
      name: "National Programme on Technology Enhanced Learning (NPTEL) — Software Testing",
      badgeText: "NPTEL · Software Testing",
    },
  ],

  openSourceContributions: [
    {
      name: "Social Summer of Code Season 4 Contributor",
      image: "/stuffs/Certification/Open Source Contributions/SSOC24_Cert.png",
    },
    {
      name: "Open Source Connect India Contributor",
      image: "/stuffs/Certification/Open Source Contributions/open_2.png",
    },
    {
      name: "GitHub Copilot Code Smarter Quest (Major League Hacking)",
      image: "/stuffs/Certification/Open Source Contributions/MLH_GitHub_Copilot_Code_Smarter_Quest_certificate.png",
    },
    {
      name: "GirlScript Summer of Code 2025 — Tech Contributor Badge",
      image: "/stuffs/Certification/badges/Contributor's badge.jpg",
    },
    {
      name: "SQL Badge",
      image: "/stuffs/Certification/badges/badge_8.png",
    },
    {
      name: "LeetCode 100 Days Badge 2025 & 50 Days Consistency Badge",
      image: "/stuffs/Certification/badges/Leetcode.png",
    },
  ],

  leetCodeStats: {
    username: "Yamuna_bsvy",
    profileUrl: "https://leetcode.com/u/Yamuna_bsvy/",
    totalSolved: 327,
    easy: 128,
    medium: 158,
    hard: 41,
    contestRating: 1396,
    contestsAttended: 2,
    maxStreak: 54,
    languages: [
      { name: "Python", count: 176 },
      { name: "Java", count: 89 },
      { name: "MySQL", count: 50 },
    ],
  },

  responsibilities: [
    { title: "Class Representative", description: "Representing academic concerns and student leadership." },
    { title: "Placement Batch Head", description: "Coordinating placement activities, drives, and student readiness." },
    { title: "Committee Head - Academic Cell", description: "Managing academic events, seminars, and student support." },
  ],

  volunteerActivities: [
    { title: "Eco Club Active Volunteer", image: "/stuffs/Others or Leadership services and more presentations etc/ECO_Club.png" },
    { title: "Library & Study Interests", image: "/stuffs/Others or Leadership services and more presentations etc/Library Books Favourites in clg.png" },
    { title: "Campus Seminars & Activities", image: "/stuffs/Others or Leadership services and more presentations etc/SIH.jpg" },
  ],

  upcoming: [
    {
      title: "AWS Generative AI Developer Course (Udemy)",
      description: "Course in progress covering generative AI workflows, prompting, and AWS integrations.",
      image: "/stuffs/Upcoming/logo.webp",
    },
  ],
} as const;
