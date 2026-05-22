import React, { useEffect, Suspense } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { TechnicalArsenal } from './components/TechnicalArsenal';
import { ChatbotWidget } from './components/ChatbotWidget';

// Lazy load route components
const Projects = React.lazy(() => import('./components/Projects').then(module => ({ default: module.Projects })));
const Services = React.lazy(() => import('./components/Services').then(module => ({ default: module.Services })));
const Contact = React.lazy(() => import('./components/Contact').then(module => ({ default: module.Contact })));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Pages
const HomePage = () => (
  <>
    <Hero />
    <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center">Loading Services...</div>}>
      <Services />
    </Suspense>
    <TechnicalArsenal />
    <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center">Loading Projects...</div>}>
      <Projects />
    </Suspense>
    <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center">Loading Contact...</div>}>
      <Contact />
    </Suspense>
  </>
);

const LoadingFallback = () => <div className="min-h-screen flex items-center justify-center text-primary">Loading...</div>;

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col font-sans text-white bg-background selection:bg-primary selection:text-white">
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={
                <div className="pt-20 container mx-auto px-6">
                  <div className="py-20 text-center">
                    <h1 className="text-4xl font-bold mb-4">About Me</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto mb-12">
                      I am a passionate AI Engineer and Full-Stack Developer with a deep love for creating intelligent, scalable, and user-centric web applications. With expertise in Next.js, React, and Python, I bridge the gap between complex algorithms and beautiful user interfaces.
                    </p>
                    <TechnicalArsenal />
                  </div>
                </div>
              } />
              <Route path="/projects" element={<div className="pt-20"><Projects /></div>} />
              <Route path="/services" element={<div className="pt-20"><Services /></div>} />
              <Route path="/contact" element={<div className="pt-20"><Contact /></div>} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <ChatbotWidget />
      </div>
    </Router>
  );
};

export default App;
