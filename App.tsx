
import React, { useState, useEffect } from 'react';
import { PROFILES, DEFAULT_VOICES, THEME_COLORS } from './constants';
import { StudentProfile, NeuroProfile, AdaptationResult } from './types';
import { ProfileSetup } from './components/ProfileSetup';
import { InputArea } from './components/InputArea';
import { AdaptationView } from './components/AdaptationView';
import { SplashScreen } from './components/SplashScreen';
import { TourGuide } from './components/TourGuide';
import { Logo } from './components/Logo';
import { adaptLessonContent } from './services/geminiService';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const INITIAL_PROFILE: StudentProfile = {
  name: "Student",
  age: 10,
  profile: NeuroProfile.ADHD,
  interests: [],
  preferredVoice: DEFAULT_VOICES[NeuroProfile.ADHD]
};

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showTour, setShowTour] = useState(false);
  const [step, setStep] = useState<'setup' | 'input' | 'result'>('setup');
  
  // Initialize profile from localStorage if available
  const [profile, setProfile] = useState<StudentProfile>(() => {
    try {
      const savedProfile = localStorage.getItem('neurobridge_profile');
      if (savedProfile) {
        return JSON.parse(savedProfile);
      }
    } catch (error) {
      console.error('Failed to load profile from storage:', error);
    }
    return INITIAL_PROFILE;
  });

  // Dark Mode State
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('neurobridge_theme');
        if (saved) return saved === 'dark';
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [result, setResult] = useState<AdaptationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Derive the theme color from the profile
  const themeColor = THEME_COLORS[profile.profile];

  // Save profile to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('neurobridge_profile', JSON.stringify(profile));
    } catch (error) {
      console.error('Failed to save profile to storage:', error);
    }
  }, [profile]);

  // Handle Dark Mode Toggle
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
        root.classList.add('dark');
        localStorage.setItem('neurobridge_theme', 'dark');
    } else {
        root.classList.remove('dark');
        localStorage.setItem('neurobridge_theme', 'light');
    }
  }, [isDarkMode]);

  // Handle Splash Screen Completion
  const handleSplashComplete = () => {
    setShowSplash(false);
    setShowTour(true);
  };

  // Mock Dashboard Data
  const dashboardData = [
      { name: 'Mon', score: 65 },
      { name: 'Tue', score: 70 },
      { name: 'Wed', score: 60 },
      { name: 'Thu', score: 85 },
      { name: 'Fri', score: 92 },
  ];

  const handleAnalysis = async (text: string, imageData: string | null) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await adaptLessonContent(text, imageData, profile);
      setResult(data);
      setStep('result');
    } catch (err: any) {
      // Use the specific error message from the service if available
      setError(err.message || "Failed to adapt content. Please check your API Key and try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
      setStep('input');
      setResult(null);
  }

  return (
    <>
      {showSplash && (
        <SplashScreen 
          onComplete={handleSplashComplete} 
          isDarkMode={isDarkMode}
        />
      )}

      <TourGuide 
        open={showTour} 
        onClose={() => setShowTour(false)} 
        themeColor={themeColor} 
      />
      
      <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 pb-20 theme-${themeColor} transition-colors duration-300`}>
        {/* Header */}
        <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors duration-300">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`bg-${themeColor}-600 p-1.5 rounded-xl shadow-lg shadow-${themeColor}-500/20 transition-colors duration-500 text-white`}>
                  <Logo className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">NeuroBridge</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm font-medium hidden sm:block">
                  {step !== 'setup' && (
                      <span className={`bg-${themeColor}-50 dark:bg-${themeColor}-900/30 px-3 py-1.5 rounded-full text-${themeColor}-700 dark:text-${themeColor}-300 border border-${themeColor}-100 dark:border-${themeColor}-800/50 flex items-center gap-2 transition-all duration-500`}>
                          <span className={`w-2 h-2 rounded-full bg-${themeColor}-500`}></span>
                          {profile.profile} Mode
                      </span>
                  )}
              </div>
              <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  aria-label="Toggle Dark Mode"
              >
                  {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 py-8">
          
          {step === 'setup' && (
            <ProfileSetup 
              profile={profile} 
              setProfile={setProfile} 
              onComplete={() => setStep('input')}
              themeColor={themeColor}
            />
          )}

          {step === 'input' && (
            <div className="animate-fade-in max-w-3xl mx-auto">
              <button 
                  onClick={() => setStep('setup')}
                  className={`mb-6 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-${themeColor}-600 dark:hover:text-${themeColor}-400 flex items-center gap-1 transition-colors`}
              >
                  <ArrowLeft size={16}/> Back to Profile
              </button>
              
              <InputArea 
                  onAnalyze={handleAnalysis} 
                  isLoading={isLoading} 
                  themeColor={themeColor}
              />
              
              {error && (
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 rounded-xl mb-6 animate-fade-in">
                      {error}
                  </div>
              )}

              {/* Teacher Dashboard Snippet */}
              <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
                  <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200 mb-4">Weekly Progress</h3>
                  <div className="h-64 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                      <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={dashboardData}>
                              <XAxis 
                                  dataKey="name" 
                                  stroke={isDarkMode ? "#64748b" : "#94a3b8"} 
                                  fontSize={12} 
                                  tickLine={false} 
                                  axisLine={false} 
                              />
                              <YAxis 
                                  stroke={isDarkMode ? "#64748b" : "#94a3b8"} 
                                  fontSize={12} 
                                  tickLine={false} 
                                  axisLine={false} 
                              />
                              <Tooltip 
                                  cursor={{fill: isDarkMode ? '#1e293b' : '#f1f5f9'}}
                                  contentStyle={{
                                      borderRadius: '12px', 
                                      border: 'none', 
                                      backgroundColor: isDarkMode ? '#0f172a' : '#fff',
                                      color: isDarkMode ? '#f8fafc' : '#0f172a',
                                      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'
                                  }}
                              />
                              <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                                  {dashboardData.map((entry, index) => (
                                      <Cell 
                                          key={`cell-${index}`} 
                                          fill={index === 4 ? `var(--color-${themeColor}-600)` : (isDarkMode ? '#334155' : '#cbd5e1')} 
                                          className={index === 4 ? `fill-${themeColor}-600 dark:fill-${themeColor}-500` : ''} 
                                      />
                                  ))}
                              </Bar>
                          </BarChart>
                      </ResponsiveContainer>
                  </div>
                  <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-3 font-medium">Retention tracking based on quiz performance</p>
              </div>
            </div>
          )}

          {step === 'result' && result && (
              <div className="animate-fade-in">
                  <button 
                      onClick={reset}
                      className={`mb-6 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-${themeColor}-600 dark:hover:text-${themeColor}-400 flex items-center gap-2 bg-white dark:bg-slate-900 px-4 py-2 rounded-full shadow-sm border border-slate-200 dark:border-slate-800 transition-colors`}
                  >
                      <ArrowLeft size={16}/> Adapt New Lesson
                  </button>
                  <AdaptationView 
                      result={result} 
                      student={profile} 
                      themeColor={themeColor}
                      isDarkMode={isDarkMode}
                  />
              </div>
          )}

        </main>
      </div>
    </>
  );
}

export default App;
