import type { LucideIcon } from 'lucide-react';
import {
  Atom,
  Braces,
  Bug,
  CalendarDays,
  Cloud,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Globe2,
  Layers3,
  LockKeyhole,
  Map,
  MonitorSmartphone,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';

export type ProjectScreenshot = {
  src: string;
  alt: string;
  label: string;
};

export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  tone: string;
  repo: string;
  demo: string;
  screenshots: ProjectScreenshot[];
  features: string[];
  challenge: string;
  outcome: string;
};

export type SkillGroup = {
  label: string;
  icon: LucideIcon;
  skills: string[];
};

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const projects: Project[] = [
  {
    id: 'staybnb',
    name: 'StayBnB – Accommodation Booking Platform',
    category: 'MERN / accommodation booking platform',
    description: 'StayBnB is a MERN Stack accommodation booking application where users can explore properties, view property details, search listings and interact with booking-related features.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT Authentication', 'Cloudinary'],
    tone: 'terracotta',
    repo: 'https://github.com/Anshikha-maurya/staybnb',
    demo: 'https://staybnb-frontend-u813.onrender.com',
    screenshots: [
      { src: '/homepage.png', alt: 'StayBnB homepage showing searchable property listings', label: 'Homepage & property discovery' },
      { src: '/propertydetail.png', alt: 'StayBnB property details page for a private pool villa', label: 'Property details' },
      { src: '/experience.png', alt: 'StayBnB experiences page with category filters', label: 'Experiences' },
      { src: '/onlineexp.png', alt: 'StayBnB online experiences page with category filters', label: 'Online experiences' },
      { src: '/pr2.png', alt: 'StayBnB property booking, rating and guest review section', label: 'Booking, rating & reviews' },
      { src: '/login.png', alt: 'StayBnB login page', label: 'Login' },
      { src: '/signup.png', alt: 'StayBnB signup page', label: 'Signup' },
    ],
    features: ['User authentication', 'Property listing and management', 'Search and category filtering', 'Property details', 'Image uploads using Cloudinary', 'Rating functionality', 'Backend REST APIs'],
    challenge: 'Connecting property discovery, authentication, image uploads and booking-related features into one clear experience across guest-facing screens and backend REST APIs.',
    outcome: 'A full-stack accommodation platform that brings together practical marketplace flows, searchable listings and property-focused experiences.',
  },
  {
    id: 'chess-game',
    name: 'Chess Game – Play Against Computer',
    category: 'React / interactive chess game',
    description: 'An interactive chess game developed using React.js and JavaScript where users can play chess against the computer. It provides an interactive chessboard and handles chess rules and legal moves.',
    technologies: ['React.js', 'JavaScript', 'chess.js', 'react-chessboard'],
    tone: 'sage',
    repo: 'https://github.com/Anshikha-maurya/chess-game',
    demo: 'https://chess-game-nsez.onrender.com/',
    screenshots: [
      { src: '/chess.png', alt: 'Chess Game interactive board showing a player versus computer match', label: 'Play chess with computer' },
    ],
    features: ['Player vs Computer gameplay', 'Interactive chessboard', 'Legal chess move validation', 'Computer opponent', 'Game status detection', 'Checkmate and draw handling'],
    challenge: 'Combining a responsive board interaction with legal move validation, computer gameplay and clear end-of-game feedback.',
    outcome: 'An interactive browser chess experience focused on readable gameplay, rules-aware moves and a complete player-versus-computer flow.',
  },
];

export const skillGroups: SkillGroup[] = [
  { label: 'Frontend', icon: MonitorSmartphone, skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap'] },
  { label: 'Backend', icon: Server, skills: ['Node.js', 'Express.js', 'REST APIs'] },
  { label: 'Database', icon: Database, skills: ['MongoDB', 'Mongoose'] },
  { label: 'Tools', icon: Wrench, skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Cloudinary'] },
  { label: 'Engineering', icon: ShieldCheck, skills: ['JWT Authentication', 'Role-Based Access Control', 'Joi Validation', 'API Integration', 'Error Handling'] },
  { label: 'Productivity', icon: Terminal, skills: ['Nodemailer', 'Winston Logging', 'Node-cron'] },
];

export const services: Service[] = [
  { title: 'MERN Stack Web Development', description: 'End-to-end web experiences that bring a clear product idea to life.', icon: Layers3 },
  { title: 'React.js Frontend Development', description: 'Responsive interfaces with thoughtful details, reusable patterns and smooth flows.', icon: Atom },
  { title: 'Node.js Backend Development', description: 'Practical server-side functionality designed to stay reliable as a product grows.', icon: Server },
  { title: 'REST API Development', description: 'Clean, well-structured APIs that make frontend and backend work together naturally.', icon: Braces },
  { title: 'MongoDB Database Integration', description: 'Organized data models and database operations for useful, maintainable products.', icon: Database },
  { title: 'Website Bug Fixing', description: 'A calm second pair of eyes for diagnosing and improving existing web experiences.', icon: Bug },
  { title: 'Responsive Website Development', description: 'Layouts that feel intentional and comfortable on phones, tablets and desktops.', icon: Globe2 },
];

export const journey = [
  { year: 'Jul 2025', title: 'Backend Developer Intern', detail: 'Longsys / Longswitch Software Solutions' },
  { year: 'Jan 2026', title: '6 months of hands-on experience', detail: 'REST APIs, authentication, database operations and integrations' },
  { year: 'Now', title: 'Junior Developer & Freelancer', detail: 'Building useful products and growing through every project' },
];

export const education = [
  { qualification: 'MCA', school: 'Bhagwan Mahavir College of Management' },
  { qualification: 'BCA', school: 'Udhna Citizen Commerce College' },
];

export const socialLinks = {
  github: 'https://github.com/Anshikha-maurya',
  linkedin: 'https://www.linkedin.com/in/anshikha-maurya-812805350/',
  email: 'mailto:anshikha19.dev@gmail.com',
};

export const contactEmail = 'anshikha19.dev@gmail.com';

export const techStack = [
  { name: 'React.js', icon: Atom, color: 'blue' },
  { name: 'Node.js', icon: Server, color: 'green' },
  { name: 'MongoDB', icon: Database, color: 'mint' },
  { name: 'REST APIs', icon: Braces, color: 'yellow' },
  { name: 'Cloudinary', icon: Cloud, color: 'orange' },
  { name: 'JWT Auth', icon: LockKeyhole, color: 'pink' },
  { name: 'Git', icon: GitBranch, color: 'purple' },
  { name: 'JavaScript', icon: FileCode2, color: 'gold' },
  { name: 'Postman', icon: Map, color: 'coral' },
  { name: 'Backend', icon: Code2, color: 'navy' },
  { name: 'Node-cron', icon: CalendarDays, color: 'teal' },
];
