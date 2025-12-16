
import React, { useState, useRef } from 'react';
import { Camera, Mic, Image as ImageIcon, Send, X } from 'lucide-react';

interface Props {
  onAnalyze: (text: string, image: string | null) => void;
  isLoading: boolean;
  themeColor: string;
}

export const InputArea: React.FC<Props> = ({ onAnalyze, isLoading, themeColor }) => {
  const [text, setText] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null); // Actual data for API
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        // Extract base64 part
        const base64 = result.split(',')[1];
        setImageBase64(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageBase64(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() || imageBase64) {
      onAnalyze(text, imageBase64);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-black/30 border border-slate-200 dark:border-slate-800 p-8 mb-8 transition-colors duration-500">
      <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <span className={`bg-${themeColor}-100 dark:bg-${themeColor}-900/30 text-${themeColor}-600 dark:text-${themeColor}-400 px-2.5 py-1 rounded-lg text-sm font-extrabold transition-colors duration-500 uppercase tracking-wide`}>Step 1</span>
            Input Lesson Material
          </h3>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <textarea
          className={`w-full p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-${themeColor}-500/20 focus:border-${themeColor}-500 min-h-[200px] text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 resize-none accessible-font transition-all text-lg leading-relaxed shadow-inner`}
          placeholder="Paste textbook text, teacher notes, or describe a concept here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {imagePreview && (
          <div className="relative inline-block group">
            <img 
              src={imagePreview} 
              alt="Upload preview" 
              className="h-40 rounded-xl border-2 border-slate-200 dark:border-slate-700 object-cover shadow-sm"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
            <button
              type="button"
              onClick={handleRemoveImage}
              className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 transition shadow-md"
            >
              <X size={14} />
            </button>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition shadow-sm"
            >
              <ImageIcon size={18} />
              Add Image
            </button>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleImageUpload}
            />
             <button
              type="button"
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-400 dark:text-slate-600 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl cursor-not-allowed"
              title="Voice input coming soon"
            >
              <Mic size={18} />
              Voice
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading || (!text && !imageBase64)}
            className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold text-white transition-all duration-300 ${
              isLoading || (!text && !imageBase64)
                ? 'bg-slate-300 dark:bg-slate-800 cursor-not-allowed text-slate-500'
                : `bg-${themeColor}-600 hover:bg-${themeColor}-700 dark:bg-${themeColor}-600 dark:hover:bg-${themeColor}-500 shadow-lg hover:shadow-${themeColor}-500/30 transform hover:-translate-y-0.5`
            }`}
          >
            {isLoading ? (
              <>
                 <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                 Processing...
              </>
            ) : (
              <>
                Analyze & Adapt
                <Send size={18} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
