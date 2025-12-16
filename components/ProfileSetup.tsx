
import React from 'react';
import { PROFILES, VOICE_OPTIONS, DEFAULT_VOICES } from '../constants';
import { StudentProfile, NeuroProfile } from '../types';
import { User, Volume2, Check } from 'lucide-react';

interface Props {
  profile: StudentProfile;
  setProfile: (p: StudentProfile) => void;
  onComplete: () => void;
  themeColor: string;
}

export const ProfileSetup: React.FC<Props> = ({ profile, setProfile, onComplete, themeColor }) => {
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-black/20 p-8 border border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <div className="text-center mb-12">
          <div className={`inline-flex items-center justify-center p-4 bg-${themeColor}-100 dark:bg-${themeColor}-900/30 rounded-2xl mb-5 transition-colors duration-300`}>
             <User className={`w-8 h-8 text-${themeColor}-600 dark:text-${themeColor}-400`} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Who is learning today?</h2>
          <p className="text-slate-500 dark:text-slate-400">We'll tailor the experience to match your unique way of thinking.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {PROFILES.map((p) => {
            const Icon = p.icon;
            const isSelected = profile.profile === p.id;
            // Construct classes dynamically for clean reading
            const baseClasses = "relative flex items-start p-6 rounded-2xl border-2 transition-all duration-200 text-left hover:shadow-lg group";
            const selectedClasses = isSelected 
                ? `bg-${themeColor}-50 dark:bg-${themeColor}-900/20 border-${themeColor}-200 dark:border-${themeColor}-700/50 ring-2 ring-${themeColor}-100 dark:ring-${themeColor}-900/30 ring-offset-2 dark:ring-offset-slate-900`
                : "bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-600 dark:text-slate-300";

            return (
              <button
                key={p.id}
                onClick={() => setProfile({ 
                    ...profile, 
                    profile: p.id,
                    preferredVoice: DEFAULT_VOICES[p.id] 
                })}
                className={`${baseClasses} ${selectedClasses}`}
              >
                {isSelected && (
                  <div className={`absolute top-4 right-4 text-${themeColor}-600 dark:text-${themeColor}-400`}>
                    <Check size={20} />
                  </div>
                )}
                <div className={`p-3 rounded-xl mr-5 transition-colors ${isSelected ? 'bg-white/80 dark:bg-black/20' : 'bg-slate-100 dark:bg-slate-700/50 group-hover:bg-slate-200 dark:group-hover:bg-slate-700'}`}>
                  <Icon className={`w-6 h-6 ${isSelected ? `text-${themeColor}-600 dark:text-${themeColor}-400` : 'text-slate-500 dark:text-slate-400'}`} />
                </div>
                <div>
                  <h3 className={`font-bold text-lg mb-1 ${isSelected ? `text-${themeColor}-900 dark:text-${themeColor}-100` : 'text-slate-800 dark:text-slate-200'}`}>
                      {p.label}
                  </h3>
                  <p className={`text-sm leading-relaxed ${isSelected ? `text-${themeColor}-700 dark:text-${themeColor}-300` : 'text-slate-500 dark:text-slate-400'}`}>
                      {p.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mb-10 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
             <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-2">
                <Volume2 size={20} className={`text-${themeColor}-600 dark:text-${themeColor}-400`}/>
                Preferred Voice Assistant
             </h3>
             <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Select a voice that feels most comfortable for you.</p>
             <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {VOICE_OPTIONS.map((v) => {
                    const isActive = profile.preferredVoice === v.id;
                    return (
                        <button
                            key={v.id}
                            onClick={() => setProfile({...profile, preferredVoice: v.id})}
                            className={`relative p-4 rounded-xl border text-sm transition-all hover:shadow-md ${
                                isActive
                                ? `bg-white dark:bg-slate-800 border-${themeColor}-500 dark:border-${themeColor}-400 text-${themeColor}-700 dark:text-${themeColor}-300 font-bold shadow-sm ring-1 ring-${themeColor}-500 dark:ring-${themeColor}-400`
                                : `bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-${themeColor}-300 dark:hover:border-${themeColor}-700 hover:text-slate-800 dark:hover:text-slate-200`
                            }`}
                        >
                            <div className="font-medium flex items-center justify-between mb-1">
                                {v.label}
                                {isActive && <Check size={14} className={`text-${themeColor}-600 dark:text-${themeColor}-400`}/>}
                            </div>
                            <div className="text-xs opacity-75">{v.description}</div>
                        </button>
                    );
                })}
             </div>
        </div>

        <div className="flex justify-center">
            <button
                onClick={onComplete}
                className={`bg-${themeColor}-600 hover:bg-${themeColor}-700 dark:bg-${themeColor}-600 dark:hover:bg-${themeColor}-500 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-${themeColor}-500/20 hover:shadow-${themeColor}-500/40 transform transition-all duration-300 hover:-translate-y-1 active:translate-y-0 text-lg`}
            >
                Start Learning Session
            </button>
        </div>
      </div>
    </div>
  );
};
