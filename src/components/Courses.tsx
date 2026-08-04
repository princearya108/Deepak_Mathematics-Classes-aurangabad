import React from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'framer-motion';
import { Calendar, ChevronRight, CheckCircle2, GraduationCap } from 'lucide-react';

export const Courses: React.FC = () => {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  const courseList = [
    {
      id: 'board-11th',
      name: t.course11Name,
      desc: t.course11Desc,
      duration: '1 Year Program',
      icon: 'f(x)',
      highlights: t.course11Highlights,
      gradient: 'from-blue-600 to-indigo-700',
      badge: 'Foundation'
    },
    {
      id: 'board-12th',
      name: t.course12Name,
      desc: t.course12Desc,
      duration: '1 Year Program',
      icon: 'dy/dx',
      highlights: t.course12Highlights,
      gradient: 'from-purple-600 to-indigo-700',
      badge: 'Boards + JEE Prep'
    },
    {
      id: 'jee-ranker',
      name: t.courseJEEName,
      desc: t.courseJEEDesc,
      duration: '1 or 2 Year Track',
      icon: '∫e^x',
      highlights: t.courseJEEHighlights,
      gradient: 'from-navy-light to-navy-dark',
      badge: 'IIT-JEE Focus'
    }
  ];

  const handleEnrollClick = (courseName: string) => {
    const contactForm = document.getElementById('contact');
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: 'smooth' });
      // Find form input for courses and set it if it exists
      const courseSelect = document.getElementById('admission-course') as HTMLSelectElement;
      if (courseSelect) {
        courseSelect.value = courseName;
      }
    }
  };

  return (
    <section id="courses" className="py-24 bg-gray-50/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.4] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-primary tracking-wider uppercase mb-2">
            {t.coursesTitle}
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-navy tracking-tight">
            {t.coursesSubtitle}
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Course Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {courseList.map((course) => (
            <motion.div
              key={course.id}
              className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden flex flex-col justify-between hover:shadow-2xl hover:border-primary/10 transition-all group"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              
              {/* Card Header Banner */}
              <div className={`p-6 bg-gradient-to-br ${course.gradient} text-white relative overflow-hidden`}>
                
                {/* Mathematical floating math equation behind */}
                <div className="absolute right-4 bottom-2 font-mono text-5xl font-black text-white/5 pointer-events-none select-none">
                  {course.icon}
                </div>

                <div className="flex justify-between items-center mb-3">
                  <span className="bg-white/10 text-white font-bold text-[10px] tracking-wider px-3 py-1 rounded-full uppercase border border-white/10">
                    {course.badge}
                  </span>
                  <div className="flex items-center text-[11px] text-white/80 font-semibold bg-white/5 px-2.5 py-1 rounded-lg">
                    <Calendar className="w-3.5 h-3.5 mr-1" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
                  {course.name}
                </h3>
              </div>

              {/* Card Body */}
              <div className="p-8 flex-grow flex flex-col justify-between text-left space-y-6">
                
                {/* Description */}
                <p className="text-gray-500 text-sm font-light leading-relaxed">
                  {course.desc}
                </p>

                {/* Highlights List */}
                <div className="space-y-3.5">
                  <h4 className="text-navy font-bold text-xs uppercase tracking-wider">
                    {t.courseHighlights}
                  </h4>
                  <ul className="space-y-3">
                    {course.highlights.map((highlight, itemIdx) => (
                      <li key={itemIdx} className="flex items-start text-gray-600 text-xs leading-relaxed font-light">
                        <CheckCircle2 className="w-4 h-4 text-accent mr-2.5 mt-0.5 flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Divider */}
                <div className="border-t border-gray-100 pt-6">
                  <button
                    onClick={() => handleEnrollClick(course.id)}
                    className="w-full inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-bold text-sm py-3.5 px-6 rounded-2xl shadow-lg shadow-primary/10 group-hover:shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <span>{t.courseBtn}</span>
                    <ChevronRight className="w-4 h-4 ml-1.5" />
                  </button>
                </div>

              </div>

            </motion.div>
          ))}
        </motion.div>

        {/* Board support info bar */}
        <div className="mt-16 bg-navy text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between shadow-xl relative overflow-hidden">
          {/* Formula backdrop */}
          <div className="absolute right-0 top-0 bottom-0 opacity-5 font-mono text-xs select-none p-4 flex items-center">
            {`Δ = b² - 4ac
A = 1/2 b h
sin(2θ) = 2sinθcosθ`}
          </div>

          <div className="flex items-center space-x-4 mb-4 md:mb-0 relative z-10 text-left">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-accent text-xl">
              <GraduationCap />
            </div>
            <div>
              <h4 className="font-extrabold text-lg">Integrated Syllabus Support</h4>
              <p className="text-white/60 text-xs sm:text-sm font-light mt-0.5">Special classes focusing on Bihar Board (BSEB) Devanagari terminology and CBSE English patterns.</p>
            </div>
          </div>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-navy font-bold text-xs sm:text-sm px-6 py-3 rounded-xl hover:scale-105 hover:bg-gray-50 active:scale-95 transition-all shadow-md relative z-10 cursor-pointer"
          >
            Apply for Admission
          </button>
        </div>

      </div>
    </section>
  );
};
