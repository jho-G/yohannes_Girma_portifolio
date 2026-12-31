import {
  Boxes,
  Code2,
  Database,
  LayoutTemplate,
  RefreshCw,
  Server,
  Wrench,
} from "lucide-react";

import {
  Css3Icon,
  DockerIcon,
  GitIcon,
  GithubIcon,
  GoIcon,
  GrpcIcon,
  Html5Icon,
  JsIcon,
  KafkaIcon,
  LinkedinIcon,
  NextjsIcon,
  PostmanIcon,
  PythonIcon,
  ReactIcon,
  TailwindIcon,
  TelegramIcon,
} from "@/components/icons/brand-icons";
import type { NavLink, Project, SkillCategory, SocialLink } from "@/types";

export const navLinks: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/jho-G", icon: GithubIcon },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yohannes-girma-dev/",
    icon: LinkedinIcon,
  },
  { label: "Telegram", href: "https://t.me/jho_g", icon: TelegramIcon },
];

export const typingRoles = [
  "Django & Go Developer",
  "Backend & Microservices Engineer",
  "API & Distributed Systems Builder",
];

export const skillCategories: SkillCategory[] = [
  {
    label: "Frontend",
    icon: LayoutTemplate,
    skills: [
      { name: "HTML", icon: Html5Icon },
      { name: "CSS", icon: Css3Icon },
      { name: "JavaScript", icon: JsIcon },
      { name: "React", icon: ReactIcon },
      { name: "Next.js", icon: NextjsIcon },
      { name: "Tailwind CSS", icon: TailwindIcon },
    ],
  },
  {
    label: "Backend",
    icon: Server,
    skills: [
      { name: "Python", icon: PythonIcon },
      { name: "Django", icon: Server },
      { name: "REST API", icon: Code2 },
      { name: "Go", icon: GoIcon },
      { name: "gRPC", icon: GrpcIcon },
      { name: "Kafka", icon: KafkaIcon },
      { name: "Microservices", icon: Boxes },
    ],
  },
  {
    label: "Database",
    icon: Database,
    skills: [
      { name: "PostgreSQL", icon: Database },
      { name: "MySQL", icon: Database },
    ],
  },
  {
    label: "Tools",
    icon: Wrench,
    skills: [
      { name: "Git", icon: GitIcon },
      { name: "Docker", icon: DockerIcon },
      { name: "CI/CD", icon: RefreshCw },
      { name: "Postman", icon: PostmanIcon },
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Kuriftu Hospitality",
    description:
      "Full hospitality management platform — room bookings, service tracking, and guest management — deployed on Render.",
    image: "/images/project1.webp",
    tags: ["Django", "Python", "PostgreSQL", "REST API"],
    githubUrl: "https://github.com/jho-G/Kuriftu-Hospitality",
    liveUrl: "https://kuriftu-hospitality-1.onrender.com",
    liveLabel: "Live Demo",
  },
  {
    title: "School Management System",
    description:
      "Django system handling student enrollment, course scheduling, attendance tracking, and grade management end-to-end.",
    image: "/images/project2.jpg",
    tags: ["Django", "Python", "MySQL"],
    githubUrl: "https://github.com/jho-G/django_student_management_system",
    liveLabel: "In Progress",
  },
  {
    title: "Matcha Espresso",
    description:
      "Animated landing page for a Japanese-Italian fusion beverage brand — custom scroll effects, responsive layout, and brand-first design.",
    video: "/images/matcha-espresso.mp4",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://melodious-zuccutto-05b208.netlify.app/",
    liveLabel: "Live Demo",
  },
  {
    title: "Thakur Perfume",
    description:
      "Cinematic landing page for a Jaipur luxury fragrance brand, featuring immersive full-screen visuals and smooth scroll animations.",
    video: "/images/thakur-perfume.mp4",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://thakur-perfume.netlify.app/",
    liveLabel: "Live Demo",
  },
  {
    title: "Italy Consultancy Website",
    description:
      "Edge-deployed multilingual site for an Italian visa consultancy — fast-loading, EN/IT content, built on Cloudflare Workers.",
    video: "/images/YG_Italy.mp4",
    tags: ["Cloudflare Workers", "JavaScript", "HTML", "CSS"],
    githubUrl: "https://github.com/jho-G/Italy_consultancy_website",
    liveUrl:
      "https://italy-consultancy-website.yohanneshailegiorgis0.workers.dev/en",
    liveLabel: "Live Demo",
  },
  {
    title: "Advanced Landing Page",
    description:
      "Full-stack marketing platform: animated landing page paired with an admin dashboard for real-time lead, content, and analytics management.",
    video: "/images/advanced-lp.mp4",
    tags: ["Next.js", "React", "Tailwind CSS", "Admin Dashboard"],
    githubUrl: "https://github.com/jho-G/Advanced-LP",
    liveUrl: "https://dev-core-studio-shkm.vercel.app/",
    liveLabel: "Live Demo",
  },
];
