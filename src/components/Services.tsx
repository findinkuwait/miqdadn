import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import { SectionHeader } from './ui/SectionHeader';
import { Bot, Brain, Layers, Palette, Monitor, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

const iconMap: Record<string, React.ReactNode> = {
  'bot': <Bot className="w-6 h-6" />,
  'brain': <Brain className="w-6 h-6" />,
  'layers': <Layers className="w-6 h-6" />,
  'palette': <Palette className="w-6 h-6" />,
  'monitor': <Monitor className="w-6 h-6" />,
  'trending-up': <TrendingUp className="w-6 h-6" />,
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', damping: 20, stiffness: 100 }
  },
};

export const Services: React.FC = () => {
  return (
    <section className="py-24 bg-surface/30 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader 
          title="Technical Capabilities" 
          subtitle="End-to-end digital solutions powered by advanced AI and modern engineering." 
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative h-full"
            >
              {/* Glow Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-2xl opacity-0 group-hover:opacity-25 transition duration-500 blur-lg" />
              
              <div className="relative h-full bg-[#111827]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_-10px_rgba(56,189,248,0.3)] flex flex-col">
                
                {/* Icon Container */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:rotate-6 group-hover:text-accent transition-transform duration-300 shadow-inner">
                  {iconMap[service.icon]}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-primary transition-all duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed text-sm flex-grow mb-6">
                  {service.description}
                </p>

                {/* Get Quote Button */}
                <Link 
                  to="/contact"
                  className="py-2.5 px-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/50 flex items-center justify-between group/btn transition-all duration-300"
                >
                  <span className="text-sm font-medium text-gray-300 group-hover/btn:text-white transition-colors">Get Quote</span>
                  <ArrowRight className="w-4 h-4 text-primary group-hover/btn:translate-x-1 transition-transform duration-300" />
                </Link>

                {/* Hover Indicator */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 text-accent">
                  <Sparkles size={18} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};