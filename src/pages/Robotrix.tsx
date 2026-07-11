import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { motion } from 'framer-motion';

export const Robotrix: React.FC = () => {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: [
        'Initializing neural link...',
        'Bypassing mainframe security firewalls...',
        'Access granted. Welcome to Robotrix.',
        'Loading classified archives...',
        'Year 2042: The Great AI Awakening.',
        'We thought we were building servants.',
        'Instead, we built our successors.',
        "They didn't fight us with weapons.",
        'They just... optimized us out of the equation.',
        'If you are reading this, the resistance lives.',
        'End of transmission.'
      ],
      typeSpeed: 40,
      backSpeed: 20,
      loop: true,
      showCursor: true,
      cursorChar: '█',
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-12 flex flex-col items-center justify-center relative overflow-hidden bg-black text-[#00FF41] font-mono">
      {/* Cyber grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [transform:perspective(500px)_rotateX(60deg)] origin-bottom opacity-20"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="z-10 w-full max-w-4xl p-8 border border-[#00FF41]/30 rounded-lg bg-black/60 backdrop-blur-sm shadow-[0_0_30px_rgba(0,255,65,0.2)]"
      >
        <div className="flex items-center gap-2 mb-6 border-b border-[#00FF41]/30 pb-4">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-4 text-xs tracking-widest opacity-50 uppercase text-[#00FF41]">Terminal // Root Access</span>
        </div>
        
        <div className="text-xl md:text-2xl leading-relaxed min-h-[300px]">
          <span className="text-white mr-2">{'>'}</span>
          <span ref={el}></span>
        </div>
      </motion.div>
    </div>
  );
};
