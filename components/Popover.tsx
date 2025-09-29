import React from 'react';
import { TranslateIcon } from './Icons';

interface PopoverProps {
  visible: boolean;
  x: number;
  y: number;
  onClick: () => void;
}

export const Popover: React.FC<PopoverProps> = ({ visible, x, y, onClick }) => {
  if (!visible) return null;

  return (
    <div
      className="absolute z-10 -translate-x-1/2 -translate-y-full"
      style={{ left: `${x}px`, top: `${y}px` }}
      onMouseDown={(e) => e.preventDefault()} // Prevents losing text selection
    >
      <button
        onClick={onClick}
        title="Translate selection"
        className="flex items-center justify-center w-8 h-8 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-500 transition-transform duration-200 ease-in-out transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-red-400"
      >
        <TranslateIcon />
      </button>
    </div>
  );
};
