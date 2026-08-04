import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const { t, language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqList: Record<'en' | 'hi', FAQItem[]> = {
    en: [
      {
        question: "What are the batch timings for Class 11th and 12th?",
        answer: "We run multiple batches to accommodate school hours. Morning batches run from 6:00 AM to 9:00 AM, and evening batches run from 3:00 PM to 7:00 PM. Contact our office for specific time slot availability."
      },
      {
        question: "Does the institute prepare students for both Boards and IIT-JEE?",
        answer: "Yes, our programs are integrated. We cover all topics starting from NCERT fundamentals for CBSE/BSEB boards, and then raise the difficulty level to JEE Main and Advanced problems in the same chapter sequence."
      },
      {
        question: "How are Daily Practice Sheets (DPPs) structured?",
        answer: "Every lecture is followed by a DPP containing 15-20 problems graded in level. Level-1 covers standard board questions, Level-2 has JEE Main multiple-choice questions, and Level-3 features advanced multiple-correct, matrix-match, and integer problems."
      },
      {
        question: "Can students clear doubts personally with Deepak Sir?",
        answer: "Absolutely. We have dedicated doubt-clearing sessions every afternoon where students can sit one-on-one with Deepak Sir to resolve questions from textbooks, sheets, or mock tests."
      },
      {
        question: "How do parents track their child's progress?",
        answer: "Every week we conduct offline mock tests. The marks are checked and sent directly to parents via SMS/WhatsApp. Parents can also schedule review meetings with Deepak Sir to discuss progress."
      }
    ],
    hi: [
      {
        question: "क्लास 11th और 12th के लिए बैच का समय क्या है?",
        answer: "हम स्कूल के समय को ध्यान में रखते हुए कई बैच चलाते हैं। सुबह के बैच 6:00 AM से 9:00 AM तक चलते हैं, और शाम के बैच 3:00 PM से 7:00 PM तक चलते हैं। विशिष्ट टाइम स्लॉट की उपलब्धता के लिए हमारे ऑफिस से संपर्क करें।"
      },
      {
        question: "क्या संस्थान बोर्ड परीक्षा और IIT-JEE दोनों की तैयारी करवाता है?",
        answer: "हाँ, हमारे कोर्सेज एकीकृत (integrated) हैं। हम CBSE/BSEB बोर्ड के लिए NCERT फंडामेंटल्स से शुरू करते हैं, और फिर उसी चैप्टर सीक्वेंस में JEE Main और Advanced स्तर तक लेकर जाते हैं।"
      },
      {
        question: "Daily Practice Sheets (DPPs) कैसे तैयार की जाती हैं?",
        answer: "प्रत्येक लेक्चर के बाद एक DPP दी जाती है जिसमें 15-20 सवाल होते हैं। Level-1 में बोर्ड परीक्षा के सवाल, Level-2 में JEE Main के बहुविकल्पीय प्रश्न, और Level-3 में Advanced स्तर के कठिन प्रश्न शामिल होते हैं।"
      },
      {
        question: "क्या छात्र सीधे Deepak Sir से डाउट क्लियर कर सकते हैं?",
        answer: "हाँ, बिल्कुल। हर दिन दोपहर में स्पेशल डाउट सेशन्स होते हैं जहाँ छात्र व्यक्तिगत रूप से Deepak Sir के साथ बैठकर स्टडी मटेरियल, किताबों या टेस्ट सीरीज के डाउट हल कर सकते हैं।"
      },
      {
        question: "अभिभावक अपने बच्चे की प्रगति को कैसे ट्रैक कर सकते हैं?",
        answer: "हर सप्ताह हम ऑफलाइन मॉक टेस्ट लेते हैं। टेस्ट के रिजल्ट सीधे WhatsApp/SMS के जरिए पेरेंट्स को भेजे जाते हैं। अभिभावक अपने बच्चे की प्रोग्रेस जानने के लिए Deepak Sir के साथ मीटिंग भी कर सकते हैं।"
      }
    ]
  };

  const currentFaq = faqList[language];

  return (
    <section id="faq" className="py-24 bg-gray-50/50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-primary tracking-wider uppercase mb-2">
            {t.faqTitle}
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-navy tracking-tight">
            {t.faqSubtitle}
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Accordions */}
        <div className="space-y-4 text-left">
          {currentFaq.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between font-bold text-navy text-sm sm:text-base cursor-pointer hover:bg-gray-50/50 transition-colors"
                >
                  <span className="flex items-center">
                    <HelpCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span>{item.question}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-accent flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 text-gray-500 text-xs sm:text-sm font-light leading-relaxed pl-14 border-t border-gray-50">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
