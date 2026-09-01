import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSection, setActiveSection] = useState('hero');

  // Track active section using IntersectionObserver
  useEffect(() => {
    const sections = ['hero', 'projects', 'contact'];
    const observers = sections.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: '-30% 0px -40% 0px', // Trigger when section occupies the middle of the viewport
        }
      );
      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) {
          obs.observer.unobserve(obs.element);
        }
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased selection:bg-gray-100 selection:text-black">
      {/* Dynamic Navigation */}
      <Header activeSection={activeSection} />

      {/* Main Single Page Sections */}
      <main>
        {/* Cover Page & Introduction */}
        <Hero />

        {/* Portfolios Gallery Showcase */}
        <Projects onProjectSelect={(proj) => setSelectedProject(proj)} />

        {/* Contact panel */}
        <Contact />
      </main>

      {/* Dynamic Detail Sheet Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Sticky Minimalist Footer */}
      <Footer />
    </div>
  );
}
