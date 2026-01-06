
import React, { useState, useEffect, useRef } from 'react';
import { X, Download, Move, Maximize, ZoomIn, ZoomOut } from 'lucide-react';
import { ImageAsset } from '../types';

interface ImageCardProps {
  image: ImageAsset;
  ratio: number;
  onRemove: () => void;
  onUpdate: (updates: Partial<ImageAsset>) => void;
  onDownload: () => void;
}

export const ImageCard: React.FC<ImageCardProps> = ({
  image,
  ratio,
  onRemove,
  onUpdate,
  onDownload,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = () => setIsDragging(true);
  
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      // Clamp values between 0 and 100
      onUpdate({
        offset: {
          x: Math.max(0, Math.min(100, x)),
          y: Math.max(0, Math.min(100, y)),
        },
      });
    };

    const handleGlobalMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', handleGlobalMouseMove);
      window.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, onUpdate]);

  return (
    <div 
      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Aspect Ratio Container */}
      <div 
        ref={containerRef}
        className="relative bg-slate-900 overflow-hidden cursor-move"
        style={{ paddingBottom: `${(1 / ratio) * 100}%` }}
        onMouseDown={handleMouseDown}
      >
        <div 
          className="absolute inset-0 flex items-center justify-center transition-transform duration-200 select-none"
          style={{
            transform: `scale(${image.scale})`,
          }}
        >
          <img
            src={image.previewUrl}
            alt={image.name}
            className="absolute w-full h-full object-cover pointer-events-none"
            style={{
              objectPosition: `${image.offset.x}% ${image.offset.y}%`,
            }}
          />
        </div>

        {/* Drag Helper Overlay */}
        {isDragging && (
          <div className="absolute inset-0 bg-blue-500/10 pointer-events-none flex items-center justify-center">
            <div className="bg-white/90 p-2 rounded-full shadow-lg">
              <Move className="text-blue-600" size={20} />
            </div>
          </div>
        )}

        {/* Grid Lines (Visual Helper) */}
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="border-[0.5px] border-white/20"></div>
            ))}
          </div>
        )}

        {/* Action Buttons Top */}
        <div className={`absolute top-2 right-2 flex gap-2 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <button
            onClick={(e) => { e.stopPropagation(); onRemove(); }}
            className="p-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-lg"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Info & Manual Controls */}
      <div className="p-4 bg-white border-t border-slate-100">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold text-slate-800 truncate pr-4" title={image.name}>
            {image.name}
          </p>
          <button
            onClick={onDownload}
            className="text-blue-600 hover:text-blue-700 transition-colors"
          >
            <Download size={16} />
          </button>
        </div>

        {/* Manual Adjustments */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <ZoomOut size={14} className="text-slate-400 shrink-0" />
            <input
              type="range"
              min="1"
              max="3"
              step="0.1"
              value={image.scale}
              onChange={(e) => onUpdate({ scale: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <ZoomIn size={14} className="text-slate-400 shrink-0" />
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
              Position: {Math.round(image.offset.x)}%, {Math.round(image.offset.y)}%
            </span>
            <button 
              onClick={() => onUpdate({ offset: { x: 50, y: 50 }, scale: 1 })}
              className="text-[10px] font-bold text-blue-600 hover:underline uppercase"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
