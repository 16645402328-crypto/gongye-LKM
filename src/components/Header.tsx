import React, { useState, useEffect } from 'react';
import { Menu, X, Compass } from 'lucide-react';
import { personalInfo } from '../data';

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: '首页', eng: 'Home' },
    { id: 'projects', label: '作品展示', eng: 'Works' },
    { id: 'contact', label: '联系方式', eng: 'Contact' },
  ];

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-md border-b border-gray-100 py-4 shadow-xs'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <button
          onClick={() => scrollToSection('hero')}
          className="flex items-center gap-2 group cursor-pointer text-left"
          id="nav-logo"
        >
          <div className="w-8 h-8 rounded-full border border-gray-900 flex items-center justify-center transition-transform duration-500 group-hover:rotate-180">
            <Compass className="w-4 h-4 text-gray-900" />
          </div>
          <div>
            <span className="font-mono text-sm tracking-widest font-bold uppercase text-gray-900">
              {personalInfo.englishName}
            </span>
            <span className="font-sans text-xs block text-gray-400 tracking-wider">
              {personalInfo.name}
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="group flex flex-col items-start text-left relative py-1 cursor-pointer"
              id={`nav-item-${item.id}`}
            >
              <span
                className={`font-sans text-sm tracking-wider transition-colors duration-200 ${
                  activeSection === item.id ? 'text-gray-900 font-medium' : 'text-gray-500 group-hover:text-gray-900'
                }`}
              >
                {item.label}
              </span>
              <span className="font-mono text-[10px] text-gray-400 tracking-widest uppercase transition-opacity duration-200 opacity-80">
                {item.eng}
              </span>
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] bg-gray-950 transition-all duration-300 ${
                  activeSection === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-gray-800 focus:outline-none hover:bg-gray-50 rounded-full transition-colors cursor-pointer"
          aria-label="Toggle Menu"
          id="mobile-menu-btn"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 top-[73px] bg-white z-30 transition-transform duration-300 md:hidden border-t border-gray-100 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col space-y-8 p-8 h-full bg-white">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="flex items-center justify-between py-3 border-b border-gray-50 text-left cursor-pointer"
              id={`mobile-nav-item-${item.id}`}
            >
              <div>
                <span
                  className={`block font-sans text-lg tracking-wider ${
                    activeSection === item.id ? 'text-gray-900 font-semibold' : 'text-gray-600'
                  }`}
                >
                  {item.label}
                </span>
                <span className="block font-mono text-xs text-gray-400 tracking-wider uppercase">
                  {item.eng}
                </span>
              </div>
              <div
                className={`w-2 h-2 rounded-full bg-gray-900 transition-opacity duration-300 ${
                  activeSection === item.id ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </button>
          ))}
          <div className="pt-12 border-t border-gray-50 flex flex-col gap-4">
            <p className="font-mono text-[10px] text-gray-400 tracking-wider uppercase">
              联系设计师 / CONTACT DESIGNER
            </p>
            <a href={`mailto:${personalInfo.email}`} className="font-sans text-sm text-gray-600 hover:text-black">
              {personalInfo.email}
            </a>
            <p className="font-sans text-sm text-gray-600">
              {personalInfo.phone}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
