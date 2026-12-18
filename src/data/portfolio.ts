import {
  EducationItem,
  ExperienceItem,
  NavItem,
  PersonalInfo,
  ProjectItem,
  SkillCategory,
} from "@/types/portfolio";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const PERSONAL_INFO: PersonalInfo = {
  name: "Pasindu Chamikara",
  firstName: "PASINDU",
  logoText: "PASINDU.",
  title: "Full Stack Developer",
  availability: "Available for Opportunities",
  educationShort: "BSc (Hons) in Information Technology – SLIIT",
  intro:
    "I am a Full Stack Developer passionate about building modern, scalable, and user-friendly web applications.",
  aboutParagraphs: [
    "I am an Information Technology undergraduate at SLIIT with a strong focus on Full Stack Development. My work centers on bridging clean, responsive user interfaces with reliable backend architectures.",
    "I enjoy breaking down complex problems into practical software solutions, writing maintainable code, and continuously exploring modern web technologies, APIs, and database systems.",
  ],
  // Replace with your actual email address.
  email: "pasindu.chamikara@example.com",
  cvUrl: "/Pasindu%20Gunasekara.pdf",
  github: "https://github.com/pasindu-chamikara",
  linkedin: "https://linkedin.com/in/pasindu-chamikara",
  existingPortfolio: "https://pasindu-chamikara.github.io/My-Portfolio-/",
};

export const ABOUT_HIGHLIGHTS = [
  {
    title: "Education",
    description:
      "BSc (Hons) in Information Technology undergraduate at SLIIT, building a strong foundation in software engineering.",
  },
  {
    title: "Development Focus",
    description:
      "Full stack web development using React, Next.js, Tailwind CSS, Spring Boot, Node.js, and Python.",
  },
  {
    title: "Technical Interests",
    description:
      "RESTful APIs, role-based authentication, relational and NoSQL databases, and clean UI architecture.",
  },
  {
    title: "Mindset",
    description:
      "Methodical problem-solving, writing maintainable code, and continuous learning through practical projects.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    description: "Crafting responsive, accessible, and interactive user interfaces.",
    items: [
      { name: "HTML", iconKey: "html" },
      { name: "CSS", iconKey: "css" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "React", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
    ],
  },
  {
    title: "Backend",
    description: "Designing structured APIs, business logic, and server-side systems.",
    items: [
      { name: "Java", iconKey: "java" },
      { name: "Spring Boot", iconKey: "springboot" },
      { name: "Node.js", iconKey: "nodejs" },
      { name: "Python", iconKey: "python" },
    ],
  },
  {
    title: "Programming Languages",
    description: "Core languages used across frontend, backend, and scripting.",
    items: [
      { name: "Java", iconKey: "java" },
      { name: "Python", iconKey: "python" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "TypeScript", iconKey: "typescript" },
    ],
  },
  {
    title: "Databases",
    description: "Modeling relational and NoSQL data stores for web applications.",
    items: [
      { name: "MySQL", iconKey: "mysql" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "Firebase", iconKey: "firebase" },
    ],
  },
  {
    title: "Tools & Technologies",
    description: "Version control, collaboration, and API integration workflows.",
    items: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "REST APIs", iconKey: "api" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Codezela Technologies",
    position: "Full Stack Developer Intern",
    type: "Remote Internship",
    period: "Editable Date Range",
    description:
      "Contributed to production web applications in a remote engineering environment, focusing on modern frontend development, cloud integration, and quality assurance.",
    responsibilities: [
      "Developed and maintained responsive web interfaces using Next.js, React, and Tailwind CSS.",
      "Integrated Firebase services for application data and workflows.",
      "Implemented UI improvements to enhance usability and visual consistency.",
      "Performed testing and quality assurance to identify and resolve issues.",
    ],
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Firebase",
      "UI Improvements",
      "Testing & QA",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "finance-tracker",
    title: "Finance Tracker",
    summary: "Personal finance and transaction management",
    description:
      "A personal finance management application for tracking income and expenses, managing transactions, and monitoring financial activity through dashboards and visual reports.",
    category: "Personal Project",
    projectType: "Full-Stack Web Application",
    featured: true,
    technologies: [
      "Python",
      "Flask",
      "MongoDB",
      "Chart.js",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    keyFeatures: [
      "Income and expense tracking",
      "Financial transaction management",
      "Interactive dashboards and visual reports",
      "User authentication",
    ],
    imageUrl: "/financetracker.jpg",
    githubUrl:
      "https://github.com/pasindu-chamikara/Personal-Finance-Tracker",
    accentFrom: "#00E5D4",
    accentTo: "#00BFAF",
  },
  {
    id: "ridelink",
    title: "RideLink — Backend Microservices",
    summary: "Ride-sharing platform built with independent backend services",
    description:
      "A university group project developing a ride-sharing backend with independently structured services. My work focused on ride-related functionality in the Ride Service rather than the entire platform.",
    category: "University Group Project",
    projectType: "Backend | Microservices",
    featured: true,
    technologies: [
      "Java",
      "Spring Boot",
      "MongoDB",
      "REST APIs",
      "Microservices",
      "Maven",
      "OpenFeign",
    ],
    keyFeatures: [
      "Ride Service microservice",
      "MongoDB-backed ride data",
      "Service communication with OpenFeign",
    ],
    myContribution:
      "Focused on developing the Ride Service microservice and its ride-related backend functionality.",
    imageUrl: "/ridelink.jpeg",
    githubUrl:
      "https://github.com/IT24104116/RideLink-Backend-Microservices.git",
    accentFrom: "#00E5D4",
    accentTo: "#0B1F30",
  },
  {
    id: "customer-support-saas",
    title: "Customer Support & Project Management SaaS",
    summary: "A modular workspace for project and customer support workflows",
    description:
      "An in-progress SaaS application inspired by tools like ClickUp, bringing project organization, task coordination, team collaboration, and customer support into a company-specific workspace. The repository is organized as a modular monolith.",
    category: "Personal Project",
    projectType: "Full-Stack SaaS Application",
    featured: true,
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "TanStack Query",
      "Zustand",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
    ],
    keyFeatures: [
      "Project and task organization",
      "Team and customer workspaces",
      "Customer support workflows",
      "Role-based access",
    ],
    status: "In Progress",
    imageUrl: "/saas.png",
    githubUrl:
      "https://github.com/pasindu-chamikara/Customer-Support-Project-Management-System",
    liveUrl: "https://customer-support-project-management.vercel.app/",
    accentFrom: "#00BFAF",
    accentTo: "#071827",
  },
  {
    id: "halo-bites",
    title: "Halo Bites",
    summary: "Bakery and cake ordering web application",
    description:
      "A bakery and cake ordering application presenting bakery products, product categories, and custom cake experiences through a responsive shopping interface.",
    category: "Internship Project",
    projectType: "Full-Stack Web Application",
    featured: true,
    technologies: ["Next.js", "React", "TypeScript", "Firebase"],
    imageUrl: "/halobite.png",
    githubUrl: "https://github.com/pasindu-chamikara/Halo-Bites.git",
    liveUrl: "https://halo-bites.vercel.app/",
    accentFrom: "#00E5D4",
    accentTo: "#00BFAF",
  },
  {
    id: "golden-palm",
    title: "Golden Palm",
    summary: "Collaborative resort management application",
    description:
      "A university group project developing a resort management application with reservation workflows, database-backed application functionality, authentication, and role-based access.",
    category: "University Group Project",
    projectType: "Full-Stack Web Application",
    featured: false,
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "MySQL",
      "JWT",
      "JPA",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
    ],
    keyFeatures: [
      "Room and event space bookings",
      "Authentication and role-based access",
      "Financial management component",
    ],
    academicYear: "Y2S1",
    myContribution:
      "Developed the Financial Management component and integrated it into the application.",
    imageUrl: "/goldenpalm.jpg",
    githubUrl: "https://github.com/pasindu-chamikara/Golden-palm-resort",
    accentFrom: "#00BFAF",
    accentTo: "#00E5D4",
  },
  {
    id: "nanasa-lms",
    title: "Nanasa LMS",
    summary: "Collaborative web-based learning management system",
    description:
      "A university group project building a web-based Learning Management System to support educational activities and student-related management.",
    category: "University Group Project",
    projectType: "Full-Stack Learning Management System",
    featured: false,
    technologies: [
      "React",
      "Vite",
      "MongoDB",
      "Tailwind CSS",
      "Axios",
      "Spring Security",
      "JWT",
    ],
    keyFeatures: [
      "Student-related management",
      "Web-based learning workflows",
    ],
    academicYear: "Y2S1",
    myContribution:
      "Focused on developing the Student Management component.",
    imageUrl: "/nanasa.png",
    githubUrl:
      "https://github.com/pasindu-chamikara/NANASA-Learning-Management-System",
    accentFrom: "#00BFAF",
    accentTo: "#071827",
  },
  {
    id: "joy-ride",
    title: "Joy Ride",
    summary: "Collaborative ride-related full-stack application",
    description:
      "A university group project for a ride-related web application with application functionality and data integration. The repository identifies this as a Java project; its Maven configuration uses the Java Servlet API and JSTL.",
    category: "University Group Project",
    projectType: "Full-Stack Web Application",
    featured: false,
    technologies: ["Java", "Java Servlets", "JSTL", "Gson"],
    keyFeatures: ["Ride-related application workflows"],
    academicYear: "Y1S2",
    myContribution:
      "Focused on developing the Financial Management component.",
    imageUrl: "/joyride.jpg",
    githubUrl: "https://github.com/pasindu-chamikara/Joy-ride-",
    accentFrom: "#00E5D4",
    accentTo: "#0B1F30",
  },
  {
    id: "size-calculator",
    title: "Size Calculator",
    summary: "Webcam-assisted clothing size estimation tool",
    description:
      "A personal project exploring webcam-based body measurement to estimate body dimensions and suggest clothing sizes. Measurements are estimates, not professional assessments.",
    category: "Personal Project",
    projectType: "Full-Stack Web Application",
    featured: false,
    technologies: ["Next.js", "TypeScript", "MediaPipe"],
    keyFeatures: [
      "Browser-based webcam measurement",
      "Estimated clothing size suggestions",
    ],
    githubUrl: "https://github.com/pasindu-chamikara/Size-Calculator-.git",
    imageUrl: "/sizecalculater%20.png",
    liveUrl: "https://size-calculator-six.vercel.app/",
    accentFrom: "#00E5D4",
    accentTo: "#00BFAF",
  },
  {
    id: "paws-and-claws",
    title: "Paws & Claws",
    summary: "Marketplace connecting pet owners with care professionals",
    description:
      "An internship project for exploring pet care services such as dog walking, overnight sitting, grooming, and veterinary assistance through a user-friendly marketplace.",
    category: "Internship Project",
    projectType: "Full-Stack Web Application",
    featured: false,
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "NextAuth",
      "React Hook Form",
    ],
    keyFeatures: [
      "Pet care service discovery",
      "Service categories for pet owners",
      "Admin dashboard",
    ],
    githubUrl: "https://github.com/pasindu-chamikara/Paws-Claws.git",
    imageUrl: "/pawsclaws.png",
    liveUrl: "https://paws-claws-phi.vercel.app/",
    accentFrom: "#00BFAF",
    accentTo: "#00E5D4",
  },
  {
    id: "lucky-balls",
    title: "Lucky Balls",
    summary: "E-commerce experience for gold-plated jewellery",
    description:
      "An internship project presenting jewellery collections through product categories and a modern shopping experience.",
    category: "Internship Project",
    projectType: "Full-Stack E-commerce Web Application",
    featured: false,
    technologies: ["Next.js", "React", "TypeScript", "Firebase"],
    keyFeatures: [
      "Jewellery product collections",
      "Category-based product browsing",
    ],
    githubUrl:
      "https://github.com/pasindu-chamikara/Lucky-Balls-Premium-Gold-Plated-Jewelry",
    imageUrl: "/luckyballs%20.png",
    liveUrl: "https://lucky-balls-premium-gold-plated-jew.vercel.app/",
    accentFrom: "#00E5D4",
    accentTo: "#0B1F30",
  },
  {
    id: "moodlift-clothing",
    title: "MoodLift Clothing",
    summary: "Clothing e-commerce web application",
    description:
      "An internship project showcasing clothing collections through product-focused layouts and a responsive shopping experience, with user-interface improvements refined through testing and feedback.",
    category: "Internship Project",
    projectType: "Full-Stack E-commerce Web Application",
    featured: false,
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "MediaPipe",
    ],
    keyFeatures: [
      "Product-focused clothing collections",
      "Responsive shopping experience",
      "UI and quality improvements",
    ],
    githubUrl: "https://github.com/pasindu-chamikara/MoodLift-Clothing.git",
    imageUrl: "/moodlift.png",
    liveUrl: "http://mood-lift-clothing-two.vercel.app",
    accentFrom: "#00BFAF",
    accentTo: "#071827",
  },
  {
    id: "yala-safari-tours",
    title: "Yala Safari Tours",
    summary: "Safari tours and destination information web application",
    description:
      "A web application presenting safari experiences, tour packages, and destination information related to Yala National Park, alongside a separate admin login.",
    category: "Web Application Project",
    projectType: "Full-Stack Web Application",
    featured: false,
    technologies: ["Next.js", "React", "TypeScript", "Firebase"],
    keyFeatures: [
      "Safari experiences and tour packages",
      "Yala National Park destination information",
      "Separate admin login",
    ],
    githubUrl: "https://github.com/pasindu-chamikara/Yala-Safari-Tours",
    imageUrl: "/yala.png",
    liveUrl: "https://yala-safari-tours.vercel.app/",
    secondaryLinks: [
      {
        label: "Admin Login",
        url: "https://yala-safari-tours.vercel.app/admin-login",
      },
    ],
    accentFrom: "#00E5D4",
    accentTo: "#00BFAF",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter(
  (project) => project.featured,
);

export const ALL_PROJECTS = PROJECTS.filter(
  (project) => !project.featured,
);

export const EDUCATION: EducationItem[] = [
  {
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    shortName: "SLIIT",
    qualification: "BSc (Hons) in Information Technology",
    period: "Undergraduate",
    focus:
      "Focusing on software engineering, full stack web development, database management systems, and modern application architecture.",
  },
];
