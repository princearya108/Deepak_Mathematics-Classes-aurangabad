export interface TranslationDict {
  navHome: string;
  navAbout: string;
  navCourses: string;
  navMethodology: string;
  navResults: string;
  navTestimonials: string;
  navContact: string;
  heroTagline: string;
  heroHeadlineMain: string;
  heroHeadlineSub: string;
  heroDesc: string;
  ctaAdmission: string;
  ctaWhatsApp: string;
  ctaCall: string;
  ctaLearnMore: string;
  statFacultyTitle: string;
  statFacultyDesc: string;
  statBoardTitle: string;
  statBoardDesc: string;
  statJEETitle: string;
  statJEEDesc: string;
  statSuccessTitle: string;
  statSuccessDesc: string;
  aboutTitle: string;
  aboutSubtitle: string;
  aboutDesc1: string;
  aboutDesc2: string;
  aboutFacultyName: string;
  aboutFacultyTitle: string;
  aboutFacultyBio: string;
  whyChooseUsTitle: string;
  whyChooseUsSubtitle: string;
  whyConceptTitle: string;
  whyConceptDesc: string;
  whyProblemTitle: string;
  whyProblemDesc: string;
  whyPracticeTitle: string;
  whyPracticeDesc: string;
  whyTestsTitle: string;
  whyTestsDesc: string;
  whyAnalyticsTitle: string;
  whyAnalyticsDesc: string;
  whyDoubtsTitle: string;
  whyDoubtsDesc: string;
  coursesTitle: string;
  coursesSubtitle: string;
  courseDuration: string;
  courseHighlights: string;
  courseBtn: string;
  course11Name: string;
  course11Desc: string;
  course11Highlights: string[];
  course12Name: string;
  course12Desc: string;
  course12Highlights: string[];
  courseJEEName: string;
  courseJEEDesc: string;
  courseJEEHighlights: string[];
  methodologyTitle: string;
  methodologySubtitle: string;
  methodStep1Title: string;
  methodStep1Desc: string;
  methodStep2Title: string;
  methodStep2Desc: string;
  methodStep3Title: string;
  methodStep3Desc: string;
  methodStep4Title: string;
  methodStep4Desc: string;
  analyticsTitle: string;
  analyticsSubtitle: string;
  analyticsMetric1: string;
  analyticsMetric2: string;
  analyticsMetric3: string;
  analyticsTabPerformance: string;
  analyticsTabSyllabus: string;
  resultsTitle: string;
  resultsSubtitle: string;
  resultsRatio: string;
  resultsRatioDesc: string;
  resultsSelections: string;
  resultsSelectionsDesc: string;
  resultsTopperSuffix: string;
  testimonialsTitle: string;
  testimonialsSubtitle: string;
  testimonialsVideoPlaceholder: string;
  faqTitle: string;
  faqSubtitle: string;
  contactTitle: string;
  contactSubtitle: string;
  contactFormName: string;
  contactFormPhone: string;
  contactFormEmail: string;
  contactFormCourse: string;
  contactFormMsg: string;
  contactFormSubmit: string;
  contactFormSuccess: string;
  contactAddressTitle: string;
  contactPhoneTitle: string;
  contactEmailTitle: string;
  contactHoursTitle: string;
  contactHoursVal: string;
}

export const translations: Record<'en' | 'hi', TranslationDict> = {
  en: {
    navHome: "Home",
    navAbout: "About Us",
    navCourses: "Courses",
    navMethodology: "Methodology",
    navResults: "Results",
    navTestimonials: "Testimonials",
    navContact: "Admission",
    heroTagline: "Premier Mathematics Institute in Aurangabad",
    heroHeadlineMain: "Master the Art of",
    heroHeadlineSub: "Mathematics",
    heroDesc: "Empowering minds for IIT-JEE Main, Advanced, CBSE, and Bihar Board (BSEB). Experience concept-driven learning, rigorous practice, and proven results under the expert guidance of Deepak Sir.",
    ctaAdmission: "Apply for Admission",
    ctaWhatsApp: "Chat on WhatsApp",
    ctaCall: "Call Now",
    ctaLearnMore: "Explore Methodology",
    statFacultyTitle: "Deepak Sir",
    statFacultyDesc: "Expert Mathematics Faculty",
    statBoardTitle: "98%+",
    statBoardDesc: "Highest Board Score",
    statJEETitle: "150+",
    statJEEDesc: "IIT-JEE Selections",
    statSuccessTitle: "10+",
    statSuccessDesc: "Years of Academic Excellence",
    aboutTitle: "About Our Institute",
    aboutSubtitle: "Building the Foundation of Mathematical Rigor",
    aboutDesc1: "Deepak Mathematics Classes has been the beacon of premium mathematics education in Aurangabad, Bihar. Founded with a vision to make complex mathematics accessible, we blend deep conceptual explanations with high-intensity practice sheets to help students excel in both competitive and board examinations.",
    aboutDesc2: "We don't believe in rote memorization. Our pedagogy is centered around building logical reasoning and analytical skills, ensuring that students can tackle any math problem—from school textbooks to the demanding IIT-JEE Advanced papers.",
    aboutFacultyName: "Deepak Sir",
    aboutFacultyTitle: "Founder & Head Faculty (Mathematics)",
    aboutFacultyBio: "With over a decade of dedicated experience in mentoring students for competitive examinations, Deepak Sir is renowned for his crystal-clear teaching methods, personal student care, and unique approach to solving complex Calculus, Algebra, and Coordinate Geometry problems. Under his mentorship, hundreds of local students have secured top ranks in BSEB, CBSE, and IIT-JEE.",
    whyChooseUsTitle: "Why Choose Us?",
    whyChooseUsSubtitle: "What Makes Our Coaching Elite",
    whyConceptTitle: "Concept Based Teaching",
    whyConceptDesc: "We build mathematical understanding from first principles, ensuring students master the 'why' before the 'how'.",
    whyProblemTitle: "Problem Solving Sessions",
    whyProblemDesc: "Dedicated interactive problem-solving classes with multiple methods to solve complex questions.",
    whyPracticeTitle: "Daily Practice Sheets (DPPs)",
    whyPracticeDesc: "Handcrafted, structured homework assignments ranging from basic board level to challenging JEE questions.",
    whyTestsTitle: "Weekly Mock Tests",
    whyTestsDesc: "Regular chapter-wise tests and comprehensive full-syllabus mock exams designed to simulate real exam environments.",
    whyAnalyticsTitle: "Performance Analytics",
    whyAnalyticsDesc: "Detailed tracking of mock test performance to identify strengths and highlight key focus areas.",
    whyDoubtsTitle: "Personal Doubt Sessions",
    whyDoubtsDesc: "Direct one-on-one accessibility with Deepak Sir to resolve questions and clarify doubts post-class.",
    coursesTitle: "Our Premium Programs",
    coursesSubtitle: "Tailored Courses for Academic & Competitive Triumph",
    courseDuration: "Duration",
    courseHighlights: "Course Highlights",
    courseBtn: "Enroll Now",
    course11Name: "Class 11th Foundation (Mathematics)",
    course11Desc: "Lay a rock-solid foundation in Calculus, Coordinate Geometry, and Algebra. Essential for board exams and starting the IIT-JEE prep journey.",
    course11Highlights: [
      "Full Board (CBSE & BSEB) + JEE Main Syllabus Coverage",
      "Focus on core concepts like Functions, Trigonometry, and Logarithms",
      "Special classes for Bihar Board mathematical phrasing",
      "Regular doubt clearing sessions"
    ],
    course12Name: "Class 12th Board & Competitive (Mathematics)",
    course12Desc: "Deep-dive into Calculus, Vectors, 3D Geometry, and Probability. Optimized for board exams (100/100 target) and competitive prep.",
    course12Highlights: [
      "Targeted Board preparation with complete previous-year-question analysis",
      "Integration of JEE Main level problems along with Board exercises",
      "12th board test series and customized formula quick-revision notes",
      "Special mock exams based on Bihar Board and CBSE patterns"
    ],
    courseJEEName: "IIT-JEE Ultimate Ranker Program",
    courseJEEDesc: "An intensive program designed exclusively for JEE Main & Advanced aspirants. Master advanced problem-solving techniques and shortcuts.",
    courseJEEHighlights: [
      "Rigorous practice of advanced Calculus, Algebra, and Coordinate Geometry",
      "Solving high-difficulty JEE Advanced previous-year papers",
      "Speed, accuracy, and examination temperament coaching",
      "Weekly Computer-Based Mock Tests simulating real JEE exam screen"
    ],
    methodologyTitle: "Our Teaching Methodology",
    methodologySubtitle: "A Step-by-Step Approach to Mathematics Mastery",
    methodStep1Title: "Conceptual Lecture",
    methodStep1Desc: "Every topic begins with basic conceptual analysis. Diagrams, graphs, and interactive visualizations are used to show the geometry of equations.",
    methodStep2Title: "Structured Practice (DPP)",
    methodStep2Desc: "Students receive Daily Practice Sheets (DPPs) graded in levels: Level-1 (Board), Level-2 (JEE Main), Level-3 (JEE Advanced) to build confidence.",
    methodStep3Title: "Performance Testing",
    methodStep3Desc: "Weekly offline tests check retention. Real-time feedback and discussion of answers help plug gaps immediately.",
    methodStep4Title: "Doubt & Revision Support",
    methodStep4Desc: "Special one-on-one doubt slots with Deepak Sir, combined with revision classes before board and JEE exam sessions.",
    analyticsTitle: "Student Analytics Portal",
    analyticsSubtitle: "Technology-Driven Progress Monitoring Preview",
    analyticsMetric1: "Avg Attendance",
    analyticsMetric2: "Mock Tests Attempted",
    analyticsMetric3: "Concept Mastery Index",
    analyticsTabPerformance: "Mock Test Analytics",
    analyticsTabSyllabus: "Syllabus Progress Tracker",
    resultsTitle: "Exemplary Results",
    resultsSubtitle: "Celebrating Our Outstanding Mathematical Achievements",
    resultsRatio: "92%",
    resultsRatioDesc: "Success Rate in Boards",
    resultsSelections: "150+",
    resultsSelectionsDesc: "IIT-JEE & NIT Selects",
    resultsTopperSuffix: "Rank",
    testimonialsTitle: "What Parents & Students Say",
    testimonialsSubtitle: "Real Reviews from Deepak Mathematics Classes Family",
    testimonialsVideoPlaceholder: "Watch Student Success Video Testimonial",
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "All You Need to Know About Admissions and Batches",
    contactTitle: "Get Admission & Inquire",
    contactSubtitle: "Start Your Mathematics Journey Today",
    contactFormName: "Your Name",
    contactPhoneTitle: "Call Us",
    contactEmailTitle: "Email Us",
    contactAddressTitle: "Our Center",
    contactHoursTitle: "Office Hours",
    contactHoursVal: "8:00 AM - 7:00 PM (Monday - Sunday)",
    contactFormPhone: "Phone Number",
    contactFormEmail: "Email (Optional)",
    contactFormCourse: "Select Course",
    contactFormMsg: "Your Message/Inquiry",
    contactFormSubmit: "Submit Admission Inquiry",
    contactFormSuccess: "Thank you! Deepak Sir's office will contact you shortly."
  },
  hi: {
    navHome: "होम",
    navAbout: "हमारे बारे में",
    navCourses: "कोर्सेज",
    navMethodology: "टीचिंग पद्धति",
    navResults: "परिणाम",
    navTestimonials: "प्रशंसापत्र",
    navContact: "एडमिशन",
    heroTagline: "औरंगाबाद का सर्वश्रेष्ठ Mathematics संस्थान",
    heroHeadlineMain: "Master the Art of",
    heroHeadlineSub: "Mathematics",
    heroDesc: "IIT-JEE Main, Advanced, CBSE और बिहार बोर्ड (BSEB) की तैयारी के लिए छात्रों को सशक्त बनाना। Deepak Sir के एक्सपर्ट मार्गदर्शन में Concept-Driven लर्निंग, कठोर प्रैक्टिस और बेहतरीन रिजल्ट्स का अनुभव करें।",
    ctaAdmission: "एडमिशन के लिए अप्लाई करें",
    ctaWhatsApp: "WhatsApp पर चैट करें",
    ctaCall: "अभी कॉल करें",
    ctaLearnMore: "टीचिंग पद्धति जानें",
    statFacultyTitle: "Deepak Sir",
    statFacultyDesc: "Expert Mathematics Faculty",
    statBoardTitle: "98%+",
    statBoardDesc: "सर्वोच्च Board Score",
    statJEETitle: "150+",
    statJEEDesc: "IIT-JEE Selections",
    statSuccessTitle: "10+",
    statSuccessDesc: "वर्षों का शैक्षणिक अनुभव",
    aboutTitle: "संस्थान के बारे में",
    aboutSubtitle: "गणितीय सटीकता और समझ की नींव",
    aboutDesc1: "Deepak Mathematics Classes औरंगाबाद, बिहार में प्रीमियम गणितीय शिक्षा का प्रमुख केंद्र रहा है। हमारा मुख्य विज़न गणित के कठिन से कठिन Concepts को आसान बनाना है। हम छात्रों को बोर्ड और प्रतियोगी परीक्षाओं में अव्वल बनाने के लिए गहन कॉन्सेप्ट स्पष्टीकरण और उच्च-स्तरीय Practice Sheets का मिश्रण प्रदान करते हैं।",
    aboutDesc2: "हम रटने पर विश्वास नहीं करते हैं। हमारी टीचिंग मुख्य रूप से लॉजिकल रीजनिंग और एनालिटिकल स्किल्स विकसित करने पर केंद्रित है, जिससे छात्र स्कूल पाठ्यपुस्तकों से लेकर कठिन IIT-JEE Advanced स्तर के गणितीय प्रश्नों को हल कर सकें।",
    aboutFacultyName: "Deepak Sir",
    aboutFacultyTitle: "Founder & Head Faculty (Mathematics)",
    aboutFacultyBio: "प्रतियोगी परीक्षाओं के लिए छात्रों को तैयार करने का 10 से अधिक वर्षों का अनुभव रखने वाले Deepak Sir अपनी स्पष्ट शिक्षण शैली, व्यक्तिगत ध्यान और Calculus, Algebra और Coordinate Geometry के मुश्किल सवालों को सरल ट्रिक्स से हल करने के लिए जाने जाते हैं। उनके मार्गदर्शन में औरंगाबाद के सैकड़ों छात्रों ने BSEB, CBSE और IIT-JEE में उत्कृष्ट रैंक हासिल की है।",
    whyChooseUsTitle: "हमें क्यों चुनें?",
    whyChooseUsSubtitle: "क्या हमारे कोचिंग को सबसे बेहतर बनाता है",
    whyConceptTitle: "Concept Based Teaching",
    whyConceptDesc: "हम गणित की समझ को बिल्कुल बेसिक थ्योरी से शुरू करते हैं ताकि छात्रों को 'कैसे' से पहले 'क्यों' का कॉन्सेप्ट समझ आए।",
    whyProblemTitle: "Problem Solving Sessions",
    whyProblemDesc: "कठिन सवालों को कई अलग-अलग तरीकों से हल करने के लिए स्पेशल इंटरएक्टिव प्रॉब्लम-सॉल्विंग क्लासेस।",
    whyPracticeTitle: "Daily Practice Sheets (DPPs)",
    whyPracticeDesc: "बोर्ड स्तर से लेकर चुनौतीपूर्ण JEE स्तर तक के गृह-कार्य के लिए विशेष रूप से तैयार की गई प्रैक्टिस शीट्स।",
    whyTestsTitle: "Weekly Mock Tests",
    whyTestsDesc: "वास्तविक परीक्षा जैसा माहौल देने के लिए साप्ताहिक चैप्टर-वाइज टेस्ट और फुल-सिलेबस मॉक एग्जाम्स।",
    whyAnalyticsTitle: "Performance Analytics",
    whyAnalyticsDesc: "मॉक टेस्ट में छात्रों की प्रगति को ट्रैक करना, उनकी ताकत और कमजोरियों का विश्लेषण कर रिपोर्ट देना।",
    whyDoubtsTitle: "Personal Doubt Sessions",
    whyDoubtsDesc: "क्लास के बाद सीधे Deepak Sir से आमने-सामने बातचीत कर अपने डाउट और सवालों को तुरंत हल करने की सुविधा।",
    coursesTitle: "हमारे प्रीमियम प्रोग्राम्स",
    coursesSubtitle: "बोर्ड और प्रतियोगी परीक्षाओं में सफलता के लिए तैयार कोर्सेज",
    courseDuration: "अवधि",
    courseHighlights: "कोर्स की विशेषताएं",
    courseBtn: "अभी इनरोल करें",
    course11Name: "Class 11th Foundation (Mathematics)",
    course11Desc: "Calculus, Coordinate Geometry और Algebra की एक मजबूत बुनियाद तैयार करें। यह बोर्ड परीक्षा और IIT-JEE की तैयारी की शुरुआत के लिए अत्यंत महत्वपूर्ण है।",
    course11Highlights: [
      "Full Board (CBSE & BSEB) + JEE Main सिलेबस का पूरा कवरेज",
      "Functions, Trigonometry, और Logarithms जैसे मुख्य कॉन्सेप्ट्स पर विशेष ध्यान",
      "बिहार बोर्ड परीक्षा पैटर्न और शब्दावली के लिए विशेष क्लासेस",
      "नियमित रूप से डाउट क्लीयरिंग सेशन्स"
    ],
    course12Name: "Class 12th Board & Competitive (Mathematics)",
    course12Desc: "Calculus, Vectors, 3D Geometry और Probability का गहन अध्ययन। बोर्ड परीक्षा (100/100 लक्ष्य) और कॉम्पिटिटिव एग्जाम्स के लिए अनुकूलित कोर्स।",
    course12Highlights: [
      "पिछले वर्षों के प्रश्नों (PYQs) के विश्लेषण के साथ लक्षित बोर्ड परीक्षा की तैयारी",
      "बोर्ड सिलेबस के साथ-साथ JEE Main स्तर के सवालों का एकीकरण",
      "12वीं बोर्ड टेस्ट सीरीज और त्वरित रिवीजन के लिए खास फॉर्मूला नोट्स",
      "बिहार बोर्ड (BSEB) और CBSE पैटर्न पर आधारित स्पेशल मॉक एग्जाम्स"
    ],
    courseJEEName: "IIT-JEE Ultimate Ranker Program",
    courseJEEDesc: "JEE Main और Advanced के उम्मीदवारों के लिए विशेष रूप से डिज़ाइन किया गया एक गहन कार्यक्रम। एडवांस प्रॉब्लम सॉल्विंग और शॉर्टकट ट्रिक्स सीखें।",
    courseJEEHighlights: [
      "एडवांस Calculus, Algebra और Coordinate Geometry का कठोर अभ्यास",
      "JEE Advanced के सबसे कठिन पिछले वर्षों के प्रश्नपत्रों को हल करना",
      "परीक्षा हॉल में स्पीड, एक्यूरेसी और सही मानसिकता बनाने के लिए कोचिंग",
      "साप्ताहिक Computer-Based Mock Tests (CBT) जो वास्तविक JEE परीक्षा स्क्रीन का अनुभव देते हैं"
    ],
    methodologyTitle: "हमारी टीचिंग पद्धति",
    methodologySubtitle: "Mathematics में महारत हासिल करने का एक व्यवस्थित तरीका",
    methodStep1Title: "Conceptual Lecture",
    methodStep1Desc: "हर टॉपिक बुनियादी वैचारिक विश्लेषण से शुरू होता है। समीकरणों के ज्यामिति को दिखाने के लिए डायग्राम्स और ग्राफ़ का उपयोग किया जाता है।",
    methodStep2Title: "Structured Practice (DPP)",
    methodStep2Desc: "छात्रों को लेवल-वाइज प्रैक्टिस शीट्स दी जाती हैं: Level-1 (Board), Level-2 (JEE Main), Level-3 (JEE Advanced) ताकि क्रमिक विकास हो सके।",
    methodStep3Title: "Performance Testing",
    methodStep3Desc: "साप्ताहिक ऑफलाइन टेस्ट के जरिए छात्र की सीखने की क्षमता जांची जाती है। त्वरित फीडबैक से कमजोरियों को तुरंत सुधारा जाता है।",
    methodStep4Title: "Doubt & Revision Support",
    methodStep4Desc: "Deepak Sir के साथ स्पेशल डाउट स्लॉट, परीक्षा से पहले नियमित रूप से रिवीजन और फॉर्मूला याद रखने के सेशन्स।",
    analyticsTitle: "Student Analytics Portal",
    analyticsSubtitle: "तकनीक-आधारित प्रोग्रेस मॉनिटरिंग का एक डेमो प्रीव्यू",
    analyticsMetric1: "औसत उपस्थिति",
    analyticsMetric2: "मॉक टेस्ट का प्रयास",
    analyticsMetric3: "कॉन्सेप्ट मास्टरी इंडेक्स",
    analyticsTabPerformance: "मॉक टेस्ट एनालिसिस",
    analyticsTabSyllabus: "सिलेबस प्रोग्रेस ट्रैकर",
    resultsTitle: "असाधारण परीक्षा परिणाम",
    resultsSubtitle: "हमारे छात्रों के शानदार गणितीय उपलब्धियों का उत्सव",
    resultsRatio: "92%",
    resultsRatioDesc: "बोर्ड परीक्षा में सफलता दर",
    resultsSelections: "150+",
    resultsSelectionsDesc: "IIT-JEE और NIT में चयन",
    resultsTopperSuffix: "रैंक",
    testimonialsTitle: "अभिभावकों और छात्रों की राय",
    testimonialsSubtitle: "Deepak Mathematics Classes परिवार के वास्तविक अनुभव",
    testimonialsVideoPlaceholder: "छात्रों की सफलता का वीडियो प्रशंसापत्र देखें",
    faqTitle: "अक्सर पूछे जाने वाले प्रश्न (FAQs)",
    faqSubtitle: "एडमिशन और बैच टाइमिंग के बारे में आवश्यक जानकारी",
    contactTitle: "एडमिशन और पूछताछ",
    contactSubtitle: "आज ही गणित के सफर की शुरुआत करें",
    contactFormName: "आपका नाम",
    contactPhoneTitle: "हमें कॉल करें",
    contactEmailTitle: "हमें ईमेल करें",
    contactAddressTitle: "हमारा सेंटर",
    contactHoursTitle: "ऑफिस का समय",
    contactHoursVal: "सुबह 8:00 - शाम 7:00 बजे तक (सोमवार - रविवार)",
    contactFormPhone: "फ़ोन नंबर",
    contactFormEmail: "ईमेल (वैकल्पिक)",
    contactFormCourse: "कोर्स चुनें",
    contactFormMsg: "आपकी पूछताछ / संदेश",
    contactFormSubmit: "एडमिशन पूछताछ जमा करें",
    contactFormSuccess: "धन्यवाद! Deepak Sir का कार्यालय आपसे जल्द ही संपर्क करेगा।"
  }
};
export type Language = 'en' | 'hi';
export type TranslationKey = keyof TranslationDict;
