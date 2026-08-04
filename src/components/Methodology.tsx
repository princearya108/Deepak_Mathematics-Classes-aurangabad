import React from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'framer-motion';
import { BookOpen, FileSpreadsheet, ClipboardCheck, MessageSquareCode } from 'lucide-react';

export const Methodology: React.FC = () => {
  const { t } = useLanguage();

  const steps = [
    {
      step: '01',
      icon: <BookOpen className="w-6 h-6 text-primary" />,
      title: t.methodStep1Title,
      desc: t.methodStep1Desc,
      color: 'bg-primary/5 text-primary border-primary/20'
    },
    {
      step: '02',
      icon: <FileSpreadsheet className="w-6 h-6 text-accent" />,
      title: t.methodStep2Title,
      desc: t.methodStep2Desc,
      color: 'bg-accent/5 text-accent border-accent/20'
    },
    {
      step: '03',
      icon: <ClipboardCheck className="w-6 h-6 text-secondary" />,
      title: t.methodStep3Title,
      desc: t.methodStep3Desc,
      color: 'bg-secondary/5 text-secondary border-secondary/20'
    },
    {
      step: '04',
      icon: <MessageSquareCode className="w-6 h-6 text-green-500" />,
      title: t.methodStep4Title,
      desc: t.methodStep4Desc,
      color: 'bg-green-500/5 text-green-500 border-green-500/20'
    }
  ];

  return (
    <section id="methodology" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-10 left-10 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-primary tracking-wider uppercase mb-2">
            {t.methodologyTitle}
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-navy tracking-tight">
            {t.methodologySubtitle}
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connecting line on desktop */}
          <div className="hidden lg:block absolute top-1/3 left-8 right-8 h-0.5 bg-gray-100 -z-10" />

          {steps.map((item, idx) => (
            <motion.div
              key={idx}
              className="bg-white rounded-3xl border border-gray-100 p-8 text-left shadow-lg shadow-gray-100/50 hover:shadow-xl hover:border-primary/10 transition-all flex flex-col justify-between relative group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
            >
              
              {/* Step number watermark */}
              <div className="absolute top-4 right-6 font-mono text-5xl font-black text-gray-50 group-hover:text-primary/5 select-none pointer-events-none transition-colors">
                {item.step}
              </div>

              <div>
                {/* Icon box */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${item.color}`}>
                  {item.icon}
                </div>

                <h3 className="font-extrabold text-navy text-lg mt-6 mb-3 leading-tight group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Decorative accent dot on bottom */}
              <div className="w-2.5 h-2.5 rounded-full bg-accent mt-6 opacity-0 group-hover:opacity-100 transition-opacity" />

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
