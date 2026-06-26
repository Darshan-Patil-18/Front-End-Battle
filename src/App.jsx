import { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Stats from './components/Stats';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionsRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);

    // Intersection Observer for section animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="progress-bar" style={{ width: `${scrollProgress}%` }} />

      {/* Page Structure */}
      <header>
        <Navbar />
      </header>

      <main>
        <Hero />
        <Features ref={(el) => (sectionsRef.current[0] = el)} />
        <Pricing ref={(el) => (sectionsRef.current[1] = el)} />
        <Stats ref={(el) => (sectionsRef.current[2] = el)} />
        <HowItWorks ref={(el) => (sectionsRef.current[3] = el)} />
      </main>

      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default App;
