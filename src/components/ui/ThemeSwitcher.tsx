import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { themes } from '../../utils/themes';
import { ThemeName } from '../../types/theme';
import { FiSettings, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export const ThemeSwitcher: React.FC = () => {
  const { theme, mode, setTheme, toggleMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  // Close on click outside (simplified for now)
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const themeList = Object.values(themes);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 rounded-full bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors border border-[var(--border)] shadow-sm hover:shadow-[var(--primary)]/20"
        aria-label="Theme Settings"
      >
        <FiSettings className="text-xl hover:rotate-90 transition-transform duration-300" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed sm:absolute top-20 sm:top-12 left-4 right-4 sm:left-auto sm:right-0 z-[60] w-auto sm:w-72 glass p-5 rounded-2xl shadow-2xl border border-[var(--card-border)] origin-top sm:origin-top-right"
          >
            <div className="flex justify-between items-center mb-4 border-b border-[var(--border)] pb-3">
              <h3 className="font-heading font-semibold text-lg text-[var(--text-primary)]">Theme Settings</h3>
              <button onClick={() => setIsOpen(false)} className="text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors">
                <FiX className="text-xl" />
              </button>
            </div>

            <div className="mb-5 flex justify-between items-center">
              <span className="text-[var(--text-secondary)] text-sm font-medium">Mode</span>
              <button
                onClick={toggleMode}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--primary)] transition-colors"
              >
                {mode === 'light' ? <><FiSun className="text-yellow-500" /> Light</> : <><FiMoon className="text-blue-400" /> Dark</>}
              </button>
            </div>

            <span className="text-[var(--text-secondary)] text-sm font-medium block mb-3">Colors</span>
            <div className="grid grid-cols-4 sm:grid-cols-4 gap-2 sm:gap-3">
              {themeList.map((t) => (
                <button
                  key={t.name}
                  onClick={() => setTheme(t.name as ThemeName)}
                  title={t.displayName}
                  className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center transition-transform hover:scale-110 ${
                    theme === t.name ? 'ring-2 ring-offset-2 ring-[var(--text-primary)] ring-offset-[var(--bg-primary)]' : ''
                  }`}
                  style={{ background: `linear-gradient(135deg, ${t[mode].primary}, ${t[mode].accent})` }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
