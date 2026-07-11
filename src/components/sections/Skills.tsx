import React, { useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionDivider } from '../ui/SectionDivider';
import portfolioData from '../../data/portfolio.json';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

type SkillCategory = keyof typeof portfolioData.skills;

export const Skills: React.FC = () => {
  const { t, data: portfolioData } = useLanguage();
  const { skills } = portfolioData;
  const categories = Object.keys(skills) as SkillCategory[];
  const [activeTab, setActiveTab] = useState<SkillCategory>(categories[0]);

  return (
    <section id="skills" className="py-12 md:py-20 relative bg-[var(--bg-secondary)]">
      <SectionDivider type="wave" position="top" />
      <SectionDivider type="curve" position="bottom" />
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading title={t('sections.skills.title')} subtitle={t('sections.skills.subtitle')} />
        
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeTab === category 
                  ? 'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-lg shadow-[var(--primary)]/30' 
                  : 'bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--primary)] border border-[var(--border)]'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {skills[activeTab].map((skill, index) => (
                <div key={skill.name} className="glass p-5 rounded-xl border border-[var(--border)]">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-[var(--text-primary)]">{skill.name}</span>
                    <span className="text-[var(--text-secondary)] text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-[var(--bg-primary)] rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-full"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
