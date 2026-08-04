import React from 'react';
import { useLanguage } from './LanguageContext';
import { MessageCircle, Heart, ArrowUp } from 'lucide-react';

const Facebook = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Youtube = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-dark text-white/80 border-t border-white/5 relative z-10">
      
      {/* Upper Footer footer directories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo & Info column */}
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={handleScrollToTop}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-mono font-bold text-xl border border-white/10 shadow-lg">
                ∑
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-base text-white tracking-tight leading-none">
                  DEEPAK
                </span>
                <span className="font-semibold text-[10px] text-blue-400 leading-none mt-1">
                  MATHEMATICS CLASSES
                </span>
              </div>
            </div>
            
            <p className="text-white/40 text-xs sm:text-sm font-light leading-relaxed max-w-sm">
              Aurangabad's leading educational brand for board level rigor and engineering entrance success. Led by expert faculty Deepak Sir since over a decade.
            </p>

            <div className="flex space-x-3 pt-2">
              <a
                href="https://www.facebook.com/deepakmathematicsclasses"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@deepakmathematicsclasses"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919939920975"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">
              {t.navCourses}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-light text-white/50">
              <li>
                <a href="#courses" className="hover:text-primary transition-colors">Class 11th Foundation</a>
              </li>
              <li>
                <a href="#courses" className="hover:text-primary transition-colors">Class 12th Board & Prep</a>
              </li>
              <li>
                <a href="#courses" className="hover:text-primary transition-colors">IIT-JEE Ranker Track</a>
              </li>
              <li>
                <a href="#about" className="hover:text-primary transition-colors">Concept Mathematics</a>
              </li>
            </ul>
          </div>

          {/* Location details Column */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">
              Centers in Aurangabad
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm font-light text-white/50">
              <li className="flex items-start space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                <span><strong>Nagabigha Center:</strong> Near local intersection, Aurangabad, Bihar, 824101.</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <span><strong>Sinha College More:</strong> Near College main street, Aurangabad, Bihar, 824101.</span>
              </li>
              <li className="flex items-start space-x-2 pt-2 border-t border-white/5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Contact Numbers:</strong><br />
                  <a href="tel:+919939920975" className="hover:text-blue-400 transition-colors">+91 99399 20975</a> / <a href="tel:+917903418738" className="hover:text-blue-400 transition-colors">+91 79034 18738</a>
                </span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Lower Footer copyright */}
      <div className="bg-navy-darker border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-white/35 font-mono">
          <span>
            © {new Date().getFullYear()} Deepak Mathematics Classes, Aurangabad. All rights reserved.
          </span>
          <div className="flex items-center space-x-2">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-current animate-pulse" />
            <span>in Bihar</span>
          </div>
          <button
            onClick={handleScrollToTop}
            className="inline-flex items-center space-x-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-[10px] hover:bg-white/10 text-white transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>

    </footer>
  );
};
