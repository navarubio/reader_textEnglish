import React from 'react';
import { VocabularyItem } from '../types';
import { SpeakerIcon, TrashIcon } from './Icons';

interface VocabularyListProps {
    items: VocabularyItem[];
    onPronounce: (text: string) => void;
    onRemove: (id: string) => void;
}

export const VocabularyList: React.FC<VocabularyListProps> = ({ items, onPronounce, onRemove }) => {
    return (
        <div className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-4 max-h-64 overflow-y-auto">
            <h3 className="text-lg font-semibold text-cyan-400 mb-3">My Vocabulary</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-left table-auto">
                    <thead className="border-b border-slate-600">
                        <tr>
                            <th className="p-2 text-sm font-medium text-slate-400 uppercase tracking-wider">Original</th>
                            <th className="p-2 text-sm font-medium text-slate-400 uppercase tracking-wider">Translation</th>
                            <th className="p-2 text-sm font-medium text-slate-400 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item) => (
                            <tr key={item.id} className="border-b border-slate-700 last:border-b-0 hover:bg-slate-800/50">
                                <td className="p-2 align-top font-mono text-slate-200">{item.englishText}</td>
                                <td className="p-2 align-top font-mono text-cyan-300">{item.spanishText}</td>
                                <td className="p-2 align-top">
                                    <div className="flex items-center justify-end gap-2">
                                        <button 
                                            onClick={() => onPronounce(item.englishText)} 
                                            title="Pronounce"
                                            className="p-2 rounded-full text-slate-300 hover:bg-cyan-500 hover:text-white transition-colors"
                                        >
                                            <SpeakerIcon className="w-5 h-5" />
                                        </button>
                                        <button 
                                            onClick={() => onRemove(item.id)} 
                                            title="Remove"
                                            className="p-2 rounded-full text-slate-400 hover:bg-red-500 hover:text-white transition-colors"
                                        >
                                            <TrashIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
