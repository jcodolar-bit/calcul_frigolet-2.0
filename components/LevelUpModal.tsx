
import React, { useEffect } from 'react';

interface LevelUpModalProps {
  level: number;
  onClose: () => void;
}

const LevelUpModal: React.FC<LevelUpModalProps> = ({ level, onClose }) => {
  useEffect(() => {
    // Tancar automàticament després de 2 segons per passar "directament" al següent nivell
    const timer = setTimeout(() => {
      onClose();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-blue-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-[3rem] p-10 max-w-sm w-full text-center shadow-2xl transform animate-bounce-slow">
        <div className="text-8xl mb-4">🏆</div>
        <h2 className="text-3xl font-black text-gray-800 mb-2">MOLT BÉ!</h2>
        <p className="text-gray-600 text-lg mb-6">
          Has superat el <span className="font-bold text-blue-600">Nivell {level}</span>
        </p>
        <div className="bg-blue-50 p-6 rounded-3xl mb-8">
          <p className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-1">PROPER REPTE</p>
          <p className="text-xl font-black text-blue-700">Nivell {level + 1}</p>
        </div>
        <button
          onClick={onClose}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl text-xl shadow-lg transition-all"
        >
          SOM-HI!
        </button>
      </div>
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default LevelUpModal;
