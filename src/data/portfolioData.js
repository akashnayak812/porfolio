/**
 * PORTFOLIO DATA — Akash Degavath
 * Source: assets/resume_source.tex & https://github.com/akashnayak812
 */

const cgpa = "8.67 / 10.0";

export const PORTFOLIO_DATA = {
  /* ── Personal Info ─────────────────────────────────────── */
  personal: {
    name: "Akash Degavath",
    avatar: "./assets/images/profile.jpg",
    tagline: "Computer Science Undergraduate & Full-Stack Developer",
    phone: "+91-9391236693",
    email: "akashswaero@gmail.com",
    location: "Hyderabad, India",
    heroHeadline: "Building in\nthe shadows.\nShipping in\nthe light.",
    heroSubtext:
      "Computer Science undergraduate specializing in AI-integrated web applications, scalable system architectures, and production-ready machine learning pipelines.",
    aboutBio: `I'm a Computer Science and Engineering student at Vasavi College of Engineering, Hyderabad, specializing in AI-integrated web applications with production-level experience across React, Next.js, Flutter, FastAPI, Flask, Node.js, and Python ML pipelines. I architected and deployed Agro360 (multilingual AI farming platform), Roamly AI (smart itinerary planning), Sahayak (voice healthcare triage for HackIndia Spark 11), FrictionFix AI (autonomous e-commerce recovery), and Kiraanam (high-performance retail POS). With 350+ DSA problems solved and active contributions across GitHub open-source ecosystems, I strive to build scalable, high-impact products.`,
    aboutInterests: [
      "AI & Machine Learning",
      "Full-Stack Web Dev",
      "Multi-Agent Systems",
      "Mobile App Development",
      "System Architecture",
      "Data Structures & Algorithms",
      "Open Source",
      "Hackathons",
    ],
    resumePath: "./assets/resume.pdf",
    cgpa,
    stats: [
      { label: "Education", value: "B.E. in CSE, Vasavi CE", icon: "graduation" },
      { label: "Current CGPA", value: cgpa, icon: "award" },
      { label: "Diploma GPA", value: "9.71 / 10 (Top 5%)", icon: "check" },
      { label: "DSA Problems", value: "350+ Solved", icon: "code" },
    ],
    education: [
      {
        institution: "Vasavi College of Engineering",
        location: "Hyderabad, Telangana",
        degree: "B.E. in Computer Science and Engineering",
        score: `CGPA: ${cgpa}`,
        period: "Aug 2025 – May 2028 (Expected)",
        status: "Currently Pursuing",
      },
      {
        institution: "Government Polytechnic College",
        location: "Warangal, Telangana",
        degree: "Diploma in Computer Engineering",
        score: "GPA: 9.71 / 10.0 (Institute Rank: Top 5%)",
        period: "Jun 2022 – May 2025",
        status: "Completed",
      },
    ],
  },

  /* ── Social / Coding Profiles ─────────────────────────── */
  profiles: [
    {
      name: "GitHub",
      username: "akashnayak812",
      url: "https://github.com/akashnayak812",
      icon: "github",
      description: "Repositories, AI agents, full-stack systems & tools",
    },
    {
      name: "LinkedIn",
      username: "akash-degavath",
      url: "https://www.linkedin.com/in/akash-degavath/",
      icon: "linkedin",
      description: "Professional updates, network & experience",
    },
    {
      name: "LeetCode",
      username: "akashnayak812",
      url: "https://leetcode.com/akashnayak812",
      icon: "leetcode",
      description: "350+ DSA problems, algorithms & patterns",
    },
    {
      name: "CodeChef",
      username: "akashnayak812",
      url: "https://www.codechef.com/users/akashnayak812",
      icon: "codeforces",
      description: "Contests, rating & problem solving",
    },
    {
      name: "HackerRank",
      username: "akashswaero",
      url: "https://www.hackerrank.com/profile/akashswaero",
      icon: "hackerrank",
      description: "Badges in Problem Solving & Python",
    },
  ],

  /* ── Projects (All from https://github.com/akashnayak812) ── */
  projects: [
    {
      id: "agro360",
      title: "Agro360 — AI-Powered Smart Farming Platform",
      tagline: "Multilingual Agricultural Intelligence & Crop Health",
      category: "AI & ML",
      description:
        "Full-stack AI agriculture platform with 5+ ML-driven features: crop recommendation, fertilizer guidance, yield prediction, and plant disease detection using TensorFlow and OpenCV pipelines achieving 90%+ model accuracy. Engineered Flask RESTful APIs with Google Gemini AI for multilingual voice assistance across 3+ regional Indian languages.",
      techStack: ["React", "Flask", "Python", "TensorFlow", "scikit-learn", "Gemini AI", "Three.js", "Tailwind CSS"],
      highlights: [
        "90%+ ML model accuracy across vision & tabular pipelines",
        "3+ Regional Indian languages voice assistance via Gemini AI",
        "Interactive 3D visualization using Three.js & Tailwind CSS",
      ],
      github: "https://github.com/akashnayak812/Agro360",
      liveDemo: "https://agro360-black.vercel.app",
      featured: true,
    },
    {
      id: "roamly-ai",
      title: "Roamly AI — Smart Tourism & Travel Planning Platform",
      tagline: "AI-Generated Personalized Itineraries & Route Optimization",
      category: "AI & ML",
      description:
        "Intelligent AI travel planning platform designed to generate personalized, day-by-day itineraries, smart destination recommendations, interactive attraction maps, and budget-optimized routes matching modern design standards with fluid micro-interactions.",
      techStack: ["TypeScript", "Next.js", "Tailwind CSS", "AI Routing", "Lucide Icons"],
      highlights: [
        "Automated day-by-day itinerary generation with budget constraints",
        "Smart destination recommendation engine based on user preferences",
        "Pixel-perfect responsive travel UI with fluid interaction patterns",
      ],
      github: "https://github.com/akashnayak812/Roamly-AI",
      liveDemo: null,
      featured: true,
    },
    {
      id: "kiraanam",
      title: "Kiraanam — Modern Store Management System",
      tagline: "High-Performance POS & Real-Time Inventory Control",
      category: "Full-Stack",
      description:
        "Scalable full-stack POS and inventory management system handling product catalog, fast billing, sales records, and customer accounts. Built with Next.js 16, TypeScript, Prisma ORM, and MySQL with query optimization reducing latency by 40%. Implemented real-time analytics tracking 10+ sales KPIs with automated low-stock alerts.",
      techStack: ["Next.js 16", "TypeScript", "Prisma ORM", "MySQL", "Tailwind CSS"],
      highlights: [
        "40% database latency reduction via query optimization",
        "Real-time analytics dashboard with 10+ sales KPIs",
        "Automated low-stock alerts reducing stock-out incidents by 60%",
      ],
      github: "https://github.com/akashnayak812/Kiraanam",
      liveDemo: null,
      featured: true,
    },
    {
      id: "triage",
      title: "Sahayak — Voice-First Rural Healthcare Triage Agent",
      tagline: "Multi-Agent Clinical Urgency Assessment in Regional Languages",
      category: "AI & ML",
      description:
        "Multi-agent triage system conducting voice-based symptom interviews in Telugu, Hindi, or English. Evaluates urgency against clinical protocols, automates care appointments, and escalates to ASHA workers and PHC doctors when diagnostic confidence drops. Built for HackIndia Spark 11 Mutagent Challenge.",
      techStack: ["TypeScript", "Multi-Agent Architecture", "Voice AI", "Clinical NLP", "Node.js"],
      highlights: [
        "Voice interviews in Telugu, Hindi & English for rural accessibility",
        "Multi-agent evaluation & automated PHC doctor escalation",
        "Built for HackIndia Spark 11 Mutagent Challenge Track",
      ],
      github: "https://github.com/akashnayak812/Triage",
      liveDemo: null,
      featured: true,
    },
    {
      id: "frictionfix",
      title: "FrictionFix AI — Autonomous Journey Recovery",
      tagline: "Real-Time Friction Intelligence & Thompson Sampling Remediation",
      category: "AI & ML",
      description:
        "Autonomous e-commerce friction detection and journey recovery engine. Monitors checkout friction points, detects user drop-off risks in real time, and uses Thompson Sampling reinforcement learning to dynamically apply interventions that recover abandoned carts.",
      techStack: ["Next.js 15", "TypeScript", "PostgreSQL", "Prisma ORM", "Thompson Sampling"],
      highlights: [
        "Autonomous real-time friction detection during checkout flows",
        "Thompson Sampling multi-armed bandit recovery algorithms",
        "Full dashboard for incident remediation and conversion analytics",
      ],
      github: "https://github.com/akashnayak812/FrictionFix",
      liveDemo: null,
      featured: false,
    },
    {
      id: "lensguard",
      title: "LensGuard — AI Image Quality Assessment & Defect Detection",
      tagline: "High-Speed Computer Vision Quality Analysis & Anomaly Detection",
      category: "AI & ML",
      description:
        "Computer vision quality inspection system pairing a high-performance Python FastAPI backend with a modern React + Vite interface. Analyzes local images for quality metrics, blur, noise, and visual defects with instant diagnostic reports.",
      techStack: ["FastAPI", "Python", "React", "Vite", "Tailwind CSS", "OpenCV"],
      highlights: [
        "Real-time local image quality assessment without cloud dependency",
        "FastAPI high-throughput asynchronous inference pipeline",
        "Interactive React dashboard with side-by-side defect inspection",
      ],
      github: "https://github.com/akashnayak812/LensGuard",
      liveDemo: null,
      featured: false,
    },
    {
      id: "nyra",
      title: "Nyra — On-Device AI Financial Guardian",
      tagline: "Predictive Cashflow Intelligence & Fraud Defense for Gig Earners",
      category: "Mobile",
      description:
        "Mobile application engineered in Flutter and Dart delivering predictive cashflow intelligence and fraud protection for irregular and gig-economy workers. Employs on-device intelligence to keep sensitive financial records private while forecasting income dips.",
      techStack: ["Flutter", "Dart", "On-Device AI", "Android", "iOS", "Clean Architecture"],
      highlights: [
        "Privacy-preserving on-device financial forecasting models",
        "Tailored for irregular earners, freelancers, and gig workers",
        "Cross-platform fluid UI running seamlessly on Android & iOS",
      ],
      github: "https://github.com/akashnayak812/Nyra",
      liveDemo: null,
      featured: false,
    },
    {
      id: "luxe-cars",
      title: "Luxe Cars — Production Multi-Module Car Rental Platform",
      tagline: "User Mobile App, Driver Companion & Administrative Dashboard",
      category: "Mobile",
      description:
        "Comprehensive car rental ecosystem featuring a React Native + Expo mobile application styled with NativeWind (TailwindCSS) and smooth Reanimated gestures, combined with driver companion tools and admin fleet management.",
      techStack: ["React Native", "Expo", "JavaScript", "NativeWind", "Reanimated"],
      highlights: [
        "Interactive vehicle discovery with dynamic map and listing views",
        "Multi-role support: Customer booking, Driver companion, Admin panel",
        "Production-grade mobile UX with Reanimated micro-interactions",
      ],
      github: "https://github.com/akashnayak812/Luxe-cars-rental",
      liveDemo: "https://luxecars-nine.vercel.app",
      featured: false,
    },
    {
      id: "airbnb-stayfinder",
      title: "StayFinder — Vacation Rental & Booking Web App",
      tagline: "Full-Stack Hospitality Booking with Firebase & Razorpay",
      category: "Full-Stack",
      description:
        "Full-stack vacation rental platform with Firebase Authentication, secure HTTP-only cookie session verification, Cloudinary cloud media storage, listing reviews, and integrated Razorpay payment gateway.",
      techStack: ["Node.js", "Express.js", "MongoDB", "Firebase Auth", "Razorpay", "Cloudinary"],
      highlights: [
        "Secure server session validation with HTTP-only cookies",
        "Cloudinary multi-photo uploads and responsive media hosting",
        "Razorpay checkout integration for instant booking confirmations",
      ],
      github: "https://github.com/akashnayak812/AIrbnb",
      liveDemo: null,
      featured: false,
    },
    {
      id: "calendar-booklet",
      title: "Interactive Booklet Calendar",
      tagline: "High-Fidelity React Calendar with Generative Seasonal Themes",
      category: "Frontend",
      description:
        "Sophisticated booklet-aesthetic calendar component built with React. Features generative seasonal illustrations, persistent local event notes, fluid month transitions, and glassmorphism styling.",
      techStack: ["React", "JavaScript", "CSS Glassmorphism", "Vite", "Vercel"],
      highlights: [
        "Unique booklet-style pagination with seasonal visual themes",
        "Persistent local notes and event management",
        "Deployed live on Vercel with responsive mobile touch support",
      ],
      github: "https://github.com/akashnayak812/Calender",
      liveDemo: "https://calender-eight-omega.vercel.app",
      featured: false,
    },
    {
      id: "eventra",
      title: "Eventra — Enterprise Event Management System",
      tagline: "Full-Scale Event Publishing, Attendee Tracking & Analytics",
      category: "Full-Stack",
      description:
        "Comprehensive event management application empowering organizers to create, manage, and track events seamlessly. Built with a React frontend and Spring Boot backend delivering enterprise reliability and analytics.",
      techStack: ["React", "Spring Boot", "Java", "REST APIs", "SQL"],
      highlights: [
        "End-to-end event lifecycle: creation, registration, and post-event analytics",
        "Robust Spring Boot backend microservices with secure endpoints",
        "Real-time attendee tracking and ticketing management",
      ],
      github: "https://github.com/akashnayak812/Eventra",
      liveDemo: "https://eventra.sandeepvashishtha.in",
      featured: false,
    },
    {
      id: "bank-platform",
      title: "Enterprise Online Banking Platform",
      tagline: "Secure Core Banking with SHA-256 Authentication & MySQL",
      category: "Full-Stack",
      description:
        "Secure full-stack online banking portal architected in Java, JSP, Servlets, JDBC, and MySQL. Features SHA-256 credential hashing, automatic 30-minute idle session termination, account balance tracking, and transfer records.",
      techStack: ["Java", "JSP", "Servlets", "JDBC", "MySQL", "SHA-256"],
      highlights: [
        "SHA-256 hashed password storage and 30-minute idle session timeouts",
        "Real-time account balance updates and funds transfer validation",
        "Complete transaction history logging and reporting",
      ],
      github: "https://github.com/akashnayak812/Bank",
      liveDemo: null,
      featured: false,
    },
    {
      id: "hackindia-unfazed",
      title: "HackIndia Spark 11 — Team Unfazed Solution",
      tagline: "36-Hour National Hackathon Problem Solving",
      category: "AI & ML",
      description:
        "Hackathon repository developed during HackIndia Spark 11 (Hyderabad Regional Finals). Built by Team Unfazed under intense 36-hour sprint constraints to tackle public impact challenges.",
      techStack: ["Python", "FastAPI", "Machine Learning", "Hackathon Sprint"],
      highlights: [
        "Qualified and built under HackIndia Spark 11 Regional Finals",
        "Rapid prototype deployment delivered in 36 continuous hours",
      ],
      github: "https://github.com/akashnayak812/hackindia-spark-11-hyderabad-telangana-south-central-region-unfazed",
      liveDemo: null,
      featured: false,
    },
  ],

  /* ── Skills (grouped by category) ─────────────────────── */
  skills: [
    {
      category: "Programming Languages",
      icon: "code",
      items: ["Python", "Java", "JavaScript", "TypeScript", "Dart", "C", "C++"],
    },
    {
      category: "Frontend & Mobile",
      icon: "globe",
      items: ["React.js", "Next.js", "Flutter", "React Native", "HTML5", "CSS3", "Tailwind CSS", "Three.js"],
    },
    {
      category: "Backend & APIs",
      icon: "tool",
      items: ["Flask", "FastAPI", "Node.js", "Express.js", "Spring Boot", "RESTful APIs", "Microservices"],
    },
    {
      category: "Databases & ORM",
      icon: "database",
      items: ["MySQL", "PostgreSQL", "MongoDB", "Prisma ORM", "JDBC", "Query Optimization"],
    },
    {
      category: "AI & Machine Learning",
      icon: "cpu",
      items: ["TensorFlow", "scikit-learn", "OpenCV", "NLP", "Google Gemini AI", "Multi-Agent Systems", "ML Pipelines"],
    },
    {
      category: "Tools & Platforms",
      icon: "terminal",
      items: ["Git", "GitHub", "Vite", "Expo", "Postman", "VS Code", "Vercel", "Firebase", "Render", "Linux"],
    },
    {
      category: "Core Computer Science",
      icon: "book",
      items: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (OOP)",
        "Database Management Systems (DBMS)",
        "Operating Systems",
        "Computer Networks",
        "System Design",
      ],
    },
  ],

  /* ── Achievements & Recognitions ──────────────────────── */
  achievements: [
    {
      title: "Smart India Hackathon (SIH) 2024",
      role: "Finalist & Solution Architect",
      date: "2024",
      category: "hackathon",
      description:
        "Qualified and competed among 100,000+ participants nationwide in India's premier national hackathon, delivering a production-ready full-stack software solution for a government problem statement within 36 hours.",
    },
    {
      title: "HackIndia Spark 11 Finalist",
      role: "Team Unfazed — Mutagent Track",
      date: "2026",
      category: "hackathon",
      description:
        "Engineered Sahayak, an AI-powered voice triage agent in regional languages for rural healthcare, competing at the HackIndia Spark 11 South Central Regional round.",
    },
    {
      title: "Aspire Leaders Program — Cohort 2",
      role: "Selected Fellow",
      date: "2024",
      category: "leadership",
      description:
        "Competitively selected for the global leadership initiative founded by Harvard Business School faculty, focusing on strategic leadership, systems thinking, and global collaboration.",
    },
    {
      title: "Competitive Programming Milestones",
      role: "Problem Solver",
      date: "Ongoing",
      category: "award",
      description:
        "Solved 350+ DSA problems across LeetCode and CodeChef, mastering graph algorithms, dynamic programming, trees, arrays, and divide-and-conquer strategies.",
    },
    {
      title: "Full Stack Web Development — Apna College",
      role: "Certified Developer",
      date: "2023 - 2024",
      category: "certification",
      description:
        "Completed rigorous full-stack MERN curriculum; architected and deployed multiple complete web applications featuring REST APIs, token authentication, and robust database models.",
    },
  ],

  /* ── Positions of Responsibility ──────────────────────── */
  positions: [
    {
      role: "Core Member",
      organization: "National Service Scheme (NSS)",
      period: "2023 – Present",
      description:
        "Led coordination of 5+ community outreach programs and social welfare drives, fostering grassroots impact and civic teamwork.",
    },
    {
      role: "Active Member",
      organization: "Vasavi Open Source Contribution Club",
      period: "2025 – Present",
      description:
        "Contributed code, bug fixes, and documentation to open-source software on GitHub; collaborated across distributed Git workflows.",
    },
    {
      role: "Technology Team Member",
      organization: "Swayam ED-Cell",
      period: "2024 – Present",
      description:
        "Spearheaded tech logistics and operations for 3+ major entrepreneurship summits and workshops catering to 200+ attendees.",
    },
  ],
};
