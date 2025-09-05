import { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import BackgroundSelector from '@/components/BackgroundSelector';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [showBackgroundSelector, setShowBackgroundSelector] = useState(false);

  useEffect(() => {
    // Check if we should show background selector from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('select-background') === 'true') {
      setShowBackgroundSelector(true);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      const scrollY = window.scrollY;

      let currentSection = 'home';
      sections.forEach(section => {
        const sectionTop = (section as HTMLElement).offsetTop - 100;
        if (scrollY >= sectionTop) {
          currentSection = section.getAttribute('id') || 'home';
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBackgroundSelect = (imageUrl: string) => {
    // Store the selected background in localStorage for persistence
    localStorage.setItem('selectedBackground', imageUrl);
    // Remove the URL parameter and reload to show portfolio with new background
    window.history.replaceState({}, '', window.location.pathname);
    window.location.reload();
  };

  if (showBackgroundSelector) {
    return <BackgroundSelector onSelect={handleBackgroundSelect} />;
  }

  return (
    <div className="bg-background text-foreground font-sans antialiased">
      <Navigation activeSection={activeSection} />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </div>
  );
}
