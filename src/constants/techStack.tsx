import React from 'react';
import {
    Code2,
    Server,
    Database,
    Layout,
    Brain,
    Bot,
    MessageSquare,
    Workflow,
    Globe,
    Cloud,
    Container,
    Terminal,
    BarChart3,
    Layers,
    Cpu,
    Zap,
    Boxes,
    Palette,
    Figma,
    Smartphone,
    CheckCircle,
    Heart
} from 'lucide-react';

// Custom SVG components for specific tech that Lucide might not verify perfectly
const PythonIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox= "0 0 24 24" fill = "currentColor" { ...props }>
        <path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-2.16l.03-.64.1-.58.18-.5.25-.43.3-.35.33-.28.35-.2.36-.14.34-.08.3-.04.25-.01.16.01h6.05l.39.05zM8.33 19.19l-.32.05-.16.01h-1.6v2.16l-.03.63-.1.58-.18.5-.25.43-.3.35-.33.28-.35.2-.36.14-.34.08-.3.04-.25.01-.16-.01H3.77l-.39-.05-.9-.2-.73-.26-.59-.3-.45-.32-.34-.34-.25-.34-.16-.33-.1-.3-.04-.26-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02h4.47l.7-.05.59-.14.5-.22.41-.27.33-.32.27-.35.2-.36.15-.37.1-.35.07-.32.04-.27.02-.21V6.07h2.09l.21.03.28.07.32.12.35.18.36.26.36.36.35.46.32.59.28.73.21.88.14 1.05.05 1.23-.06 1.22-.16 1.04-.24.87-.32.71-.36.57-.4.44-.42.33-.42.24-.4.16-.36.1-.32.05-.24.01h-.16l-.06-.01H8.33z" />
            </svg>
);

export const TECH_CATEGORIES = [
    {
        title: "Full Stack Development",
        icon: Layout,
        skills: [
            { name: "React", icon: Code2 },
            { name: "Next.js", icon: Globe },
            { name: "Node.js", icon: Server },
            { name: "Express", icon: Server },
            { name: "MongoDB", icon: Database },
            { name: "Redux", icon: Boxes },
            { name: "Tailwind CSS", icon: Palette },
            { name: "TypeScript", icon: Code2 },
            { name: "JavaScript", icon: Code2 },
            { name: "HTML/CSS", icon: Layout },
        ]
    },
    {
        title: "AI / ML Engineering",
        icon: Brain,
        skills: [
            { name: "Python", icon: PythonIcon },
            { name: "TensorFlow", icon: Cpu },
            { name: "PyTorch", icon: Cpu },
            { name: "OpenAI API", icon: Bot },
            { name: "Gemini API", icon: Bot },
            { name: "LangChain", icon: Workflow },
            { name: "FastAPI", icon: Zap },
            { name: "Flask", icon: Server },
            { name: "Fine-tuning", icon: Layers },
            { name: "RAG", icon: Database },
            { name: "ML Models", icon: Brain },
        ]
    },
    {
        title: "Agentic AI & Autonomous Agents",
        icon: Bot,
        skills: [
            { name: "AI Agent Design", icon: Bot },
            { name: "Multi-step Reasoning", icon: Brain },
            { name: "Orchestration", icon: Workflow },
            { name: "LangChain Agents", icon: Workflow },
            { name: "CrewAI", icon: Bot },
            { name: "AutoGen", icon: Bot },
            { name: "MCP", icon: Server },
            { name: "AgentOps", icon: Terminal },
        ]
    },
    {
        title: "Conversational AI",
        icon: MessageSquare,
        skills: [
            { name: "Libromi", icon: MessageSquare },
            { name: "WhatsApp Cloud API", icon: Smartphone },
            { name: "n8n", icon: Workflow },
            { name: "Chatbot Design", icon: Bot },
            { name: "Prompt Engineering", icon: Terminal },
        ]
    },
    {
        title: "Automation & APIs",
        icon: Zap,
        skills: [
            { name: "REST APIs", icon: Globe },
            { name: "GPT APIs", icon: Bot },
            { name: "Webhooks", icon: Workflow },
            { name: "RPA", icon: Bot },
            { name: "CRM Integrations", icon: Database },
            { name: "n8n", icon: Workflow },
            { name: "Make.com", icon: Workflow },
            { name: "A2A", icon: Zap },
            { name: "MCP", icon: Server },
        ]
    },
    {
        title: "Design Implementation",
        icon: Palette,
        skills: [
            { name: "Figma", icon: Figma },
            { name: "Adobe XD", icon: Palette },
            { name: "Responsive UI", icon: Layout },
            { name: "Usability Testing", icon: CheckCircle },
            { name: "UX Optimization", icon: Heart },
        ]
    },
    {
        title: "DevOps & Cloud",
        icon: Cloud,
        skills: [
            { name: "Docker", icon: Container },
            { name: "Kubernetes", icon: Boxes },
            { name: "Jenkins", icon: Workflow },
            { name: "Terraform", icon: Cloud },
            { name: "Ansible", icon: Terminal },
            { name: "GCP", icon: Cloud },
            { name: "AWS", icon: Cloud },
            { name: "Azure", icon: Cloud },
            { name: "CI/CD", icon: Workflow },
        ]
    },
    {
        title: "Databases",
        icon: Database,
        skills: [
            { name: "MongoDB", icon: Database },
            { name: "MySQL", icon: Database },
            { name: "Firebase", icon: Database },
            { name: "VectorDB", icon: Database },
        ]
    },
    {
        title: "Data Visualization & Analysis",
        icon: BarChart3,
        skills: [
            { name: "Power BI", icon: BarChart3 },
            { name: "Tableau", icon: BarChart3 },
            { name: "Pandas", icon: BarChart3 },
            { name: "Matplotlib", icon: BarChart3 },
        ]
    }
];
