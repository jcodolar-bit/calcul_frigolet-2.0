
import React, { useState, useEffect, useCallback } from 'react';
import { StudentData, GameState, OperationCategory } from './types';
import { loadAllData, saveData, exportToCSV } from './services/storage';
import StudentGrid from './components/StudentGrid';
import GameScreen from './components/GameScreen';
import LevelUpModal from './components/LevelUpModal';
import TeacherDashboard from './components/TeacherDashboard';
import LevelSelect from './components/LevelSelect';
import { CATEGORIES, getLevelsByCategory, TRANSPORT_ICONS } from './constants';

const App: React.FC = () => {
  const [students, setStudents] = useState<Record<number, StudentData>>({});
  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<OperationCategory | null>(null);
  const [activeLevel, setActiveLevel] = useState<number>(1);
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [isLoading, setIsLoading] = useState(true);
  const [currentStreak, setCurrentStreak] = useState(0);

  useEffect(() => {
    setStudents(loadAllData());
    setIsLoading(false);
  }, []);

  const handleSelectStudent = (id: number) => {
    setSelectedStudentId(id);
    setGameState(GameState.CATEGORY_SELECT);
  };

  const handleSelectCategory = (cat: OperationCategory) => {
    setSelectedCategory(cat);
    setGameState(GameState.LEVEL_SELECT);
  };

  const handleStartPlaying = (level: number) => {
    setActiveLevel(level);
    setCurrentStreak(0);
    setGameState(GameState.PLAYING);
  };

  const handleSelectTeacher = () => {
    setGameState(GameState.TEACHER_DASHBOARD);
  };

  const handleCreateStudent = (name: string) => {
    const nextId = Math.max(...Object.keys(students).map(Number)) + 1;
    const randomIcon = TRANSPORT_ICONS[Math.floor(Math.random() * TRANSPORT_ICONS.length)];
    
    const newStudent: StudentData = {
      id: nextId,
      name,
      icon: randomIcon,
      progress: {
        SUMES: { currentLevel: 1, bestStreak: 0, totalCorrect: 0 },
        RESTES: { currentLevel: 1, bestStreak: 0, totalCorrect: 0 },
        MULTIPLICACIONS: { currentLevel: 1, bestStreak: 0, totalCorrect: 0 },
        DIVISIONS: { currentLevel: 1, bestStreak: 0, totalCorrect: 0 },
      }
    };

    const updatedStudents = { ...students, [nextId]: newStudent };
    setStudents(updatedStudents);
    saveData(updatedStudents);
  };

  const handleUpdateProgress = useCallback((streak: number, isCorrect: boolean) => {
    if (selectedStudentId === null || !selectedCategory) return;
    setCurrentStreak(streak);

    if (isCorrect) {
      setStudents(prev => {
        const student = prev[selectedStudentId];
        const catProgress = student.progress[selectedCategory];
        const newBestStreak = Math.max(catProgress.bestStreak, streak);
        const newTotalCorrect = catProgress.totalCorrect + 1;
        
        const updated = {
          ...prev,
          [selectedStudentId]: {
            ...student,
            progress: {
              ...student.progress,
              [selectedCategory]: {
                ...catProgress,
                bestStreak: newBestStreak,
                totalCorrect: newTotalCorrect
              }
            }
          }
        };
        saveData(updated);
        return updated;
      });
    }
  }, [selectedStudentId, selectedCategory]);

  const handleLevelUp = () => {
    if (selectedStudentId === null || !selectedCategory) return;
    
    setStudents(prev => {
      const student = prev[selectedStudentId];
      const catProgress = student.progress[selectedCategory];
      
      // NOMÉS pugem el nivell màxim si l'alumne ha superat el seu nivell "frontera" actual
      let newCurrentLevel = catProgress.currentLevel;
      if (activeLevel === catProgress.currentLevel) {
        const maxLevels = getLevelsByCategory(selectedCategory).length;
        newCurrentLevel = Math.min(catProgress.currentLevel + 1, maxLevels);
      }
      
      const updated = {
        ...prev,
        [selectedStudentId]: {
          ...student,
          progress: {
            ...student.progress,
            [selectedCategory]: {
              ...catProgress,
              currentLevel: newCurrentLevel
            }
          }
        }
      };
      saveData(updated);
      return updated;
    });
    
    setGameState(GameState.LEVEL_UP);
    setCurrentStreak(0);
  };

  const handleCloseLevelUp = () => {
    // Després de l'animació de celebració, mirem si hi ha un següent nivell per jugar
    const nextLvl = activeLevel + 1;
    const maxLevels = selectedCategory ? getLevelsByCategory(selectedCategory).length : 8;
    
    if (nextLvl <= maxLevels) {
      setActiveLevel(nextLvl);
      setGameState(GameState.PLAYING);
    } else {
      setGameState(GameState.LEVEL_SELECT);
    }
  };

  const handleExitToMenu = () => {
    setGameState(GameState.MENU);
    setSelectedStudentId(null);
    setSelectedCategory(null);
    setCurrentStreak(0);
  };

  const handleSetLevelSpecific = (studentId: number, level: number, category: OperationCategory = 'SUMES') => {
    setStudents(prev => {
      const updated = {
        ...prev,
        [studentId]: {
          ...prev[studentId],
          progress: {
            ...prev[studentId].progress,
            [category]: {
              ...prev[studentId].progress[category],
              currentLevel: level
            }
          }
        }
      };
      saveData(updated);
      return updated;
    });
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center bg-blue-50">Carregant dades...</div>;

  return (
    <div className="min-h-screen bg-slate-50">
      {gameState === GameState.MENU && (
        <StudentGrid students={students} onSelect={handleSelectStudent} onSelectTeacher={handleSelectTeacher} onExport={() => exportToCSV(students)} />
      )}

      {gameState === GameState.CATEGORY_SELECT && (
        <div className="max-w-4xl mx-auto p-8 animate-fadeIn">
          <button onClick={handleExitToMenu} className="text-blue-600 font-bold mb-8 flex items-center gap-2">← Sortir</button>
          <h2 className="text-4xl font-black text-gray-800 mb-2">Hola {selectedStudentId && students[selectedStudentId].name}!</h2>
          <p className="text-gray-500 text-xl mb-12">Tria què vols practicar avui:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleSelectCategory(cat.id)}
                className="group relative bg-white p-10 rounded-[3rem] shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all border-4 border-transparent hover:border-blue-200 overflow-hidden text-left"
              >
                <div className={`absolute top-0 right-0 w-40 h-40 ${cat.color} opacity-10 rounded-bl-full group-hover:scale-110 transition-transform`} />
                <div className="text-7xl mb-4">{cat.icon}</div>
                <h3 className="text-3xl font-black text-gray-800">{cat.label}</h3>
                <div className="mt-4 flex items-center gap-2">
                   <span className="bg-blue-600 text-white text-xs font-black px-3 py-1 rounded-full">
                     NIVELL {selectedStudentId && students[selectedStudentId].progress[cat.id].currentLevel}
                   </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {gameState === GameState.LEVEL_SELECT && selectedStudentId !== null && selectedCategory && (
        <LevelSelect 
          category={selectedCategory} 
          progress={students[selectedStudentId].progress[selectedCategory]} 
          onSelectLevel={handleStartPlaying}
          onBack={() => setGameState(GameState.CATEGORY_SELECT)}
        />
      )}

      {gameState === GameState.TEACHER_DASHBOARD && (
        <TeacherDashboard 
          students={students} 
          onExit={handleExitToMenu} 
          onExport={() => exportToCSV(students)} 
          onSetLevel={handleSetLevelSpecific}
          onCreateStudent={handleCreateStudent}
        />
      )}

      {(gameState === GameState.PLAYING || gameState === GameState.LEVEL_UP) && selectedStudentId !== null && selectedCategory && (
        <>
          <GameScreen 
            student={students[selectedStudentId]}
            category={selectedCategory}
            levelOverride={activeLevel}
            currentStreak={currentStreak}
            onUpdateProgress={handleUpdateProgress}
            onExit={() => setGameState(GameState.LEVEL_SELECT)}
            onLevelUp={handleLevelUp}
          />
          {gameState === GameState.LEVEL_UP && (
            <LevelUpModal level={activeLevel} onClose={handleCloseLevelUp} />
          )}
        </>
      )}
    </div>
  );
};

export default App;
