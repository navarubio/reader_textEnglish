import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import { SpeechStatus, VocabularyItem } from './types';
import { Header } from './components/Header';
import { TextArea } from './components/TextArea';
import { Controls } from './components/Controls';
import { VoiceSelector } from './components/VoiceSelector';
import { SpeedSelector } from './components/SpeedSelector';
import { Footer } from './components/Footer';
import { TranslationModal } from './components/TranslationModal';
import { VocabularyList } from './components/VocabularyList';
import { translateText } from './services/gemini';

interface TextDisplayProps {
  text: string;
  currentCharIndex: number;
}

const TextDisplay: React.FC<TextDisplayProps> = ({ text, currentCharIndex }) => {
  const highlightRef = useRef<HTMLSpanElement>(null);

  const content = useMemo(() => {
    if (currentCharIndex < 0 || !text || currentCharIndex >= text.length) {
      return text;
    }

    if (/\s/.test(text[currentCharIndex])) {
      return text;
    }

    let start = currentCharIndex;
    let end = currentCharIndex;

    while (start > 0 && !/\s/.test(text[start - 1])) {
      start--;
    }
    while (end < text.length - 1 && !/\s/.test(text[end + 1])) {
      end++;
    }

    const before = text.substring(0, start);
    const highlighted = text.substring(start, end + 1);
    const after = text.substring(end + 1);

    return (
      <>
        {before}
        <span ref={highlightRef} className="bg-yellow-400/50 rounded transition-colors duration-200">
          {highlighted}
        </span>
        {after}
      </>
    );
  }, [text, currentCharIndex]);

  useEffect(() => {
    if (highlightRef.current) {
      highlightRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'nearest',
      });
    }
  }, [currentCharIndex]);

  return (
    <div
      className="w-full h-64 p-4 bg-slate-900/70 border-2 border-slate-700 rounded-lg text-slate-300 overflow-y-auto whitespace-pre-wrap"
      aria-live="polite"
    >
      {content}
    </div>
  );
};


const App: React.FC = () => {
  const [text, setText] = useState<string>('Hello, world! Welcome to the text reader. Paste any English text here and I will read it for you.');
  const [rate, setRate] = useState(1);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [selectedText, setSelectedText] = useState('');
  const [modalData, setModalData] = useState<{ text: string; context: string; } | null>(null);
  const [vocabularyList, setVocabularyList] = useState<VocabularyItem[]>([]);
  const [isAddingToVocab, setIsAddingToVocab] = useState(false);


  const {
    status,
    voices,
    selectedVoice,
    setSelectedVoice,
    play,
    pause,
    resume,
    cancel,
    isSupported,
    currentCharIndex,
  } = useSpeechSynthesis();

  const handlePlay = useCallback(() => {
    if (status === SpeechStatus.PAUSED) {
      resume();
      return;
    }
    
    // Check for selection in TextDisplay when it's active
    if (status !== SpeechStatus.IDLE) {
        const selection = window.getSelection()?.toString().trim();
        if (selection) {
            const startIndex = text.indexOf(selection);
            if (startIndex > -1) {
                play(selection, rate, startIndex);
                return;
            }
        }
    }

    // Check for selection in textarea when idle
    const textarea = textareaRef.current;
    if (status === SpeechStatus.IDLE && textarea && textarea.selectionStart !== textarea.selectionEnd) {
      const selectedText = textarea.value.substring(textarea.selectionStart, textarea.selectionEnd);
      if (selectedText.trim()) {
        play(selectedText, rate, textarea.selectionStart);
        return;
      }
    }
    
    // If no selection, play the whole text
    play(text, rate);

  }, [status, text, rate, play, resume]);


  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    if (status !== SpeechStatus.IDLE) {
        cancel();
    }
  };

  const handleSelection = useCallback(() => {
    const currentSelection = window.getSelection()?.toString().trim() ?? '';
    setSelectedText(currentSelection);
  }, []);
  
  const handleTranslate = () => {
    if (selectedText) {
      setModalData({ text: selectedText, context: text });
    }
  };

  const handleAddToVocabulary = async () => {
    if (!selectedText.trim() || isAddingToVocab) return;

    setIsAddingToVocab(true);
    try {
        const translation = await translateText(selectedText);
        const newItem: VocabularyItem = {
            id: Date.now().toString(),
            englishText: selectedText,
            spanishText: translation,
        };
        setVocabularyList(prev => [newItem, ...prev]);
    } catch (error) {
        console.error("Failed to add to vocabulary:", error);
        // You could add a user-facing error message here
    } finally {
        setIsAddingToVocab(false);
    }
  };
  
  const handlePronounceVocabularyItem = (textToPronounce: string) => {
    // We can use the main play function for this
    play(textToPronounce, rate);
  };

  const handleRemoveVocabularyItem = (id: string) => {
    setVocabularyList(prev => prev.filter(item => item.id !== id));
  };


  if (!isSupported) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-900 text-white p-4">
        <div className="text-center p-8 bg-slate-800 rounded-lg shadow-2xl">
          <h1 className="text-2xl font-bold text-red-400">Speech Synthesis Not Supported</h1>
          <p className="mt-4 text-slate-300">
            Sorry, your browser does not support the Web Speech API. Please try a different browser like Chrome or Firefox.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col items-center p-4 sm:p-6 md:p-8"
      onMouseUp={handleSelection}
    >
      <div className="w-full max-w-4xl mx-auto flex flex-col flex-grow relative">
        <Header />
        <main className="flex-grow bg-slate-800/50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-slate-700">
          {status === SpeechStatus.IDLE ? (
            <TextArea
              ref={textareaRef}
              value={text}
              onChange={handleTextChange}
              placeholder="Paste your English text here..."
            />
          ) : (
            <TextDisplay text={text} currentCharIndex={currentCharIndex} />
          )}
          <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <Controls
              status={status}
              onPlay={handlePlay}
              onPause={pause}
              onStop={cancel}
              onTranslate={handleTranslate}
              onAddToVocabulary={handleAddToVocabulary}
              translateDisabled={!selectedText.trim()}
              addToVocabularyDisabled={!selectedText.trim() || isAddingToVocab}
              disabled={!text.trim()}
            />
            <div className="w-full md:w-auto flex-grow flex flex-col sm:flex-row gap-4">
                <VoiceSelector
                voices={voices}
                selectedVoiceURI={selectedVoice?.voiceURI || ''}
                onVoiceChange={setSelectedVoice}
                disabled={status !== SpeechStatus.IDLE}
                />
                <SpeedSelector 
                    rate={rate}
                    onRateChange={setRate}
                    disabled={status !== SpeechStatus.IDLE}
                />
            </div>
          </div>
          {vocabularyList.length > 0 && (
            <div className="mt-6">
                <VocabularyList 
                    items={vocabularyList}
                    onPronounce={handlePronounceVocabularyItem}
                    onRemove={handleRemoveVocabularyItem}
                />
            </div>
          )}
        </main>
        <Footer />
        {modalData && (
            <TranslationModal 
                textToAnalyze={modalData.text}
                fullTextContext={modalData.context}
                onClose={() => {
                    setModalData(null);
                    setSelectedText(''); // Clear selection after modal closes
                }}
                englishVoice={selectedVoice}
                englishRate={rate}
                isSpeechSupported={isSupported}
            />
        )}
      </div>
    </div>
  );
};

export default App;
