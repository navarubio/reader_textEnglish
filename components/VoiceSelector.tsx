
import React from 'react';

interface VoiceSelectorProps {
  voices: SpeechSynthesisVoice[];
  selectedVoiceURI: string;
  onVoiceChange: (voiceURI: string) => void;
  disabled?: boolean;
}

export const VoiceSelector: React.FC<VoiceSelectorProps> = ({ voices, selectedVoiceURI, onVoiceChange, disabled }) => {
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onVoiceChange(event.target.value);
  };

  return (
    <div className="w-full sm:w-auto flex-grow">
      <select
        value={selectedVoiceURI}
        onChange={handleChange}
        disabled={disabled || voices.length === 0}
        className="w-full px-4 py-3 bg-slate-900/70 border-2 border-slate-700 rounded-lg text-slate-300 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {voices.length > 0 ? (
          voices.map((voice) => (
            <option key={voice.voiceURI} value={voice.voiceURI}>
              {`${voice.name} (${voice.lang})`}
            </option>
          ))
        ) : (
          <option value="">Loading voices...</option>
        )}
      </select>
    </div>
  );
};
