import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'framer-motion';
import { 
  Award, 
  Activity, 
  UserCheck 
} from 'lucide-react';

export const AnalyticsPreview: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'performance' | 'syllabus'>('performance');

  const performanceData = [
    {
      testName: 'Limits & Continuity (Calculus)',
      topper: 98,
      student: 92,
      average: 68
    },
    {
      testName: 'Quadratic Equations (Algebra)',
      topper: 100,
      student: 88,
      average: 64
    },
    {
      testName: 'Matrices & Determinants (Algebra)',
      topper: 96,
      student: 94,
      average: 70
    }
  ];

  const syllabusData = [
    { chapter: 'Differential Calculus', progress: 85, color: 'bg-primary' },
    { chapter: 'Integral Calculus', progress: 65, color: 'bg-secondary' },
    { chapter: 'Quadratic Equations & Complex Numbers', progress: 100, color: 'bg-green-500' },
    { chapter: 'Matrices & Determinants', progress: 100, color: 'bg-green-500' },
    { chapter: 'Vector Algebra & 3D Geometry', progress: 30, color: 'bg-accent' }
  ];

  return (
    <section className="py-24 bg-navy text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-pattern-dark opacity-10 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-primary/20 text-blue-300 border border-primary/30 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide inline-block mb-3">
            Technology-Driven Coaching
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
            {t.analyticsTitle}
          </h2>
          <p className="text-white/60 text-sm sm:text-base font-light mt-3 max-w-2xl mx-auto">
            {t.analyticsSubtitle}
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Dashboard Frame */}
        <div className="max-w-4xl mx-auto glass-dark rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
          
          {/* Dashboard Header Bar */}
          <div className="bg-navy-dark px-6 py-4 border-b border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3 text-left">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <div>
                <span className="block font-bold text-xs text-white/50 uppercase tracking-wider">Demo Account</span>
                <span className="block font-extrabold text-sm text-white">Aditya Kumar — Class 12 Batch</span>
              </div>
            </div>

            {/* Language specific toggles for tabs */}
            <div className="flex bg-navy-light/60 p-1 border border-white/5 rounded-xl shadow-inner">
              <button
                onClick={() => setActiveTab('performance')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                  activeTab === 'performance' ? 'bg-primary text-white shadow-md' : 'text-white/50 hover:text-white'
                }`}
              >
                {t.analyticsTabPerformance}
              </button>
              <button
                onClick={() => setActiveTab('syllabus')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                  activeTab === 'syllabus' ? 'bg-primary text-white shadow-md' : 'text-white/50 hover:text-white'
                }`}
              >
                {t.analyticsTabSyllabus}
              </button>
            </div>
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Dashboard Left Side Info */}
            <div className="md:col-span-4 flex flex-col justify-between space-y-6">
              
              <div className="grid grid-cols-1 gap-4 text-left">
                {/* Stat 1 */}
                <div className="bg-navy-light/40 border border-white/5 p-4 rounded-2xl flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/25 border border-primary/20 flex items-center justify-center text-primary text-blue-300">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/40 uppercase tracking-widest font-semibold">{t.analyticsMetric1}</span>
                    <span className="block text-lg font-black tracking-tight text-white">96.8%</span>
                  </div>
                </div>

                {/* Stat 2 */}
                <div className="bg-navy-light/40 border border-white/5 p-4 rounded-2xl flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/20 border border-accent/20 flex items-center justify-center text-accent">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/40 uppercase tracking-widest font-semibold">{t.analyticsMetric2}</span>
                    <span className="block text-lg font-black tracking-tight text-white">24 / 24</span>
                  </div>
                </div>

                {/* Stat 3 */}
                <div className="bg-navy-light/40 border border-white/5 p-4 rounded-2xl flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-secondary/20 border border-secondary/20 flex items-center justify-center text-secondary text-purple-300">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/40 uppercase tracking-widest font-semibold">{t.analyticsMetric3}</span>
                    <span className="block text-lg font-black tracking-tight text-white">91.4%</span>
                  </div>
                </div>
              </div>

              <div className="bg-navy-light/20 p-4 border border-white/5 rounded-2xl text-left">
                <span className="block text-xs font-bold text-accent mb-1 uppercase tracking-wide">Deepak Sir's Note:</span>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  Aditya is doing exceptionally well in Calculus. His speed in solving Limit theorems is top-tier. Suggesting focused JEE practice on Integral calculus next week.
                </p>
              </div>

            </div>

            {/* Dashboard Right Side Charts */}
            <div className="md:col-span-8 flex flex-col justify-center text-left">
              {activeTab === 'performance' ? (
                <div className="space-y-6">
                  <div className="flex justify-between items-center text-xs text-white/50 border-b border-white/5 pb-2 font-semibold uppercase tracking-wider">
                    <span>Topic name</span>
                    <div className="flex space-x-4">
                      <span className="flex items-center"><span className="w-2.5 h-2.5 rounded bg-blue-500 mr-1.5 inline-block" />Topper</span>
                      <span className="flex items-center"><span className="w-2.5 h-2.5 rounded bg-purple-500 mr-1.5 inline-block" />Student</span>
                      <span className="flex items-center"><span className="w-2.5 h-2.5 rounded bg-gray-500 mr-1.5 inline-block" />Avg</span>
                    </div>
                  </div>

                  <div className="space-y-5">
                    {performanceData.map((data, index) => (
                      <div key={index} className="space-y-2">
                        <span className="text-xs sm:text-sm font-semibold tracking-wide text-white/90 block">
                          {data.testName}
                        </span>
                        
                        {/* Custom Bar Plot */}
                        <div className="space-y-1.5 bg-navy-dark/40 p-3 border border-white/5 rounded-xl">
                          {/* Topper bar */}
                          <div className="flex items-center text-[10px] font-mono">
                            <span className="w-8 text-white/50">TOP:</span>
                            <div className="flex-grow bg-white/5 h-2 rounded-full overflow-hidden mr-3">
                              <motion.div 
                                className="bg-blue-500 h-full rounded-full"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${data.topper}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.1 }}
                              />
                            </div>
                            <span className="w-8 text-right text-blue-400 font-bold">{data.topper}%</span>
                          </div>

                          {/* Student bar */}
                          <div className="flex items-center text-[10px] font-mono">
                            <span className="w-8 text-white/50">YOU:</span>
                            <div className="flex-grow bg-white/5 h-2 rounded-full overflow-hidden mr-3">
                              <motion.div 
                                className="bg-purple-500 h-full rounded-full"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${data.student}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                              />
                            </div>
                            <span className="w-8 text-right text-purple-400 font-bold">{data.student}%</span>
                          </div>

                          {/* Average bar */}
                          <div className="flex items-center text-[10px] font-mono">
                            <span className="w-8 text-white/50">AVG:</span>
                            <div className="flex-grow bg-white/5 h-2 rounded-full overflow-hidden mr-3">
                              <motion.div 
                                className="bg-gray-500 h-full rounded-full"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${data.average}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                              />
                            </div>
                            <span className="w-8 text-right text-gray-400 font-bold">{data.average}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <h4 className="text-xs text-white/50 border-b border-white/5 pb-2 font-semibold uppercase tracking-wider">
                    Chapter Syllabus Mastery Status
                  </h4>
                  <div className="space-y-4">
                    {syllabusData.map((data, index) => (
                      <div key={index} className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-white/90">{data.chapter}</span>
                          <span className="font-bold text-white/80">{data.progress}%</span>
                        </div>
                        <div className="bg-navy-dark h-3 border border-white/5 rounded-full overflow-hidden p-0.5">
                          <motion.div 
                            className={`h-full rounded-full ${data.color}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${data.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
