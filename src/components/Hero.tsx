import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Bot, BriefcaseBusiness, CheckCircle2, Code2, Cpu, MessagesSquare, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const TITLES = [
  "AI Engineer.",
  "Full-Stack Developer.",
  "AI Solutions Architect.",
  "Chatbot Engineer."
];

const STATS = [
  { value: "8+", label: "Live projects" },
  { value: "6", label: "Core services" },
  { value: "24h", label: "Fast reply" },
];

const FOCUS_AREAS = [
  { icon: Bot, label: "LLM chatbots" },
  { icon: Code2, label: "Full-stack apps" },
  { icon: Cpu, label: "AI automation" },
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
    <section className="relative min-h-screen flex items-center pt-24 pb-14 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(56,189,248,0.14),transparent_35%),radial-gradient(ellipse_at_bottom_right,rgba(139,92,246,0.12),transparent_38%)]" />

      <div className="container mx-auto px-6 grid lg:grid-cols-[1.04fr_0.96fr] gap-12 xl:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-accent text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Available for AI, web, and automation builds
          </div>
          <div className="text-4xl sm:text-5xl md:text-7xl font-bold font-heading mb-6 leading-tight">
            <span className="block text-white mb-2">
              I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Miqdad</span>,
            </span>
            <span className="block text-sky-400"> {/* Default color fallback/container styling */}
              <RotatingText />
            </span>
          </div>
          <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl leading-relaxed">
            I build production-ready websites, AI chatbots, and automation systems for businesses that need clean interfaces, reliable workflows, and measurable outcomes.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 max-w-2xl">
            {FOCUS_AREAS.map((area) => (
              <div key={area.label} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3">
                <area.icon className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium text-gray-200">{area.label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-6 py-3 font-medium text-white shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
            >
              View Work <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-lg border border-primary/50 px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-primary/10 hover:shadow-[0_0_20px_-5px_rgba(20,241,201,0.3)]"
            >
              Let's Build Something <ArrowRight className="w-4 h-4 text-accent transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-xl border-t border-white/10 pt-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl md:text-3xl font-bold text-white font-heading">{stat.value}</div>
                <div className="text-xs md:text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative z-10 w-full aspect-square max-w-md lg:max-w-lg mx-auto rounded-lg overflow-hidden border border-white/10 bg-surface/70 shadow-2xl shadow-black/40">
            <img
              src="/images/avatar-3d.png"
              alt="Muhammed Miqdad"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent pointer-events-none" />
            <div className="absolute left-4 right-4 bottom-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-white/10 bg-background/70 backdrop-blur-md p-3">
                <div className="flex items-center gap-2 text-accent text-sm font-semibold">
                  <CheckCircle2 className="h-4 w-4" />
                  Production focus
                </div>
                <p className="mt-1 text-xs text-gray-400">Clean handoff, responsive UI, scalable code.</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-background/70 backdrop-blur-md p-3">
                <div className="flex items-center gap-2 text-primary text-sm font-semibold">
                  <MessagesSquare className="h-4 w-4" />
                  AI workflows
                </div>
                <p className="mt-1 text-xs text-gray-400">Chatbots, RAG, APIs, and automations.</p>
              </div>
            </div>
          </div>

          <div className="absolute -left-3 top-8 z-20 hidden sm:flex items-center gap-3 rounded-lg border border-white/10 bg-background/80 px-4 py-3 backdrop-blur-xl shadow-xl">
            <Sparkles className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium text-white">AI-first delivery</span>
          </div>
          <div className="absolute -right-3 bottom-16 z-20 hidden sm:flex items-center gap-3 rounded-lg border border-white/10 bg-background/80 px-4 py-3 backdrop-blur-xl shadow-xl">
            <BriefcaseBusiness className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-white">Business-ready builds</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
