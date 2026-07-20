// ============================================================
// portfolioData.js — Centralized configuration for Md Yusuf's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

// ============================================================
// portfolioData.js — Centralized configuration for Sanjay's Portfolio
// All external links, personal info, and content in one place.
// ============================================================

export const personalInfo = {
  name: "Sanjay S",
  firstName: "Sanjay",
  brandName: "Sanjay",
  title: "MERN Stack Developer",
  location: "Namakkal, Tamil Nadu, India",
  phone: "+91 9361569812",
  emails: {
    primary: "sanjay9080s4@gmail.com",
  },
  summary:
    "Highly motivated MERN Stack Developer passionate about building scalable full-stack web applications with modern technologies. Experienced in developing REST APIs, authentication systems, responsive user interfaces, and secure web applications using MongoDB, Express.js, React.js, and Node.js.",
  resumeUrl: "/Sanjay_Mern_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/SanjayShanmugam21/",
  linkedin: "https://www.linkedin.com/in/sanjay-s-5873b2293/",
  instagram: "",
  portfolio: "",
  medium: "https://medium.com/@sanjay9080s4",
};

export const heroContent = {
  greeting: "Hi, I'm Sanjay",
  titleHighlight: "MERN Stack Developer",
  subtitle:
    "I build modern, responsive and scalable full-stack web applications using the MERN Stack.",
  ctaPrimary: {
    text: "View My Projects",
    href: "#projects",
  },
  ctaSecondary: {
    text: "Contact Me",
    href:
      "mailto:sanjay9080s4@gmail.com?subject=Hiring Inquiry&body=Hello Sanjay,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0AThanks.",
  },
  ctaResume: {
    text: "Download Resume",
    href: "/Sanjay_Mern_Resume.pdf",
  },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, I'm <span class="text-black text-xl font-black uppercase">Sanjay S</span>, a passionate MERN Stack Developer from Namakkal, Tamil Nadu. I enjoy building responsive, user-friendly, and scalable web applications using modern technologies. I'm always eager to learn new technologies and improve my problem-solving skills by working on real-world projects.`,
  techStack: [
    "MongoDB",
    "Express.js",
    "React.js",
    "Node.js",
    "JavaScript",
    "Tailwind CSS",
  ],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, creative, and highly technical approach to turn ideas into robust full-stack applications.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by understanding goals, user requirements, and technical constraints to lay a rock-solid foundation for the project.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting clean architecture, intuitive interfaces, and pixel-perfect wireframes that guarantee an engaging and accessible user experience.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building scalable backends and responsive frontends using modern tech stacks and best practices.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Rigorous testing, performance optimization, and seamless deployment to cloud infrastructure, followed by ongoing support.",
    },
  ],
  endText: "Ready to ship!",
};

// ============================================================
// Technical Skills
// ============================================================

export const technicalSkills = {
  categories: [
    {
      title: "Frontend Development",
      skills: [
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 92 },
        { name: "JavaScript (ES6+)", level: 90 },
        { name: "TypeScript", level: 75 },
        { name: "React.js", level: 90 },
        { name: "Redux Toolkit", level: 82 },
        { name: "React Router", level: 88 },
        { name: "Bootstrap 5", level: 88 },
        { name: "Tailwind CSS", level: 90 },
      ],
    },

    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 88 },
        { name: "Express.js", level: 88 },
        { name: "REST API", level: 90 },
        { name: "JWT Authentication", level: 88 },
        { name: "bcrypt", level: 85 },
        { name: "Middleware", level: 82 },
      ],
    },

    {
      title: "Databases",
      skills: [
        { name: "MongoDB", level: 90 },
        { name: "MongoDB Atlas", level: 88 },
        { name: "MongoDB Compass", level: 90 },
        { name: "SQL", level: 80 },
      ],
    },

    {
      title: "Programming Languages",
      skills: [
        { name: "JavaScript", level: 90 },
        { name: "TypeScript", level: 75 },
        { name: "C", level: 75 },
      ],
    },

    {
      title: "Libraries & Packages",
      skills: [
        { name: "Axios", level: 88 },
        { name: "React Icons", level: 90 },
        { name: "React Bootstrap", level: 88 },
        { name: "Formik", level: 70 },
        { name: "Yup", level: 70 },
      ],
    },

    {
      title: "Tools & Platforms",
      skills: [
        { name: "Git", level: 88 },
        { name: "GitHub", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "Postman", level: 90 },
        { name: "Thunder Client", level: 88 },
        { name: "Render", level: 88 },
        { name: "Vercel", level: 88 },
        { name: "Vite", level: 90 },
        { name: "npm", level: 92 },
      ],
    },

    {
      title: "Core Concepts",
      skills: [
        { name: "Responsive Design", level: 92 },
        { name: "REST APIs", level: 90 },
        { name: "Authentication", level: 90 },
        { name: "Protected Routes", level: 88 },
        { name: "CRUD Operations", level: 92 },
        { name: "MVC Architecture", level: 82 },
        { name: "State Management", level: 85 },
        { name: "Problem Solving", level: 88 },
      ],
    },

    {
      title: "Currently Learning",
      skills: [
        { name: "Next.js", level: 55 },
        { name: "Docker", level: 45 },
        { name: "Socket.io", level: 50 },
        { name: "AWS", level: 30 },
      ],
    },
  ],
};

// ============================================================
// Soft Skills
// ============================================================

export const softSkillsList = [
  {
    name: "Problem Solving",
    icon: "🧩",
    desc: "Analyzing complex problems and building efficient software solutions.",
  },

  {
    name: "Team Collaboration",
    icon: "🤝",
    desc: "Working effectively with team members to deliver quality applications.",
  },

  {
    name: "Adaptability",
    icon: "🚀",
    desc: "Quickly learning new technologies and adapting to changing project requirements.",
  },

  {
    name: "Continuous Learning",
    icon: "📚",
    desc: "Always improving technical knowledge through projects and self-learning.",
  },

  {
    name: "Self Motivation",
    icon: "💡",
    desc: "Taking initiative and completing tasks with minimal supervision.",
  },

  {
    name: "Communication",
    icon: "💬",
    desc: "Communicating technical ideas clearly with teammates and clients.",
  },
];

// ============================================================
// Internship Experience
// ============================================================

export const internshipsList = [
  {
    organization: "App Innovation Technologies",
    role: "MERN Stack Developer Intern",
    duration: "Ongoing",
    location: "Coimbatore, Tamil Nadu",
    skills: [
      "MERN Stack",
      "REST APIs",
      "Authentication",
      "JWT",
      "Protected Routes",
      "Responsive UI"
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript"
    ],
  },

  {
    organization: "Flareminds Technology and Services",
    role: "Software Developer Intern",
    duration: "Sep 2025 - Apr 2026",
    location: "Coimbatore, Tamil Nadu",
    skills: [
      "Full Stack Development",
      "REST APIs",
      "Authentication",
      "Reusable Components",
      "Performance Optimization"
    ],
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js"
    ],
  },
];

// ============================================================
// Education
// ============================================================

export const education = {
  degree: "Master of Computer Applications (MCA)",
  institution: "RVS College of Arts & Science",
  cgpa: "88.25%",
  graduation: "2026",

  undergraduate: {
    degree: "B.Sc Computer Science",
    institution: "Sengunthar Arts & Science College",
    cgpa: "8.18",
    graduation: "2024",
  },

  hsc: {
    school: "Government Higher Secondary School, Namakkal",
    percentage: "80.55%",
    year: "2019",
  },
};

// ============================================================
// Certificates
// ============================================================

export const certificates = {
  featured: [
    {
      name: "Full Stack Development Workshop",
      issuer: "Novi Tech R&D",
      icon: "💻",
    },

    {
      name: "Web Development Using React.js",
      issuer: "Novi Tech R&D",
      icon: "⚛️",
    },

    {
      name: "Typewriting English (Junior & Senior Grade)",
      issuer: "Government Technical Examination",
      icon: "⌨️",
    },
  ],

  viewAllUrl: "",
};

// ============================================================
// Languages
// ============================================================

export const languagesList = [
  {
    name: "Tamil",
    level: "Native",
  },

  {
    name: "English",
    level: "Professional",
  },
];

// ============================================================
// Achievements
// ============================================================

export const achievementsList = [
  {
    title: "MERN Stack Developer",
    description:
      "Developed multiple full-stack web applications using the MERN Stack with authentication, CRUD operations, and responsive UI.",
    badge: "Full Stack",
  },

  {
    title: "REST API Development",
    description:
      "Built secure REST APIs using Express.js, MongoDB, JWT Authentication, and middleware.",
    badge: "Backend",
  },

  {
    title: "Responsive UI Development",
    description:
      "Designed responsive and reusable React components using Bootstrap and Tailwind CSS.",
    badge: "Frontend",
  },
];

// ============================================================
// Experience Timeline
// ============================================================

export const experienceTimeline = [
  {
    year: "2024",
    title: "Started MCA",
    description:
      "Joined Master of Computer Applications and focused on Full Stack Web Development.",
  },

  {
    year: "2025",
    title: "MERN Stack Internship",
    description:
      "Worked as a MERN Stack Developer Intern and gained hands-on experience in React, Node.js, Express.js, MongoDB, and REST APIs.",
  },

  {
    year: "2026",
    title: "Software Developer Internship",
    description:
      "Worked on real-world full-stack applications, authentication systems, and scalable web solutions.",
  },
];

// ============================================================
// Projects
// ============================================================

export const projects = [
  {
    id: "expense-pro-tracker",
    number: "01",
    badge: "🚀 Featured Project",
    title: "Expense Pro Tracker",

    description:
      "A full-stack MERN expense tracking application that helps users manage daily expenses with secure authentication, category-wise tracking, dashboards, and real-time financial insights.",

    techTags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "JWT",
      "REST API",
      "Bootstrap",
    ],

    features: [
      "User Authentication",
      "Expense Management",
      "Category-wise Reports",
      "Dashboard",
      "Responsive UI",
      "REST APIs",
    ],

    links: {
      github: "",
      demo: "",
    },

    isFlagship: true,
  },

  {
    id: "bad-bank-application",
    number: "02",
    badge: "💰 Full Stack",

    title: "Bad Bank Application",

    description:
      "A banking application built using the MERN Stack that allows users to create accounts, deposit money, withdraw funds, and view transaction history with secure authentication.",

    techTags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Bootstrap",
    ],

    features: [
      "Register/Login",
      "Deposit",
      "Withdraw",
      "Transaction History",
      "Protected Routes",
      "Authentication",
    ],

    links: {
      github: "",
      demo: "",
    },

    isFlagship: false,
  },

  {
    id: "grocery-store-website",
    number: "03",
    badge: "🛒 Frontend",

    title: "Grocery Store Website",

    description:
      "A responsive grocery e-commerce website designed with modern UI principles. Optimized for desktop, tablet, and mobile devices with product showcase, promotional banners, and customer-focused design.",

    techTags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
    ],

    features: [
      "Responsive Design",
      "Product Showcase",
      "Modern UI",
      "Promotional Sections",
      "Testimonials",
      "Mobile Friendly",
    ],

    links: {
      github: "",
      demo: "",
    },

    isFlagship: false,
  },
];

// ============================================================
// Services
// ============================================================

export const services = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building responsive, modern, and user-friendly web applications using React.js, JavaScript, Bootstrap, and Tailwind CSS.",
    icon: "💻",
  },

  {
    number: "02",
    title: "Backend Development",
    description:
      "Developing scalable REST APIs, authentication systems, and server-side applications using Node.js, Express.js, and MongoDB.",
    icon: "⚙️",
  },

  {
    number: "03",
    title: "Full Stack Development",
    description:
      "Creating complete MERN Stack applications from database design to deployment with secure authentication and CRUD operations.",
    icon: "🚀",
  },

  {
    number: "04",
    title: "API Integration",
    description:
      "Integrating REST APIs, third-party services, payment gateways, and authentication providers into web applications.",
    icon: "🔗",
  },
];

// ============================================================
// Statistics
// ============================================================

export const stats = [
  {
    value: "10+",
    label: "Projects Completed",
  },

  {
    value: "2",
    label: "Internships",
  },

  {
    value: "15+",
    label: "Technologies",
  },

  {
    value: "100%",
    label: "Dedication",
  },
];

// ============================================================
// Navigation
// ============================================================

export const navigation = [
  {
    title: "Home",
    href: "#home",
  },

  {
    title: "About",
    href: "#about",
  },

  {
    title: "Skills",
    href: "#skills",
  },

  {
    title: "Experience",
    href: "#experience",
  },

  {
    title: "Projects",
    href: "#projects",
  },

  {
    title: "Articles",
    href: "#articles",
  },

  {
    title: "Certificates",
    href: "#certificates",
  },

  {
    title: "Contact",
    href: "#contact",
  },
];

// ============================================================
// SEO
// ============================================================

export const seo = {
  title: "Sanjay S | MERN Stack Developer",

  description:
    "Portfolio of Sanjay S, a MERN Stack Developer specializing in React.js, Node.js, Express.js, MongoDB, REST APIs, and modern web application development.",

  keywords: [
    "Sanjay",
    "Sanjay Portfolio",
    "MERN Stack Developer",
    "React Developer",
    "Node.js Developer",
    "JavaScript Developer",
    "MongoDB",
    "Express.js",
    "Frontend Developer",
    "Full Stack Developer",
  ],

  author: "Sanjay S",

  siteUrl: "https://your-domain.com",

  image: "/preview.png",
};

// ============================================================
// Theme
// ============================================================

export const theme = {
  primaryColor: "#E63946",
  secondaryColor: "#111111",
  accentColor: "#F4F4F4",
  borderRadius: "20px",
};

// ============================================================
// Footer
// ============================================================

export const footerContent = {
  taglines: [
    "MERN Stack Developer",
    "React • Node • MongoDB",
    "Building Modern Web Applications",
  ],

  credential: "MCA • MERN Stack Developer",

  copyright: `© ${new Date().getFullYear()} Sanjay S. All Rights Reserved.`,
};

// ============================================================
// EmailJS Configuration
// ============================================================

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

// ============================================================
// Articles
// ============================================================

export const ARTICLES = [
  {
    title: 'From Idea to Interface: Building My Fresh Grocery Store Website with HTML, CSS & JavaScript',
    subtitle: 'How I transformed a simple web development practice project into a modern grocery shopping experience.',
    intro: 'Every web developer starts somewhere. For me, one of the most exciting learning experiences was building a Fresh Grocery Store Website using HTML, CSS, and JavaScript.',
    image: '/assets/grocery-article.jpg',
    url: 'https://medium.com/@sanjay9080s4/from-idea-to-interface-building-my-fresh-grocery-store-website-with-html-css-javascript-2eb3009d51d7'
  },
  {
    title: 'From Plain Structure to a Professional Web Experience: Building My WebPro Website',
    subtitle: 'Every web developer has a project that teaches them lessons beyond code.',
    intro: 'For me, that project was WebPro — a modern, responsive business website built using HTML5, CSS3, and Bootstrap 5. At first glance, it may look like another website project. But behind every section, layout, and responsive component was a journey of learning how professional websites are actually built.',
    image: '/assets/webpro-article.jpg',
    url: 'https://medium.com/p/5035526c7529?postPublishedType=initial'
  }
];
