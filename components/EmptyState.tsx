
import React from 'react';
import { UploadCloud } from 'lucide-react';

interface EmptyStateProps {
  onUploadClick: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onUploadClick }) => {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-6 bg-white border-2 border-dashed border-slate-200 rounded-3xl text-center">
      <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
        <UploadCloud size={40} />
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-2">No images uploaded yet</h3>
      <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">
        Start by uploading your images. You can clip them to uniform ratios, adjust position, and download them all at once.
      </p>
      <button
        onClick={onUploadClick}
        className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 transform active:scale-95"
      >
        Choose Files
      </button>
    </div>
  );
};
