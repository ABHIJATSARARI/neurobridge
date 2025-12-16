
import React, { useState } from 'react';
import { X, ChevronRight, User, FileText, Brain, Sparkles, ArrowRight } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
  themeColor: string;
}

const TOUR_STEPS = [
  {
    title: "Welcome to NeuroBridge",
    description: "Your personalized AI learning companion designed to make education accessible for everyone.",
    icon: Sparkles,
    color: "bg-indigo-100 text-indigo-600"
  },
  {
    title: "Choose Your Profile",
    description: "Start by selecting a neuro-profile (like Dyslexia or ADHD). This tells our AI exactly how to adapt content for your unique brain.",
    icon: User,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Input Lesson Material",
    description: "Paste text from a textbook or upload a photo of a worksheet. We accept both text and images.",
    icon: FileText,
    color: "bg-orange-100 text-orange-600"
  },
  {
    title: "Multimodal Adaptation",
    description: "Watch as the content transforms into Mind Maps, Gamified Audio Guides, and Interactive Quizzes instantly.",
    icon: Brain,
    color: "bg-emerald-100 text-emerald-600"
  }
];

export const TourGuide: React.FC<Props> = ({ open, onClose, themeColor }) => {
  const [currentStep, setCurrentStep] = useState(0);

  if (!open) return null;

  const handleNext = () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onClose();
    }
  };

  const StepIcon = TOUR_STEPS[currentStep].icon;
  const isLastStep = currentStep === TOUR_STEPS.length - 1;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-md w-full p-8 border border-slate-100 dark:border-slate-800 overflow-hidden">
        {/* Background Decor */}
        <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-${themeColor}-400 to-${themeColor}-600`} />
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-slate-50 dark:bg-slate-800 rounded-full blur-2xl opacity-50 pointer-events-none" />

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Content */}
        <div className="flex flex-col items-center text-center mt-4">
          <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-colors duration-500 ${TOUR_STEPS[currentStep].color}`}>
            <StepIcon size={40} className="stroke-[1.5]" />
          </div>

          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 transition-all duration-300">
            {TOUR_STEPS[currentStep].title}
          </h3>
          
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8 h-20 transition-all duration-300">
            {TOUR_STEPS[currentStep].description}
          </p>

          {/* Indicators */}
          <div className="flex gap-2 mb-8">
            {TOUR_STEPS.map((_, idx) => (
              <div 
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentStep 
                    ? `w-8 bg-${themeColor}-600 dark:bg-${themeColor}-400` 
                    : 'w-2 bg-slate-200 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>

          {/* Actions */}
          <div className="flex w-full gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3.5 px-6 rounded-xl font-medium text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            >
              Skip Tour
            </button>
            <button
              onClick={handleNext}
              className={`flex-[2] py-3.5 px-6 rounded-xl font-bold text-white shadow-lg shadow-${themeColor}-500/20 hover:shadow-${themeColor}-500/40 transform active:scale-95 transition-all flex items-center justify-center gap-2 bg-${themeColor}-600 hover:bg-${themeColor}-700 dark:bg-${themeColor}-600 dark:hover:bg-${themeColor}-500`}
            >
              {isLastStep ? "Get Started" : "Next"}
              {!isLastStep && <ArrowRight size={18} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
