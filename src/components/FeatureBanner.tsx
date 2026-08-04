import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { Sparkles, Phone, MapPin, Eye, Award, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FeatureBanner: React.FC = () => {
  const { language } = useLanguage();
  const [showOriginal, setShowOriginal] = useState(false);

  const hindiMode = language === 'hi';

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50/50 relative overflow-hidden border-y border-gray-100">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Modern Re-creation of Banner */}
        <div className="bg-gradient-to-tr from-navy via-navy-light to-navy-dark rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden border border-white/5">
          
          {/* Top light glow effect */}
          <div className="absolute top-0 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left side: Portrait with experience badge */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="relative group">
                {/* Glowing borders */}
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-accent to-secondary rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
                
                <div className="relative w-56 h-72 rounded-2xl overflow-hidden bg-navy border border-white/10 shadow-2xl">
                  <img 
                    src="/deepak_sir_portrait.jpg" 
                    className="w-full h-full object-cover" 
                    alt="Deepak Sir" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-transparent to-transparent" />
                  
                  {/* Floating experience tag */}
                  <div className="absolute bottom-4 left-4 right-4 bg-navy-dark/95 border border-white/10 p-2.5 rounded-xl text-center backdrop-blur-sm">
                    <span className="block font-mono text-[9px] text-accent font-black tracking-widest uppercase">
                      Experience
                    </span>
                    <span className="block font-black text-sm text-white mt-0.5">
                      8+ Years Mentoring
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-center">
                <h4 className="font-extrabold text-lg text-white">Deepak Sir</h4>
                <p className="text-white/50 text-xs font-mono uppercase tracking-wider mt-0.5">Mathematics Expert</p>
              </div>
            </div>

            {/* Right side: Recreated banner details in high-fidelity cards */}
            <div className="lg:col-span-8 text-left space-y-6">
              
              {/* Badge row */}
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center space-x-1.5 bg-accent/25 text-accent border border-accent/35 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Easy Methods & New Concepts</span>
                </span>
                
                <span className="inline-flex items-center space-x-1.5 bg-primary/25 text-blue-300 border border-primary/35 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" />
                  <span>{hindiMode ? "लगातार 8+ वर्षों से बेहतर रिजल्ट" : "8+ Years Consistent Results"}</span>
                </span>
              </div>

              {/* Main title */}
              <div className="space-y-2">
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-none bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                  DEEPAK MATHEMATICS CLASSES
                </h3>
                <p className="text-white/60 text-sm sm:text-base font-light">
                  {hindiMode 
                    ? "नागा बिगहा एवं कॉलेज मोड़, औरंगाबाद का अग्रणी कोचिंग संस्थान" 
                    : "Aurangabad's premier mathematics coaching institute at Nagabigha & Sinha College More"}
                </p>
              </div>

              {/* Courses Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                
                {/* Board Card */}
                <div className="bg-white/5 border border-white/5 hover:border-white/15 p-5 rounded-2xl transition-colors">
                  <span className="text-accent font-black text-xs uppercase tracking-widest font-mono">Board Focus</span>
                  <h4 className="font-extrabold text-base text-white mt-1">I.Sc. (11th & 12th)</h4>
                  <p className="text-white/50 text-xs mt-1 leading-relaxed">
                    Targeted syllabus coverage for both **C.B.S.E** and **Bihar Board (BSEB)** patterns.
                  </p>
                </div>

                {/* Competitive Card */}
                <div className="bg-white/5 border border-white/5 hover:border-white/15 p-5 rounded-2xl transition-colors">
                  <span className="text-blue-400 font-black text-xs uppercase tracking-widest font-mono">Competitive</span>
                  <h4 className="font-extrabold text-base text-white mt-1">IIT-JEE (Mains & Advanced)</h4>
                  <p className="text-white/50 text-xs mt-1 leading-relaxed">
                    Concept-driven preparation, shortcuts, and weekly computer-based test analytics.
                  </p>
                </div>

                {/* College Card */}
                <div className="bg-white/5 border border-white/5 hover:border-white/15 p-5 rounded-2xl transition-colors sm:col-span-2">
                  <span className="text-purple-400 font-black text-xs uppercase tracking-widest font-mono">Higher Education</span>
                  <h4 className="font-extrabold text-base text-white mt-1">B.Sc (Mathematics Honours & Subsidiary)</h4>
                  <p className="text-white/50 text-xs mt-1 leading-relaxed">
                    Advanced lectures covering university-level algebra, real analysis, and differential equations.
                  </p>
                </div>

              </div>

              {/* Footer row containing map & call links */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-white/5">
                <div className="flex items-center space-x-2 text-white/70 text-xs font-semibold">
                  <MapPin className="w-4 h-4 text-accent" />
                  <span>Naga Bigha, Aurangabad, Bihar</span>
                </div>
                
                <div className="flex items-center gap-3">
                  {/* View Original Banner Button */}
                  <button
                    onClick={() => setShowOriginal(true)}
                    className="inline-flex items-center bg-white/10 hover:bg-white/15 text-white font-bold text-xs px-4 py-2.5 rounded-xl border border-white/10 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 mr-1.5" />
                    <span>{hindiMode ? "मूल बैनर देखें" : "View Original Banner"}</span>
                  </button>

                  <a
                    href="tel:+917903418738"
                    className="inline-flex items-center bg-accent hover:bg-opacity-95 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-accent/25 transition-transform hover:scale-105 active:scale-95"
                  >
                    <Phone className="w-3.5 h-3.5 mr-1.5" />
                    <span>Call 79034 18738</span>
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Lightbox for Original Banner */}
      <AnimatePresence>
        {showOriginal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setShowOriginal(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-navy border border-white/10 max-w-4xl w-full rounded-3xl p-6 text-white relative text-center space-y-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowOriginal(false)}
                className="absolute top-4 right-4 bg-white/15 hover:bg-white/20 text-white p-2 rounded-full cursor-pointer z-10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-extrabold text-sm uppercase tracking-wider text-white/50">
                Official Banner Asset
              </h3>
              
              <div className="w-full rounded-2xl overflow-hidden border border-white/5 shadow-inner">
                <img 
                  src="/banner.jpg" 
                  className="w-full h-auto object-contain max-h-[70vh]" 
                  alt="Deepak Mathematics Classes Original Banner" 
                />
              </div>

              <p className="text-white/40 text-xs font-mono">
                Deepak Mathematics Classes, Naga Bigha, Aurangabad
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
