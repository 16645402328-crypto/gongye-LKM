import React, { useState, useRef, useEffect } from 'react';
import { LayoutGrid, Eye, Layers, Palette, ChevronLeft, ChevronRight, Box } from 'lucide-react';
import { Category, Project } from '../types';
import { projects } from '../data';
import SafeImage from './SafeImage';

interface ProjectsProps {
  onProjectSelect: (project: Project) => void;
}

const getCategoryLabel = (cat: string) => {
  switch (cat) {
    case 'ProductDesign': return '产品设计';
    case 'GraphicDesign': return '平面设计';
    case 'OtherWorks': return '其他作品';
    default: return cat;
  }
};

export default function Projects({ onProjectSelect }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const categories: { id: Category; label: string; eng: string; icon: any }[] = [
    { id: 'All', label: '全部作品', eng: 'All Works', icon: LayoutGrid },
    { id: 'ProductDesign', label: '产品设计', eng: 'Product Design', icon: Box },
    { id: 'GraphicDesign', label: '平面设计', eng: 'Graphic Design', icon: Layers },
    { id: 'OtherWorks', label: '其他作品', eng: 'Other Works', icon: Palette },
  ];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  // Scroll handler to update progress, active index, and arrow button states
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 15);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 15);
      
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll > 0) {
        setScrollProgress((scrollLeft / maxScroll) * 100);
      } else {
        setScrollProgress(0);
      }

      // Calculate current active slide index based on the child nearest to container left edge
      const children = Array.from(scrollContainerRef.current.children) as HTMLElement[];
      if (children.length > 0) {
        let closestIndex = 0;
        let minDistance = Infinity;
        const containerLeft = scrollContainerRef.current.getBoundingClientRect().left;

        children.forEach((child, idx) => {
          const rect = child.getBoundingClientRect();
          const distance = Math.abs(rect.left - containerLeft);
          if (distance < minDistance) {
            minDistance = distance;
            closestIndex = idx;
          }
        });
        setActiveIndex(closestIndex);
      }
    }
  };

  // Reset scroll to start when category changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
    setActiveIndex(0);
    // Give state a brief moment to update before checking scroll
    const timer = setTimeout(handleScroll, 100);
    return () => clearTimeout(timer);
  }, [selectedCategory]);

  // Hook scroll event
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll, { passive: true });
      // Call once initially to set starting state
      handleScroll();
      
      // Also listen to window resize as it affects clientWidth
      window.addEventListener('resize', handleScroll);
    }
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('resize', handleScroll);
    };
  }, [filteredProjects]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      // Scroll by roughly 1 card width + gap (310px card width + 24px gap = 334px)
      const scrollAmount = clientWidth > 640 ? 334 : clientWidth * 0.78;
      const targetScroll = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  const scrollToProject = (index: number) => {
    if (scrollContainerRef.current) {
      const children = Array.from(scrollContainerRef.current.children) as HTMLElement[];
      if (children[index]) {
        // Smoothly scroll to align the selected card at the start of container
        const container = scrollContainerRef.current;
        const targetScroll = children[index].offsetLeft - 24; // padding offset
        container.scrollTo({
          left: targetScroll,
          behavior: 'smooth'
        });
        setActiveIndex(index);
      }
    }
  };

  return (
    <section id="projects" className="py-24 bg-[#fafafa] border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-12 pb-8 border-b border-gray-100">
          <span className="font-mono text-xs text-gray-400 tracking-widest uppercase block mb-2">
            02 / SELECTED WORKS
          </span>
          <h2 className="font-sans text-3xl font-light tracking-tight text-gray-900">
            项目与作品展示 <span className="font-serif italic font-normal text-gray-400">Design Works</span>
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`group flex items-center gap-3 px-5 py-3 border rounded-xs transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-gray-900 border-gray-900 text-white shadow-xs'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-gray-900 hover:text-gray-900 shadow-2xs'
                }`}
                id={`filter-tab-${cat.id}`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-gray-400 group-hover:text-gray-900'}`} />
                <div className="text-left">
                  <span className="block font-sans text-xs font-semibold leading-tight">{cat.label}</span>
                  <span className={`block font-mono text-[9px] tracking-wider uppercase leading-none mt-0.5 ${isSelected ? 'text-gray-300' : 'text-gray-400'}`}>
                    {cat.eng}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Horizontal Projects Slider Container with side-overlay triangle buttons */}
        <div className="relative group/slider">
          
          {/* Left Solid Triangle Button */}
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute -left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white text-gray-800 hover:text-black shadow-lg hover:shadow-xl border border-gray-200 transition-all duration-300 flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95"
              title="向左滑动 / Previous Works"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current transform translate-x-[-1px]">
                <path d="M16 5l-8 7 8 7z" />
              </svg>
            </button>
          )}

          {/* Right Solid Triangle Button */}
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute -right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white text-gray-800 hover:text-black shadow-lg hover:shadow-xl border border-gray-200 transition-all duration-300 flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95"
              title="向右滑动 / Next Works"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current transform translate-x-[1px]">
                <path d="M8 5l8 7-8 7z" />
              </svg>
            </button>
          )}

          {/* Horizontal Projects Slider */}
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-6 pt-2 scroll-smooth snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                onClick={() => onProjectSelect(project)}
                className="snap-start shrink-0 w-[72vw] sm:w-[290px] md:w-[310px] bg-white border border-gray-150 rounded-2xl overflow-hidden hover:shadow-lg hover:border-gray-400 transition-all duration-500 group flex flex-col justify-between cursor-pointer"
                id={`project-card-${project.id}`}
              >
                
                {/* Card Image and Interactive Overlay */}
                <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden border-b border-gray-100">
                  <SafeImage
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-103 transition-all duration-750"
                    fallbackTitle={`${project.title} 封面图片`}
                    interactive={false}
                  />
                  
                  {/* Visual Number on cover */}
                  <div className="absolute top-4 left-4 font-mono text-xs text-white bg-gray-950 px-2.5 py-1 rounded-full backdrop-blur-xs shadow-xs z-10 transition-colors group-hover:bg-red-800">
                    {project.number}
                  </div>

                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    {/* Category & Year */}
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-gray-400 tracking-wider uppercase">
                        {getCategoryLabel(project.category)}
                      </span>
                      <span className="text-gray-400 font-semibold">{project.year}</span>
                    </div>

                    {/* Title & Location */}
                    <div>
                      <h3 className="font-sans text-base font-bold text-gray-900 group-hover:text-red-900 transition-colors line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="font-serif italic text-[11px] text-gray-400 mt-0.5 line-clamp-1">
                        {project.englishTitle}
                      </p>
                      <p className="font-sans text-[11px] text-gray-500 mt-2 flex items-center gap-1.5 bg-gray-50 border border-gray-100 p-2 rounded-lg">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
                        <span className="truncate">{project.location}</span>
                      </p>
                    </div>

                    {/* Description snippet */}
                    <p className="font-sans text-xs text-gray-600 line-clamp-3 leading-relaxed mt-2 pt-2 border-t border-gray-50">
                      {project.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="mt-4 pt-4 border-t border-gray-150 flex flex-wrap gap-1.5">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 bg-gray-50 border border-gray-150 text-[10px] text-gray-500 font-sans rounded-full hover:bg-gray-100 hover:text-gray-900 transition-colors"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Bottom Circular Pagination Dots */}
        <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-center">
          
          {/* Pagination Circular Dots */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filteredProjects.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={project.id}
                  onClick={() => scrollToProject(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? 'w-6 bg-gray-900 shadow-xs' 
                      : 'w-2.5 bg-gray-200 hover:bg-gray-400'
                  }`}
                  title={`跳转至项目 ${project.number}`}
                />
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

