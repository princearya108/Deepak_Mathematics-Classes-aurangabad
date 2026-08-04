import React, { useState, useEffect } from 'react';
import { useLanguage } from './LanguageContext';
import { Menu, X, Phone } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section tracking
      const sections = ['home', 'about', 'courses', 'methodology', 'results', 'testimonials', 'faq', 'contact'];
      const scrollPos = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: t.navHome },
    { id: 'about', label: t.navAbout },
    { id: 'courses', label: t.navCourses },
    { id: 'methodology', label: t.navMethodology },
    { id: 'results', label: t.navResults },
    { id: 'contact', label: t.navContact, isCTA: true },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo Brand */}
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-mono font-bold text-xl shadow-lg border border-white/20">
                ∑
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg md:text-xl text-navy tracking-tight leading-none">
                  DEEPAK
                </span>
                <span className="font-semibold text-xs text-primary leading-none mt-1">
                  MATHEMATICS CLASSES
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm font-semibold tracking-wide transition-colors duration-200 cursor-pointer ${
                    item.isCTA
                      ? 'bg-accent text-white px-5 py-2.5 rounded-xl hover:bg-opacity-95 shadow-md shadow-accent/20 hover:scale-105 transition-transform'
                      : activeSection === item.id
                      ? 'text-primary font-bold'
                      : 'text-gray-600 hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Language Selector */}
            <div className="flex items-center border border-gray-200 bg-gray-50/50 rounded-xl p-1 shadow-inner">
              <button
                onClick={() => toggleLanguage()}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all duration-200 ${
                  language === 'en' ? 'bg-primary text-white shadow-sm' : 'text-gray-500 hover:text-navy'
                }`}
              >
                English
              </button>
              <button
                onClick={() => toggleLanguage()}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all duration-200 ${
                  language === 'hi' ? 'bg-primary text-white shadow-sm' : 'text-gray-500 hover:text-navy'
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>

          {/* Mobile Menu Button & Lang Selector */}
          <div className="flex lg:hidden items-center space-x-3">
            {/* Direct WhatsApp Call icon on mobile */}
            <a
              href="tel:+919939920975"
              className="p-2 rounded-xl bg-gray-50 text-primary border border-gray-100 hover:bg-gray-100"
            >
              <Phone className="w-4 h-4" />
            </a>

            {/* Mobile Lang Button toggle */}
            <button
              onClick={() => toggleLanguage()}
              className="px-2.5 py-1 text-xs border border-gray-300 rounded-lg font-bold bg-white text-navy"
            >
              {language === 'en' ? 'HI' : 'EN'}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-navy hover:bg-gray-100 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden glass border-t border-gray-100 shadow-xl transition-all duration-300">
          <div className="px-4 pt-2 pb-6 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                  item.isCTA
                    ? 'bg-accent text-white text-center font-bold mt-4 shadow-lg shadow-accent/20'
                    : activeSection === item.id
                    ? 'bg-primary/5 text-primary border-l-4 border-primary'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
