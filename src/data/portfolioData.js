// ===== Portfolio Data Configuration =====
// Bonny Tilahun's personal portfolio data

export const personalInfo = {
  name: "Bonny Tilahun",
  firstName: "Bonny",
  lastName: "Tilahun",
  role: "Full-Stack Developer",
  tagline: "Building scalable systems & real-world applications.",
  description:
    "CSE student at Adama Science and Technology University passionate about building scalable backend systems, crafting beautiful frontend experiences, and solving complex problems through competitive programming.",
  email: "bon428841@gmail.com",
  phone: "+251 953299416",
  location: "Adama, Ethiopia",
  website: "",
  resumeUrl: "https://drive.google.com/file/d/1hQlMTO02HtAXnPMunN_D8g2-2CygO6tj/view?usp=drive_link",
  avatarUrl: "/avatar.jpg",
  socialLinks: {
    github: "https://github.com/BonnyTW",
    linkedin: "https://www.linkedin.com/in/bonny-tilahun-3ab23836a/",
    telegram: "https://t.me/Bonnytw",
    twitter: "https://x.com/BonnyTW_",
    instagram: "https://www.instagram.com/bonny_tw/",
  },
};

export const navLinks = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const aboutStats = [
  { value: 19, suffix: "+", label: "Repositories" },
  { value: 3, suffix: "+", label: "Years Coding" },
  { value: 42, suffix: "+", label: "Stars Earned" },
  { value: 10, suffix: "K+", label: "Lines of Code" },
];

export const aboutTimeline = [
  {
    year: "2023 – Present",
    title: "Full-Stack Developer",
    company: "Freelance & Open Source",
    description: "Building scalable web applications, contributing to open source, and developing real-world systems with modern technologies.",
  },
  {
    year: "2022 – Present",
    title: "CSE Student",
    company: "Adama Science and Technology University",
    description: "Studying Computer Science & Engineering, focusing on algorithms, data structures, software engineering, and competitive programming.",
  },
  {
    year: "2021 – 2022",
    title: "Self-Taught Developer",
    company: "Independent Learning",
    description: "Started coding journey with Java and Python. Built foundational projects like management systems, chatbots, and library applications.",
  },
];

export const skillCategories = [
  {
    title: "Frontend",
    color: "var(--color-cat-frontend)",
    skills: [
      { name: "React", level: 88, icon: "react" },
      { name: "JavaScript", level: 90, icon: "javascript" },
      { name: "CSS", level: 85, icon: "css" },
      { name: "Three.js", level: 70, icon: "threejs" },
      { name: "HTML", level: 92, icon: "html" },
    ],
  },
  {
    title: "Backend",
    color: "var(--color-cat-backend)",
    skills: [
      { name: "Spring Boot", level: 85, icon: "springboot" },
      { name: "FastAPI", level: 82, icon: "fastapi" },
      { name: "Golang", level: 78, icon: "go" },
    ],
  },
  {
    title: "Database",
    color: "var(--color-cat-database)",
    skills: [
      { name: "MySQL", level: 85, icon: "mysql" },
      { name: "PostgreSQL", level: 75, icon: "postgresql" },
    ],
  },
  {
    title: "Tools & Other",
    color: "var(--color-cat-tools)",
    skills: [
      { name: "Git", level: 90, icon: "git" },
      { name: "Docker", level: 72, icon: "docker" },
      { name: "Linux", level: 80, icon: "linux" },
      { name: "Arduino/IoT", level: 75, icon: "iot" },
      { name: "C++", level: 78, icon: "cpp" },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "SmartBin IoT",
    category: "IoT / Full-Stack",
    description:
      "An enterprise-grade, end-to-end IoT waste management solution with ESP32 edge sensing, FastAPI backend, and a real-time React dashboard.",
    longDescription:
      "SmartBin leverages an ESP32 microcontroller to perform edge-level sensing and actuation, connected to a high-performance FastAPI Python backend and a real-time React + TypeScript dashboard. Features include intelligent lid actuation with hysteresis, moisture-based waste sorting, smart gas ventilation with offline fallback, automated SMTP email alerts, JWT authentication, and WebSocket-powered live telemetry streaming with interactive analytics.",
    techStack: ["ESP32", "C++", "FastAPI", "React", "TypeScript", "PostgreSQL", "WebSocket"],
    image: null,
    demoUrl: null,
    githubUrl: "https://github.com/BonnyTW/Smart_Bin",
    featured: true,
    color: "var(--color-proj-smartbin)",
  },
  {
    id: 2,
    title: "Loan Management System",
    category: "Backend / Microservices",
    description:
      "A Loan Management System built with Spring Boot where users can apply for loans, repay, and send account info to BMS for verification.",
    longDescription:
      "A Spring Boot Loan Management System enabling users to apply for loans, repay loans, and send account information to the Bank Management System (BMS) for verification. Admins can approve loans. All endpoints are secured with JWT authentication. Communicates with BMS via REST APIs for micro-deposit verification and loan disbursement.",
    techStack: ["Spring Boot", "Java", "JWT", "REST API", "MySQL"],
    image: null,
    demoUrl: null,
    githubUrl: "https://github.com/BonnyTW/LMS",
    featured: true,
    color: "var(--color-proj-lms)",
  },
  {
    id: 3,
    title: "Bank Management System",
    category: "Backend / Microservices",
    description:
      "A Bank Management System demo with REST APIs, JWT authentication, and microservice integration with the Loan Management System via ngrok.",
    longDescription:
      "A Spring Boot Bank Management System exposing RESTful APIs for banking operations including micro-deposit verification, loan disbursement, and repayment. Demonstrates a microservice architecture that integrates with the Loan Management System using JWT-secured requests and ngrok tunneling for inter-service communication. Features modular architecture with Controller → Service → Repository → Entity → DTO pattern.",
    techStack: ["Spring Boot", "Java", "JWT", "REST API", "ngrok", "MySQL"],
    image: null,
    demoUrl: null,
    githubUrl: "https://github.com/BonnyTW/BMS",
    featured: true,
    color: "var(--color-proj-bms)",
  },
  {
    id: 4,
    title: "Cafe Management System",
    category: "Full-Stack",
    description:
      "A comprehensive cafe management system with order tracking, menu management, and billing features built in Java.",
    longDescription:
      "Built a full-featured Cafe Management System using Java, featuring order processing, inventory tracking, menu management, and real-time billing. The system includes an intuitive GUI and efficient backend data handling with MySQL database integration.",
    techStack: ["Java", "MySQL", "JavaFX", "JDBC"],
    image: null,
    demoUrl: null,
    githubUrl: "https://github.com/BonnyTW/Cafe-MS",
    featured: false,
    color: "var(--color-proj-cafems)",
  },
  {
    id: 5,
    title: "Library Management System",
    category: "Full-Stack",
    description:
      "A library management system with book cataloging, member management, and borrowing/return tracking.",
    longDescription:
      "A comprehensive Library Management System built in Java, featuring book catalog management, member registration, borrow/return tracking, fine calculation, and search functionality with an intuitive user interface and MySQL database backend.",
    techStack: ["Java", "MySQL", "JavaFX", "JDBC"],
    image: null,
    demoUrl: null,
    githubUrl: "https://github.com/BonnyTW/Library-Managment-System",
    featured: false,
    color: "var(--color-proj-libraryms)",
  },
  {
    id: 6,
    title: "Chatbot Socket",
    category: "Networking",
    description:
      "Real-time chatbot application using Java socket programming for multi-client communication.",
    longDescription:
      "Developed a real-time chatbot application using Java Socket Programming, enabling multi-client communication with a centralized server. Features include message broadcasting, private messaging, and connection management with multi-threaded TCP/IP networking.",
    techStack: ["Java", "Socket Programming", "Multi-threading", "TCP/IP"],
    image: null,
    demoUrl: null,
    githubUrl: "https://github.com/BonnyTW/Chatbot_Socket",
    featured: false,
    color: "var(--color-proj-chatbot)",
  },
];

export const experiences = [
  {
    date: "2023 – Present",
    title: "Full-Stack Developer",
    company: "Freelance & Open Source",
    location: "Adama, Ethiopia",
    description:
      "Building scalable web applications and management systems. Contributing to open source projects and developing real-world solutions for clients.",
    skills: ["React", "Java", "Node.js", "Python", "MySQL"],
    type: "work",
  },
  {
    date: "2022 – Present",
    title: "B.Sc. Computer Science & Engineering",
    company: "Adama Science and Technology University",
    location: "Adama, Ethiopia",
    description:
      "Studying Computer Science & Engineering with focus on algorithms, data structures, software engineering, and competitive programming. Active in coding clubs and hackathons.",
    skills: ["Java", "Python", "C++", "Algorithms", "Data Structures"],
    type: "education",
  },
  {
    date: "2022 – Present",
    title: "Competitive Programmer",
    company: "Various Platforms",
    location: "Online",
    description:
      "Actively solving algorithmic problems on platforms like LeetCode, Codeforces, and HackerRank. Building problem-solving skills and algorithm expertise.",
    skills: ["Algorithms", "Data Structures", "Java", "C++"],
    type: "work",
  },
  {
    date: "2021 – 2022",
    title: "Self-Taught Developer",
    company: "Independent Learning",
    location: "Ethiopia",
    description:
      "Started coding journey learning Java, Python, and web development fundamentals. Built foundational projects including management systems and chatbot applications.",
    skills: ["Java", "Python", "HTML", "CSS", "JavaScript"],
    type: "education",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Open Source Community",
    role: "GitHub Contributors",
    content:
      "Bonny's projects demonstrate clean architecture and strong problem-solving skills. The Cafe Management System and Library System showcase real-world application development.",
    avatar: null,
    rating: 5,
  },
  {
    id: 2,
    name: "ASTU Peers",
    role: "Fellow Students",
    content:
      "An exceptional programmer who combines technical expertise with creative thinking. Always willing to help and collaborate on challenging problems.",
    avatar: null,
    rating: 5,
  },
  {
    id: 3,
    name: "Coding Community",
    role: "Competitive Programming",
    content:
      "Bonny's dedication to competitive programming and algorithm design is inspiring. A true problem solver who consistently delivers elegant solutions.",
    avatar: null,
    rating: 5,
  },
];

export const contactInfo = {
  email: personalInfo.email,
  phone: personalInfo.phone,
  location: personalInfo.location,
  instagram: personalInfo.socialLinks.instagram,
  formspreeEndpoint: "https://formspree.io/f/YOUR_FORM_ID", // Replace with your Formspree endpoint
  emailjsConfig: {
    serviceId: "YOUR_SERVICE_ID",
    templateId: "YOUR_TEMPLATE_ID",
    publicKey: "YOUR_PUBLIC_KEY",
  },
};
