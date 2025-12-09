export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  link: string;
  description: string;
  techStack: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}