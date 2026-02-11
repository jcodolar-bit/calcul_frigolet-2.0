
import React, { useState, useEffect, useRef } from 'react';
import { StudentData, Problem, OperationCategory } from '../types';
import { getLevelsByCategory, getStreakRequired } from '../constants';
import { generateProblem } from '../services/mathEngine';

interface GameScreenProps {
  student: StudentData;
  category: OperationCategory;
  levelOverride: number;
  currentStreak: number;
  onUpdateProgress: (streak: number, isCorrect: boolean) => void;
  onExit: () => void;
  onLevelUp: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ student, category, levelOverride, currentStreak, onUpdateProgress, onExit, onLevelUp }) => {
  const streakRequired = getStreakRequired(levelOverride);
  const levels = getLevelsByCategory(category);
  const currentLevelInfo = levels.find(l => l.id === levelOverride);
  
  // A partir del nivell 5, tenen 2 intents (1 vida extra)
  const initialAttempts = levelOverride >= 5 ? 2 : 1;

  const [problem, setProblem] = useState<Problem>(generateProblem(category, levelOverride));
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | 'timeout' | 'retry' | null>(null);
  const [attemptsLeft, setAttemptsLeft] = useState(initialAttempts);
  const [timeLeft, setTimeLeft] = useState(120);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    resetProblem();
  }, [levelOverride]);

  useEffect(() => {
    const focusInput = () => {
      if (feedback === null && inputRef.current) {
        inputRef.current.focus();
      }
    };
    focusInput();
    const handleWindowFocus = () => focusInput();
    window.addEventListener('focus', handleWindowFocus);
    return () => window.removeEventListener('focus', handleWindowFocus);
  }, [feedback, problem]);

  useEffect(() => {
    if (feedback && feedback !== 'retry') return;
    const timer = setInterval(() => {
      setTimeLeft(p => p <= 1 ? 0 : p - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [problem, feedback]);

  useEffect(() => {
    if (timeLeft === 0 && !feedback) {
      handleTimeout();
    }
  }, [timeLeft, feedback]);

  const handleTimeout = () => {
    setFeedback('timeout');
    setTimeout(() => {
      onUpdateProgress(0, false);
      resetProblem();
    }, 2500); // Més temps per llegir la resposta correcta
  };

  const resetProblem = () => {
    setFeedback(null);
    setUserInput('');
    setTimeLeft(120);
    setAttemptsLeft(levelOverride >= 5 ? 2 : 1);
    setProblem(generateProblem(category, levelOverride));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback === 'correct' || feedback === 'wrong' || feedback === 'timeout' || !userInput) return;

    const normalizedInput = userInput.replace(',', '.');
    const isCorrect = Math.abs(parseFloat(normalizedInput) - problem.answer) < 0.01;

    if (isCorrect) {
      setFeedback('correct');
      setTimeout(() => {
        const newStreak = currentStreak + 1;
        onUpdateProgress(newStreak, true);
        if (newStreak >= streakRequired) {
          onLevelUp();
        } else {
          resetProblem();
        }
      }, 600);
    } else {
      const nextAttempts = attemptsLeft - 1;
      setAttemptsLeft(nextAttempts);

      if (nextAttempts > 0) {
        // Té una vida extra!
        setFeedback('retry');
        setTimeout(() => {
          setFeedback(null);
          setUserInput('');
          inputRef.current?.focus();
        }, 1200);
      } else {
        // S'han acabat els intents
        setFeedback('wrong');
        setTimeout(() => {
          onUpdateProgress(0, false);
          resetProblem();
        }, 2500); // Més temps per llegir la resposta correcta
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Funció per formatar la resposta per mostrar-la (canviant punt per coma si cal)
  const displayAnswer = problem.answer.toString().replace('.', ',');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50" onClick={() => inputRef.current?.focus()}>
      <div className="bg-white border-b shadow-sm sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={(e) => { e.stopPropagation(); onExit(); }} className="text-gray-500 font-bold hover:text-blue-600 transition-colors">← Mapa de nivells</button>
          <div className="text-center">
            <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest">{category}</p>
            <p className="font-bold text-gray-800">{currentLevelInfo?.title}</p>
          </div>
          <div className="text-3xl">{student.icon}</div>
        </div>
      </div>

      <div className="flex-1 flex flex-col p-4 md:p-8 max-w-2xl mx-auto w-full">
        <div className="bg-white p-6 rounded-[2.5rem] shadow-xl mb-8 border-2 border-blue-50 relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <h2 className="text-xl font-black text-gray-800">{currentLevelInfo?.description}</h2>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black text-blue-600">{currentStreak}</span>
                  <span className="text-gray-300 font-bold">/ {streakRequired}</span>
                </div>
                
                {/* Indicador de vides per nivell 5 o més */}
                {levelOverride >= 5 && (
                  <div className="flex gap-1 ml-4 border-l pl-4 border-gray-100">
                    {[...Array(initialAttempts)].map((_, i) => (
                      <span key={i} className={`text-xl transition-all duration-300 ${i < attemptsLeft ? 'grayscale-0 scale-100' : 'grayscale opacity-20 scale-90'}`}>
                        💜
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className={`text-4xl font-black transition-colors ${timeLeft < 15 ? 'text-red-500 animate-pulse' : 'text-gray-600'}`}>
              {formatTime(timeLeft)}
            </div>
          </div>
          <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-500 transition-all duration-500 rounded-full" 
              style={{ width: `${(currentStreak / streakRequired) * 100}%` }} 
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center py-6">
          <div className={`text-6xl md:text-8xl font-black text-gray-800 mb-4 text-center transition-all ${
            feedback === 'correct' ? 'text-green-500 scale-110' : 
            feedback === 'wrong' ? 'text-red-500 animate-shake' : 
            feedback === 'timeout' ? 'text-amber-500' : 
            feedback === 'retry' ? 'text-purple-500' : ''
          }`}>
            {feedback === 'timeout' ? '⏳ TEMPS!' : problem.display}
          </div>

          {/* Zona de feedback dinàmic */}
          <div className="h-12 mb-8 text-center">
            {feedback === 'retry' && (
              <p className="text-purple-600 font-black text-2xl animate-bounce">Torna-ho a provar! 🔄</p>
            )}
            {(feedback === 'wrong' || feedback === 'timeout') && (
              <p className="text-red-600 font-black text-2xl animate-pulse">
                La resposta era: <span className="bg-red-100 px-4 py-1 rounded-xl">{displayAnswer}</span>
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="w-full max-w-md">
            <input
              ref={inputRef}
              autoFocus
              type="text"
              inputMode="decimal"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onBlur={() => {
                if (feedback === null) {
                  setTimeout(() => inputRef.current?.focus(), 10);
                }
              }}
              className={`w-full text-center text-6xl font-black py-8 px-4 rounded-[3rem] border-8 transition-all shadow-2xl ${
                feedback === 'correct' ? 'border-green-500 bg-green-50' : 
                feedback === 'wrong' || feedback === 'timeout' ? 'border-red-500 bg-red-50' : 
                feedback === 'retry' ? 'border-purple-300 bg-purple-50' :
                'border-blue-100 focus:border-blue-500 bg-white'
              }`}
              placeholder="?"
              disabled={!!feedback && feedback !== 'retry'}
            />
            <button 
              type="submit" 
              className={`w-full mt-10 text-2xl font-black py-6 rounded-[2rem] text-white shadow-xl active:scale-95 transition-all ${
                feedback === 'retry' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {feedback === 'retry' ? 'SEGONA OPORTUNITAT!' : 'COMPROVAR'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default GameScreen;
