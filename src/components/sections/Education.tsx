import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { useLanguage } from '../../context/LanguageContext';
import { FiBookOpen, FiAward } from 'react-icons/fi';

export const Education: React.FC = () => {
  const { t, data: portfolioData } = useLanguage();
  const { education } = portfolioData;

  return (
    <section id="education" className="py-12 md:py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title={t('sections.education.title')} subtitle={t('sections.education.subtitle')} />

        <div className="max-w-3xl mx-auto">
          {education.map((edu, index) => (
            <GlassCard key={edu.id} delay={index * 0.2} className="relative overflow-hidden group mb-2">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[var(--primary)] rounded-full mix-blend-multiply filter blur-3xl opacity-10 group-hover:opacity-20 transition-opacity"></div>

              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-white shrink-0 shadow-lg">
                  <FiBookOpen className="text-2xl" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2 gap-2">
                    <h3 className="text-2xl font-heading font-bold text-[var(--text-primary)]">
                      {edu.degree}
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-sm font-semibold whitespace-nowrap">
                      {edu.period}
                    </span>
                  </div>

                  <h4 className="text-lg font-medium text-[var(--text-secondary)] mb-2 flex items-center gap-2">
                    <FiAward className="text-[var(--accent)]" />
                    {edu.field}
                  </h4>

                  <p className="text-[var(--text-secondary)] text-sm font-medium uppercase tracking-wider">
                    {edu.institution}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
