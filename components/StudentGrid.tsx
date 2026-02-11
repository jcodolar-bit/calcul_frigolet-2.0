
import React, { useState } from 'react';
import { StudentData } from '../types';
import { CATEGORIES } from '../constants';

interface StudentGridProps {
  students: Record<number, StudentData>;
  onSelect: (id: number) => void;
  onSelectTeacher: () => void;
  onExport: () => void;
}

const StudentGrid: React.FC<StudentGridProps> = ({ students, onSelect, onSelectTeacher, onExport }) => {
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase() === 'frigolet') {
      setShowPasswordModal(false);
      onSelectTeacher();
    } else {
      setError(true);
      setPassword('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 animate-fadeIn flex flex-col min-h-screen">
      {/* Modal de Contrasenya */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white rounded-[2.5rem] p-8 max-w-sm w-full shadow-2xl animate-popIn">
            <div className="text-5xl mb-4 text-center">🔐</div>
            <h3 className="text-2xl font-black text-center text-gray-800 mb-6">Accés Professorat</h3>
            <form onSubmit={handlePasswordSubmit}>
              <input
                autoFocus
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                placeholder="Contrasenya..."
                className={`w-full text-center py-4 px-6 rounded-2xl border-4 text-xl font-bold transition-all mb-4 ${
                  error ? 'border-red-500 bg-red-50 animate-shake' : 'border-purple-100 focus:border-purple-500'
                }`}
              />
              {error && <p className="text-red-500 text-sm font-bold text-center mb-4">Contrasenya incorrecta!</p>}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 py-4 rounded-xl font-bold text-gray-400 hover:bg-gray-100 transition-colors"
                >
                  Cancel·lar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 rounded-xl font-bold bg-purple-600 text-white hover:bg-purple-700 shadow-lg transition-all"
                >
                  Entrar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <div>
          <h1 className="text-5xl font-black text-blue-600 tracking-tight">Càlcul Mental Frigolet</h1>
          <p className="text-gray-500 text-lg font-medium mt-1">Hola GRANS!! Tria el teu perfil i a jugar! 🚀</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-6 flex-1">
        {(Object.values(students) as StudentData[])
          .filter(student => student.id > 1)
          .map((student) => {
            const isExcellent = student.name.includes('Alumne excel·lent!');
            const hasProgressed = Object.values(student.progress).some(p => p.currentLevel > 1);
            
            return (
              <button
                key={student.id}
                onClick={() => onSelect(student.id)}
                className={`group flex flex-col items-center p-5 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all border-4 h-full ${
                  isExcellent
                    ? 'bg-amber-50 border-amber-200 shadow-amber-100'
                    : hasProgressed 
                      ? 'bg-blue-50 border-blue-100 shadow-blue-100/50' 
                      : 'bg-white border-white hover:border-blue-200'
                }`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-3 group-hover:scale-110 transition-transform flex-shrink-0 ${
                  isExcellent ? 'bg-amber-100' : hasProgressed ? 'bg-blue-100' : 'bg-gray-50'
                }`}>
                  {student.icon}
                </div>
                
                <div className="text-center w-full flex flex-col flex-1">
                  <p className={`font-bold leading-tight mb-3 px-1 ${
                    isExcellent ? 'text-amber-700 text-base' : 'text-gray-800 text-sm'
                  }`}>
                    {student.name}
                  </p>

                  {/* Graella de nivells per categoria */}
                  <div className="mt-auto grid grid-cols-2 gap-1.5 w-full">
                    {CATEGORIES.map(cat => {
                      const lvl = student.progress[cat.id].currentLevel;
                      const hasLvlProgressed = lvl > 1;
                      
                      return (
                        <div 
                          key={cat.id} 
                          className={`${cat.color} text-white rounded-xl py-1 px-1 flex items-center justify-center gap-1.5 shadow-sm transition-opacity ${
                            !hasLvlProgressed ? 'opacity-40 grayscale-[0.5]' : 'opacity-100'
                          }`}
                        >
                          <span className="text-[10px]">{cat.icon}</span>
                          <span className="text-[11px] font-black">{lvl}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </button>
            );
        })}
      </div>

      <footer className="mt-20 pt-10 border-t border-blue-100 flex flex-col items-center text-center gap-6">
        <div className="max-w-2xl bg-white/50 p-6 rounded-[2rem] border border-blue-50">
          <p className="text-slate-500 text-sm font-medium leading-relaxed">
            Aquesta aplicació és una <span className="font-bold text-blue-600">adaptació digital</span> del recurs educatiu 
            <br />
            <span className="font-bold italic">"Targetes d'Operacions de Càlcul Mental Llampec"</span> de l'<span className="font-bold">Editorial Barcanova</span>.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <a 
            href="https://drive.google.com/drive/folders/1pV00xTZCAGZrKaeLl2bV5RxtbZR_jIMa?usp=drive_link" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 bg-white text-blue-600 border-2 border-blue-100 rounded-2xl font-black shadow-sm hover:shadow-md hover:bg-blue-50 transition-all transform hover:-translate-y-1"
          >
            <span className="text-2xl">📚</span>
            Guia Didàctica i Teoria
          </a>
          
          <button 
            onClick={() => setShowPasswordModal(true)}
            className="flex items-center gap-3 px-8 py-4 bg-white text-purple-600 border-2 border-purple-100 rounded-2xl font-black shadow-sm hover:shadow-md hover:bg-purple-50 transition-all transform hover:-translate-y-1"
          >
            <span className="text-2xl">🔑</span>
            Accés Professorat
          </button>
        </div>
      </footer>

      <style>{`
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.9) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-popIn {
          animation: popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}</style>
    </div>
  );
};

export default StudentGrid;
