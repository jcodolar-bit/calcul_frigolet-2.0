
import React, { useState } from 'react';
import { StudentData } from '../types';
import { SUMES_LEVELS } from '../constants';

interface TeacherDashboardProps {
  students: Record<number, StudentData>;
  onExit: () => void;
  onExport: () => void;
  onSetLevel: (studentId: number, level: number) => void;
  onCreateStudent: (name: string) => void;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ students, onExit, onExport, onSetLevel, onCreateStudent }) => {
  const [newStudentName, setNewStudentName] = useState('');

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (newStudentName.trim()) {
      onCreateStudent(newStudentName.trim());
      setNewStudentName('');
    }
  };

  const studentList = (Object.values(students) as StudentData[])
    .filter(s => s.id !== 1)
    .sort((a, b) => b.progress.SUMES.currentLevel - a.progress.SUMES.currentLevel || b.progress.SUMES.totalCorrect - a.progress.SUMES.totalCorrect);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 animate-fadeIn">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <button onClick={onExit} className="text-blue-600 font-bold flex items-center gap-2 mb-2 hover:underline group">
              <span className="group-hover:-translate-x-1 transition-transform">←</span> Tornar al Menú
            </button>
            <h2 className="text-4xl font-black text-gray-800">Panell del Professorat 🎓</h2>
            <p className="text-gray-500 font-medium">Control en temps real i gestió d'alumnes</p>
          </div>
          <button
            onClick={onExport}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-lg flex items-center gap-3 transform hover:scale-105 active:scale-95"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Exportar dades (.CSV)
          </button>
        </div>

        {/* Secció per afegir alumnes */}
        <div className="bg-purple-600 p-8 rounded-[2.5rem] shadow-xl mb-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <h3 className="text-2xl font-black mb-1">Afegir nou alumne 👤</h3>
            <p className="text-purple-100 opacity-80">Crea un perfil nou per a la classe</p>
          </div>
          <form onSubmit={handleAddStudent} className="flex-1 w-full flex gap-3">
            <input
              type="text"
              value={newStudentName}
              onChange={(e) => setNewStudentName(e.target.value)}
              placeholder="Nom de l'alumne..."
              className="flex-1 bg-white/20 border-2 border-white/30 rounded-2xl px-6 py-4 text-white font-bold placeholder:text-white/50 focus:bg-white focus:text-purple-600 focus:outline-none transition-all"
            />
            <button
              type="submit"
              disabled={!newStudentName.trim()}
              className="bg-white text-purple-600 px-8 py-4 rounded-2xl font-black hover:bg-purple-50 disabled:opacity-50 transition-all shadow-lg"
            >
              AFEGIR
            </button>
          </form>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-400 uppercase text-[10px] font-black tracking-widest border-b border-slate-100">
                  <th className="px-8 py-5">Alumne</th>
                  <th className="px-8 py-5">Nivell Actual</th>
                  <th className="px-8 py-5 text-center">Ratxa Rècord</th>
                  <th className="px-8 py-5 text-center">Encerts Totals</th>
                  <th className="px-8 py-5 text-right whitespace-nowrap">Canviar Nivell</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {studentList.map((student) => {
                  const levelInfo = SUMES_LEVELS.find(l => l.id === student.progress.SUMES.currentLevel);
                  const isStarted = student.progress.SUMES.totalCorrect > 0;
                  const progressWidth = (student.progress.SUMES.currentLevel / SUMES_LEVELS.length) * 100;

                  return (
                    <tr key={student.id} className="hover:bg-blue-50/40 transition-colors group">
                      <td className="px-8 py-5 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                          {student.icon}
                        </div>
                        <div>
                          <span className="font-bold text-gray-700 text-lg block">{student.name}</span>
                          {isStarted ? (
                            <span className="inline-flex items-center gap-1 text-[9px] font-bold text-green-500 uppercase tracking-tighter">
                              Actiu
                            </span>
                          ) : (
                            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-tighter">
                              Inactiu
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <span className="bg-blue-600 text-white w-7 h-7 flex items-center justify-center rounded-lg text-xs font-black shadow-sm shadow-blue-200">
                              {student.progress.SUMES.currentLevel}
                            </span>
                            <span className="text-sm font-bold text-gray-600">{levelInfo?.description}</span>
                          </div>
                          <div className="w-32 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                            <div 
                              className="h-full bg-blue-400 rounded-full transition-all duration-500" 
                              style={{ width: `${progressWidth}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-center">
                        <span className="font-mono font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                          {student.progress.SUMES.bestStreak}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-center">
                        <span className="font-mono font-black text-green-600 bg-green-50 px-3 py-1 rounded-lg">
                          {student.progress.SUMES.totalCorrect}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <select
                          value={student.progress.SUMES.currentLevel}
                          onChange={(e) => onSetLevel(student.id, parseInt(e.target.value))}
                          className="bg-slate-100 border-none rounded-xl px-4 py-2 font-black text-sm text-slate-700 focus:ring-2 focus:ring-blue-500 cursor-pointer hover:bg-slate-200 transition-colors"
                        >
                          {SUMES_LEVELS.map(l => (
                            <option key={l.id} value={l.id}>
                              Nivell {l.id}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
