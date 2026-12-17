import chickmateImg from "../assets/projects/chickmate.png";
import bismiImg from "../assets/projects/bismi.png";
import rejoiceImg from "../assets/projects/rejoice.png";
import orchidsImg from "../assets/projects/orchids.png";
import insuranceCrmImg from "../assets/projects/Insurance pro crm.png";
import solarCrmImg from "../assets/projects/solar crm.png";
import dating1 from "../assets/projects/dating application/1.png";
import dating2 from "../assets/projects/dating application/2.png";
import dating3 from "../assets/projects/dating application/3.png";
import dating4 from "../assets/projects/dating application/4.png";
import homeClean1 from "../assets/projects/Home clean/1.jpeg";
import homeClean2 from "../assets/projects/Home clean/2.jpeg";
import homeClean3 from "../assets/projects/Home clean/3.jpeg";
import nkcBuildersImg from "../assets/projects/NKC builders.png";

export const HERO_CONTENT = `Full Stack Developer with 2 years of experience shipping production CRMs, e-commerce platforms, and mobile apps for clients in solar, insurance, retail, healthcare, and hospitality. Comfortable owning features end to end, from database design and API development to deployment.`;

export const ABOUT_TEXT = `I'm Ajith Kannan — a Full Stack Developer based in Tamil Nadu, India, with 2 years of experience shipping production CRMs, e-commerce platforms, and mobile apps for clients in solar, insurance, retail, healthcare, and hospitality.

At Godiva Tech Solutions (Oct 2024–Present), I've delivered 15+ production websites and enterprise systems. My work spans an enterprise multi-branch solar CRM, a multi-role hotel management CRM, a cross-platform React Native dating app with real-time chat and OTA updates, and full-stack e-commerce platforms built with Next.js, Express.js, Prisma, and PostgreSQL.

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
    description: `Architected and shipped an enterprise multi-branch solar CRM combining attendance with geofenced check-in, payroll automation, quotations, and invoicing in one scalable platform that replaced spreadsheets and manual processes.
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
  // CRMs
  {
    title: "Insurance CRM",
    category: "CRMs",
    image: insuranceCrmImg,
    badge: "CRM · In Production 8+ Mos",
    isHighlight: true,
    description:
      "Full-stack CRM running in production for 8+ months — managing client onboarding, policy tracking, automated premium reminders, document management, and agent activity monitoring with a Prisma + PostgreSQL (Neon) schema.",
    projectlink: null,
    githublink: null,
    technologies: ["React", "Express.js", "Prisma", "PostgreSQL (Neon)"],
  },
  {
    title: "Solar CRM — Enterprise Operations",
    category: "CRMs",
    image: solarCrmImg,
    badge: "CRM · Enterprise Operations",
    isHighlight: true,
    description:
      "Scalable multi-branch enterprise CRM combining geofenced check-in attendance, payroll automation, quotation management, and invoicing in one unified platform that replaced manual spreadsheets.",
    projectlink: null,
    githublink: null,
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
  },
  {
    title: "Chickmate — Shop Management System",
    category: "CRMs",
    image: chickmateImg,
    badge: "Workflow CRM · Full Stack",
    isHighlight: false,
    description:
      "End-to-end shop management system covering inventory, orders, invoicing, reports, and automated billing — replacing manual billing and notebooks with a TypeScript React frontend, Node.js backend, and Firebase real-time sync.",
    projectlink: null,
    githublink: null,
    technologies: ["React", "TypeScript", "Node.js", "Firebase", "Tailwind CSS"],
  },

  // Websites
  {
    title: "Orchids Kids Wear — E-Commerce",
    category: "Websites",
    image: orchidsImg,
    badge: "E-Commerce · Live",
    isHighlight: true,
    description:
      "SEO-optimised e-commerce storefront with Razorpay checkout, product and order management, and a full admin panel — built with Next.js server-side rendering, Express.js, Prisma, and PostgreSQL for fast indexed product pages.",
    projectlink: "https://orchids-main-frontend.vercel.app/",
    githublink: null,
    technologies: ["Next.js", "Express.js", "Prisma", "PostgreSQL", "Razorpay", "Tailwind CSS"],
  },
  {
    title: "Bismi Chicken — Online Ordering",
    category: "Websites",
    image: bismiImg,
    badge: "Ordering Platform · Live",
    isHighlight: false,
    description:
      "Modern food ordering website built for fast product browsing, category filtering, and streamlined customer ordering flows with a clean responsive interface.",
    projectlink: "https://bismi-website.vercel.app/",
    githublink: null,
    technologies: ["React", "Tailwind CSS", "Node.js", "Vercel"],
  },
  {
    title: "Rejoice Tours & Travels",
    category: "Websites",
    image: rejoiceImg,
    badge: "Travel Platform · Live",
    isHighlight: false,
    description:
      "Travel and tour booking website showcasing curated packages, destination itineraries, and inquiry workflows optimised for mobile visitors and lead conversion.",
    projectlink: "https://rejoice-tours.vercel.app/",
    githublink: null,
    technologies: ["React", "Next.js", "Tailwind CSS", "SEO"],
  },
  {
    title: "NKC Builders — Construction & Real Estate",
    category: "Websites",
    image: nkcBuildersImg,
    badge: "Business Website · Live",
    isHighlight: false,
    description:
      "Corporate construction and real estate website showcasing residential and commercial projects, services, and client inquiry workflows with responsive layouts and technical SEO.",
    projectlink: "https://www.nkcbuilders.in/",
    githublink: null,
    technologies: ["React", "Next.js", "Tailwind CSS", "SEO"],
  },

  // Mobile Apps
  {
    title: "HomeClean — On-Demand Services App",
    category: "Mobile Apps",
    image: null,
    mobileImages: [homeClean1, homeClean2, homeClean3],
    badge: "Mobile App · React Native",
    isHighlight: true,
    description:
      "On-demand home cleaning service booking app featuring instant slot scheduling, service catalog, real-time booking status tracking, and seamless mobile checkout workflows.",
    projectlink: null,
    githublink: null,
    technologies: ["React Native", "Node.js", "PostgreSQL", "Prisma"],
  },
  {
    title: "GenZDate — Cross-Platform Dating App",
    category: "Mobile Apps",
    image: null,
    mobileImages: [dating1, dating2, dating3, dating4],
    badge: "Mobile App · Play Store Testing",
    isHighlight: true,
    statusNote: "Google Play Testing Phase · Release Managed",
    description:
      "Cross-platform React Native dating app with real-time chat, smart matching, push notifications, geolocation discovery, and Cloudinary uploads. Handled OTA updates and the end-to-end Google Play Console testing & release pipeline.",
    projectlink: null,
    githublink: null,
    technologies: ["React Native", "Node.js", "Prisma", "PostgreSQL", "Redis"],
  },
];

export const CONTACT = {
  address: "Anna Nagar, Chennai — Tamil Nadu, India",
  phoneNo: "+91 93615 77742",
  email: "ajithkannan.ag@gmail.com",
};
