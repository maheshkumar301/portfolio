import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { SectionDivider } from '../ui/SectionDivider';
import { useLanguage } from '../../context/LanguageContext';
import { FiCheckCircle } from 'react-icons/fi';

export const Certifications: React.FC = () => {
  const { t, data: portfolioData } = useLanguage();
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="py-12 md:py-20 relative bg-[var(--bg-secondary)]">
      <SectionDivider type="curve" position="top" />
      <SectionDivider type="tilt" position="bottom" />
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading title={t('sections.certifications.title')} subtitle={t('sections.certifications.subtitle')} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <GlassCard 
              key={cert.id} 
              delay={index * 0.1}
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center shrink-0 group-hover:bg-[var(--primary)] group-hover:text-white transition-colors duration-300">
                <FiCheckCircle className="text-xl text-[var(--primary)] group-hover:text-white" />
              </div>
              
              <div>
                <h3 className="font-heading font-semibold text-[var(--text-primary)] mb-1 group-hover:text-[var(--primary)] transition-colors">
                  {cert.name}
                </h3>
                <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                  <span>{cert.issuer}</span>
                  <span className="w-1 h-1 rounded-full bg-[var(--text-secondary)]"></span>
                  <span>{cert.date}</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
