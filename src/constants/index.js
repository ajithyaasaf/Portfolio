import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import project3 from "../assets/projects/project-3.jpg";

export const HERO_CONTENT = `Full Stack Developer with 2 years of experience shipping production CRMs, e-commerce platforms, and mobile apps for clients in solar, insurance, retail, healthcare, and hospitality. Comfortable owning features end to end, from database design and API development to deployment.`;

export const ABOUT_TEXT = `I'm Ajith Kannan — a Full Stack Developer based in Tamil Nadu, India, with 2 years of experience shipping production CRMs, e-commerce platforms, and mobile apps for clients in solar, insurance, retail, healthcare, and hospitality.

At Godiva Tech Solutions (Oct 2024–Present), I've delivered 15+ production websites and enterprise systems. My work spans a solar-business CRM used daily by 200+ staff, a multi-role hotel management CRM, a cross-platform React Native dating app with real-time chat and OTA updates, and full-stack e-commerce platforms built with Next.js, Express.js, Prisma, and PostgreSQL.

I hold a Master of Computer Applications (MCA, 2024) from Jamal Mohamed College and a B.Sc. in Computer Science (2021) from MIET Arts and Science College. I'm comfortable owning features end to end — from relational schema design and Redis/BullMQ background jobs to deployment on Vercel, Render, and Docker.

Outside of work — you'll find me exploring system design patterns, optimising database queries, and refining full-stack architecture.`;

export const STATS = [
  { value: "15+", label: "Production Websites Shipped" },
  { value: "2 yrs", label: "Industry Experience" },
  { value: "MCA", label: "Jamal Mohamed College (2024)" },
  { value: "Full Stack", label: "React · Next.js · Node · React Native" },
];

export const EXPERIENCES = [
  {
    Month: "Oct 2024 – Present",
    role: "Full Stack Developer",
    company: "Godiva Tech Solutions · Madurai, Tamil Nadu",
    description: `Architected and shipped a solar-business CRM used daily by 200+ staff, combining attendance with geofenced check-in, payroll, quotations, and invoicing in one platform that replaced spreadsheets and manual processes.
Built a hotel management CRM covering bookings, room inventory, billing, and housekeeping, with role-based access for administrators, front desk, and staff.
Developed a cross-platform mobile dating app with real-time chat, matching, push notifications, geolocation, and image uploads, using React Native, Node.js, Prisma, and PostgreSQL; implemented OTA updates to streamline mobile release and deployment workflows.
Delivered 15+ production websites with React, Next.js, and Firebase, improving load performance and technical SEO.`,
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Firebase", "React Native", "Docker"],
  },
  {
    Month: "Apr 2024 – Jul 2024",
    role: "Full Stack Developer Intern",
    company: "DATADNA Technologies · Remote",
    description: `Built a physiotherapy clinic website with real-time appointment booking, syncing bookings from the client form to Firebase and the admin dashboard automatically.
Implemented secure login with Firebase Auth and Realtime Database, keeping session and booking state consistent across pages.
Reached a Lighthouse performance score of 98 through layout optimization and component-level tuning.`,
    technologies: ["React", "Firebase", "Node.js", "JavaScript", "Tailwind CSS"],
  },
];

export const PROJECTS = [
  {
    title: "Insurance CRM",
    image: null,
    badge: "Personal Project",
    description:
      "Full-stack CRM for client onboarding, policy tracking, automated premium reminders, document management, and agent activity monitoring — backed by a relational schema designed in Prisma and PostgreSQL (Neon).",
    projectlink: null,
    githublink: null,
    technologies: ["React", "Express.js", "Prisma", "PostgreSQL (Neon)"],
  },
  {
    title: "Chickmate — Shop Management System",
    image: project1,
    badge: "Personal Project",
    description:
      "End-to-end shop management system covering inventory, orders, invoicing, reports, and automated billing — replacing manual billing and notebooks with a TypeScript React frontend, Node.js backend, and Firebase real-time sync.",
    projectlink: "https://chickmate.netlify.app/",
    githublink: "https://github.com/ajithyaasaf/Chickmate",
    technologies: ["React", "TypeScript", "Node.js", "Firebase", "Tailwind CSS"],
  },
  {
    title: "TNtrends — E-Commerce Platform",
    image: project2,
    badge: "Client Project",
    description:
      "SEO-optimised storefront with Razorpay checkout, product and order management, and a full admin panel — built with Next.js server-side rendering, Express.js, Prisma, and PostgreSQL for fast indexed product pages.",
    projectlink: "https://tntrends.in/",
    githublink: null,
    technologies: ["Next.js", "Express.js", "Prisma", "PostgreSQL", "Razorpay", "Tailwind CSS"],
  },
  {
    title: "Physiotherapy Clinic Website",
    image: project3,
    badge: "Internship",
    description:
      "Complete clinic website with real-time appointment booking, patient record management, and an admin dashboard — built with Firebase Auth and Realtime Database for live synchronisation, reaching a Lighthouse performance score of 98.",
    projectlink: "https://physiotherapy-c42fd.web.app/",
    githublink: null,
    technologies: ["React", "Firebase", "Node.js", "Bootstrap"],
  },
];

export const CONTACT = {
  address: "Anna Nagar, Chennai — Tamil Nadu, India",
  phoneNo: "+91 93615 77742",
  email: "ajithkannan.ag@gmail.com",
};
