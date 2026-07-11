import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={{ y: -5, scale: 1.01 }}
      className={`glass rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-[var(--primary)]/10 border-[var(--border)] hover:border-[var(--primary)]/30 ${className}`}
    >
      {children}
    </motion.div>
  );
};
