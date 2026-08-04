import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { Star, Quote, Play, MessageSquareCode, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Testimonials: React.FC = () => {
  const { t } = useLanguage();
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [videoPlayTriggered, setVideoPlayTriggered] = useState(false);

  const reviews = [
    {
      quote: "Deepak Sir completely changed my fear of Calculus. His way of breaking down differential equations with geometrical representations made math my favorite subject. I scored 98% in my CBSE boards and cleared my JEE Mains with 99.4 percentile!",
      author: "Rahul Ranjan",
      role: "Student (Class 12th Batch)",
      rating: 5
    },
    {
      quote: "As a parent, I was worried about my son's preparations for engineering exams in Aurangabad. Deepak Sir took personal care, checked his homework daily, and kept me informed through the weekly test marks. Today, my son is studying in a top NIT.",
      author: "Manoj Kumar",
      role: "Parent of Saurav Kumar",
      rating: 5
    },
    {
      quote: "BSEB Mathematics syllabus feels vast, but Deepak Sir's Daily Practice Sheets (DPPs) make it extremely easy. We solve at least 20 questions daily, starting from basic board level to complex JEE level. His doubt sessions are lifesavers.",
      author: "Khushi Kumari",
      role: "Student (BSEB 12th Board)",
      rating: 5
    }
  ];

  const handleNext = () => {
    setActiveReviewIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-gray-50/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-primary tracking-wider uppercase mb-2">
            {t.testimonialsTitle}
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-navy tracking-tight">
            {t.testimonialsSubtitle}
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Testimonial slider / left */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8 text-left bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-xl">
            
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                {/* Quotes symbol */}
                <Quote className="w-10 h-10 text-primary/10 fill-current" />
                <div className="flex space-x-1">
                  {Array.from({ length: reviews[activeReviewIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              {/* Review Text block with animate presence */}
              <div className="min-h-[140px] flex items-center">
                <p className="text-gray-600 text-lg sm:text-xl font-light leading-relaxed italic">
                  "{reviews[activeReviewIndex].quote}"
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-6">
              <div>
                <span className="block font-extrabold text-navy text-base tracking-wide uppercase">
                  {reviews[activeReviewIndex].author}
                </span>
                <span className="block text-accent text-xs font-semibold mt-0.5">
                  {reviews[activeReviewIndex].role}
                </span>
              </div>

              {/* Slider Arrows */}
              <div className="flex space-x-2">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-150 hover:bg-gray-100 flex items-center justify-center font-bold text-navy cursor-pointer transition-colors"
                >
                  &larr;
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-150 hover:bg-gray-100 flex items-center justify-center font-bold text-navy cursor-pointer transition-colors"
                >
                  &rarr;
                </button>
              </div>
            </div>

          </div>

          {/* Video testimonial / right */}
          <div className="lg:col-span-5">
            <div className="w-full h-full min-h-[300px] rounded-3xl bg-navy-light text-white relative overflow-hidden p-8 flex flex-col justify-between shadow-2xl border border-white/5 group">
              
              {/* Formula decoration */}
              <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 100 100">
                <circle cx="20" cy="20" r="15" fill="none" stroke="white" strokeWidth="1" />
                <path d="M 0,80 Q 50,60 100,80" fill="none" stroke="white" strokeWidth="1" />
              </svg>

              <div className="flex justify-between items-start relative z-10">
                <span className="bg-accent text-white font-bold text-[10px] tracking-wider px-3 py-1 rounded-full uppercase">
                  Featured Review
                </span>
                <Sparkles className="w-5 h-5 text-accent" />
              </div>

              {/* Play symbol with interactive glow */}
              <div className="relative my-auto flex flex-col items-center justify-center space-y-4">
                <button
                  onClick={() => setVideoPlayTriggered(true)}
                  className="w-16 h-16 rounded-full bg-white text-navy flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all relative group cursor-pointer z-10"
                >
                  <Play className="w-6 h-6 text-primary fill-current ml-1" />
                  {/* Glowing ring animation */}
                  <span className="absolute -inset-2 rounded-full border-2 border-white/30 animate-ping group-hover:animate-none" />
                </button>
                <span className="text-white/80 font-bold text-xs uppercase tracking-widest relative z-10">
                  {t.testimonialsVideoPlaceholder}
                </span>
              </div>

              {/* Transcript snippet */}
              <div className="bg-navy-dark/60 p-4 border border-white/5 rounded-2xl text-left relative z-10">
                <span className="block text-[9px] font-extrabold text-blue-400 uppercase tracking-widest mb-1 flex items-center">
                  <MessageSquareCode className="w-3.5 h-3.5 mr-1" /> Video Transcript Snippet
                </span>
                <p className="text-white/60 text-[11px] font-light leading-relaxed italic">
                  "...Deepak Sir resolves doubts instantly. If you ask one question, he shows 3 different methods to solve it. It develops pure analytical thinking..."
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Video Modal Placeholder */}
      <AnimatePresence>
        {videoPlayTriggered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-navy border border-white/10 p-8 rounded-3xl max-w-md text-white text-center space-y-6 relative">
              <button
                onClick={() => setVideoPlayTriggered(false)}
                className="absolute top-4 right-4 text-white/60 hover:text-white font-bold cursor-pointer"
              >
                Close ×
              </button>
              
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto text-accent text-3xl font-bold">
                ✓
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-black tracking-wide uppercase">Mock Video Player</h3>
                <p className="text-white/60 text-sm font-light">
                  This mock player represents integration of a student testimonial video hosted on YouTube (@deepakmathematicsclasses).
                </p>
              </div>

              <div className="border-t border-white/5 pt-4">
                <a
                  href="https://www.youtube.com/@deepakmathematicsclasses"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex justify-center bg-accent text-white font-bold text-xs px-6 py-3 rounded-xl hover:bg-opacity-90 transition-all cursor-pointer"
                >
                  Visit YouTube Channel
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
