import React from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'framer-motion';
import { 
  BrainCircuit, 
  HelpCircle, 
  BookOpen, 
  TrendingUp, 
  Flame, 
  Sparkles, 
  UserCheck,
  CheckCircle2
} from 'lucide-react';

export const About: React.FC = () => {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  const features = [
    {
      icon: <BrainCircuit className="w-6 h-6 text-primary" />,
      title: t.whyConceptTitle,
      desc: t.whyConceptDesc
    },
    {
      icon: <Flame className="w-6 h-6 text-accent" />,
      title: t.whyProblemTitle,
      desc: t.whyProblemDesc
    },
    {
      icon: <BookOpen className="w-6 h-6 text-secondary" />,
      title: t.whyPracticeTitle,
      desc: t.whyPracticeDesc
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-green-500" />,
      title: t.whyTestsTitle,
      desc: t.whyTestsDesc
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-indigo-500" />,
      title: t.whyAnalyticsTitle,
      desc: t.whyAnalyticsDesc
    },
    {
      icon: <HelpCircle className="w-6 h-6 text-pink-500" />,
      title: t.whyDoubtsTitle,
      desc: t.whyDoubtsDesc
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Institute Info */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-primary tracking-wider uppercase mb-2">
            {t.aboutTitle}
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-navy tracking-tight leading-tight">
            {t.aboutSubtitle}
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-6 text-left">
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t.aboutDesc1}
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t.aboutDesc2}
            </p>
            
            {/* Value Checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {['Concept Rigor', 'Interactive Learning', 'Comprehensive Material', 'Result Oriented'].map((val, i) => (
                <div key={i} className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-navy font-semibold text-sm">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Geometric visual for institute depth */}
          <div className="relative flex justify-center">
            <div className="w-full max-w-md aspect-square bg-gradient-to-tr from-navy to-navy-light rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl flex flex-col justify-between">
              
              {/* Formula backdrop grid */}
              <div className="absolute inset-0 opacity-5 font-mono text-[10px] p-4 select-none leading-relaxed">
                {`d/dx [sin(x)] = cos(x)
d/dx [cos(x)] = -sin(x)
∫ e^x dx = e^x + C
lim (1+1/n)^n = e
a^2 = b^2 + c^2 - 2bc cos(A)
e^(iθ) = cos(θ) + i sin(θ)
|A - λI| = 0
x = (-b ± √(b^2-4ac)) / 2a`}
              </div>

              <div className="flex justify-between items-start z-10">
                <div className="bg-white/10 px-3.5 py-1.5 rounded-xl border border-white/10 text-xs font-bold font-mono">
                  MATRIX EQ.
                </div>
                <Sparkles className="w-6 h-6 text-accent" />
              </div>

              <div className="space-y-4 z-10 text-left">
                <span className="text-accent font-bold text-xs uppercase tracking-wide">
                  Academic Focus
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                  "Mathematics is not about numbers, equations, computations, or algorithms: it is about understanding."
                </h3>
                <p className="text-white/60 text-xs font-semibold">
                  — William Paul Thurston
                </p>
              </div>

              {/* Graphic curve overlay */}
              <svg className="absolute bottom-0 right-0 w-2/3 h-1/2 opacity-25" viewBox="0 0 200 100">
                <path d="M 0,100 C 50,40 100,20 200,80 L 200,100 Z" fill="url(#blueGrad)" />
                <defs>
                  <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        {/* Faculty Profile */}
        <div className="bg-gradient-to-r from-blue-50/50 via-purple-50/30 to-blue-50/50 rounded-3xl p-8 md:p-12 border border-blue-100/50 shadow-sm mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Faculty Image Placeholder */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-2xl blur-md opacity-40 group-hover:opacity-60 transition-opacity" />
                
                {/* Stylized premium image representing Deepak Sir */}
                <div className="relative w-64 h-80 rounded-2xl bg-navy-light border border-white/20 overflow-hidden shadow-xl flex flex-col justify-between p-6">
                  {/* Real Image of Deepak Sir */}
                  <img 
                    src="/deepak_sir_portrait.jpg" 
                    className="w-full h-full object-cover absolute inset-0 z-0 group-hover:scale-105 transition-transform duration-500" 
                    alt="Deepak Sir" 
                  />
                  {/* Gradient Overlay for content readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-transparent z-10" />

                  {/* Header */}
                  <div className="flex justify-between items-start relative z-20">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-mono text-white text-xs font-bold backdrop-blur-sm">
                      f'
                    </div>
                    <UserCheck className="w-5 h-5 text-accent" />
                  </div>

                  {/* Body - Text overlay */}
                  <div className="text-center mt-auto relative z-20">
                    <span className="block font-sans text-xs text-white/70 uppercase tracking-widest mb-0.5">
                      Faculty Profile
                    </span>
                    <span className="block font-extrabold text-lg text-white tracking-wide">
                      DEEPAK SIR
                    </span>
                    <span className="inline-block mt-2 bg-accent text-white font-bold text-[9px] tracking-wider px-3 py-1 rounded-full uppercase shadow-md shadow-accent/20">
                      Official Faculty
                    </span>
                  </div>

                  {/* Bottom details */}
                  <div className="border-t border-white/10 pt-4 flex justify-between items-center text-[10px] text-white/70 font-mono relative z-20">
                    <span>EXP: 10+ YEARS</span>
                    <span>SUBJECT: MATHS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Faculty Bio details */}
            <div className="lg:col-span-8 text-left space-y-5">
              <span className="bg-secondary/15 text-secondary border border-secondary/20 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide inline-block">
                Meet the Mentor
              </span>
              <h3 className="text-3xl font-extrabold text-navy tracking-tight">
                {t.aboutFacultyName}
              </h3>
              <p className="text-primary font-bold text-base -mt-2">
                {t.aboutFacultyTitle}
              </p>
              <p className="text-gray-600 text-lg leading-relaxed font-light">
                {t.aboutFacultyBio}
              </p>
              
              {/* Teaching Strengths tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {['Calculus', 'Algebra', 'Vectors & 3D Geometry', 'Coordinate Geometry', 'Trigonometry', 'Probability'].map((tag, i) => (
                  <span key={i} className="bg-white border border-gray-200 text-navy font-semibold text-xs px-3.5 py-2 rounded-xl shadow-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Why Choose Us Cards */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-primary tracking-wider uppercase mb-2">
            {t.whyChooseUsTitle}
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-navy tracking-tight">
            {t.whyChooseUsSubtitle}
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              className="glass p-8 text-left rounded-3xl border border-gray-100 hover:border-primary/20 hover:shadow-xl transition-all group"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:bg-primary/5 transition-colors">
                {feat.icon}
              </div>
              <h3 className="font-extrabold text-navy text-lg mt-5 mb-2 leading-tight">
                {feat.title}
              </h3>
              <p className="text-gray-500 text-sm font-light leading-relaxed">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
