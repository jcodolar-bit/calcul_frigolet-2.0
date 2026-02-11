
import React from 'react';
import { OperationCategory, LevelDefinition, StudentProgress } from '../types';
import { getLevelsByCategory } from '../constants';

interface LevelSelectProps {
  category: OperationCategory;
  progress: StudentProgress;
  onSelectLevel: (level: number) => void;
  onBack: () => void;
}

const LevelSelect: React.FC<LevelSelectProps> = ({ category, progress, onSelectLevel, onBack }) => {
  const levels = getLevelsByCategory(category);

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 animate-fadeIn">
      <button onClick={onBack} className="text-blue-600 font-bold mb-6 flex items-center gap-2 hover:underline">
        ← Canviar operació
      </button>
      
      <div className="mb-10">
        <h2 className="text-4xl font-black text-gray-800 flex items-center gap-3">
          Camí de {category} 🚀
        </h2>
        <p className="text-gray-500 font-medium mt-2">Supera 10 encerts seguits per desbloquejar el següent subnivell!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {levels.map((lvl) => {
          const isUnlocked = lvl.id <= progress.currentLevel;
          const isPassed = lvl.id < progress.currentLevel;
          const isCurrentRepte = lvl.id === progress.currentLevel;
          
          return (
            <button
              key={lvl.id}
              disabled={!isUnlocked}
              onClick={() => onSelectLevel(lvl.id)}
              className={`group relative text-left p-6 rounded-[2rem] border-4 transition-all ${
                isCurrentRepte 
                  ? 'bg-white border-blue-500 shadow-xl shadow-blue-100 -translate-y-1' 
                  : isPassed 
                    ? 'bg-green-50 border-green-200 shadow-sm opacity-90' 
                    : 'bg-gray-100 border-gray-200 opacity-40 grayscale cursor-not-allowed'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter ${
                  isCurrentRepte ? 'bg-blue-600 text-white' : isPassed ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-400'
                }`}>
                  {lvl.title}
                </span>
                {isPassed && (
                  <span className="flex items-center gap-1 text-green-600 font-black text-xs uppercase tracking-tighter">
                    <span className="text-xl">✅</span> Assolit
                  </span>
                )}
                {!isUnlocked && (
                  <span className="text-gray-400 text-xl">🔒</span>
                )}
              </div>
              
              <h3 className={`text-xl font-black mb-1 ${isPassed ? 'text-green-800' : 'text-gray-800'}`}>
                {lvl.description}
              </h3>
              
              {lvl.example && (
                <p className={`text-sm font-bold font-mono ${isPassed ? 'text-green-600/70' : 'text-gray-400'}`}>
                  Exemple: {lvl.example}
                </p>
              )}

              {isCurrentRepte && (
                <div className="absolute -top-3 -right-3 bg-amber-400 text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-lg animate-pulse ring-4 ring-white">
                  EL TEU REPTE! 🎯
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default LevelSelect;
