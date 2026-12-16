import photo from "../assets/anas.webp";

const EMAIL = "enganas281@gmail.com";
const BASE = import.meta.env.BASE_URL;

/* ===== EDIT YOUR INFORMATION HERE ===== */
export const DATA = {
  name: "Anas Abdirashiid Abdinuur",
  firstName: "Anas",
  title: "Software Engineer – Web, Software & Applications",
  email: EMAIL,
  photo, // replace s../assets/anas.webp to change your portrait

  // CV file lives in public/. Replace it with your own PDF (keep the name, or update both lines).
  cvUrl: BASE + "Anas-Abdirashiid-Abdinuur-CV.pdf",
  cvName: "Anas-Abdirashiid-Abdinuur-CV.pdf",

  // Links with an empty "u" are hidden automatically. Add your real URLs to show them.
  social: [
    { l: "✉", n: "Email", u: "mailto:" + EMAIL },
    { l: "in", n: "LinkedIn", u: "" },
    { l: "GH", n: "GitHub", u: "" },
  ],

  intro:
    "I’m a university student passionate about technology. I build web, software and mobile applications and develop innovative solutions to real problems.",
  roles: ["Web Development", "Software Development", "Mobile Applications", "Cybersecurity"],

  about: [
    "I’m a software engineer and university student focused on building web, software and mobile applications.",
    "I’m passionate about technology and developing innovative solutions. I work with Python, Java and JavaScript, build interfaces with HTML, CSS and React, and create mobile apps with Flutter and Dart.",
    "Beyond development, I’m interested in cybersecurity, Linux and networking, and in how data analysis and artificial intelligence can solve real problems.",
  ],
  focus: [
    { i: "🌐", t: "Web Development" },
    { i: "💻", t: "Software Development" },
    { i: "📱", t: "Mobile Apps" },
    { i: "🛡️", t: "Cybersecurity" },
  ],

  skills: [
    { i: "🐍", t: "Programming", d: "Core languages for application logic and problem solving.", items: ["Python", "Java", "JavaScript"] },
    { i: "🎨", t: "Frontend", d: "Building responsive, interactive web interfaces.", items: ["HTML", "CSS", "React"] },
    { i: "📱", t: "Mobile Development", d: "Cross-platform mobile applications.", items: ["Flutter", "Dart"] },
    { i: "🗄️", t: "Database", d: "Storing, querying and managing data.", items: ["SQL"] },
    { i: "🛠️", t: "Tools", d: "Version control and everyday development workflow.", items: ["Git", "GitHub", "VS Code"] },
    { i: "🛡️", t: "Additional", d: "Systems, networks and security foundations.", items: ["Linux", "Networking", "Cybersecurity"] },
  ],

  /* Add real projects here. Each one: { t, d, image, tech: [], github, demo }
     - image: import a screenshot from src/assets/projects (or use a URL); icon: optional emoji if no image
     - github / demo: leave out any link you don't have; its button is hidden */
  projects: [],

  // Shown as "coming soon" cards only while `projects` is empty.
  projectSlots: [
    { i: "🌐", c: "Web Application" },
    { i: "💻", c: "Software Application" },
    { i: "📱", c: "Mobile App" },
    { i: "🎨", c: "Frontend & UI" },
    { i: "🗄️", c: "Database Project" },
    { i: "🛡️", c: "Security Project" },
  ],

  services: [
    { i: "🌐", t: "Web Development", d: "Responsive, fast and accessible websites and web applications built with modern tools." },
    { i: "💻", t: "Software Development", d: "Clean, maintainable software that solves real problems, from idea to working product." },
    { i: "📱", t: "Mobile Application Development", d: "Cross-platform mobile apps for Android and iOS built with Flutter and Dart." },
    { i: "🎨", t: "Frontend Development", d: "Polished user interfaces with HTML, CSS and React." },
    { i: "🔐", t: "Cybersecurity Solutions", d: "Security-minded development practices for safer systems." },
    { i: "📊", t: "Data Analysis", d: "Cleaning, analysing and presenting data clearly." },
  ],

  // institution, field and period are shown only when filled in.
  education: {
    level: "University Student",
    summary: "Building practical skills in web, software and mobile application development, with a strong interest in cybersecurity.",
    institution: "",
    field: "",
    period: "",
  },

  // Optional: your own backend URL (e.g. Formspree). Empty = opens the visitor's email app.
  formEndpoint: "",
};
/* ======================================= */

export const NAV = ["Home", "About", "Skills", "Projects", "Services", "Contact"];
export const SOCIALS = DATA.social.filter((s) => s.u);
export const SOCIAL_LINKS = SOCIALS.filter((s) => !s.u.startsWith("mailto:"));




// ........................................................................................................................................................
// import photo from "../assets/anas.webp";

// const EMAIL = "enganas281@gmail.com";
// const BASE = import.meta.env.BASE_URL;

// /* ===== EDIT YOUR INFORMATION HERE ===== */
// export const DATA = {
//   name: "Anas Abdirashiid Abdinuur",
//   firstName: "Anas",
//   title: "Software Engineer – Web, Software & Applications",
//   email: EMAIL,
//   photo, // replace ../assets/anas.webp to change your portrait

//   // CV file lives in public/. Replace it with your own PDF (keep the name, or update both lines).
//   cvUrl: BASE + "Anas-Abdirashiid-Abdinur-CV.pdf",
//   cvName: "Anas-Abdirashiid-Abdinur-CV.pdf",

//   // Links with an empty "u" are hidden automatically. Add your real URLs to show them.
//   social: [
//     { l: "✉", n: "Email", u: "mailto:" + EMAIL },
//     { l: "f", n: "Facebook", u: "" },
//     { l: "in", n: "LinkedIn", u: "" },
//     { l: "𝕏", n: "Twitter", u: "" },
//     { l: "GH", n: "GitHub", u: "" },
//   ],

//   intro:
//     "I’m a university student passionate about technology. I build web, software and mobile applications and develop innovative solutions to real problems.",
//   roles: ["Web Development", "Software Development", "Mobile Applications", "Cybersecurity"],

//   about: [
//     "I’m a software engineer and university student focused on building web, software and mobile applications.",
//     "I’m passionate about technology and developing innovative solutions. I work with Python, Java and JavaScript, build interfaces with HTML, CSS and React, and create mobile apps with Flutter and Dart.",
//     "Beyond development, I’m interested in cybersecurity, Linux and networking, and in how data analysis and artificial intelligence can solve real problems.",
//   ],
//   focus: [
//     { i: "🌐", t: "Web Development" },
//     { i: "💻", t: "Software Development" },
//     { i: "📱", t: "Mobile Apps" },
//     { i: "🛡️", t: "Cybersecurity" },
//   ],

//   skills: [
//     { i: "🐍", t: "Programming", d: "Core languages for application logic and problem solving.", items: ["Python", "Java", "JavaScript"] },
//     { i: "🎨", t: "Frontend", d: "Building responsive, interactive web interfaces.", items: ["HTML", "CSS", "React"] },
//     { i: "📱", t: "Mobile Development", d: "Cross-platform mobile applications.", items: ["Flutter", "Dart"] },
//     { i: "🗄️", t: "Database", d: "Storing, querying and managing data.", items: ["SQL"] },
//     { i: "🛠️", t: "Tools", d: "Version control and everyday development workflow.", items: ["Git", "GitHub", "VS Code"] },
//     { i: "🛡️", t: "Additional", d: "Systems, networks and security foundations.", items: ["Linux", "Networking", "Cybersecurity"] },
//   ],

//   /* Add real projects here. Each one: { t, d, image, tech: [], github, demo }
//      - image: import a screenshot from src/assets/projects (or use a URL); icon: optional emoji if no image
//      - github / demo: leave out any link you don't have; its button is hidden */
//   projects: [],

//   // Shown as "coming soon" cards only while `projects` is empty.
//   projectSlots: [
//     { i: "🌐", c: "Web Application" },
//     { i: "💻", c: "Software Application" },
//     { i: "📱", c: "Mobile App" },
//     { i: "🎨", c: "Frontend & UI" },
//     { i: "🗄️", c: "Database Project" },
//     { i: "🛡️", c: "Security Project" },
//   ],

//   services: [
//     { i: "🌐", t: "Web Development", d: "Responsive, fast and accessible websites and web applications built with modern tools." },
//     { i: "💻", t: "Software Development", d: "Clean, maintainable software that solves real problems, from idea to working product." },
//     { i: "📱", t: "Mobile Application Development", d: "Cross-platform mobile apps for Android and iOS built with Flutter and Dart." },
//     { i: "🎨", t: "Frontend Development", d: "Polished user interfaces with HTML, CSS and React." },
//     { i: "🔐", t: "Cybersecurity Solutions", d: "Security-minded development practices for safer systems." },
//     { i: "📊", t: "Data Analysis", d: "Cleaning, analysing and presenting data clearly." },
//   ],

//   // institution, field and period are shown only when filled in.
//   education: {
//     level: "University Student",
//     summary: "Building practical skills in web, software and mobile application development, with a strong interest in cybersecurity.",
//     institution: "",
//     field: "",
//     period: "",
//   },

//   // Optional: your own backend URL (e.g. Formspree). Empty = opens the visitor's email app.
//   formEndpoint: "",
// };
// /* ======================================= */

// export const NAV = ["Home", "About", "Skills", "Projects", "Services", "Contact"];
// export const SOCIALS = DATA.social.filter((s) => s.u);
// export const SOCIAL_LINKS = SOCIALS.filter((s) => !s.u.startsWith("mailto:"));

