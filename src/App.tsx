import { LanguageProvider } from './components/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeatureBanner } from './components/FeatureBanner';
import { About } from './components/About';
import { Courses } from './components/Courses';
import { Methodology } from './components/Methodology';
import { AnalyticsPreview } from './components/AnalyticsPreview';
import { Results } from './components/Results';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function AppContent() {
  return (
    <div className="min-h-screen bg-white text-navy flex flex-col justify-between selection:bg-accent selection:text-white">
      {/* Premium Navbar with Language switch */}
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section with floating symbols */}
        <Hero />

        {/* Recreated Banner Section */}
        <FeatureBanner />

        {/* About Faculty & Institute */}
        <About />

        {/* Premium Courses Grid */}
        <Courses />

        {/* Step-by-Step Teaching Flow */}
        <Methodology />

        {/* Technology-Driven Student Dashboard mock */}
        <AnalyticsPreview />

        {/* Results panels & Topper gallery */}
        <Results />

        {/* Parent & Student Reviews slider */}
        <Testimonials />

        {/* Lightbox responsive masonry gallery */}
        <Gallery />

        {/* Detailed FAQ list */}
        <FAQ />

        {/* Admission inquiry forms & location mapping */}
        <Contact />
      </main>

      {/* Structured Footer */}
      <Footer />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
