import React from 'react';
import { SOCIAL_LINKS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface py-12 border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold font-heading mb-6">Miqdad</h2>
        <div className="flex justify-center gap-6 mb-8">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition-all duration-300"
              aria-label={link.label}
            >
              <link.icon size={20} />
            </a>
          ))}
        </div>
        <p className="text-gray-500 text-sm">
          Copyright {new Date().getFullYear()} Muhammed Miqdad. All rights reserved. Built with React and Gemini AI.
        </p>
      </div>
    </footer>
  );
};
