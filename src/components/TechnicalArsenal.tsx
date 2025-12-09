import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './ui/SectionHeader';
import { IconBadge } from './IconBadge';
import { TECH_CATEGORIES } from '../constants/techStack';

export const TechnicalArsenal: React.FC = () => {
    return (
        <section className="py-24 bg-surface/30 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <SectionHeader
                    title="Technical Arsenal"
                    subtitle="A comprehensive toolkit empowering intelligent, scalable, and user-centric solutions."
                />

                <div className="grid gap-12 mt-16 max-w-6xl mx-auto">
                    {TECH_CATEGORIES.map((category, categoryIndex) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            className="space-y-6"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                    <category.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-semibold text-white/90 font-heading">
                                    {category.title}
                                </h3>
                                <div className="h-px bg-white/10 flex-grow ml-4" />
                            </div>

                            <motion.div
                                className="flex flex-wrap gap-3"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={{
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.05,
                                            delayChildren: categoryIndex * 0.1 + 0.2
                                        }
                                    }
                                }}
                            >
                                {category.skills.map((skill) => (
                                    <IconBadge
                                        key={skill.name}
                                        name={skill.name}
                                        icon={skill.icon}
                                    />
                                ))}
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
