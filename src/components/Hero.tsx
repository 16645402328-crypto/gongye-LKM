import React from 'react';
import { ArrowDown, Mail, Phone, MessageSquare, Award, BookOpen, BrainCircuit, Heart, ArrowUpRight } from 'lucide-react';
import { personalInfo, education, awards, skills, interests } from '../data';

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen bg-[#fafafa] pt-24 overflow-hidden flex flex-col justify-between">
      {/* Structural Minimalist Grid Overlay for Architectural feel */}
      <div className="absolute inset-0 pointer-events-none grid grid-cols-4 md:grid-cols-12 gap-6 px-6 md:px-12 opacity-5">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="h-full border-r border-gray-900" />
        ))}
      </div>

      {/* Decorative large typographic block resembling cover page */}
      <div className="absolute right-0 top-1/4 md:top-12 translate-x-12 md:translate-x-0 w-full max-w-[600px] select-none pointer-events-none transition-all">
        <h1 className="font-sans font-black text-[120px] md:text-[200px] leading-none text-right tracking-tighter uppercase shimmer-bg-text">
          PORT<br />FOLIO
        </h1>
      </div>

      {/* Hero Cover Top Part */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-12 md:pt-20 pb-16 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Cover Left text (Cover style page 1 details) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 z-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-gray-200 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[10px] tracking-widest text-gray-500 uppercase">
                  Available for Design Projects • 2026
                </span>
              </div>
              
              <h2 className="font-sans text-[36px] sm:text-[48px] md:text-[64px] font-light text-gray-900 leading-[1.1] tracking-tight">
                <span className="font-serif italic font-normal text-gray-500 mr-2">Personal &</span>
                <br className="hidden sm:inline" />
                Creative <span className="font-bold">Portfolio</span>
              </h2>
            </div>

            {/* Self-introduction & Mission */}
            <div className="space-y-4 max-w-xl">
              <div className="border-l-2 border-gray-950 pl-4 py-1">
                <p className="font-sans text-sm font-medium text-gray-850 leading-relaxed text-justify">
                  {personalInfo.introduction}
                </p>
                <p className="font-sans text-[11px] text-gray-400 leading-relaxed text-justify italic mt-1.5">
                  {personalInfo.englishIntroduction}
                </p>
              </div>
              <p className="font-sans text-xs text-gray-500 leading-relaxed text-justify">
                本作品集涵盖了我对产品概念设计、视觉传达排版美学、光影摄影与手绘写生等多元领域的探索，
                致力于通过理性的逻辑分析与感性的美学笔触，创造形式与功能和谐统一的优秀设计。
              </p>
            </div>

            {/* Quick Contacts Panel on Cover Page */}
            <div className="bg-white/60 backdrop-blur-xs border border-gray-150 p-4 rounded-md max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                  <Mail className="w-4 h-4 text-gray-500" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block font-mono text-[9px] text-gray-400 uppercase tracking-wider">电子邮箱 / Email</span>
                  <a href={`mailto:${personalInfo.email}`} className="font-mono text-xs font-bold text-gray-900 hover:underline block truncate">
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                  <Phone className="w-4 h-4 text-gray-500" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-gray-400 uppercase tracking-wider">联系电话 / Phone</span>
                  <span className="font-mono text-xs font-bold text-gray-900">{personalInfo.phone}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:col-span-2 border-t border-dashed border-gray-150 pt-3">
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                  <MessageSquare className="w-4 h-4 text-gray-500" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-gray-400 uppercase tracking-wider">微信联系 / WeChat</span>
                  <span className="font-mono text-xs font-bold text-gray-900">{personalInfo.wechat}</span>
                </div>
              </div>
            </div>

            {/* Custom Interactive Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-2.5 py-1 border border-gray-200 rounded-md font-mono text-[10px] text-gray-500 bg-white">
                # Product Design
              </span>
              <span className="px-2.5 py-1 border border-gray-200 rounded-md font-mono text-[10px] text-gray-500 bg-white">
                # Graphic Design
              </span>
              <span className="px-2.5 py-1 border border-gray-200 rounded-md font-mono text-[10px] text-gray-500 bg-white">
                # ENTJ Leader
              </span>
            </div>

            <div className="flex items-center gap-6 pt-2">
              <button
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-3 px-6 py-3 bg-gray-900 text-white font-sans text-sm tracking-wider hover:bg-gray-800 transition-all duration-300 rounded-xs shadow-xs cursor-pointer"
                id="hero-explore-works"
              >
                探索项目作品
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1" />
              </button>
            </div>
          </div>

          {/* Cover Right - Elegant cover graphic / layout */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] aspect-[3/4] bg-white border border-gray-200 p-8 shadow-md hover:shadow-xl transition-all duration-500 group rounded-xs overflow-hidden">
              {/* Cover Grid */}
              <div className="absolute inset-0 bg-radial from-transparent to-gray-50/50 opacity-50" />
              
              <div className="h-full flex flex-col justify-between relative z-10 border border-gray-100 p-6 bg-white/40 backdrop-blur-xs">
                <div>
                  <p className="font-mono text-[11px] tracking-widest text-gray-400 uppercase">
                    DESIGN PORTFOLIO
                  </p>
                  <p className="font-mono text-[9px] text-gray-400 tracking-wider">
                    HEBEI AGRICULTURAL UNIVERSITY
                  </p>
                </div>

                <div className="my-8">
                  <span className="font-sans font-black text-6xl leading-none text-gray-950 block uppercase tracking-tighter">
                    PORT
                  </span>
                  <span className="font-sans font-black text-6xl leading-none text-gray-950 block uppercase tracking-tighter">
                    FOLIO
                  </span>
                  <div className="h-1 w-16 bg-gray-900 mt-4" />
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="font-sans font-bold text-sm tracking-widest text-gray-900 uppercase">
                      {personalInfo.englishName}
                    </p>
                    <p className="font-sans text-xs text-gray-500">
                      刘柯梦 / 设计作品集
                    </p>
                  </div>
                  <p className="font-mono text-[10px] text-gray-400">
                    2023 - 2026
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Cover Bottom Metadata (Page 1 cover footer details) */}
      <div className="border-t border-gray-100 py-6 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-gray-400 font-mono text-[10px] tracking-widest uppercase">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <span>Design Portfolio</span>
            <span className="hidden sm:inline">•</span>
            <span>Hebei Agricultural University</span>
          </div>
          <div className="flex gap-4">
            <span>LIUKEMENG</span>
            <span>2023-2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
