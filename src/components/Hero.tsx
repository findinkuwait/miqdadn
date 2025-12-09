import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/Button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TITLES = [
  "AI Engineer.",
  "Full-Stack Developer.",
  "AI Solutions Architect.",
  "Chatbot Engineer."
];

const RotatingText = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % TITLES.length);
    }, 2500); // Cycles every 2.5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[1.3em] relative overflow-hidden w-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={TITLES[index]}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute inset-0 bg-gradient-to-r from-sky-400 to-purple-400 text-transparent bg-clip-text leading-tight pb-2"
        >
          {TITLES[index]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -z-10 animate-pulse" />

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-accent text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Available for Consultation
          </div>
          <div className="text-5xl md:text-7xl font-bold font-heading mb-6 leading-tight">
            <span className="block text-white mb-2">
              I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Miqdad</span>,
            </span>
            <span className="block text-sky-400"> {/* Default color fallback/container styling */}
              <RotatingText />
            </span>
          </div>
          <p className="text-gray-400 text-lg mb-8 max-w-lg">
            Specializing in building exceptional digital experiences by merging Full-Stack Engineering with Advanced Artificial Intelligence.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/projects">
              <Button>
                View Work <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                variant="outline"
                className="group border-primary/50 text-white hover:border-accent hover:shadow-[0_0_20px_-5px_rgba(20,241,201,0.3)] transition-all duration-300"
              >
                Let's Build Something <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-accent" />
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative z-10 w-full aspect-square max-w-md mx-auto rounded-3xl overflow-hidden border border-white/10 bg-surface/50">
            <img
              src="/images/profile.jpg"
              alt="Muhammed Miqdad"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-xl" />
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-xl" />
        </motion.div>
      </div>
    </section>
  );
};