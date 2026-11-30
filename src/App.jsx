import React, { useEffect } from 'react';
import { Provider, useSelector } from 'react-redux';
import { motion, useScroll, useSpring } from 'framer-motion';
import store from './store/store.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Expertise from './components/Expertise.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Certificates from './components/Certificates.jsx';
import ContactUs from './components/ContactUs.jsx';
import Footer from './components/Footer.jsx';

function AppContent() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const themeMode = useSelector((state) => state.theme.mode);

  useEffect(() => {
    const root = document.documentElement;
    const dark = themeMode === 'dark';
    root.classList.toggle('dark', dark);
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#121510' : '#F7F5EF');
  }, [themeMode]);

  return (
    <div className="relative w-full min-h-screen bg-bg text-ink">
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-accent origin-left"
        style={{ scaleX, zIndex: 'var(--z-toast)' }}
        aria-hidden="true"
      />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[1200] btn btn-accent btn-sm"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Expertise />
        <Projects />
        <Skills />
        <Experience />
        <Certificates />
        <ContactUs />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
