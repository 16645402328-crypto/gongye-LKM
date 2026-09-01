import React, { useEffect } from 'react';
import { X, MapPin } from 'lucide-react';
import { Project } from '../types';
import ProjectBoard from './ProjectBoard';
import SafeImage from './SafeImage';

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

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-gray-950/40 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="flex min-h-screen items-center justify-center p-2 sm:p-4 md:p-6">
        <div className="relative w-full max-w-[1560px] bg-white border border-gray-200 shadow-2xl rounded-xs overflow-hidden flex flex-col md:flex-row h-[92vh] max-h-[940px]">
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 z-50 p-2 bg-white/95 border border-gray-200 text-gray-500 hover:text-black rounded-full shadow-md transition-all hover:scale-105 cursor-pointer"
            aria-label="Close modal"
            id="close-project-modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Visual Media & Metadata (Compact sidebar) */}
          <div className="w-full md:w-[22%] lg:w-[20%] shrink-0 bg-gray-50/90 border-r border-gray-100 flex flex-col justify-between p-4 md:p-5 overflow-y-auto no-scrollbar">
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
            <div className="pt-3 border-t border-gray-200/70 hidden md:block mt-3">
              <p className="font-mono text-[8.5px] text-gray-400 tracking-wider uppercase">
                DESIGNER • LIU KEMENG
              </p>
            </div>
          </div>

          {/* Right Column: Portfolio Sheets (Expanded wide layout) */}
          <div className="w-full md:w-[78%] lg:w-[80%] p-3 sm:p-5 md:p-6 overflow-hidden bg-white flex flex-col justify-between">
            <ProjectBoard project={project} />
          </div>

        </div>
      </div>
    </div>
  );
}
