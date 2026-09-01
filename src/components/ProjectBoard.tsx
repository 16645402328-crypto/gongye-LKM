import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Layers, Table, Info, Wind, Sun, Trees, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SafeImage from './SafeImage';
import { Project } from '../types';

interface ProjectBoardProps {
  project: Project;
}

export default function ProjectBoard({ project }: ProjectBoardProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = next, -1 = prev

  // Return specific slides/sheets config based on the project ID
  const getSlides = (id: string) => {
    switch (id) {
      case '01': // 奇遇小光 (儿童智能陪伴灯)
        return [
          {
            title: '设计细节与场景',
            subtitle: 'Details & Context',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/儿童夜灯 (2).jpg" 
                  alt="儿童夜灯 02" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: '人机工学与握持',
            subtitle: 'Ergonomics & Scale',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/儿童夜灯 (3).jpg" 
                  alt="儿童夜灯 03" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: '结构爆炸图与模组',
            subtitle: 'Exploded View & Structure',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/儿童夜灯 (4).jpg" 
                  alt="儿童夜灯 04" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: 'CMF工艺与色彩矩阵',
            subtitle: 'CMF & Color Variations',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/儿童夜灯 (5).jpg" 
                  alt="儿童夜灯 05" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: '交互体验与灯光模式',
            subtitle: 'Interaction & Lighting Modes',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/儿童夜灯 (6).jpg" 
                  alt="儿童夜灯 06" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: '全景展示与作品排版',
            subtitle: 'Comprehensive Showcase',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/儿童夜灯 (7).jpg" 
                  alt="儿童夜灯 07" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          }
        ];

      case '02': // 悠青出行
        return [
          {
            title: '概念定义与设计背景',
            subtitle: 'Concept & Context',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/共享电动车 (2).jpg" 
                  alt="共享电动车 02" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: '人机工程与骑行姿态',
            subtitle: 'Ergonomics & Riding Triangle',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/共享电动车 (3).jpg" 
                  alt="共享电动车 03" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: '车身结构与爆炸分解',
            subtitle: 'Chassis & Exploded Structure',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/共享电动车 (4).jpg" 
                  alt="共享电动车 04" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: '智能中控与交互系统',
            subtitle: 'Smart IoT & Digital Dashboard',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/共享电动车 (5).jpg" 
                  alt="共享电动车 05" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: '换电模组与头盔锁扣',
            subtitle: 'Battery Swap & Helmet Lock',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/共享电动车 (6).jpg" 
                  alt="共享电动车 06" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: 'CMF工艺与色彩方案',
            subtitle: 'CMF & Color Schemes',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/共享电动车 (7).jpg" 
                  alt="共享电动车 07" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: '场景效果与夜间骑行',
            subtitle: 'Context Rendering & Night View',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/共享电动车 (8).jpg" 
                  alt="共享电动车 08" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: '综合排版展示',
            subtitle: 'Comprehensive Presentation',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/共享电动车 (9).jpg" 
                  alt="共享电动车 09" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          }
        ];

      case '03': // 未来微宿
        return [
          {
            title: '作品排版图',
            subtitle: 'Portfolio Sheet',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/12-2.jpg" 
                  alt="12-2" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          }
        ];

      case '04': // 又见毗卢
        return [
          {
            title: '总效果图',
            subtitle: 'Overall Perspective',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/05-4.jpg" 
                  alt="05-4" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          }
        ];

      case '05': // 光语童匣 (奇遇小光包装与广告视觉)
        return [
          {
            title: '包装结构与视觉系统',
            subtitle: 'Packaging Structure & Visual System',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/奇遇小光包装-1.jpg" 
                  alt="奇遇小光包装-1" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: '商业广告与宣传海报',
            subtitle: 'Commercial Advertising & Visuals',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/奇遇小光广告.jpg" 
                  alt="奇遇小光广告" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          }
        ];

      case '06': // 瞬时华彩
        return [
          {
            title: '作品排版图 1',
            subtitle: 'Portfolio Sheet 1',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/07-2.jpg" 
                  alt="07-2" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          },
          {
            title: '作品排版图 2',
            subtitle: 'Portfolio Sheet 2',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/7-3.jpg" 
                  alt="7-3" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          }
        ];

      case '07': // 心相山水
        return [
          {
            title: '手绘作品',
            subtitle: 'Art Practice',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src="/08-2.jpg" 
                  alt="08-2" 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          }
        ];

      default:
        return [
          {
            title: '作品图片',
            subtitle: 'Project Image',
            render: () => (
              <div className="h-full w-full flex flex-col justify-center items-center p-1 sm:p-2 bg-white">
                <SafeImage 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full max-w-full h-auto max-h-[74vh] md:max-h-[80vh] object-contain block rounded-sm shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            )
          }
        ];
    }
  };

  const slides = getSlides(project.id);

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
            <Layers className="w-4 h-4 text-gray-700" />
            <span className="font-mono text-xs md:text-sm font-semibold text-gray-800 uppercase tracking-widest">
              PORTFOLIO SHEET
            </span>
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
