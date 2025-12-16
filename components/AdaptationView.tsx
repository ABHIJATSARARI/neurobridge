
import React, { useState, useRef, useEffect } from 'react';
import { AdaptationResult, StudentProfile } from '../types';
import { MindMap } from './MindMap';
import { Play, Pause, CheckCircle, HelpCircle, FileText, Brain, Activity, Loader2, Volume2, Info, X, AlertTriangle } from 'lucide-react';
import { generateSpeech } from '../services/geminiService';

interface Props {
  result: AdaptationResult;
  student: StudentProfile;
  themeColor: string;
  isDarkMode: boolean;
}

export const AdaptationView: React.FC<Props> = ({ result, student, themeColor, isDarkMode }) => {
  const [activeTab, setActiveTab] = useState<'text' | 'visual' | 'quiz'>('text');
  
  // Audio state management
  const [playingSource, setPlayingSource] = useState<'narrative' | 'simplified' | 'original' | null>(null);
  const [loadingSource, setLoadingSource] = useState<'narrative' | 'simplified' | 'original' | null>(null);
  const [audioCache, setAudioCache] = useState<{narrative: string | null, simplified: string | null, original: string | null}>({
      narrative: null,
      simplified: null,
      original: null
  });
  const [audioError, setAudioError] = useState<string | null>(null);

  // UI State
  const [showSummaryTooltip, setShowSummaryTooltip] = useState(false);

  // Audio refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  // Cleanup audio context on unmount
  useEffect(() => {
    return () => {
      if (sourceRef.current) {
        try { sourceRef.current.stop(); } catch (e) {}
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<number[]>(new Array(result.quiz.length).fill(-1));
  const [showResults, setShowResults] = useState(false);

  const stopAudio = () => {
    if (sourceRef.current) {
        try { sourceRef.current.stop(); } catch (e) {}
        sourceRef.current = null;
    }
    setPlayingSource(null);
  };

  const handlePlayAudio = async (text: string, type: 'narrative' | 'simplified' | 'original') => {
    // If clicking the button for what is already playing, stop it.
    if (playingSource === type) {
        stopAudio();
        return;
    }

    // If something else is playing, stop it first.
    if (playingSource) {
        stopAudio();
    }
    
    setAudioError(null);

    // Play cached if available
    if (audioCache[type]) {
        await playRawAudio(audioCache[type]!, type);
        return;
    }

    // Generate and play
    setLoadingSource(type);
    try {
        const base64Audio = await generateSpeech(text, student.preferredVoice || 'Puck');
        if (base64Audio) {
            setAudioCache(prev => ({...prev, [type]: base64Audio}));
            await playRawAudio(base64Audio, type);
        }
    } catch (e: any) {
        console.error("Audio generation failed", e);
        setAudioError(e.message || "Failed to generate audio. Please try again.");
    } finally {
        setLoadingSource(null);
    }
  };

  // Helper to play raw audio from base64
  const playRawAudio = async (base64: string, type: 'narrative' | 'simplified' | 'original') => {
      try {
        const binaryString = window.atob(base64);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
        }

        if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
             audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        }
        const ctx = audioContextRef.current;
        
        // Decode PCM
        const buffer = ctx.createBuffer(1, bytes.length / 2, 24000); // 16-bit mono 24k
        const channelData = buffer.getChannelData(0);
        
        // Convert Int16 to Float32
        const dataInt16 = new Int16Array(bytes.buffer);
        for (let i = 0; i < dataInt16.length; i++) {
             channelData[i] = dataInt16[i] / 32768.0;
        }

        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.start(0);
        
        sourceRef.current = source;
        setPlayingSource(type);
        
        source.onended = () => {
            setPlayingSource(null);
            sourceRef.current = null;
        };

      } catch (e) {
          console.error("Audio playback error", e);
          setPlayingSource(null);
          setAudioError("Failed to play audio. Your browser might require interaction to enable sound.");
      }
  };

  const handleQuizSelect = (qIndex: number, optionIndex: number) => {
      if (showResults) return;
      const newAnswers = [...quizAnswers];
      newAnswers[qIndex] = optionIndex;
      setQuizAnswers(newAnswers);
  }

  const calculateScore = () => {
      return quizAnswers.reduce((acc, ans, idx) => {
          return acc + (ans === result.quiz[idx].correctAnswer ? 1 : 0);
      }, 0);
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors duration-500">
      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('text')}
          className={`flex-1 py-4 text-center font-bold text-sm md:text-base flex items-center justify-center gap-2 transition-colors ${
            activeTab === 'text' 
            ? `bg-${themeColor}-50 dark:bg-${themeColor}-900/20 text-${themeColor}-700 dark:text-${themeColor}-300 border-b-2 border-${themeColor}-600` 
            : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <FileText size={18} />
          Adapted Lesson
        </button>
        <button
          onClick={() => setActiveTab('visual')}
          className={`flex-1 py-4 text-center font-bold text-sm md:text-base flex items-center justify-center gap-2 transition-colors ${
            activeTab === 'visual' 
            ? `bg-${themeColor}-50 dark:bg-${themeColor}-900/20 text-${themeColor}-700 dark:text-${themeColor}-300 border-b-2 border-${themeColor}-600` 
            : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Brain size={18} />
          Visual Mind Map
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`flex-1 py-4 text-center font-bold text-sm md:text-base flex items-center justify-center gap-2 transition-colors ${
            activeTab === 'quiz' 
            ? `bg-${themeColor}-50 dark:bg-${themeColor}-900/20 text-${themeColor}-700 dark:text-${themeColor}-300 border-b-2 border-${themeColor}-600` 
            : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Activity size={18} />
          Game & Quiz
        </button>
      </div>

      <div className="p-6 md:p-8 min-h-[400px]">
        
        {/* TEXT VIEW */}
        {activeTab === 'text' && (
          <div className="animate-fade-in">
            {audioError && (
                <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-800 rounded-xl flex items-start gap-3 animate-fade-in shadow-sm">
                    <AlertTriangle className="shrink-0 mt-0.5 text-red-600 dark:text-red-400" size={18} />
                    <div className="flex-1">
                        <p className="font-bold text-sm">Audio Unavailable</p>
                        <p className="text-sm opacity-90">{audioError}</p>
                    </div>
                    <button onClick={() => setAudioError(null)} className="text-red-400 hover:text-red-700 dark:hover:text-red-200 transition-colors">
                        <X size={18} />
                    </button>
                </div>
            )}

            <div className={`mb-6 p-5 bg-${themeColor}-50 dark:bg-${themeColor}-900/20 rounded-2xl border border-${themeColor}-200 dark:border-${themeColor}-800/50`}>
                <h4 className={`font-bold text-${themeColor}-800 dark:text-${themeColor}-200 mb-2 flex items-center gap-2`}>
                    <HelpCircle size={18}/> Summary
                </h4>
                <p className={`text-${themeColor}-900 dark:text-${themeColor}-100 leading-relaxed accessible-font`}>{result.summary}</p>
            </div>

             {/* Original Text Section */}
             <div className="mb-8">
                 <div className="flex items-center justify-between mb-3 px-1">
                    <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Original Content</h3>
                     <button
                        onClick={() => handlePlayAudio(result.originalText, 'original')}
                        disabled={loadingSource !== null}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                            loadingSource === 'original'
                                ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-wait border border-slate-200 dark:border-slate-700 animate-pulse'
                                : playingSource === 'original'
                                    ? `bg-${themeColor}-50 dark:bg-${themeColor}-900/30 text-${themeColor}-600 dark:text-${themeColor}-300 border border-${themeColor}-200 dark:border-${themeColor}-700 ring-2 ring-${themeColor}-100 dark:ring-${themeColor}-800 shadow-sm`
                                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200'
                        } ${loadingSource !== null && loadingSource !== 'original' ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                         {loadingSource === 'original' ? (
                            <>
                                <Loader2 size={14} className="animate-spin" />
                                <span>Generating...</span>
                            </>
                        ) : playingSource === 'original' ? (
                            <>
                                <Pause size={14} className="animate-pulse" />
                                <span>Pause</span>
                            </>
                        ) : (
                            <>
                                <Volume2 size={14} />
                                <span>Read Original</span>
                            </>
                        )}
                    </button>
                 </div>
                 <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">
                     {result.originalText}
                 </div>
            </div>

            <div className="prose dark:prose-invert max-w-none">
                <div className="flex items-center justify-between mb-4">
                    <div 
                        className="flex items-center gap-2 cursor-pointer relative group"
                        onMouseEnter={() => setShowSummaryTooltip(true)}
                        onMouseLeave={() => setShowSummaryTooltip(false)}
                        onClick={() => setShowSummaryTooltip(!showSummaryTooltip)}
                    >
                        <h3 className={`text-2xl font-bold text-slate-800 dark:text-white m-0 group-hover:text-${themeColor}-700 dark:group-hover:text-${themeColor}-400 transition-colors`}>Simplified Concept</h3>
                        <Info size={20} className={`text-slate-400 group-hover:text-${themeColor}-600 dark:group-hover:text-${themeColor}-400 transition-colors`} />
                        
                        {showSummaryTooltip && (
                            <div className="absolute top-full left-0 mt-2 w-72 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 z-20 text-base font-normal tracking-normal animate-fade-in cursor-auto"
                                 onClick={(e) => e.stopPropagation()}
                            >
                                <div className="flex justify-between items-start mb-2">
                                     <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Summary</span>
                                     <button 
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setShowSummaryTooltip(false);
                                        }}
                                        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 p-0.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"
                                     >
                                         <X size={16}/>
                                     </button>
                                </div>
                                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed accessible-font border-t border-slate-100 dark:border-slate-700 pt-2 mt-1">
                                    {result.summary}
                                </p>
                            </div>
                        )}
                    </div>
                    
                    <div className="flex items-center gap-3">
                        {loadingSource === 'simplified' && (
                            <span className={`hidden sm:inline text-xs text-${themeColor}-400 font-medium animate-pulse`}>
                                Generating audio...
                            </span>
                        )}
                        <button
                            onClick={() => handlePlayAudio(result.simplifiedText, 'simplified')}
                            disabled={loadingSource !== null}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                                loadingSource === 'simplified'
                                    ? `bg-${themeColor}-50 dark:bg-${themeColor}-900/20 text-${themeColor}-400 cursor-wait border border-${themeColor}-100 dark:border-${themeColor}-800 animate-pulse`
                                    : playingSource === 'simplified'
                                        ? `bg-${themeColor}-100 dark:bg-${themeColor}-900/40 text-${themeColor}-700 dark:text-${themeColor}-200 ring-4 ring-${themeColor}-50 dark:ring-${themeColor}-900/20 border border-${themeColor}-200 dark:border-${themeColor}-700`
                                        : `bg-${themeColor}-50 dark:bg-${themeColor}-900/20 text-${themeColor}-600 dark:text-${themeColor}-300 hover:bg-${themeColor}-100 dark:hover:bg-${themeColor}-900/40`
                            } ${loadingSource !== null && loadingSource !== 'simplified' ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            {loadingSource === 'simplified' ? (
                                <>
                                    <Loader2 size={16} className="animate-spin" />
                                    <span>Generating Audio...</span>
                                </>
                            ) : playingSource === 'simplified' ? (
                                <>
                                    <Pause size={16} className="animate-pulse" />
                                    <span>Pause Reading</span>
                                </>
                            ) : (
                                <>
                                    <Volume2 size={16} />
                                    <span>Read Aloud</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 accessible-font text-lg leading-loose text-slate-800 dark:text-slate-200 whitespace-pre-wrap shadow-inner">
                    {result.simplifiedText}
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
                     <h3 className={`text-xl font-bold text-${themeColor}-900 dark:text-${themeColor}-200 flex items-center gap-2`}>
                         <Volume2 size={24} className={`text-${themeColor}-600 dark:text-${themeColor}-400`}/>
                         Audio Guide (Gamified)
                     </h3>
                     
                     <button 
                        onClick={() => handlePlayAudio(result.gamifiedNarrative, 'narrative')}
                        disabled={loadingSource !== null}
                        className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold shadow-sm transition-all duration-300 w-full sm:w-auto justify-center ${
                            loadingSource === 'narrative'
                                ? `bg-${themeColor}-50 dark:bg-${themeColor}-900/20 text-${themeColor}-400 cursor-wait border border-${themeColor}-100 dark:border-${themeColor}-800 animate-pulse`
                                : playingSource === 'narrative' 
                                    ? `bg-${themeColor}-100 dark:bg-${themeColor}-900/40 text-${themeColor}-800 dark:text-${themeColor}-100 ring-4 ring-${themeColor}-50 dark:ring-${themeColor}-900/20 border border-${themeColor}-200 dark:border-${themeColor}-700` 
                                    : `bg-${themeColor}-600 dark:bg-${themeColor}-500 text-white hover:bg-${themeColor}-700 dark:hover:bg-${themeColor}-600 shadow-${themeColor}-200 dark:shadow-none hover:shadow-lg hover:-translate-y-0.5`
                        } ${loadingSource !== null && loadingSource !== 'narrative' ? 'opacity-50 cursor-not-allowed' : ''}`}
                     >
                         {loadingSource === 'narrative' ? (
                            <>
                                <Loader2 size={18} className="animate-spin" />
                                <span>Generating Audio...</span>
                            </>
                         ) : playingSource === 'narrative' ? (
                            <>
                                <Pause size={18} className="fill-current animate-pulse" />
                                <span>Pause Narration</span>
                            </>
                         ) : (
                            <>
                                <Play size={18} className="fill-current" />
                                <span>Listen to Guide</span>
                            </>
                         )}
                     </button>
                </div>
                <div className={`p-8 bg-${themeColor}-900 dark:bg-${themeColor}-950 text-${themeColor}-50 rounded-2xl italic relative overflow-hidden group shadow-lg`}>
                    <div className={`absolute top-0 left-0 w-1.5 h-full bg-${themeColor}-400`}></div>
                    <p className="relative z-10 opacity-90 text-lg leading-relaxed">"{result.gamifiedNarrative}"</p>
                    <Volume2 className={`absolute bottom-4 right-4 text-${themeColor}-800 dark:text-${themeColor}-900 opacity-30 w-32 h-32 -rotate-12`} />
                </div>
            </div>
          </div>
        )}

        {/* VISUAL VIEW */}
        {activeTab === 'visual' && (
           <div className="animate-fade-in flex flex-col items-center">
               <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4 w-full text-left">Concept Connections</h3>
               <p className="text-slate-500 dark:text-slate-400 mb-6 w-full text-left">Drag nodes to explore how ideas connect.</p>
               <div className="w-full shadow-inner rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                   <MindMap 
                      data={result.mindMap} 
                      width={800} 
                      height={500} 
                      isDarkMode={isDarkMode}
                   />
               </div>
           </div>
        )}

        {/* QUIZ VIEW */}
        {activeTab === 'quiz' && (
            <div className="animate-fade-in max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 text-center">Knowledge Check</h3>
                
                {result.quiz.map((q, qIdx) => (
                    <div key={qIdx} className="mb-8 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                        <p className="font-bold text-lg text-slate-800 dark:text-slate-100 mb-4">{qIdx + 1}. {q.question}</p>
                        <div className="space-y-3">
                            {q.options.map((opt, oIdx) => {
                                const isSelected = quizAnswers[qIdx] === oIdx;
                                const isCorrect = q.correctAnswer === oIdx;
                                let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ";
                                
                                if (showResults) {
                                    if (isCorrect) btnClass += "bg-emerald-100 dark:bg-emerald-900/30 border-emerald-500 text-emerald-900 dark:text-emerald-100 shadow-sm";
                                    else if (isSelected && !isCorrect) btnClass += "bg-red-100 dark:bg-red-900/30 border-red-500 text-red-900 dark:text-red-100";
                                    else btnClass += "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 opacity-50";
                                } else {
                                    if (isSelected) btnClass += `bg-${themeColor}-50 dark:bg-${themeColor}-900/30 border-${themeColor}-500 dark:border-${themeColor}-400 text-${themeColor}-900 dark:text-${themeColor}-100 shadow-sm ring-1 ring-${themeColor}-200 dark:ring-${themeColor}-800`;
                                    else btnClass += `bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-${themeColor}-300 dark:hover:border-${themeColor}-600 hover:bg-slate-50 dark:hover:bg-slate-700/50`;
                                }

                                return (
                                    <button 
                                        key={oIdx}
                                        onClick={() => handleQuizSelect(qIdx, oIdx)}
                                        className={btnClass}
                                        disabled={showResults}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-medium">{opt}</span>
                                            {showResults && isCorrect && <CheckCircle size={20} className="text-emerald-600 dark:text-emerald-400"/>}
                                        </div>
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                ))}

                <div className="flex justify-center mt-8">
                    {!showResults ? (
                        <button
                            onClick={() => setShowResults(true)}
                            disabled={quizAnswers.includes(-1)}
                            className={`bg-${themeColor}-600 dark:bg-${themeColor}-500 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-${themeColor}-700 dark:hover:bg-${themeColor}-400 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
                        >
                            Submit Answers
                        </button>
                    ) : (
                        <div className={`text-center p-8 bg-${themeColor}-50 dark:bg-${themeColor}-900/20 rounded-2xl w-full border border-${themeColor}-100 dark:border-${themeColor}-800 animate-fade-in`}>
                            <p className={`text-3xl font-bold text-${themeColor}-900 dark:text-${themeColor}-100 mb-3`}>
                                You got {calculateScore()} out of {result.quiz.length}!
                            </p>
                            <p className={`text-${themeColor}-700 dark:text-${themeColor}-300 text-lg mb-6`}>
                                {calculateScore() === result.quiz.length ? "Perfect score! 🌟" : "Great effort! Keep going!"}
                            </p>
                            <button 
                                onClick={() => {
                                    setShowResults(false);
                                    setQuizAnswers(new Array(result.quiz.length).fill(-1));
                                }}
                                className={`text-sm font-bold text-${themeColor}-600 dark:text-${themeColor}-400 hover:text-${themeColor}-800 dark:hover:text-${themeColor}-300 hover:underline transition-colors`}
                            >
                                Retry Quiz
                            </button>
                        </div>
                    )}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};
