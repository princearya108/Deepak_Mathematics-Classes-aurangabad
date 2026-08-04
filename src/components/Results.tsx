import React, { useEffect, useState } from 'react';
import { useLanguage } from './LanguageContext';
import { Award, Star, GraduationCap } from 'lucide-react';

const CountUpNumber: React.FC<{ value: number; suffix?: string; duration?: number }> = ({ value, suffix = '', duration = 2 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.abs(Math.floor(totalMiliseconds / end));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count}{suffix}</span>;
};

export const Results: React.FC = () => {
  const { t } = useLanguage();

  const toppers = [
    {
      name: 'Rohan Verma',
      exam: 'IIT-JEE Advanced',
      score: 'AIR 1402',
      year: '2025',
      badge: 'JEE Clear',
      color: 'border-yellow-500 bg-yellow-500/5'
    },
    {
      name: 'Anjali Kumari',
      exam: 'BSEB Class 12th',
      score: '482/500 (96.4%)',
      year: '2025',
      badge: 'District Topper',
      color: 'border-blue-500 bg-blue-500/5'
    },
    {
      name: 'Siddharth Singh',
      exam: 'JEE Main',
      score: '99.87 Percentile',
      year: '2025',
      badge: 'Calculus Specialist',
      color: 'border-purple-500 bg-purple-500/5'
    },
    {
      name: 'Priyanka Sen',
      exam: 'CBSE Class 12th',
      score: '98% in Maths',
      year: '2025',
      badge: 'School Topper',
      color: 'border-green-500 bg-green-500/5'
    }
  ];

  return (
    <section id="results" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-primary tracking-wider uppercase mb-2">
            {t.resultsTitle}
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-navy tracking-tight">
            {t.resultsSubtitle}
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Counter Stats Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          
          {/* Card 1 */}
          <div className="glass p-8 rounded-3xl border border-gray-100 text-center shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-accent" />
            <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-4xl sm:text-5xl font-black text-navy tracking-tight mb-2">
              <CountUpNumber value={98} suffix="%" />
            </h3>
            <h4 className="font-extrabold text-navy text-sm uppercase tracking-wider mb-1">
              Highest Board Score
            </h4>
            <p className="text-gray-500 text-xs sm:text-sm font-light">
              Consistent record of state-level board scorers in BSEB & CBSE.
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass p-8 rounded-3xl border border-gray-100 text-center shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-primary" />
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-4xl sm:text-5xl font-black text-navy tracking-tight mb-2">
              <CountUpNumber value={150} suffix="+" />
            </h3>
            <h4 className="font-extrabold text-navy text-sm uppercase tracking-wider mb-1">
              IIT-JEE & NIT Selections
            </h4>
            <p className="text-gray-500 text-xs sm:text-sm font-light">
              Students securing admissions in premier national colleges.
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass p-8 rounded-3xl border border-gray-100 text-center shadow-lg relative overflow-hidden group md:col-span-2 lg:col-span-1">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-secondary" />
            <div className="w-12 h-12 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6" />
            </div>
            <h3 className="text-4xl sm:text-5xl font-black text-navy tracking-tight mb-2">
              <CountUpNumber value={92} suffix="%" />
            </h3>
            <h4 className="font-extrabold text-navy text-sm uppercase tracking-wider mb-1">
              Overall Board Success Rate
            </h4>
            <p className="text-gray-500 text-xs sm:text-sm font-light">
              Outstanding results year-over-year in high school board checks.
            </p>
          </div>

        </div>

        {/* Toppers Cards Grid */}
        <div className="text-left mb-8">
          <span className="bg-secondary/15 text-secondary border border-secondary/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide inline-block mb-3">
            Topper Hall of Fame
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
            Academic Achievers & Rankers
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {toppers.map((topper, idx) => (
            <div
              key={idx}
              className={`glass rounded-3xl border-2 ${topper.color} p-6 flex flex-col justify-between hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group text-left`}
            >
              {/* Topper background math symbol */}
              <div className="absolute -right-2 -bottom-2 font-mono text-7xl font-black text-black/[0.02] group-hover:text-primary/[0.04] pointer-events-none select-none transition-colors">
                #
              </div>

              <div className="space-y-4">
                {/* Visual placeholder box representing Topper Image */}
                <div className="w-full aspect-[4/5] rounded-2xl bg-navy-light/95 relative overflow-hidden flex flex-col justify-between p-4 shadow-inner border border-white/5">
                  {/* Floating geometric overlay */}
                  <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="1.5" />
                    <line x1="20" y1="20" x2="80" y2="80" stroke="white" strokeWidth="1.5" />
                  </svg>

                  <div className="flex justify-between items-start">
                    <span className="bg-white/15 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-md uppercase border border-white/10">
                      {topper.year}
                    </span>
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-current" />
                  </div>

                  <div className="text-center my-auto">
                    <span className="block font-semibold text-[10px] text-white/50 uppercase tracking-widest mb-1">
                      {topper.badge}
                    </span>
                    <span className="block font-black text-sm text-white tracking-wide uppercase leading-tight">
                      {topper.name}
                    </span>
                    <span className="inline-block mt-2 bg-white/10 text-white font-bold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Official Topper
                    </span>
                  </div>

                  <div className="border-t border-white/10 pt-2 flex justify-center text-[9px] text-white/60 font-mono">
                    DEEPAK MATHS CLASSES
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="block text-[10px] font-extrabold text-primary uppercase tracking-widest">
                    {topper.exam}
                  </span>
                  <span className="block text-lg font-black text-navy leading-none">
                    {topper.score}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
