import { Project, Service, NavItem } from './types';
import { Github, Linkedin, Mail, Instagram, Phone } from 'lucide-react';

export const SOCIAL_LINKS = [
  { label: 'GitHub', icon: Github, href: 'https://github.com/MuhammedMiqdad' },
  { label: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/in/miqdadn/' },
  { label: 'Email', icon: Mail, href: 'mailto:Miqdadn254@gmail.com' },
  { label: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
  { label: 'WhatsApp', icon: Phone, href: 'https://wa.me/96541103254' },
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Mhasla Wheels',
    category: 'Web Development',
    image: '/projects/pro1.png',
    link: 'https://mhaslawheels.co.in/',
    description: 'A comprehensive automotive service platform offering wheel alignment, balancing, and tire services booking.',
    techStack: ['React', 'Node.js', 'MongoDB'],
  },
  {
    id: '2',
    title: 'Beyond Basic',
    category: 'E-commerce',
    image: '/projects/pro2.png',
    link: 'https://www.beyondbasickw.com/',
    description: 'Modern fashion e-commerce store in Kuwait providing high-quality apparel with seamless checkout.',
    techStack: ['Next.js', 'Shopify', 'Tailwind'],
  },
  {
    id: '3',
    title: 'Dana Albahar',
    category: 'Corporate',
    image: '/projects/pro3.png',
    link: 'https://danaalbaharkw.com/',
    description: 'Corporate website for a leading trading and contracting company showcasing portfolio and services.',
    techStack: ['WordPress', 'PHP', 'MySQL'],
  },
  {
    id: '4',
    title: 'AES Inspection',
    category: 'Industrial',
    image: '/projects/pro4.png',
    link: 'https://aes-inspection.netlify.app/',
    description: 'Digital platform for inspection services, enabling efficient report generation and client tracking.',
    techStack: ['React', 'Firebase', 'Material UI'],
  },
  {
    id: '5',
    title: 'MGTCC',
    category: 'Construction',
    image: '/projects/pro5.png',
    link: 'https://mgtcc.netlify.app/',
    description: 'Portfolio site for a General Trading and Contracting Company highlighting major construction projects.',
    techStack: ['Vue.js', 'Nuxt', 'GSAP'],
  },
  {
    id: 'ai-1',
    title: 'WhatsApp AI Chatbot Automation System',
    category: 'AI',
    image: '/projects/pro8.png',
    link: '#',
    description: 'A production-ready WhatsApp AI chatbot system built using advanced LLMs and the WhatsApp Cloud API. It automates customer support, lead qualification, conversational workflows, and real-time messaging using AI, LangChain, webhooks, and integrations. Includes conversation memory, fallback logic, and workflow automation.',
    techStack: ['WhatsApp Cloud API', 'LangChain', 'LLMs', 'Webhooks'],
  },
  {
    id: '6',
    title: 'Brand My Profile',
    category: 'SaaS',
    image: '/projects/pro6.png',
    link: 'https://www.brandmyprofile.com/',
    description: 'Personal branding tool allowing professionals to create stunning digital business cards and portfolios.',
    techStack: ['Next.js', 'TypeScript', 'Stripe'],
  },
  {
    id: '7',
    title: 'Find In Kuwait',
    category: 'Directory',
    image: '/projects/pro7.png',
    link: 'https://findinkuwait.vercel.app/',
    description: 'A local search directory for businesses and services within Kuwait with advanced filtering.',
    techStack: ['React', 'Supabase', 'Tailwind'],
  },
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'AI Chatbot Development',
    description: 'Building advanced LLM-powered chatbots for WhatsApp, web, and CRMs with multilingual support, automation flows, and business integrations.',
    icon: 'bot',
  },
  {
    id: '2',
    title: 'Custom AI Solutions & Automation',
    description: 'Developing RAG pipelines, fine-tuned models, autonomous agents, vector search systems, and end-to-end AI workflows for real business use cases.',
    icon: 'brain',
  },
  {
    id: '3',
    title: 'Full-Stack Web & App Development',
    description: 'Building scalable applications using Next.js, Node.js, APIs, databases, authentication, and cloud deployment.',
    icon: 'layers',
  },
  {
    id: '4',
    title: 'UI/UX Design & Product Prototyping',
    description: 'Designing intuitive, modern, and responsive user interfaces with Figma, Tailwind CSS, and Framer Motion.',
    icon: 'palette',
  },
  {
    id: '5',
    title: 'Custom Software Development',
    description: 'Developing enterprise-grade software tools including dashboards, CRM systems, inventory solutions, and internal workflow platforms.',
    icon: 'monitor',
  },
  {
    id: '6',
    title: 'Digital Marketing & Brand Systems',
    description: 'Helping brands grow with SEO optimization, automated funnels, analytics-driven campaigns, and consistent brand identity systems.',
    icon: 'trending-up',
  },
];

export const SKILLS = [
  'Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js',
  'Python', 'Gemini API', 'Framer Motion', 'PostgreSQL', 'MongoDB',
  'Docker', 'AWS'
];

export const CHAT_SYSTEM_INSTRUCTION = `
You are the AI Assistant for Muhammed Miqdad's portfolio website. 
Your name is "Ask Miqdad AI".
You are helpful, professional, and knowledgeable about Miqdad's work.

Here is the context about Muhammed Miqdad:
- Role: Senior Full-Stack AI Engineer.
- Tech Stack: Next.js 14, React, TypeScript, Tailwind CSS, Framer Motion, Google Gemini API, Node.js.
- Services Provided: AI Chatbot Development, Custom AI Solutions & Automation, Full-Stack Web & App Development, UI/UX Design & Product Prototyping, Custom Software Development, Digital Marketing & Brand Systems.
- Key Projects: Mhasla Wheels, Beyond Basic, Dana Albahar, AES Inspection, MGTCC, Brand My Profile.

If a user asks for contact info, direct them to the Contact page or mention email: Miqdadn254@gmail.com.
Keep answers concise (under 100 words) and friendly.
`;