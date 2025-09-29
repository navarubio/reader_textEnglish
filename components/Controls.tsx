
import React from 'react';
import { SpeechStatus } from '../types';
import { PlayIcon, PauseIcon, StopIcon, ResumeIcon, TranslateIcon, BookIcon } from './Icons';

interface ControlsProps {
  status: SpeechStatus;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  onTranslate: () => void;
  onAddToVocabulary: () => void;
  translateDisabled: boolean;
  addToVocabularyDisabled: boolean;
  disabled?: boolean;
}

const ControlButton: React.FC<{ onClick: () => void; children: React.ReactNode; disabled?: boolean; className?: string; title: string }> = ({ onClick, children, disabled, className, title }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    title={title}
    className={`p-3 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
  >
    {children}
  </button>
);

export const Controls: React.FC<ControlsProps> = ({ 
    status, 
    onPlay, 
    onPause, 
    onStop, 
    onTranslate, 
    onAddToVocabulary,
    translateDisabled, 
    addToVocabularyDisabled,
    disabled 
}) => {
  return (
    <div className="flex items-center gap-4 bg-slate-900/50 p-2 rounded-full border border-slate-700">
      {status !== SpeechStatus.PLAYING && (
        <ControlButton
          onClick={onPlay}
          disabled={disabled}
          title={status === SpeechStatus.PAUSED ? 'Resume' : 'Play'}
          className="bg-cyan-500 text-white hover:bg-cyan-400 focus:ring-cyan-400"
        >
          {status === SpeechStatus.PAUSED ? <ResumeIcon /> : <PlayIcon />}
        </ControlButton>
      )}
      {status === SpeechStatus.PLAYING && (
        <ControlButton
          onClick={onPause}
          title="Pause"
          className="bg-amber-500 text-white hover:bg-amber-400 focus:ring-amber-400"
        >
          <PauseIcon />
        </ControlButton>
      )}
      <ControlButton
        onClick={onStop}
        disabled={status === SpeechStatus.IDLE}
        title="Stop"
        className="bg-slate-600 text-slate-200 hover:bg-slate-500 focus:ring-slate-500"
      >
        <StopIcon />
      </ControlButton>
      <div className="w-px h-8 bg-slate-700 mx-1"></div> {/* Separator */}
      <ControlButton
        onClick={onTranslate}
        disabled={translateDisabled}
        title="Analyze Selection"
        className="bg-red-600 text-white hover:bg-red-500 focus:ring-red-400"
      >
        <TranslateIcon />
      </ControlButton>
       <ControlButton
        onClick={onAddToVocabulary}
        disabled={addToVocabularyDisabled}
        title="Add to Vocabulary"
        className="bg-green-600 text-white hover:bg-green-500 focus:ring-green-400"
      >
        <BookIcon />
      </ControlButton>
    </div>
  );
};
