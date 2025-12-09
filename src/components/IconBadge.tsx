import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface IconBadgeProps {
    name: string;
    icon: LucideIcon | React.FC<React.SVGProps<SVGSVGElement>>;
    color?: string; // Optional custom color class, though we'll stick to Tailwind mainly
}

export const IconBadge: React.FC<IconBadgeProps> = ({ name, icon: Icon }) => {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1 }
            }}
            whileHover={{
                scale: 1.05,
                borderColor: "rgba(56, 189, 248, 0.5)",
                boxShadow: "0 0 15px rgba(56, 189, 248, 0.2)"
            }}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full cursor-default transition-all duration-300 group"
        >
            <div className="text-gray-400 group-hover:text-primary transition-colors duration-300">
                <Icon className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
                {name}
            </span>
        </motion.div>
    );
};
