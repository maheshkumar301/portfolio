import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';
import { FiCode, FiLayout, FiSmartphone, FiDatabase } from 'react-icons/fi';

const domainIcons: Record<string, React.ReactNode> = {
  'Healthcare': <FiDatabase className="text-3xl text-[var(--primary)]" />,
  'POS': <FiLayout className="text-3xl text-[var(--primary)]" />,
  'Logistics': <FiCode className="text-3xl text-[var(--primary)]" />,
  'Betting': <FiSmartphone className="text-3xl text-[var(--primary)]" />
};

export const About: React.FC = () => {
  const { t, data: portfolioData } = useLanguage();
  const { personalInfo } = portfolioData;

  const domains = ['Healthcare', 'POS', 'Logistics', 'Betting'];

  return (
    <section id="about" className="py-12 md:py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title={t('sections.about.title')} subtitle={t('sections.about.subtitle')} />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-2xl font-heading font-bold text-[var(--text-primary)]">
              Transforming Ideas into <span className="text-gradient">Digital Reality</span>
            </h3>
            
            <p className="text-[var(--text-secondary)] leading-relaxed text-lg">
              {personalInfo.about}
            </p>
            
            <div className="flex gap-8 mt-4">
              <div className="flex flex-col">
                <span className="text-4xl font-heading font-bold text-[var(--primary)]">{personalInfo.experience}</span>
                <span className="text-[var(--text-secondary)] text-sm uppercase tracking-wider mt-1">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-heading font-bold text-[var(--primary)]">10+</span>
                <span className="text-[var(--text-secondary)] text-sm uppercase tracking-wider mt-1">Projects Completed</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {domains.map((domain, index) => (
              <GlassCard key={domain} delay={index * 0.1} className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[var(--bg-secondary)] flex items-center justify-center border border-[var(--border)]">
                  {domainIcons[domain] || <FiCode className="text-3xl text-[var(--primary)]" />}
                </div>
                <h4 className="font-heading font-semibold text-[var(--text-primary)] text-lg">{domain}</h4>
              </GlassCard>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
};
