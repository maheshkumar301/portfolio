import React, { useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { SectionDivider } from '../ui/SectionDivider';
import { useLanguage } from '../../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Projects: React.FC = () => {
  const { t, data: portfolioData } = useLanguage();
  const { projects } = portfolioData;
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-12 md:py-20 relative bg-[var(--bg-secondary)]">
      <SectionDivider type="tilt" position="top" />
      <SectionDivider type="wave" position="bottom" />
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading title={t('sections.projects.title')} subtitle={t('sections.projects.subtitle')} />
        
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category 
                  ? 'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-md shadow-[var(--primary)]/20' 
                  : 'bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--primary)] border border-[var(--border)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <GlassCard className="h-full flex flex-col group overflow-hidden p-0 border-[var(--border)]">
                  {/* Image Placeholder */}
                  <div className="h-48 w-full relative overflow-hidden bg-[var(--primary)] p-6 flex items-center justify-center group-hover:brightness-110 transition-all">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
                    <h3 className="text-[var(--primary-foreground)] font-heading font-bold text-2xl z-10 text-center drop-shadow-md">
                      {project.title}
                    </h3>
                    
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-bold text-xl text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors">
                        {project.title}
                      </h4>
                    </div>
                    
                    <p className="text-[var(--text-secondary)] text-sm mb-6 flex-1">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tech.map((tech, i) => (
                        <span 
                          key={i} 
                          className="px-2 py-1 text-xs font-medium rounded-md bg-[var(--bg-secondary)] text-[var(--accent)] border border-[var(--border)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
