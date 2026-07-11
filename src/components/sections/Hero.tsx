import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiDownload, FiMail } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';

export const Hero: React.FC = () => {
  const { t, data: portfolioData } = useLanguage();
  const { personalInfo } = portfolioData;
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: personalInfo.role,
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
    });

    return () => {
      typed.destroy();
    };
  }, [t, personalInfo.role]);

  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, 150]);
  const opacityText = useTransform(scrollY, [0, 400], [1, 0]);
  const yShape1 = useTransform(scrollY, [0, 1000], [0, -300]);
  const yShape2 = useTransform(scrollY, [0, 1000], [0, -150]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Parallax Background Shapes */}
      <motion.div 
        className="absolute top-[10%] left-[5%] md:left-[15%] w-64 h-64 bg-[var(--primary)] rounded-full filter blur-[100px] opacity-30 pointer-events-none"
        style={{ y: yShape1 }}
      />
      <motion.div 
        className="absolute bottom-[10%] right-[5%] md:right-[15%] w-80 h-80 bg-[var(--accent)] rounded-full filter blur-[120px] opacity-20 pointer-events-none"
        style={{ y: yShape2 }}
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ y: yText, opacity: opacityText }}
          className="flex flex-col items-center"
        >
          <span className="px-4 py-2 rounded-full glass text-sm font-medium text-[var(--text-secondary)] mb-6 border border-[var(--primary)]/30">
            {t('hero.welcome')}
          </span>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-[var(--text-primary)] mb-4">
            {t('hero.hi')} <span className="text-gradient">{personalInfo.name}</span>
          </h1>

          <h2 className="text-xl md:text-3xl font-medium text-[var(--text-secondary)] mb-8 h-10">
            {t('hero.passionate')} <span ref={el} className="text-[var(--text-primary)]"></span>
          </h2>

          <p className="max-w-2xl text-[var(--text-secondary)] text-lg mb-10 leading-relaxed mx-auto">
            {personalInfo.about}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="/resume.pdf"
              download
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-transparent border-2 border-[var(--primary)] text-[var(--primary)] font-semibold hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] transition-all group"
            >
              <FiDownload className="group-hover:-translate-y-1 transition-transform" />
              {t('hero.downloadResume')}
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold shadow-lg shadow-[var(--primary)]/30 hover:shadow-[var(--primary)]/50 hover:scale-105 hover:brightness-110 transition-all"
            >
              <FiMail />
              {t('hero.contactMe')}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[var(--text-secondary)] text-sm tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[var(--primary)] to-transparent"></div>
      </motion.div>
    </section>
  );
};
