
import React from 'react';
import { Box } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
            <Box size={24} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-tight">AssetPro</h1>
            <p className="text-xs font-medium text-slate-400">Batch Image Toolkit</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-semibold text-blue-600">Cropper</a>
          <a href="#" className="text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors">Optimizer</a>
          <a href="#" className="text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors">Bulk Rename</a>
        </nav>

        <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-[10px] font-bold text-slate-500 uppercase">Local Mode</span>
        </div>
      </div>
    </header>
  );
};
