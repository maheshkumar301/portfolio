import React, { useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { useLanguage } from '../../context/LanguageContext';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
// import emailjs from '@emailjs/browser';

export const Contact: React.FC = () => {
  const { t, data: portfolioData } = useLanguage();
  const { personalInfo } = portfolioData;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const subject = formData.get('subject') as string;
    const message = formData.get('message') as string;
    
    const mailtoEmail = "maheshspt25@gmail.com";
    const mailtoSubject = encodeURIComponent(`${subject} - from ${name}`);
    const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    
    // Open default email client
    window.location.href = `mailto:${mailtoEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
    
    // Show success state on the form
    setSubmitStatus('success');
    (e.target as HTMLFormElement).reset();
    
    setTimeout(() => setSubmitStatus('idle'), 3000);
  };

  return (
    <section id="contact" className="py-12 md:py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title={t('sections.contact.title')} subtitle={t('sections.contact.subtitle')} />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          <div className="flex flex-col gap-8">
            <h3 className="text-2xl font-heading font-bold text-[var(--text-primary)] mb-2">
              Get In Touch
            </h3>
            <p className="text-[var(--text-secondary)] mb-4">
              I'm currently available for freelance work or full-time positions. 
              If you have a project that you want to get started, think you need my help with something or just fancy saying hey, then get in touch.
            </p>

            <div className="flex flex-col gap-4">
              <GlassCard className="flex items-center gap-4 !p-4">
                <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center shrink-0">
                  <FiMail className="text-xl" />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-secondary)] font-medium">Email</p>
                  <a href={`mailto:${personalInfo.email}`} className="font-semibold text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors">
                    {personalInfo.email}
                  </a>
                </div>
              </GlassCard>
              
              <GlassCard className="flex items-center gap-4 !p-4">
                <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center shrink-0">
                  <FiPhone className="text-xl" />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-secondary)] font-medium">Phone</p>
                  <a href={`tel:${personalInfo.phone}`} className="font-semibold text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors">
                    {personalInfo.phone}
                  </a>
                </div>
              </GlassCard>

              <GlassCard className="flex items-center gap-4 !p-4">
                <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center shrink-0">
                  <FiMapPin className="text-xl" />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-secondary)] font-medium">Location</p>
                  <p className="font-semibold text-[var(--text-primary)]">{personalInfo.location}</p>
                </div>
              </GlassCard>
            </div>
          </div>

          <GlassCard className="!p-8">
            <h3 className="text-2xl font-heading font-bold text-[var(--text-primary)] mb-6">
              {t('sections.contact.messageTitle')}
            </h3>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-[var(--text-secondary)]">{t('contact.nameLabel')}</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    placeholder={t('contact.name')}
                    required 
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-[var(--text-secondary)]">{t('contact.emailLabel')}</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    placeholder={t('contact.email')}
                    required 
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-colors"
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-sm font-medium text-[var(--text-secondary)]">{t('contact.subjectLabel')}</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  placeholder={t('contact.subject')}
                  required 
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-colors"
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-[var(--text-secondary)]">{t('contact.messageLabel')}</label>
                <textarea 
                  id="message" 
                  name="message" 
                  placeholder={t('contact.message')} 
                  rows={4} 
                  required 
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-colors resize-none"
                ></textarea>
              </div>
              
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold rounded-lg px-6 py-4 flex items-center justify-center gap-2 shadow-lg shadow-[var(--primary)]/20 hover:shadow-[var(--primary)]/40 hover:brightness-110 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <FiSend className={isSubmitting ? 'animate-ping' : ''} />
                {isSubmitting ? t('contact.sending') : t('contact.send')}
              </button>
              
              {submitStatus !== 'idle' && (
                <p className={`text-sm text-center ${submitStatus === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                  {submitStatus === 'success' ? t('contact.success') : t('contact.error')}
                </p>
              )}
            </form>
          </GlassCard>
          
        </div>
      </div>
    </section>
  );
};
