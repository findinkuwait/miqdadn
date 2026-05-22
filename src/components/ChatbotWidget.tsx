import React from 'react';
import { motion } from 'framer-motion';

const WHATSAPP_URL =
  'https://wa.me/96541103254?text=Hi%20Miqdad%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.';

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 32 32"
    aria-hidden="true"
    focusable="false"
    className={className}
    fill="currentColor"
  >
    <path d="M16.03 4C9.42 4 4.05 9.32 4.05 15.88c0 2.1.56 4.15 1.62 5.96L4 28l6.34-1.64a12.05 12.05 0 0 0 5.69 1.43C22.64 27.79 28 22.45 28 15.9 28 9.32 22.64 4 16.03 4Zm0 21.77c-1.8 0-3.56-.48-5.1-1.39l-.37-.22-3.76.97 1-3.64-.24-.38a9.81 9.81 0 0 1-1.5-5.23c0-5.44 4.48-9.86 9.98-9.86 5.49 0 9.96 4.42 9.96 9.87 0 5.44-4.47 9.88-9.96 9.88Zm5.47-7.39c-.3-.15-1.78-.87-2.06-.97-.28-.1-.48-.15-.68.15-.2.29-.78.96-.96 1.16-.18.2-.35.22-.65.08-.3-.15-1.27-.46-2.42-1.48a9.04 9.04 0 0 1-1.67-2.06c-.17-.29-.02-.45.13-.6.13-.13.3-.34.45-.51.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.58-.5-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.29-1.05 1.02-1.05 2.49 0 1.46 1.08 2.88 1.23 3.08.15.19 2.12 3.2 5.13 4.49.72.3 1.28.49 1.72.63.72.23 1.38.2 1.9.12.58-.09 1.78-.72 2.03-1.42.25-.7.25-1.3.17-1.42-.08-.13-.28-.2-.58-.35Z" />
  </svg>
);

export const ChatbotWidget: React.FC = () => {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Miqdad on WhatsApp"
      title="Contact on WhatsApp"
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.94 }}
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-colors hover:bg-[#20bd5a]"
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-[#25D366]/35 animate-[whatsappPulse_2.6s_ease-out_infinite]" />
      <span className="absolute inset-0 -z-10 rounded-full border border-[#25D366]/45 animate-[whatsappPulse_2.6s_ease-out_infinite_0.7s]" />
      <WhatsAppIcon className="h-8 w-8 transition-transform duration-300 group-hover:scale-105" />
    </motion.a>
  );
};
