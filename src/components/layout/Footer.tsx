import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';

export const Footer: React.FC = () => {
  const { data: portfolioData, t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const { personalInfo } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bg-secondary)] pt-16 pb-8 border-t border-[var(--border)] relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-heading font-bold text-gradient inline-block">
              {personalInfo.name}
            </h2>
            <p className="text-[var(--text-secondary)] text-sm max-w-xs">
              Building premium, responsive, and performant web applications with modern technologies.
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            <h3 className="font-heading font-semibold text-lg text-[var(--text-primary)]">Quick Links</h3>
            <div className="flex flex-col gap-2 text-sm text-[var(--text-secondary)]">
              <a href="#about" className="hover:text-[var(--primary)] transition-colors w-fit">About</a>
              <a href="#projects" className="hover:text-[var(--primary)] transition-colors w-fit">Projects</a>
              <a href="#experience" className="hover:text-[var(--primary)] transition-colors w-fit">Experience</a>
              <a href="#contact" className="hover:text-[var(--primary)] transition-colors w-fit">Contact</a>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <h3 className="font-heading font-semibold text-lg text-[var(--text-primary)]">Connect</h3>
            <div className="flex gap-4">
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[var(--bg-primary)] border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all">
                <FiGithub />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[var(--bg-primary)] border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all">
                <FiLinkedin />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="w-10 h-10 rounded-full bg-[var(--bg-primary)] border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all">
                <FiMail />
              </a>
            </div>
          </div>
          
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[var(--border)] text-sm text-[var(--text-secondary)]">
          <p>&copy; {currentYear} {personalInfo.name}. All rights reserved.</p>
          
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <span>Made with <span className="text-red-500 animate-pulse inline-block">❤️</span> using React</span>
            <button 
              onClick={scrollToTop}
              className="p-2 rounded-full bg-[var(--bg-primary)] border border-[var(--border)] hover:text-[var(--primary)] transition-colors ml-4"
              title="Back to Top"
            >
              <FiArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
