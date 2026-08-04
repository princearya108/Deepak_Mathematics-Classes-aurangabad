import React from 'react';
import { useLanguage } from './LanguageContext';
import { MathBackground } from './MathBackground';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  } as const;

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' as const } }
  } as const;

  const stats = [
    { title: t.statFacultyTitle, desc: t.statFacultyDesc, color: 'border-primary' },
    { title: t.statSuccessTitle, desc: t.statSuccessDesc, color: 'border-secondary' },
    { title: t.statBoardTitle, desc: t.statBoardDesc, color: 'border-accent' },
    { title: t.statJEETitle, desc: t.statJEEDesc, color: 'border-green-500' }
  ];

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-20 flex items-center bg-gradient-to-b from-blue-50/40 via-white to-white overflow-hidden">
      {/* Dynamic Animated Math Backdrop */}
      <MathBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <motion.div 
            className="lg:col-span-7 flex flex-col space-y-6 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Tagline Badge */}
            <motion.div 
              className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 text-primary px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider self-start shadow-sm"
              variants={itemVariants}
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
              <span>{t.heroTagline}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl font-black text-navy leading-[1.1] tracking-tight"
              variants={itemVariants}
            >
              {t.heroHeadlineMain}{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent block md:inline">
                {t.heroHeadlineSub}
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              className="text-gray-600 text-lg md:text-xl max-w-2xl leading-relaxed font-light"
              variants={itemVariants}
            >
              {t.heroDesc}
            </motion.p>

            {/* Buttons Group */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 pt-2"
              variants={itemVariants}
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-accent text-white font-bold text-base px-8 py-4 rounded-2xl hover:bg-opacity-95 shadow-lg shadow-accent/20 hover:scale-105 active:scale-95 transition-all group"
              >
                <span>{t.ctaAdmission}</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://wa.me/919939920975?text=Hello%20Deepak%20Sir%2C%20I%20am%20interested%20in%20joining%20mathematics%20classes."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center bg-[#25D366] text-white font-bold text-base px-6 py-4 rounded-2xl hover:bg-opacity-90 shadow-lg shadow-green-500/20 hover:scale-105 active:scale-95 transition-all"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                <span>WhatsApp</span>
              </a>

              <a
                href="tel:+919939920975"
                className="inline-flex items-center justify-center bg-navy text-white font-bold text-base px-6 py-4 rounded-2xl hover:bg-opacity-90 shadow-lg shadow-navy/20 hover:scale-105 active:scale-95 transition-all"
              >
                <Phone className="w-4 h-4 mr-2" />
                <span>{t.ctaCall}</span>
              </a>
            </motion.div>

            {/* Teaching method fast link */}
            <motion.button
              onClick={() => document.getElementById('methodology')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-primary hover:text-secondary font-bold text-sm tracking-wide self-start transition-colors cursor-pointer border-b-2 border-primary/20 hover:border-secondary pb-0.5"
              variants={itemVariants}
            >
              {t.ctaLearnMore} &rarr;
            </motion.button>
          </motion.div>

          {/* Hero Right Graphic */}
          <motion.div 
            className="lg:col-span-5 relative flex justify-center items-center mt-10 lg:mt-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Background blur gradient */}
            <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-3xl opacity-60 z-0 animate-pulse" />
            
            {/* SVG Complex Math Drawing */}
            <div className="relative glass border border-white/40 shadow-2xl p-6 rounded-3xl z-10 w-full max-w-sm md:max-w-md">
              <div className="absolute -top-4 -right-4 bg-accent text-white px-4 py-1.5 rounded-full text-xs font-bold font-mono tracking-wider shadow-md transform rotate-6">
                f(x) = ∫ sin(x)/x dx
              </div>
              <svg viewBox="0 0 400 350" className="w-full h-auto text-primary fill-none stroke-current" strokeWidth="2">
                {/* Grid Lines */}
                <g className="opacity-20" stroke="#64748B" strokeDasharray="3,3">
                  <line x1="20" y1="50" x2="380" y2="50" />
                  <line x1="20" y1="100" x2="380" y2="100" />
                  <line x1="20" y1="150" x2="380" y2="150" />
                  <line x1="20" y1="200" x2="380" y2="200" />
                  <line x1="20" y1="250" x2="380" y2="250" />
                  <line x1="20" y1="300" x2="380" y2="300" />
                  
                  <line x1="50" y1="20" x2="50" y2="330" />
                  <line x1="100" y1="20" x2="100" y2="330" />
                  <line x1="150" y1="20" x2="150" y2="330" />
                  <line x1="200" y1="20" x2="200" y2="330" />
                  <line x1="250" y1="20" x2="250" y2="330" />
                  <line x1="300" y1="20" x2="300" y2="330" />
                  <line x1="350" y1="20" x2="350" y2="330" />
                </g>

                {/* Axes */}
                <line x1="20" y1="200" x2="380" y2="200" stroke="#1E293B" strokeWidth="2" />
                <line x1="200" y1="20" x2="200" y2="330" stroke="#1E293B" strokeWidth="2" />
                
                {/* Math Curves */}
                {/* 1. Quadratic Curve */}
                <path d="M 50,70 Q 200,320 350,70" stroke="url(#accentGrad)" strokeWidth="3" />
                
                {/* 2. Trigonometric Sinusoidal Wave */}
                <path d="M 30,200 C 70,120 120,120 160,200 C 200,280 250,280 290,200 C 330,120 370,140 370,140" stroke="url(#primaryGrad)" strokeWidth="3" />

                {/* Vector arrow */}
                <line x1="200" y1="200" x2="290" y2="110" stroke="#EF4444" strokeWidth="3" markerEnd="url(#arrow)" />
                
                {/* Math symbols written inside SVG */}
                <text x="220" y="40" fill="#0F172A" className="font-sans font-bold text-xs uppercase" stroke="none">Y-Axis</text>
                <text x="330" y="225" fill="#0F172A" className="font-sans font-bold text-xs uppercase" stroke="none">X-Axis</text>
                <text x="300" y="110" fill="#EF4444" className="font-mono text-xs font-semibold" stroke="none">v = (a, b)</text>
                <text x="210" y="190" fill="#1E293B" className="font-mono text-xs" stroke="none">(0,0)</text>

                {/* Gradients definitions */}
                <defs>
                  <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1E40AF" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                  <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#FF6B00" />
                  </linearGradient>
                  <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#EF4444" />
                  </marker>
                </defs>
              </svg>
            </div>
            
            {/* Floating items around the card */}
            <div className="absolute -bottom-8 -left-6 glass border border-white/40 shadow-lg px-4 py-2.5 rounded-xl z-20 font-mono text-xs font-bold text-navy flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" />
              <span>Calculus Mastery</span>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              className={`glass border-l-4 ${stat.color} p-5 text-left rounded-2xl shadow-sm hover:shadow-md transition-shadow`}
              variants={itemVariants}
            >
              <h3 className="text-2xl sm:text-3xl font-black text-navy tracking-tight">{stat.title}</h3>
              <p className="text-gray-500 text-xs sm:text-sm font-medium mt-1 leading-snug">{stat.desc}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
