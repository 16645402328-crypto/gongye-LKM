import React, { useState, useRef, useEffect } from 'react';
import { RefreshCw, UploadCloud, ZoomIn, ZoomOut, Maximize2, X, RotateCcw, Move } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetPath';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt?: string;
  className?: string;
  referrerPolicy?: any;
  fallbackTitle?: string;
  interactive?: boolean;
}

export default function SafeImage({ src, alt, className, fallbackTitle, interactive = true, ...props }: SafeImageProps) {
  const resolvedSrc = resolveAssetUrl(src);
  const [hasError, setHasError] = useState(false);

  // Reset error state when src changes
  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);
  
  // Inline Zoom States
  const [zoom, setZoom] = useState(1);
  const [transformOrigin, setTransformOrigin] = useState('center center');
  const [isHolding, setIsHolding] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Fullscreen Modal States
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [modalZoom, setModalZoom] = useState(1);
  const [modalPan, setModalPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const modalDragStart = useRef({ x: 0, y: 0 });
  const modalContainerRef = useRef<HTMLDivElement>(null);

  // Keyboard navigation for fullscreen exit
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        closeFullscreen();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  if (hasError || !resolvedSrc) {
    return (
      <div className="w-full min-h-[260px] flex flex-col justify-center items-center p-6 bg-gray-50 border border-dashed border-gray-200 rounded-sm text-center">
        <div className="p-3 bg-gray-100 rounded-full mb-3">
          <UploadCloud className="w-6 h-6 text-gray-400 animate-pulse" />
        </div>
        <h4 className="font-sans text-xs font-bold text-gray-800">
          {fallbackTitle || alt || '图片尚未就绪 / Image Not Ready'}
        </h4>
        <p className="font-sans text-[11px] text-gray-500 mt-2 max-w-sm leading-relaxed">
          图片未找到或加载失败（可能文件不存在、格式不正确或为空）。请确认在代码编辑器左侧文件树的 <code className="px-1 py-0.5 bg-gray-150 rounded text-[10px] font-mono text-gray-700">public/</code> 文件夹下存在该图片文件，或直接拖入/上传真实的 JPG/PNG 图片覆盖同名文件！
        </p>
        <p className="font-sans text-[10px] text-gray-400 mt-1 italic">
          (File is empty. Please upload your real image in the sidebar files tree to replace it.)
        </p>
        <button 
          onClick={() => setHasError(false)} 
          className="mt-3.5 px-3 py-1.5 bg-gray-900 text-white rounded-xs font-mono text-[9px] hover:bg-gray-800 flex items-center gap-1 cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" /> 重试刷新 / Reload Image
        </button>
      </div>
    );
  }

  // If not interactive, just render simple image
  if (!interactive) {
    return (
      <img
        src={resolvedSrc}
        alt={alt}
        className={className}
        onError={() => setHasError(true)}
        {...props}
      />
    );
  }

  // --- Inline Zoom Logic ---
  const updateOrigin = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    setTransformOrigin(`${x}% ${y}%`);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return; // Only left-click
    setIsHolding(true);
    setZoom(2.2);
    updateOrigin(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (zoom > 1) {
      updateOrigin(e.clientX, e.clientY);
    }
  };

  const handleMouseUpOrLeave = () => {
    if (isHolding) {
      setIsHolding(false);
      setZoom(1);
    }
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (zoom > 1) {
      setZoom(1);
      setIsHolding(false);
    } else {
      setZoom(2.2);
      updateOrigin(e.clientX, e.clientY);
    }
  };

  // --- Fullscreen Lightbox Logic ---
  const openFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFullscreen(true);
    setModalZoom(1.5); // Start zoomed in slightly to show power of fullscreen
    setModalPan({ x: 0, y: 0 });
  };

  const closeFullscreen = () => {
    setIsFullscreen(false);
    setModalZoom(1);
    setModalPan({ x: 0, y: 0 });
    setIsDragging(false);
  };

  const handleModalMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    setIsDragging(true);
    modalDragStart.current = { x: e.clientX - modalPan.x, y: e.clientY - modalPan.y };
  };

  const handleModalMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setModalPan({
      x: e.clientX - modalDragStart.current.x,
      y: e.clientY - modalDragStart.current.y,
    });
  };

  const handleModalMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const scaleFactor = 0.15;
    const direction = e.deltaY < 0 ? 1 : -1;
    const newZoom = Math.min(Math.max(modalZoom + direction * scaleFactor, 1), 5);
    setModalZoom(newZoom);
  };

  const adjustModalZoom = (factor: number) => {
    setModalZoom(prev => Math.min(Math.max(prev + factor, 1), 5));
  };

  const resetModal = () => {
    setModalZoom(1.2);
    setModalPan({ x: 0, y: 0 });
  };

  return (
    <>
      {/* 1. Main Display Container */}
      <div 
        ref={containerRef}
        className="relative overflow-hidden w-full h-full rounded-sm group select-none cursor-zoom-in"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onDoubleClick={handleDoubleClick}
      >
        {/* The Actual Image */}
        <img
          src={resolvedSrc}
          alt={alt}
          className={`${className} transition-transform duration-200 ease-out`}
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: transformOrigin,
          }}
          onError={() => setHasError(true)}
          {...props}
        />

        {/* Hover Controls Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 pointer-events-none transition-colors duration-200" />

        {/* Floating Instruction Overlay (top-center) */}
        <div className="absolute top-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10 hidden sm:block">
          <div className="bg-black/75 backdrop-blur-md text-white text-[10px] font-sans px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
            <Move className="w-3 h-3 text-emerald-400" />
            <span>长按或双击放大查看 | 按住平移</span>
            <span className="text-gray-400 font-mono">|</span>
            <span className="text-gray-300">Double Click / Hold to Zoom</span>
          </div>
        </div>

        {/* Floating Quick Action Buttons (top-right) */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button
            onClick={openFullscreen}
            className="p-2 bg-black/70 hover:bg-black/90 backdrop-blur-md text-white rounded-full shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer flex items-center justify-center"
            title="全屏深度查看 / Fullscreen HD Detail View"
          >
            <Maximize2 className="w-4 h-4 text-emerald-400" />
          </button>
        </div>

        {/* Zoom Level Indicator */}
        {zoom > 1 && (
          <div className="absolute bottom-3 left-3 bg-black/85 backdrop-blur-md text-white px-2.5 py-1 rounded-sm text-[9px] font-mono tracking-wider pointer-events-none z-10 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            ZOOM {zoom.toFixed(1)}x (双击还原 / Double Click to reset)
          </div>
        )}
      </div>

      {/* 2. Immersive HD Fullscreen Lightbox Modal */}
      {isFullscreen && (
        <div 
          className="fixed inset-0 bg-neutral-950/95 backdrop-blur-lg z-50 flex flex-col select-none"
          onClick={closeFullscreen}
        >
          {/* Header Bar */}
          <div 
            className="w-full bg-neutral-900/60 border-b border-white/5 backdrop-blur-md px-6 py-4 flex items-center justify-between z-10"
            onClick={e => e.stopPropagation()}
          >
            <div>
              <h3 className="font-sans font-medium text-sm text-neutral-100 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                {alt || fallbackTitle || '设计图纸详情 / HD Blueprint Detail'}
              </h3>
              <p className="font-mono text-[10px] text-neutral-400 mt-0.5">
                支持鼠标滚轮缩放、鼠标左键拖拽平移 | Use Mouse Wheel to Zoom & Drag to Pan
              </p>
            </div>
            
            <button
              onClick={closeFullscreen}
              className="p-2 hover:bg-white/10 rounded-full text-neutral-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Interactive Stage Canvas */}
          <div 
            ref={modalContainerRef}
            className={`flex-1 relative overflow-hidden flex items-center justify-center ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            onMouseDown={handleModalMouseDown}
            onMouseMove={handleModalMouseMove}
            onMouseUp={handleModalMouseUp}
            onMouseLeave={handleModalMouseUp}
            onWheel={handleWheel}
            onClick={e => e.stopPropagation()}
          >
            <img
              src={resolvedSrc}
              alt={alt}
              draggable={false}
              className="max-w-[90%] max-h-[85%] object-contain select-none transition-transform duration-75 ease-out rounded-xs"
              style={{
                transform: `translate(${modalPan.x}px, ${modalPan.y}px) scale(${modalZoom})`,
                transformOrigin: 'center center',
              }}
            />
          </div>

          {/* Floating HD Control Panel */}
          <div 
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-neutral-900/90 border border-white/10 backdrop-blur-md rounded-full px-5 py-2.5 flex items-center gap-5 shadow-2xl z-10"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-1 border-r border-white/10 pr-4">
              <button
                onClick={() => adjustModalZoom(-0.25)}
                disabled={modalZoom <= 1}
                className="p-1.5 rounded-full hover:bg-white/10 disabled:opacity-40 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                title="缩小 / Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              {/* Status Indicator */}
              <span className="font-mono text-xs text-neutral-100 min-w-[55px] text-center">
                {(modalZoom * 100).toFixed(0)}%
              </span>

              <button
                onClick={() => adjustModalZoom(0.25)}
                disabled={modalZoom >= 5}
                className="p-1.5 rounded-full hover:bg-white/10 disabled:opacity-40 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                title="放大 / Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={resetModal}
                className="p-1.5 rounded-full hover:bg-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-sans"
                title="恢复默认 / Reset View"
              >
                <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
                <span>重置 / Reset</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

