import React from 'react';

interface SpeedSelectorProps {
  rate: number;
  onRateChange: (rate: number) => void;
  disabled?: boolean;
}

export const SpeedSelector: React.FC<SpeedSelectorProps> = ({ rate, onRateChange, disabled }) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onRateChange(parseFloat(event.target.value));
  };

  return (
    <div className="w-full sm:w-auto flex-grow flex items-center gap-3">
       <label htmlFor="speed" className="text-slate-400 text-sm font-medium">Speed</label>
      <input
        type="range"
        id="speed"
        min="0.5"
        max="2"
        step="0.1"
        value={rate}
        onChange={handleChange}
        disabled={disabled}
        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500 disabled:opacity-60 disabled:cursor-not-allowed"
      />
      <span className="w-12 text-center text-sm font-semibold text-slate-300 bg-slate-900/70 py-1 px-2 rounded-md border border-slate-700">
        {rate.toFixed(1)}x
      </span>
    </div>
  );
};