import React, { useState } from 'react';
import { Eye, X, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  aspect: string;
  desc: string;
  img?: string;
}

export const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: 'Classroom Lectures',
      category: 'Session',
      aspect: 'aspect-square md:aspect-[4/3]',
      desc: 'Interactive lectures with conceptual chalkboard derivations.',
      img: '/banner.jpg'
    },
    {
      id: 2,
      title: 'Board Derivations of Calculus',
      category: 'Board-Work',
      aspect: 'aspect-video md:aspect-[3/4]',
      desc: 'Deepak Sir explaining limits and continuity formulas.',
      img: '/banner1.jpg'
    },
    {
      id: 3,
      title: 'Doubt Clearance Session',
      category: 'Mentorship',
      aspect: 'aspect-square md:aspect-square',
      desc: 'One-on-one personal interactions post-class.',
      img: '/profile1.jpg'
    },
    {
      id: 4,
      title: 'Weekly Mock Test Hall',
      category: 'Examination',
      aspect: 'aspect-[3/4] md:aspect-video',
      desc: 'Students attempting weekly mock examination in a disciplined environment.',
      img: '/profile.jpg'
    },
    {
      id: 5,
      title: "Topper's felicitation Ceremony",
      category: 'Celebration',
      aspect: 'aspect-video md:aspect-square',
      desc: 'Deepak Sir honors the district board rankers.',
      img: "/2022 topper's ruselts.jpg"
    },
    {
      id: 6,
      title: 'Daily Practice Worksheets',
      category: 'Material',
      aspect: 'aspect-square md:aspect-[4/3]',
      desc: 'Handcrafted math worksheet grids for home study.',
      img: '/deepak_sir_portrait.jpg'
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide inline-block mb-3">
            Campus Life
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-navy tracking-tight">
            Institute Gallery
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Masonry-like Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(idx)}
              className={`break-inside-avoid bg-navy-light text-white rounded-3xl overflow-hidden relative border border-white/5 cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 group ${item.aspect}`}
            >
              {/* If real image is present */}
              {item.img && (
                <img 
                  src={item.img} 
                  className="w-full h-full object-cover absolute inset-0 z-0 group-hover:scale-105 transition-transform duration-500" 
                  alt={item.title} 
                />
              )}

              {/* Graphic Placeholder / Text details overlay */}
              <div className={`absolute inset-0 flex flex-col justify-between p-6 z-10 transition-colors duration-300 ${
                item.img ? 'bg-gradient-to-t from-navy-dark/90 via-navy-dark/40 to-transparent group-hover:from-navy-dark/95' : 'bg-gradient-to-tr from-navy via-navy-light to-primary/40'
              }`}>
                
                {/* SVG math layout overlay - only show if there is no image */}
                {!item.img && (
                  <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 100 100">
                    <path d="M 0,50 L 100,50 M 50,0 L 50,100" stroke="white" strokeWidth="1" />
                    <circle cx="50" cy="50" r="25" fill="none" stroke="white" strokeWidth="1" />
                  </svg>
                )}

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
                  <div className="w-12 h-12 rounded-full bg-white text-navy flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                    <Eye className="w-5 h-5 text-primary" />
                  </div>
                </div>

                <div className="flex justify-between items-start relative z-10">
                  <span className="bg-white/15 text-white font-mono text-[9px] font-bold px-2.5 py-1 rounded-lg uppercase border border-white/10 backdrop-blur-sm">
                    {item.category}
                  </span>
                  <ImageIcon className="w-4 h-4 text-white/50" />
                </div>

                <div className="my-auto text-center p-4 relative z-10">
                  <span className="block font-sans text-[10px] text-white/55 uppercase tracking-widest mb-1">
                    {item.img ? 'Class Photo' : 'Official Photo'}
                  </span>
                  <span className="block font-bold text-sm text-white tracking-wide uppercase">
                    {item.title}
                  </span>
                </div>

                <div className="border-t border-white/10 pt-3 flex justify-between items-center text-[9px] text-white/70 font-mono relative z-10">
                  <span>DEEPAK MATHEMATICS</span>
                  <span>AURANGABAD</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-navy border border-white/10 max-w-2xl w-full rounded-3xl p-6 md:p-8 text-white relative text-left space-y-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full cursor-pointer z-20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Banner visual */}
              <div className="w-full aspect-video rounded-2xl bg-gradient-to-tr from-navy-dark via-navy-light to-primary/30 border border-white/5 relative overflow-hidden shadow-inner flex flex-col justify-center items-center">
                {galleryItems[selectedImage].img ? (
                  <img 
                    src={galleryItems[selectedImage].img} 
                    className="w-full h-full object-cover absolute inset-0 z-0" 
                    alt={galleryItems[selectedImage].title} 
                  />
                ) : (
                  <>
                    {/* Visual curves */}
                    <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 100 100">
                      <path d="M 0,20 Q 50,80 100,20" fill="none" stroke="white" strokeWidth="1" />
                      <path d="M 0,80 Q 50,20 100,80" fill="none" stroke="white" strokeWidth="1" />
                    </svg>
                    <div className="text-center relative z-10">
                      <span className="block font-mono text-xs text-white/40 uppercase tracking-widest mb-1">
                        Photo Placeholder
                      </span>
                      <span className="block font-black text-xl text-white tracking-wide uppercase leading-tight">
                        {galleryItems[selectedImage].title}
                      </span>
                      <span className="inline-block mt-4 bg-accent text-white font-bold text-xs px-4 py-1.5 rounded-full uppercase">
                        Official Gallery Asset
                      </span>
                    </div>
                  </>
                )}
              </div>

              <div className="space-y-2 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="bg-primary/20 text-blue-300 border border-primary/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                    {galleryItems[selectedImage].category}
                  </span>
                  <span className="text-white/40 text-xs font-mono">
                    Deepak Mathematics Classes, Aurangabad
                  </span>
                </div>
                <p className="text-white/80 text-sm sm:text-base font-light leading-relaxed pt-2">
                  {galleryItems[selectedImage].desc}
                </p>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
