/**
 * ============================================================
 *  PORTFOLIO DATA — Edit this file to update your portfolio
 * ============================================================
 *  All personal content is kept here so you never need to
 *  touch the HTML, CSS, or JS files. Simply update the values
 *  below and refresh your browser.
 * ============================================================
 */

const PORTFOLIO_DATA = {

  /* ── Personal ─────────────────────────────────────────── */
  personal: {
    name: "Akash Degavath",
    tagline: "Third-year B.Tech student at Vasavi College of Engineering, Hyderabad",
    heroHeadline: "Building in\nthe shadows.\nShipping in\nthe light.",
    heroSubtext: "A student developer crafting elegant solutions for a brighter tomorrow.",
    aboutBio: `I'm a third-year B.Tech student at Vasavi College of Engineering, Hyderabad,
      driven by curiosity and a passion for solving real-world problems with technology.
      I enjoy building full-stack applications, exploring algorithms, and contributing to
      open-source projects. When I'm not coding, you'll find me exploring new frameworks,
      reading about system design, or participating in hackathons.`,
    aboutInterests: [
      "Full-Stack Development",
      "Data Structures & Algorithms",
      "System Design",
      "Open Source",
      "Hackathons"
    ],
    email: "your.email@example.com",       // ← Replace with your email
    location: "Hyderabad, India",
    resumePath: "./assets/resume.pdf",      // ← Place your resume PDF here
  },

  /* ── Social / Coding Profiles ─────────────────────────── */
  profiles: [
    { name: "GitHub",     url: "https://github.com/yourusername",            icon: "github" },
    { name: "LinkedIn",   url: "https://linkedin.com/in/yourusername",       icon: "linkedin" },
    { name: "LeetCode",   url: "https://leetcode.com/yourusername",          icon: "leetcode" },
    { name: "Codeforces", url: "https://codeforces.com/profile/yourusername",icon: "codeforces" },
    { name: "HackerRank", url: "https://hackerrank.com/yourusername",        icon: "hackerrank" },
  ],

  /* ── Projects ─────────────────────────────────────────── */
  projects: [
    {
      title: "Project Title One",
      description: "A brief description of what this project does and the problem it solves. Replace with your real project details.",
      techStack: ["React", "Node.js", "MongoDB"],
      image: "",  // ← Add path like "./assets/images/project1.jpg"
      github: "https://github.com/yourusername/project-one",
      liveDemo: "#",
      placeholder: true,  // Set to false once you add real data
    },
    {
      title: "Project Title Two",
      description: "Another project description. Explain the key features and your role in building it.",
      techStack: ["Python", "Flask", "PostgreSQL"],
      image: "",
      github: "https://github.com/yourusername/project-two",
      liveDemo: "#",
      placeholder: true,
    },
    {
      title: "Project Title Three",
      description: "Describe the project, its impact, and what technologies you used to build it.",
      techStack: ["HTML", "CSS", "JavaScript"],
      image: "",
      github: "https://github.com/yourusername/project-three",
      liveDemo: "#",
      placeholder: true,
    },
  ],

  /* ── Skills (grouped by category) ─────────────────────── */
  skills: [
    {
      category: "Programming Languages",
      icon: "code",
      items: ["C", "C++", "Python", "Java", "JavaScript"]
    },
    {
      category: "Web Development",
      icon: "globe",
      items: ["HTML", "CSS", "React", "Node.js", "Express"]
    },
    {
      category: "Tools & Platforms",
      icon: "tool",
      items: ["Git", "GitHub", "VS Code", "Linux", "Docker"]
    },
    {
      category: "Core Subjects",
      icon: "book",
      items: ["Data Structures", "Algorithms", "DBMS", "OS", "Computer Networks"]
    },
  ],

  /* ── Achievements & Work ──────────────────────────────── */
  achievements: [
    {
      title: "Achievement Title",
      description: "Brief description of the achievement or award.",
      date: "2024",
      category: "award",       // award | certification | hackathon | internship | leadership | contribution
      placeholder: true,
    },
    {
      title: "Hackathon Participant",
      description: "Participated in a hackathon — replace with your actual hackathon details.",
      date: "2024",
      category: "hackathon",
      placeholder: true,
    },
    {
      title: "Certification Name",
      description: "Earned a certification — replace with real certification details.",
      date: "2023",
      category: "certification",
      placeholder: true,
    },
    {
      title: "Open Source Contribution",
      description: "Contributed to an open-source project — replace with real details.",
      date: "2023",
      category: "contribution",
      placeholder: true,
    },
  ],
};
