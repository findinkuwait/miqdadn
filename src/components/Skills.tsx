import React from 'react';
import { SKILLS } from '../constants';
import { SectionHeader } from './ui/SectionHeader';
import { motion } from 'framer-motion';

export const Skills: React.FC = () => {
  return (
    <section className="py-20 bg-surface/30">
      <div className="container mx-auto px-6">
        <SectionHeader title="Technical Arsenal" subtitle="The tools and technologies I use to bring ideas to life." />
        
        <div className="flex flex-wrap justify-center gap-4">
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(56, 189, 248, 0.2)' }}
              className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-gray-300 hover:text-white cursor-default transition-colors"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};