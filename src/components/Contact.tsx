import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageCircle
} from 'lucide-react';

const Facebook = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Youtube = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

export const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: 'board-11th',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    console.log('Enrollment inquiry sent:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', phone: '', email: '', course: 'board-11th', message: '' });
      setIsSubmitted(false);
    }, 4000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-10 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-primary tracking-wider uppercase mb-2">
            {t.contactTitle}
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-navy tracking-tight">
            {t.contactSubtitle}
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Details & Map (Left Side) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
            <div className="space-y-6">
              
              {/* Address card */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary flex-shrink-0 border border-primary/10">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-navy text-sm uppercase tracking-wider">{t.contactAddressTitle}</h4>
                  <p className="text-gray-500 text-sm font-light mt-1 leading-relaxed">
                    Nagabigha & Sinha College More,<br />
                    Aurangabad, Bihar, India — 824101
                  </p>
                </div>
              </div>

              {/* Phone card */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-accent/5 flex items-center justify-center text-accent flex-shrink-0 border border-accent/10">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-navy text-sm uppercase tracking-wider">{t.contactPhoneTitle}</h4>
                  <a href="tel:+919939920975" className="block text-gray-500 text-sm font-light mt-1 hover:text-primary transition-colors">
                    +91 99399 20975 (WhatsApp)
                  </a>
                  <a href="tel:+917903418738" className="block text-gray-500 text-sm font-light hover:text-primary transition-colors">
                    +91 79034 18738
                  </a>
                </div>
              </div>

              {/* Email card */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary flex-shrink-0 border border-secondary/10">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-navy text-sm uppercase tracking-wider">{t.contactEmailTitle}</h4>
                  <a href="mailto:deepakmathematicsclasses@gmail.com" className="block text-gray-500 text-sm font-light mt-1 hover:text-primary transition-colors">
                    deepakmathematicsclasses@gmail.com
                  </a>
                </div>
              </div>

              {/* Office Hours */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-green-500/5 flex items-center justify-center text-green-600 flex-shrink-0 border border-green-500/10">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-navy text-sm uppercase tracking-wider">{t.contactHoursTitle}</h4>
                  <p className="text-gray-500 text-sm font-light mt-1 leading-relaxed">
                    {t.contactHoursVal}
                  </p>
                </div>
              </div>

            </div>

            {/* Social channels */}
            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
              <span className="block text-xs font-bold text-navy uppercase tracking-wider mb-3">Join us on Social Media</span>
              <div className="flex space-x-3">
                <a
                  href="https://www.facebook.com/deepakmathematicsclasses"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md shadow-blue-600/10"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://www.youtube.com/@deepakmathematicsclasses"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md shadow-red-600/10"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/919939920975"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md shadow-green-500/10"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Interactive iframe Map */}
            <div className="w-full h-48 rounded-3xl overflow-hidden border border-gray-150 shadow-md relative group">
              <iframe
                title="Deepak Mathematics Classes Location"
                src="https://maps.google.com/maps?q=Deepak%20Mathematics%20Classes%20Nagabigha%20Sinha%20College%20More%20Aurangabad%20Bihar&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-none"
                allowFullScreen
                loading="lazy"
              />
              <div className="absolute bottom-2 right-2 bg-navy text-white text-[10px] font-bold px-3 py-1.5 rounded-lg opacity-85 hover:opacity-100 transition-opacity pointer-events-none">
                Sinha College Road & Nagabigha
              </div>
            </div>

          </div>

          {/* Admission Form (Right Side) */}
          <div className="lg:col-span-7 bg-gray-50 border border-gray-100 rounded-3xl p-8 md:p-10 shadow-xl text-left flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Student Name */}
                <div className="space-y-1.5">
                  <label className="text-navy font-bold text-xs uppercase tracking-wider">{t.contactFormName} *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3.5 text-sm outline-none transition-all"
                    placeholder="Enter Student Name"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="text-navy font-bold text-xs uppercase tracking-wider">{t.contactFormPhone} *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    pattern="[0-9]{10}"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3.5 text-sm outline-none transition-all"
                    placeholder="10-digit Mobile Number"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-navy font-bold text-xs uppercase tracking-wider">{t.contactFormEmail}</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3.5 text-sm outline-none transition-all"
                    placeholder="name@gmail.com"
                  />
                </div>

                {/* Select Course */}
                <div className="space-y-1.5">
                  <label className="text-navy font-bold text-xs uppercase tracking-wider">{t.contactFormCourse}</label>
                  <select
                    id="admission-course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3.5 text-sm outline-none transition-all cursor-pointer"
                  >
                    <option value="board-11th">Class 11th Foundation (Mathematics)</option>
                    <option value="board-12th">Class 12th Board & Competitive</option>
                    <option value="jee-ranker">IIT-JEE Ultimate Ranker Program</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-navy font-bold text-xs uppercase tracking-wider">{t.contactFormMsg}</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-white border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3.5 text-sm outline-none transition-all resize-none"
                  placeholder="Ask about batch timings, fee structures, or address details..."
                />
              </div>

              {/* Success Notification */}
              {isSubmitted && (
                <div className="bg-green-50 text-green-700 border border-green-200 rounded-xl p-4 text-xs sm:text-sm font-semibold flex items-center">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-2.5 animate-ping" />
                  <span>{t.contactFormSuccess}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center bg-accent hover:bg-opacity-95 text-white font-bold text-sm py-4 px-6 rounded-2xl shadow-lg shadow-accent/20 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
              >
                <span>{t.contactFormSubmit}</span>
                <Send className="w-4 h-4 ml-2" />
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
