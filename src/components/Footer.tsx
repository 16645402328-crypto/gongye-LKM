import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Copyright Info */}
          <div className="text-center md:text-left space-y-2">
            <p className="font-mono text-[10px] tracking-widest uppercase text-gray-500">
              © {new Date().getFullYear()} {personalInfo.englishName}. ALL RIGHTS RESERVED.
            </p>
          </div>

          {/* Quick Info & Action */}
          <div className="flex items-center gap-6">
            <span className="font-mono text-[9px] tracking-widest text-gray-600 uppercase hidden sm:inline">
              DESIGNED IN MODERN MINIMALIST MODE
            </span>
            <button
              onClick={scrollToTop}
              className="p-3 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-gray-700 text-white rounded-full shadow-lg transition-all cursor-pointer"
              aria-label="Scroll to top"
              id="scroll-to-top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
