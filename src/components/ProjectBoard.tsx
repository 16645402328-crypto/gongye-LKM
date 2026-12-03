import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Layers, Film } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SafeImage from './SafeImage';
import { Project } from '../types';
import { getProjectSlideImages } from '../utils/projectSlides';
import { resolveAssetUrl } from '../utils/assetPath';

interface ProjectBoardProps {
  project: Project;
}

export default function ProjectBoard({ project }: ProjectBoardProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = next, -1 = prev

  const slideItems = getProjectSlideImages(project);

  const slides = slideItems.map((item) => ({
    title: item.title,
    subtitle: item.subtitle,
    type: item.type || 'image',
    render: () => (
      <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
        {item.type === 'video' || item.video ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-1 sm:p-2">
            <video 
              src={resolveAssetUrl(item.video || item.image)}
              poster={resolveAssetUrl(item.image)}
              controls
              autoPlay
              muted
              loop
              playsInline
              className="w-auto max-w-full h-auto max-h-[72vh] md:max-h-[78vh] object-contain block rounded-sm shadow-md bg-black"
            />
          </div>
        ) : (
          <SafeImage 
            src={item.image} 
            alt={item.alt} 
            className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
            referrerPolicy="no-referrer" 
          />
        )}
      </div>
    )
  }));

  const nextSlide = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setDirection(1);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setDirection(-1);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -50 : 50,
      opacity: 0,
    })
  };

  const hasMultipleSlides = slides.length > 1;

  return (
    <div className="flex flex-col h-full space-y-3">
      {/* Slide Navigator Header */}
      <div className="shrink-0 flex justify-between items-center bg-gray-50/90 border border-gray-200 px-4 py-2 rounded-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            {slides[currentSlide]?.type === 'video' ? (
              <Film className="w-4 h-4 text-emerald-600" />
            ) : (
              <Layers className="w-4 h-4 text-gray-700" />
            )}
            <span className="font-mono text-xs md:text-sm font-semibold text-gray-800 uppercase tracking-widest">
              {slides[currentSlide]?.type === 'video' ? 'DEMO ANIMATION' : 'PORTFOLIO SHEET'}
            </span>
            {slides[currentSlide]?.type === 'video' && (
              <span className="hidden sm:inline-block px-1.5 py-0.5 bg-emerald-100 text-emerald-700 font-mono text-[10px] rounded-xs font-semibold">
                MP4 交互动画
              </span>
            )}
          </div>
          <span className="hidden sm:inline-block w-px h-3.5 bg-gray-300" />
          <div className="hidden sm:flex items-center gap-1.5 font-sans">
            <span className="text-xs md:text-sm font-bold text-gray-900">
              {slides[currentSlide]?.title}
            </span>
            {slides[currentSlide]?.subtitle && (
              <span className="text-xs text-gray-400 font-serif italic">
                / {slides[currentSlide]?.subtitle}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {hasMultipleSlides && (
            <button
              onClick={prevSlide}
              className="p-1.5 hover:bg-gray-200 text-gray-600 hover:text-black rounded-md transition-colors cursor-pointer"
              title="上一页 / Previous Sheet"
            >
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          )}
          <span className="font-mono text-xs md:text-sm text-gray-700 bg-white border border-gray-200 px-2.5 py-0.5 rounded-xs select-none font-semibold">
            {currentSlide + 1} / {slides.length}
          </span>
          {hasMultipleSlides && (
            <button
              onClick={nextSlide}
              className="p-1.5 hover:bg-gray-200 text-gray-600 hover:text-black rounded-md transition-colors cursor-pointer"
              title="下一页 / Next Sheet"
            >
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Dynamic Slide Stage with split-click navigation and transition */}
      <div className="flex-1 min-h-[500px] w-full relative transition-all duration-300 select-none overflow-hidden rounded-md border border-gray-200 bg-white flex flex-col justify-center items-center">
        {/* Animated Slide Content */}
        <div className="w-full h-full flex flex-col justify-center items-center">
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full h-full flex flex-col justify-center items-center"
            >
              {slides[currentSlide].render()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Floating circular button for previous slide */}
        {hasMultipleSlides && (
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-white/90 hover:bg-white text-gray-800 hover:text-black shadow-lg backdrop-blur-xs transition-all border border-gray-200 hover:scale-105 cursor-pointer flex items-center justify-center"
            title="上一页 / Previous Sheet"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {/* Floating circular button for next slide */}
        {hasMultipleSlides && (
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-white/90 hover:bg-white text-gray-800 hover:text-black shadow-lg backdrop-blur-xs transition-all border border-gray-200 hover:scale-105 cursor-pointer flex items-center justify-center"
            title="下一页 / Next Sheet"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
