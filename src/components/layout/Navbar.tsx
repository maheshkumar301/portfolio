import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { ThemeSwitcher } from '../ui/ThemeSwitcher';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { useLanguage } from '../../context/LanguageContext';
import { useLocation, useNavigate, Link } from 'react-router-dom';

interface NavLink {
  name: string;
  href: string;
  isRoute?: boolean;
}

const navLinks: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
  // { name: 'Robotrix', href: '/robotrix', isRoute: true },
];

export const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Active section highlighting
      const sections = navLinks.map(link => link.href.substring(1));
      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= (element.offsetTop - 150)) {
          current = section;
        }
      }
      if (current) setActiveSection(current);
    };

    if (location.pathname === '/') {
      window.addEventListener('scroll', handleScroll);
    }
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Handle scrolling after navigation if hash exists
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      setTimeout(() => {
        const targetId = location.hash.replace('#', '');
        const element = document.getElementById(targetId);
        if (element) {
          window.scrollTo({
            top: element.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  }, [location.hash, location.pathname]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isRoute?: boolean) => {
    setIsMobileMenuOpen(false);

    if (isRoute) {
      // Allow default navigation for routes
      return;
    }

    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/' + href);
      return;
    }

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">

        <a href="#home" className="text-2xl font-heading font-bold text-gradient">
          MK.
        </a>

        <div className="flex items-center gap-4 md:gap-6 lg:gap-8">
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              link.isRoute ? (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={(e) => handleLinkClick(e, link.href, link.isRoute)}
                  className={`text-sm font-medium transition-colors hover:text-[var(--primary)] ${location.pathname === link.href ? 'text-[var(--primary)]' : 'text-[var(--text-primary)]'
                    }`}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href, link.isRoute)}
                  className={`text-sm font-medium transition-colors hover:text-[var(--primary)] ${activeSection === link.href.substring(1) && location.pathname === '/' ? 'text-[var(--primary)]' : 'text-[var(--text-primary)]'
                    }`}
                >
                  {t(`nav.${link.name.toLowerCase()}`)}
                </a>
              )
            ))}
          </nav>

          <LanguageSwitcher />
          <ThemeSwitcher />

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-[var(--text-primary)] p-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <FiMenu className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[var(--bg-primary)] flex flex-col overflow-y-auto"
          >
            <div className="p-6 flex justify-end shrink-0">
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-[var(--text-primary)] p-2">
                <FiX className="text-3xl" />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center flex-1 gap-4 sm:gap-6 py-8">
              {navLinks.map((link) => (
                link.isRoute ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={(e) => handleLinkClick(e, link.href, link.isRoute)}
                    className={`text-2xl font-heading font-semibold transition-colors ${location.pathname === link.href ? 'text-[var(--primary)]' : 'text-[var(--text-primary)]'
                      }`}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href, link.isRoute)}
                    className={`text-2xl font-heading font-semibold transition-colors ${activeSection === link.href.substring(1) && location.pathname === '/' ? 'text-[var(--primary)]' : 'text-[var(--text-primary)]'
                      }`}
                  >
                    {t(`nav.${link.name.toLowerCase()}`)}
                  </a>
                )
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
