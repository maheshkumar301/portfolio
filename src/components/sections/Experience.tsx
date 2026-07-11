import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar } from 'react-icons/fi';

export const Experience: React.FC = () => {
  const { t, data: portfolioData } = useLanguage();
  const { experiences } = portfolioData;

  return (
    <section id="experience" className="py-12 md:py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title={t('sections.experience.title')} subtitle={t('sections.experience.subtitle')} />
        
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[var(--primary)] via-[var(--accent)] to-transparent md:-translate-x-1/2 rounded-full opacity-30"></div>

          <div className="flex flex-col gap-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={exp.id} className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Dot */}
                  <div className="absolute left-[-8px] md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-[var(--bg-primary)] border-4 border-[var(--primary)] z-10">
                    <div className="absolute inset-0 rounded-full bg-[var(--primary)] animate-ping opacity-50"></div>
                  </div>

                  {/* Content space (empty half) */}
                  <div className="hidden md:block w-1/2"></div>

                  {/* Card */}
                  <div className={`w-full md:w-1/2 ${isEven ? 'md:pr-12' : 'md:pl-12'} pl-8 md:pl-0`}>
                    <GlassCard delay={0.2} className="relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--primary)] rounded-full mix-blend-multiply filter blur-3xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
                      
                      <div className="flex items-center gap-2 text-[var(--primary)] mb-2 text-sm font-semibold">
                        <FiCalendar />
                        <span>{exp.period}</span>
                      </div>
                      
                      <h3 className="text-xl font-heading font-bold text-[var(--text-primary)] mb-1">
                        {exp.role}
                      </h3>
                      
                      <div className="flex items-center gap-2 text-[var(--text-secondary)] mb-4 font-medium">
                        <FiBriefcase />
                        <span>{exp.company}</span>
                      </div>

                      <div className="mt-4">
                        <p className="text-sm text-[var(--text-secondary)] mb-2 font-semibold uppercase tracking-wider">Projects</p>
                        <div className="flex flex-wrap gap-2">
                          {exp.projects.map((project, i) => (
                            <span 
                              key={i} 
                              className="px-3 py-1 text-xs font-medium rounded-full bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border)]"
                            >
                              {project}
                            </span>
                          ))}
                        </div>
                      </div>
                    </GlassCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
