
import React, { useState, useCallback, useRef } from 'react';
import { 
  Upload, 
  Trash2, 
  Download, 
  Maximize2, 
  Minimize2, 
  Layers, 
  Image as ImageIcon,
  Settings,
  ChevronRight,
  Monitor
} from 'lucide-react';
import { ImageAsset, AspectRatio, PRESET_RATIOS } from './types';
import { ImageCard } from './components/ImageCard';
import { Header } from './components/Header';
import { EmptyState } from './components/EmptyState';

const App: React.FC = () => {
  const [images, setImages] = useState<ImageAsset[]>([]);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(PRESET_RATIOS[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    // Explicitly cast to File[] or type the callback parameter to fix 'unknown' type inference issues
    const newImages: ImageAsset[] = Array.from(files).map((file: File) => {
      const url = URL.createObjectURL(file);
      return {
        id: Math.random().toString(36).substr(2, 9),
        file,
        previewUrl: url,
        name: file.name,
        width: 0,
        height: 0,
        offset: { x: 50, y: 50 }, // Initial focus center
        scale: 1,
      };
    });

    setImages((prev) => [...prev, ...newImages]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImage = (id: string) => {
    setImages((prev) => {
      const filtered = prev.filter((img) => img.id !== id);
      const removed = prev.find((img) => img.id === id);
      if (removed) URL.revokeObjectURL(removed.previewUrl);
      return filtered;
    });
  };

  const clearAll = () => {
    images.forEach((img) => URL.revokeObjectURL(img.previewUrl));
    setImages([]);
  };

  const updateImageSettings = (id: string, updates: Partial<ImageAsset>) => {
    setImages((prev) => prev.map((img) => img.id === id ? { ...img, ...updates } : img));
  };

  const downloadImage = async (image: ImageAsset) => {
    const canvas = document.createElement('canvas');
    const img = new Image();
    img.src = image.previewUrl;
    
    await new Promise((resolve) => {
      img.onload = resolve;
    });

    const targetRatio = aspectRatio.value;
    let drawWidth, drawHeight;

    // Calculate dimensions based on target aspect ratio and image orientation
    if (img.width / img.height > targetRatio) {
      drawHeight = img.height;
      drawWidth = img.height * targetRatio;
    } else {
      drawWidth = img.width;
      drawHeight = img.width / targetRatio;
    }

    // Apply scale factor (if user adjusted)
    drawWidth /= image.scale;
    drawHeight /= image.scale;

    canvas.width = drawWidth;
    canvas.height = drawHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Calculate source coordinates based on offset (0-100 range)
    const sourceX = (img.width - drawWidth) * (image.offset.x / 100);
    const sourceY = (img.height - drawHeight) * (image.offset.y / 100);

    ctx.drawImage(img, sourceX, sourceY, drawWidth, drawHeight, 0, 0, drawWidth, drawHeight);

    const link = document.createElement('a');
    link.download = `cropped-${image.name}`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const downloadAll = async () => {
    setIsProcessing(true);
    for (const image of images) {
      await downloadImage(image);
      // Small delay to prevent browser download blocking
      await new Promise(r => setTimeout(r, 300));
    }
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        {/* Controls Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
              <Layers size={16} /> Aspect Ratio
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESET_RATIOS.map((ratio) => (
                <button
                  key={ratio.label}
                  onClick={() => setAspectRatio(ratio)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    aspectRatio.label === ratio.label
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {ratio.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileUpload}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200"
            >
              <Upload size={18} />
              Upload Images
            </button>
            
            {images.length > 0 && (
              <button
                onClick={downloadAll}
                disabled={isProcessing}
                className={`flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 ${
                  isProcessing ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <Download size={18} />
                {isProcessing ? 'Exporting...' : 'Export All'}
              </button>
            )}
          </div>
        </div>

        {/* Assets Grid */}
        {images.length === 0 ? (
          <EmptyState onUploadClick={() => fileInputRef.current?.click()} />
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <ImageIcon size={20} className="text-blue-600" />
                Assets <span className="text-slate-400 font-normal">({images.length})</span>
              </h2>
              <button
                onClick={clearAll}
                className="text-sm font-medium text-red-500 hover:text-red-600 flex items-center gap-1 transition-colors"
              >
                <Trash2 size={16} /> Clear All
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {images.map((img) => (
                <ImageCard
                  key={img.id}
                  image={img}
                  ratio={aspectRatio.value}
                  onRemove={() => removeImage(img.id)}
                  onUpdate={(updates) => updateImageSettings(img.id, updates)}
                  onDownload={() => downloadImage(img)}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer info */}
      <footer className="bg-white border-t border-slate-200 py-6">
        <div className="container mx-auto px-4 text-center text-slate-400 text-sm">
          Built for batch processing image assets. Privacy focused: images never leave your browser.
        </div>
      </footer>
    </div>
  );
};

export default App;
