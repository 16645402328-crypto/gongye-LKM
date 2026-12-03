import React, { useEffect } from 'react';
import { X, MapPin, Layers } from 'lucide-react';
import { Project } from '../types';
import ProjectBoard from './ProjectBoard';
import SafeImage from './SafeImage';
import { getProjectSlideImages } from '../utils/projectSlides';
import { resolveAssetUrl } from '../utils/assetPath';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const getCategoryLabelEnglish = (cat: string) => {
  switch (cat) {
    case 'Landscape': return 'Landscape Design';
    case 'Architecture': return 'Architectural Design';
    case 'ProductDesign': return 'Product Design';
    case 'PlanningDesign': return 'Planning Design';
    case 'OtherWorks': return 'Other Works';
    case 'GraphicDesign': return 'Graphic Design';
    default: return cat;
  }
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Prevent background scroll when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  if (!project) return null;

  const slideImages = getProjectSlideImages(project);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-gray-950/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container: Mobile full-screen / Desktop centered modal */}
      <div className="flex min-h-screen items-center justify-center p-0 sm:p-4 md:p-6">
        <div className="relative w-full max-w-[1560px] bg-white border-0 sm:border sm:border-gray-200 shadow-2xl rounded-none sm:rounded-xs overflow-hidden flex flex-col md:flex-row min-h-screen sm:min-h-0 sm:h-[92vh] sm:max-h-[940px]">
          
          {/* Close button (Fixed/Sticky on mobile, absolute on desktop) */}
          <button
            onClick={onClose}
            className="fixed sm:absolute top-3 right-3 sm:top-3.5 sm:right-3.5 z-50 p-2 sm:p-2.5 bg-white/95 border border-gray-200 text-gray-700 hover:text-black rounded-full shadow-lg transition-all hover:scale-105 cursor-pointer"
            aria-label="Close modal"
            id="close-project-modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* ========================================================= */}
          {/* MOBILE VIEW (< md): Vertical Continuous Flow Layout */}
          {/* ========================================================= */}
          <div className="md:hidden flex flex-col w-full bg-white h-screen overflow-y-auto">
            {/* Sticky Mobile Header */}
            <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 px-4 py-3 pr-14 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-gray-500 tracking-wider uppercase">
                  PROJECT / {project.number}
                </span>
                <span className="px-2 py-0.5 bg-gray-900 text-white font-mono text-[9px] tracking-wider uppercase rounded-sm font-medium">
                  {getCategoryLabelEnglish(project.category)}
                </span>
              </div>
            </div>

            {/* Mobile Info Body */}
            <div className="p-4 space-y-3.5 bg-gray-50/70 border-b border-gray-200">
              <div>
                <h3 className="font-sans text-xl font-bold text-gray-900 leading-tight">
                  {project.title}
                </h3>
                <p className="font-serif italic text-xs text-gray-500 mt-0.5">
                  {project.englishTitle}
                </p>
              </div>

              {/* Location */}
              <div className="flex items-center gap-1.5 text-gray-600 text-xs">
                <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <span className="font-sans font-medium">{project.location}</span>
              </div>

              {/* Description */}
              <div className="space-y-1 text-xs text-gray-600 leading-relaxed text-justify font-sans">
                <p>{project.description}</p>
                {project.englishDescription && (
                  <p className="text-[11px] text-gray-400 leading-relaxed italic mt-1">
                    {project.englishDescription}
                  </p>
                )}
              </div>

              {/* Tags */}
              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 bg-white border border-gray-200 text-gray-600 font-sans text-[10px] rounded-xs">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Continuous Vertical Gallery */}
            <div className="p-3 sm:p-4 space-y-6 pb-16 bg-gray-100/60">
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5 text-gray-700">
                  <Layers className="w-4 h-4 text-gray-600" />
                  <span className="font-mono text-xs font-bold tracking-wider uppercase">PORTFOLIO SHEETS</span>
                </div>
                <span className="text-[11px] font-mono text-gray-400">
                  共 {slideImages.length} 页展板 • 纵向滑动浏览
                </span>
              </div>

              {slideImages.map((slide, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-sm shadow-xs overflow-hidden">
                  <div className="bg-gray-50 px-3 py-2 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-sans text-xs font-bold text-gray-800">
                        {slideImages.length > 1 ? `${idx + 1}. ${slide.title}` : slide.title}
                      </span>
                      {slide.type === 'video' && (
                        <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-700 font-mono text-[9px] rounded-xs font-semibold">
                          MP4 动画演示
                        </span>
                      )}
                    </div>
                    {slideImages.length > 1 && (
                      <span className="font-mono text-[10px] text-gray-400">
                        {idx + 1} / {slideImages.length}
                      </span>
                    )}
                  </div>
                  <div className="p-1 sm:p-2 bg-white flex justify-center items-center">
                    {slide.type === 'video' || slide.video ? (
                      <video
                        src={resolveAssetUrl(slide.video || slide.image)}
                        poster={resolveAssetUrl(slide.image)}
                        controls
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-auto max-h-[75vh] object-contain block rounded-xs bg-black"
                      />
                    ) : (
                      <SafeImage
                        src={slide.image}
                        alt={slide.alt || slide.title}
                        className="w-full h-auto object-contain block rounded-xs"
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ========================================================= */}
          {/* DESKTOP / TABLET VIEW (>= md): Split Left/Right Layout */}
          {/* ========================================================= */}
          {/* Left Column: Visual Media & Metadata (Compact sidebar) */}
          <div className="hidden md:flex w-full md:w-[22%] lg:w-[20%] shrink-0 bg-gray-50/90 border-r border-gray-100 flex-col justify-between p-4 md:p-5 overflow-y-auto no-scrollbar">
            <div className="space-y-3.5">
              {/* Project number & Tag */}
              <div className="flex items-center justify-between gap-1.5 flex-wrap">
                <span className="font-mono text-xs font-semibold text-gray-500 tracking-widest uppercase">
                  PROJECT / {project.number}
                </span>
                <span className="px-2 py-0.5 bg-gray-900 text-white font-mono text-[9px] tracking-wider uppercase rounded-sm font-medium shadow-xs">
                  {getCategoryLabelEnglish(project.category)}
                </span>
              </div>

              {/* Title */}
              <div>
                <h3 className="font-sans text-base md:text-lg font-bold text-gray-900 leading-snug">
                  {project.title}
                </h3>
                <p className="font-serif italic text-[11px] text-gray-500 mt-0.5">
                  {project.englishTitle}
                </p>
              </div>

              {/* Main Media Preview */}
              <div className="aspect-[4/3] rounded-xs overflow-hidden border border-gray-200 shadow-xs relative group bg-white">
                <SafeImage
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-103"
                  fallbackTitle={`${project.title} 缩略图`}
                  interactive={false}
                />
              </div>

              {/* Detailed Specs Grid */}
              <div className="border-t border-b border-gray-200/70 py-2.5 font-sans">
                <div className="flex items-start gap-2 text-gray-700">
                  <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[8.5px] text-gray-400 uppercase tracking-wider">PROJECT TOPIC / LOCATION</p>
                    <p className="font-sans text-[11px] font-semibold text-gray-900 leading-snug mt-0.5">
                      {project.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5 text-[11px] text-gray-600 leading-relaxed text-justify font-sans">
                <p>
                  {project.description}
                </p>
                {project.englishDescription && (
                  <p className="text-[10px] text-gray-400 leading-relaxed text-justify italic font-sans mt-1">
                    {project.englishDescription}
                  </p>
                )}
              </div>

              {/* Tags */}
              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-1.5 py-0.5 bg-white border border-gray-200 text-gray-600 font-sans text-[10px] rounded-xs">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Contact Line */}
            <div className="pt-3 border-t border-gray-200/70 block mt-3">
              <p className="font-mono text-[8.5px] text-gray-400 tracking-wider uppercase">
                DESIGNER • LIU KEMENG
              </p>
            </div>
          </div>

          {/* Right Column: Portfolio Sheets (Expanded wide layout for Desktop & Tablet) */}
          <div className="hidden md:flex w-full md:w-[78%] lg:w-[80%] p-3 sm:p-5 md:p-6 overflow-hidden bg-white flex-col justify-between">
            <ProjectBoard project={project} />
          </div>

        </div>
      </div>
    </div>
  );
}
