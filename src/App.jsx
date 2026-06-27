import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Footer from './components/Footer/Footer';
import IntroOverlay from './components/IntroOverlay';

const About          = lazy(() => import('./components/About/About'));
const Skills         = lazy(() => import('./components/Skills/Skills'));
const Projects       = lazy(() => import('./components/Projects/Projects'));
const Experience     = lazy(() => import('./components/Experience/Experience'));
const Certifications = lazy(() => import('./components/Certifications/Certifications'));

const Loader = () => (
  <div className="flex items-center justify-center py-32">
    <div
      className="w-7 h-7 rounded-full border-2 border-gray-100 border-t-sky-500 animate-spin"
    />
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <IntroOverlay />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<Loader />}>
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
