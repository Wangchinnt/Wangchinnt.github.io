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

export default function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <I18nProvider>
          <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 32px 120px', minHeight: '100vh' }}>
            <Navbar />
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Honors />
            <Contact />
            <Footer />
          </div>
        </I18nProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}
