export const personalInfo = {
  name: "Muhamad Rustam",
  title: "MERN Stack Developer",
  subtitle: "Full Stack Engineer & Creative Web Developer",
  location: "Bhatni, Deoria, U.P. – 274705",
  email: "mrkhan79058@gmail.com",
  phone: "+91 7905823236",
  github: "https://github.com/RU5T4MM",
  githubUsername: "RU5T4MM",
  linkedin: "http://linkedin.com/in/rustam07",
  resumeUrl: "#", // Click will trigger PDF resume download or mock view
  aboutMe: "Results-driven MERN Stack Developer specializing in React.js, Express.js, and Node.js. Skilled in building highly scalable, responsive, and performance-optimized web applications. Experienced in creating modern, user-friendly interfaces, designing efficient databases, and integrating robust RESTful APIs. Passionate about clean code, architecture patterns, and implementing animations that elevate the user experience.",
  mission: "To engineer products that combine elite technical performance with beautiful, intuitive design, driving business impact and outstanding user experiences.",
  vision: "To push the boundaries of full-stack web applications by bridging backend stability with fluid, interactive, and high-performance frontend interfaces.",
  strengths: [
    "MERN Stack Expertise",
    "Performance Optimization",
    "Clean Code & SOLID Principles",
    "API Development & Integration",
    "Responsive & Pixel-Perfect Design",
    "State Management & Middleware"
  ],
  goals: [
    "Learning cloud-native architecture (AWS/Docker)",
    "Contributing to open-source developer tooling",
    "Creating interactive 3D web experiences"
  ]
};

export const skillsData = {
  frontend: [
    { name: "React.js", level: 95 },
    { name: "JavaScript (ES6+)", level: 90 },
    { name: "HTML5 & CSS3", level: 95 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Redux Toolkit", level: 85 },
    { name: "Context API", level: 90 },
    { name: "Bootstrap / jQuery", level: 80 }
  ],
  backend: [
    { name: "Node.js", level: 88 },
    { name: "Express.js", level: 90 },
    { name: "RESTful APIs", level: 92 },
    { name: "JWT Auth & Middleware", level: 90 },
    { name: "API Security & Rates", level: 85 },
    { name: "Cloudinary / Multer", level: 88 }
  ],
  database: [
    { name: "MongoDB", level: 88 },
    { name: "Mongoose ODM", level: 90 },
    { name: "Firebase", level: 80 }
  ],
  tools: [
    { name: "Git & GitHub", level: 90 },
    { name: "Postman", level: 95 },
    { name: "Vite", level: 90 },
    { name: "VS Code", level: 95 },
    { name: "Vercel / Netlify / Render", level: 90 },
    { name: "Docker", level: 75 }
  ]
};

export const experiences = [
  {
    id: 1,
    role: "MERN Stack Developer",
    company: "DigiCoders Technologies Pvt. Ltd.",
    location: "Lucknow, India",
    period: "September, 2025 – Present",
    description: "Developed and optimized scalable MERN stack web applications. Built and integrated RESTful APIs, securing them with JWT. Enhanced application performance by debugging queries and refactoring components.",
    bullets: [
      "Built secure JWT-based authentication and authorization mechanisms for enterprise web modules.",
      "Integrated third-party APIs and file uploads with Multer and Cloudinary, reducing upload times by 30%.",
      "Enhanced overall system efficiency and performance, debugging backend queries and indexing MongoDB.",
      "Designed and deployed frontend dashboards with modular React.js architectures and responsive Tailwind CSS layouts."
    ]
  },
  {
    id: 2,
    role: "Full Stack Developer (Freelancer)",
    company: "Upwork & Direct Clients",
    location: "Remote",
    period: "2023 – 2025",
    description: "Created landing pages, administrative panels, and corporate sites. Optimized web pages for SEO and high performance.",
    bullets: [
      "Delivered over 10+ custom web apps with responsive design and high performance scores.",
      "Developed customized schemas in MongoDB and integrated payments with Stripe API.",
      "Translated client branding into premium layouts with interactive animations."
    ]
  }
];

export const education = [
  {
    id: 1,
    degree: "B.Tech in Computer Science",
    school: "Dr. A.P.J. Abdul Kalam Technical University",
    location: "Lucknow, U.P.",
    period: "2017 – 2021",
    details: "Specialized in Computer Science and Engineering. Solid foundation in Algorithms, OOPs, DBMS, and Web Architecture."
  },
  {
    id: 2,
    degree: "Intermediate (12th)",
    school: "State Board",
    location: "U.P.",
    period: "2016",
    details: "Focused on Science, Mathematics, and Physics."
  },
  {
    id: 3,
    degree: "High School (10th)",
    school: "State Board",
    location: "U.P.",
    period: "2014",
    details: "General science and foundational studies."
  }
];

export const projects = [
  {
    id: "fanta-ad",
    title: "Fanta Ad Web Experience",
    subtitle: "Interactive Visual Ad & Promotion Hub",
    description: "A gorgeous, high-fidelity promotional landing page for Fanta, engineered with interactive visual cards, smooth layout transitions, and dynamic visual assets. Designed to provide a modern, refreshing user experience that captivates and engages users.",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=1200&q=80",
    liveUrl: "https://inspiring-biscotti-c55d83.netlify.app/",
    githubUrl: "https://github.com/RU5T4MM",
    category: "Frontend Design",
    techStack: ["React.js", "CSS Grid", "Framer Motion", "Vite", "Responsive Design"],
    features: [
      "Fluid interactive cards featuring refreshing Fanta branding assets",
      "Dynamic background changes that respond to slide interactions",
      "Pixel-perfect layouts optimized for cross-browser performance"
    ],
    architecture: "Component-driven React layout combined with custom GSAP/CSS animations for smooth slide distortion effects."
  },
  {
    id: "library-management",
    title: "LMS - Smart Library Management",
    subtitle: "Full-Stack Portal for Book Inventories",
    description: "A comprehensive digital portal engineered for managing catalog systems, book lending, and member directory configurations. Features search filters, status indicators, and administrative control panels.",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80",
    liveUrl: "https://library-frontend-ashy-psi.vercel.app/",
    githubUrl: "https://github.com/RU5T4MM",
    category: "Full Stack MERN",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST API"],
    features: [
      "Dynamic dashboard visualizing inventory analytics and borrowing history",
      "Real-time search, category filtering, and reservation indicators",
      "Robust state management handling book checkout and return states"
    ],
    architecture: "Decoupled React frontend communicating via RESTful API routes with a Node/Express backend backed by MongoDB schemas."
  },
  {
    id: "nahid-group",
    title: "Nahid Group Corporate Portal",
    subtitle: "Industrial Business & Services Platform",
    description: "An elegant, premium corporate website representing the Nahid Group. Showcases business divisions, service structures, and corporate portfolios with a minimal luxury aesthetic, smooth entrance transitions, and detailed product catalogs.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    liveUrl: "https://nahidgroup.vercel.app/",
    githubUrl: "https://github.com/RU5T4MM",
    category: "Business Showcase",
    techStack: ["React.js", "Tailwind CSS", "Framer Motion", "Responsive Layouts", "Vite"],
    features: [
      "Apple-style product showcase with glassmorphic cards and soft shadows",
      "Interactive company history milestones with scroll-triggered fade ups",
      "Integrated corporate communication form with validated inputs"
    ],
    architecture: "Highly componentized React structure styled using tailwind variables and Framer Motion viewport triggers for cinematic entry."
  },
  {
    id: "blinkit-clone",
    title: "Blinkit Clone (Ecom-Shop)",
    subtitle: "MERN Stack E-Commerce & Admin Hub",
    description: "A high-performance e-commerce platform mimicking Blinkit. Implements product listings, search filters, shopping cart flows, secure checkout steps, and an advanced dashboard to manage inventory and user database operations.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
    liveUrl: "#",
    githubUrl: "https://github.com/RU5T4MM",
    category: "Full Stack MERN",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT Auth", "Cloudinary"],
    features: [
      "Secure user authentication (JWT) with persistent session tokens",
      "Admin panel with charts, Multer file uploads to Cloudinary, and order tracking",
      "Fully responsive cart and checkout screens with instant recalculation"
    ],
    architecture: "MERN architecture utilizing MongoDB indexing, Express middleware validation, and React Context API for cart states."
  },
  {
    id: "food-delivery",
    title: "BiteDash - Food Delivery Platform",
    subtitle: "MERN Application with Real-Time Updates",
    description: "A full-stack online food ordering app. Includes restaurant catalogs, dynamic cart updates, user account panels, and a comprehensive admin portal that handles orders, food items, and restaurant profiles.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80",
    liveUrl: "#",
    githubUrl: "https://github.com/RU5T4MM",
    category: "Full Stack MERN",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT Auth"],
    features: [
      "Restaurant search, category filters, and recipe menu views",
      "Real-time order state updates and item count togglers",
      "Full administrative console for editing menu structures and listing updates"
    ],
    architecture: "State-driven React hooks coupled with MongoDB backend. APIs feature middleware validation for security."
  }
];

export const services = [
  {
    id: 1,
    title: "MERN Stack Development",
    description: "Building production-grade full-stack web applications with robust Node/Express backends, MongoDB databases, and fluid React frontends.",
    icon: "Mern"
  },
  {
    id: 2,
    title: "Premium Frontend Architecture",
    description: "Crafting beautiful Apple-level visual designs, high-performance dashboards, and responsive layout grids styled with Tailwind CSS.",
    icon: "Layout"
  },
  {
    id: 3,
    title: "RESTful API Engineering",
    description: "Designing and integrating highly secure, fast, and structured API systems featuring JWT auth, rate limiting, and proper middleware.",
    icon: "Api"
  },
  {
    id: 4,
    title: "SEO & Web Optimization",
    description: "Achieving 95+ Lighthouse performance scores through modular coding, image compression, lazy loading, and semantic SEO tag structuring.",
    icon: "Speed"
  },
  {
    id: 5,
    title: "Admin Dashboard Design",
    description: "Creating premium analytics dashboards, interactive reporting tools, and secure admin control systems for managing data operations.",
    icon: "Dashboard"
  },
  {
    id: 6,
    title: "Bug Fixing & Code Audit",
    description: "Refactoring legacy codebases, auditing database query speeds, fixing memory leaks, and bringing projects up to clean SOLID guidelines.",
    icon: "Bug"
  }
];

export const certificates = [
  {
    id: 1,
    title: "Certification in Core Java",
    issuer: "Balaji Academy, Gorakhpur",
    date: "4-Day Intensive Program",
    description: "Acquired deep understanding of object-oriented principles, multithreading, and algorithmic concepts in Java.",
    image: "https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Workshop on Machine Learning",
    issuer: "Technical University",
    date: "2020",
    description: "Introductory workshop covering regression models, neural networks, and Python-based data analysis pipelines.",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Aman Verma",
    role: "Senior Consultant, DigiCoders",
    feedback: "Rustam is an exceptional MERN developer. He revamped our api endpoints, optimized query execution times in MongoDB, and delivered pixel-perfect frontends. He has a great eye for design and outstanding technical maturity.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Product Owner, Nahid Group",
    feedback: "Working with Rustam on the corporate portal was a breeze. He brought our layout mockups to life with gorgeous entry transitions and smooth scrolling. Our load times decreased dramatically, and users love the new sleek interface.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: 3,
    name: "Vikram Malhotra",
    role: "Founder, QuickBite Delivery",
    feedback: "Rustam developed our admin dashboard in record time. His React code is clean, reusable, and thoroughly documented. We highly recommend him for full-stack MERN stack developments.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export const blogs = [
  {
    id: 1,
    title: "Mastering React 19: New Hooks and Compiler Advancements",
    category: "React",
    date: "June 25, 2026",
    readTime: "5 min read",
    summary: "Explore the new React Compiler, async actions, and useActionState to streamline form handling and state mutations.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Optimizing MongoDB Queries for Enterprise MERN Applications",
    category: "Backend",
    date: "May 18, 2026",
    readTime: "7 min read",
    summary: "Learn how to use compound indexes, explain plans, and aggregation pipelines to handle millions of documents efficiently.",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Designing Apple-Level Micro-Animations with Framer Motion & GSAP",
    category: "Design",
    date: "April 02, 2026",
    readTime: "6 min read",
    summary: "A practical guide to page transitions, magnetic cursor pulls, scroll triggers, and liquid layout morphs that engage users.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
  }
];
