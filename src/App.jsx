import { useState } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import { I18nProvider } from './context/I18nContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Honors from './components/Honors';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FunEffects from './components/FunEffects';
import Companion from './components/Companion';

export default function App() {
  const [funMode, setFunMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('funMode') !== 'off';
    }
    return true;
  });

  const toggleFun = () => setFunMode(p => {
    const next = !p;
    localStorage.setItem('funMode', next ? 'on' : 'off');
    return next;
  });

  return (
    <HelmetProvider>
      <ThemeProvider>
        <I18nProvider>
          <div className={funMode ? 'container' : 'container calm'}>
            <Navbar funMode={funMode} onToggleFun={toggleFun} />
            <Hero animated={funMode} />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Honors />
            <Contact />
          </div>
          <Footer />
          <FunEffects enabled={funMode} />
          <Companion enabled={funMode} />
        </I18nProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}
