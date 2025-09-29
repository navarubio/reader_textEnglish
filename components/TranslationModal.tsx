import React, { useEffect, useState, useMemo } from 'react';
import { analyzeWord, translateText, getAntonym } from '../services/gemini';
import { WordAnalysis, SpeechStatus } from '../types';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { SpeakerIcon } from './Icons';

interface TranslationModalProps {
  textToAnalyze: string;
  fullTextContext: string;
  onClose: () => void;
  englishVoice: SpeechSynthesisVoice | null;
  englishRate: number;
  isSpeechSupported: boolean;
}

const LoadingSpinner: React.FC = () => (
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
);

const AnalysisSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <h4 className="font-semibold text-cyan-400 uppercase tracking-wider text-sm">{title}</h4>
        <p className="text-slate-300 mt-1">{children}</p>
    </div>
);


export const TranslationModal: React.FC<TranslationModalProps> = ({ 
    textToAnalyze, 
    fullTextContext, 
    onClose,
    englishVoice,
    englishRate,
    isSpeechSupported,
}) => {
    const [analysis, setAnalysis] = useState<WordAnalysis | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isEnglishPlaying, setIsEnglishPlaying] = useState(false);

    const spanishSpeech = useSpeechSynthesis();

    // Effect to cancel any speech synthesis when the modal is closed (component unmounts)
    useEffect(() => {
        return () => {
            window.speechSynthesis.cancel();
        }
    }, []);

    useEffect(() => {
        // Automatically select a Spanish voice when the component mounts and voices are available.
        if (spanishSpeech.voices.length > 0 && !spanishSpeech.selectedVoice?.lang.startsWith('es')) {
            const spanishVoice = 
                spanishSpeech.voices.find(v => v.lang === 'es-US') ||
                spanishSpeech.voices.find(v => v.lang === 'es-MX') ||
                spanishSpeech.voices.find(v => v.lang.startsWith('es-'));
            
            if (spanishVoice) {
                spanishSpeech.setSelectedVoice(spanishVoice.voiceURI);
            }
        }
    }, [spanishSpeech.voices, spanishSpeech.setSelectedVoice, spanishSpeech.selectedVoice]);


    useEffect(() => {
        const performAnalysis = async () => {
            setLoading(true);
            setError(null);

            const isSingleWord = !textToAnalyze.includes(' ') && textToAnalyze.length > 0;

            try {
                if (isSingleWord) {
                    // Run analysis and antonym lookup in parallel for speed
                    const [analysisResult, antonymResult] = await Promise.all([
                        analyzeWord(textToAnalyze, fullTextContext),
                        getAntonym(textToAnalyze)
                    ]);
                    
                    setAnalysis({
                        ...analysisResult,
                        antonym: antonymResult || undefined,
                    });

                } else {
                    const translation = await translateText(textToAnalyze);
                    setAnalysis({ translation });
                }
            } catch (err) {
                console.error("Gemini API error:", err);
                setError("Sorry, I couldn't get a translation. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        performAnalysis();
    }, [textToAnalyze, fullTextContext]);

    const handlePlayEnglish = () => {
        if (!isSpeechSupported || !englishVoice || !textToAnalyze || isEnglishPlaying) return;
        
        // Cancel any speaking from the Spanish speech hook
        if (spanishSpeech.status !== SpeechStatus.IDLE) {
            spanishSpeech.cancel();
        }

        const utterance = new SpeechSynthesisUtterance(textToAnalyze);
        utterance.voice = englishVoice;
        utterance.rate = englishRate;
        utterance.onstart = () => setIsEnglishPlaying(true);
        utterance.onend = () => setIsEnglishPlaying(false);
        utterance.onerror = (e) => {
            console.error("English speech synthesis error:", e);
            setIsEnglishPlaying(false);
        };
        window.speechSynthesis.speak(utterance);
    };

    const handlePlaySpanish = () => {
        if (analysis?.translation && spanishSpeech.status !== SpeechStatus.PLAYING) {
             // Cancel any manually triggered English speech
            if (isEnglishPlaying) {
                window.speechSynthesis.cancel();
                setIsEnglishPlaying(false);
            }
            spanishSpeech.play(analysis.translation, 1);
        }
    };

    return (
        <div 
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div 
                className="bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 flex flex-col gap-5"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500">Analysis</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">&times;</button>
                </div>
                
                <div className="bg-slate-900/50 p-4 rounded-lg flex items-center justify-between">
                    <div>
                        <p className="text-sm text-slate-400">Original Text:</p>
                        <p className="font-mono text-slate-200">{textToAnalyze}</p>
                    </div>
                     <button 
                        onClick={handlePlayEnglish}
                        disabled={!isSpeechSupported || !englishVoice || isEnglishPlaying}
                        title="Read original text aloud"
                        className="p-2 rounded-full bg-cyan-500 text-white hover:bg-cyan-400 focus:ring-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <SpeakerIcon className="w-6 h-6" />
                    </button>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-48"><LoadingSpinner /></div>
                ) : error ? (
                    <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>
                ) : analysis && (
                    <div className="flex flex-col gap-4">
                        <div className="bg-slate-900/50 p-4 rounded-lg flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-400">Translation (Spanish):</p>
                                <p className="font-mono text-lg text-cyan-300">{analysis.translation}</p>
                            </div>
                            <button 
                                onClick={handlePlaySpanish}
                                disabled={!spanishSpeech.isSupported || !analysis.translation || spanishSpeech.status === SpeechStatus.PLAYING}
                                title="Read translation aloud"
                                className="p-2 rounded-full bg-cyan-500 text-white hover:bg-cyan-400 focus:ring-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <SpeakerIcon className="w-6 h-6" />
                            </button>
                        </div>
                        {analysis.grammaticalCategory && <AnalysisSection title="Grammatical Category">{analysis.grammaticalCategory}</AnalysisSection>}
                        {analysis.antonym && <AnalysisSection title="Antonym">{analysis.antonym}</AnalysisSection>}
                        {analysis.usageRules && <AnalysisSection title="Usage Rules">{analysis.usageRules}</AnalysisSection>}
                        {analysis.contextualExplanation && <AnalysisSection title="Explanation in Context">{analysis.contextualExplanation}</AnalysisSection>}
                    </div>
                )}
            </div>
        </div>
    );
};