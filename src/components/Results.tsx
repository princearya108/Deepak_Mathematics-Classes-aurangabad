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

interface TopperData {
  name: string;
  exam: string;
  score: string;
  year: string;
  badge: string;
  color: string;
  img: string;
}

export const Results: React.FC = () => {
  const { t } = useLanguage();
  const [filterYear, setFilterYear] = useState<'all' | '2023' | '2022'>('all');

  const toppers: TopperData[] = [
    // 2023 Toppers
    {
      name: 'Aman',
      exam: 'BSEB Class 12th',
      score: '100/100 (Perfect Score)',
      year: '2023',
      badge: 'Aurangabad District Topper',
      color: 'border-yellow-500 bg-yellow-500/5',
      img: '/toppers/aman.jpg'
    },
    {
      name: 'Azad',
      exam: 'BSEB Class 12th',
      score: '99 D (Distinction)',
      year: '2023',
      badge: 'Parsa Jain, Mali',
      color: 'border-blue-500 bg-blue-500/5',
      img: '/toppers/azad.jpg'
    },
    {
      name: 'Shruti',
      exam: 'BSEB Class 12th',
      score: '99 D (Distinction)',
      year: '2023',
      badge: 'Amba Topper',
      color: 'border-purple-500 bg-purple-500/5',
      img: '/toppers/shruti.jpg'
    },
    {
      name: 'Shubham',
      exam: 'BSEB Class 12th',
      score: '99 D (Distinction)',
      year: '2023',
      badge: 'Deo Topper',
      color: 'border-green-500 bg-green-500/5',
      img: '/toppers/shubham.jpg'
    },
    {
      name: 'Payal',
      exam: 'BSEB Class 12th',
      score: '97 D (Distinction)',
      year: '2023',
      badge: 'Police Line, Aurangabad',
      color: 'border-indigo-500 bg-indigo-500/5',
      img: '/toppers/payal.jpg'
    },
    {
      name: 'Chotu',
      exam: 'BSEB Class 12th',
      score: '95 D (Distinction)',
      year: '2023',
      badge: 'Pritampur, Tengra',
      color: 'border-pink-500 bg-pink-500/5',
      img: '/toppers/chotu.jpg'
    },
    {
      name: 'Pappu',
      exam: 'BSEB Class 12th',
      score: '94 D (Distinction)',
      year: '2023',
      badge: 'Barheta, Deo',
      color: 'border-teal-500 bg-teal-500/5',
      img: '/toppers/pappu.jpg'
    },
    {
      name: 'Rohit',
      exam: 'BSEB Class 12th',
      score: '92 D (Distinction)',
      year: '2023',
      badge: 'Parsa Jain, Mali',
      color: 'border-rose-500 bg-rose-500/5',
      img: '/toppers/rohit.jpg'
    },
    {
      name: 'Kajal',
      exam: 'BSEB Class 12th',
      score: '91 D (Distinction)',
      year: '2023',
      badge: 'Dharampur Topper',
      color: 'border-orange-500 bg-orange-500/5',
      img: '/toppers/kajal_2023.jpg'
    },

    // 2022 Toppers
    {
      name: 'Kajal',
      exam: 'BSEB Class 12th',
      score: '99 D (Distinction)',
      year: '2022',
      badge: 'Aurangabad Topper',
      color: 'border-blue-500 bg-blue-500/5',
      img: '/toppers/kajal_2022.jpg'
    },
    {
      name: 'Anu',
      exam: 'BSEB Class 12th',
      score: '99 D (Distinction)',
      year: '2022',
      badge: 'Amba Topper',
      color: 'border-purple-500 bg-purple-500/5',
      img: '/toppers/anu.jpg'
    },
    {
      name: 'Saurabh',
      exam: 'BSEB Class 12th',
      score: '99 D (Distinction)',
      year: '2022',
      badge: 'Nabinagar Topper',
      color: 'border-green-500 bg-green-500/5',
      img: '/toppers/saurav.jpg'
    },
    {
      name: 'Rahul',
      exam: 'BSEB Class 12th',
      score: '99 D (Distinction)',
      year: '2022',
      badge: 'Aurangabad Topper',
      color: 'border-yellow-500 bg-yellow-500/5',
      img: '/toppers/rahul.jpg'
    },
    {
      name: 'Deepak',
      exam: 'BSEB Class 12th',
      score: '99 D (Distinction)',
      year: '2022',
      badge: 'Karma Road, Aurangabad',
      color: 'border-indigo-500 bg-indigo-500/5',
      img: '/toppers/deepak.jpg'
    },
    {
      name: 'Shashikant',
      exam: 'BSEB Class 12th',
      score: '97 D (Distinction)',
      year: '2022',
      badge: 'Jamhor Topper',
      color: 'border-pink-500 bg-pink-500/5',
      img: '/toppers/shashikant.jpg'
    },
    {
      name: 'Abhishek',
      exam: 'BSEB Class 12th',
      score: '97 D (Distinction)',
      year: '2022',
      badge: 'Baranda, Baluganj',
      color: 'border-teal-500 bg-teal-500/5',
      img: '/toppers/abhishek.jpg'
    },
    {
      name: 'Ritesh',
      exam: 'BSEB Class 12th',
      score: '95 D (Distinction)',
      year: '2022',
      badge: 'Baranda, Baluganj',
      color: 'border-rose-500 bg-rose-500/5',
      img: '/toppers/ritesh.jpg'
    },
    {
      name: 'Prince',
      exam: 'BSEB Class 12th',
      score: '95 D (Distinction)',
      year: '2022',
      badge: 'Rasalpur Topper',
      color: 'border-orange-500 bg-orange-500/5',
      img: '/toppers/prince.jpg'
    },
    {
      name: 'Priyanshu',
      exam: 'BSEB Class 12th',
      score: '94 D (Distinction)',
      year: '2022',
      badge: 'Daumuhan, Amba',
      color: 'border-red-500 bg-red-500/5',
      img: '/toppers/priyanshu.jpg'
    }
  ];

  const filteredToppers = toppers.filter((t) =>
    filterYear === 'all' ? true : t.year === filterYear
  );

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
              <CountUpNumber value={100} suffix="/100" />
            </h3>
            <h4 className="font-extrabold text-navy text-sm uppercase tracking-wider mb-1">
              Highest Board Score (Perfect Score)
            </h4>
            <p className="text-gray-500 text-xs sm:text-sm font-light">
              Consistent record of state-level board scorers in BSEB (Aman, 100/100 in 2023).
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
              Students securing admissions in premier national engineering colleges.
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
              Outstanding results year-over-year in high school board examinations.
            </p>
          </div>

        </div>

        {/* Toppers Cards Section Header & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b border-gray-150 pb-6">
          <div className="text-left">
            <span className="bg-secondary/15 text-secondary border border-secondary/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide inline-block mb-3">
              Topper Hall of Fame
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-navy tracking-tight">
              Academic Achievers & Board Rankers
            </h3>
          </div>

          {/* Filter tabs */}
          <div className="flex bg-gray-50 border border-gray-200 p-1.5 rounded-2xl shadow-inner self-start md:self-auto">
            <button
              onClick={() => setFilterYear('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                filterYear === 'all' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:text-navy'
              }`}
            >
              Show All
            </button>
            <button
              onClick={() => setFilterYear('2023')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                filterYear === '2023' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:text-navy'
              }`}
            >
              2023 Results
            </button>
            <button
              onClick={() => setFilterYear('2022')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                filterYear === '2022' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:text-navy'
              }`}
            >
              2022 Results
            </button>
          </div>
        </div>

        {/* Toppers Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredToppers.map((topper, idx) => (
            <div
              key={idx}
              className={`glass rounded-3xl border-2 ${topper.color} p-6 flex flex-col justify-between hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group text-left`}
            >
              {/* Topper background watermark */}
              <div className="absolute -right-2 -bottom-2 font-mono text-7xl font-black text-black/[0.02] group-hover:text-primary/[0.04] pointer-events-none select-none transition-colors">
                {topper.year}
              </div>

              <div className="space-y-4">
                {/* Visual box representing Topper Image */}
                <div className="w-full aspect-[4/5] rounded-2xl bg-navy-light/95 relative overflow-hidden flex flex-col justify-between p-4 shadow-inner border border-white/5">
                  
                  {/* Real Image of Topper */}
                  <img 
                    src={topper.img} 
                    className="w-full h-full object-cover absolute inset-0 z-0 group-hover:scale-105 transition-transform duration-500" 
                    alt={topper.name} 
                  />

                  {/* Dark gradient cover for text overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/30 to-transparent z-10" />

                  <div className="flex justify-between items-start relative z-20">
                    <span className="bg-white/15 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-md uppercase border border-white/10 backdrop-blur-sm">
                      {topper.year}
                    </span>
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-current" />
                  </div>

                  <div className="text-center my-auto relative z-20">
                    <span className="block font-semibold text-[9px] text-white/70 uppercase tracking-widest mb-0.5">
                      {topper.badge}
                    </span>
                    <span className="block font-black text-base text-white tracking-wide uppercase leading-tight">
                      {topper.name}
                    </span>
                    <span className="inline-block mt-2 bg-white/10 text-white font-bold text-[8px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Official Topper
                    </span>
                  </div>

                  <div className="border-t border-white/10 pt-2 flex justify-center text-[9px] text-white/70 font-mono relative z-20">
                    DEEPAK MATHS CLASSES
                  </div>
                </div>

                <div className="space-y-1 relative z-20">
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
