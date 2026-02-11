
import { StudentData, OperationCategory, StudentProgress } from '../types';
import { STORAGE_KEY, STUDENT_NAMES, TRANSPORT_ICONS } from '../constants';

const createEmptyProgress = (): StudentProgress => ({
  currentLevel: 1,
  bestStreak: 0,
  totalCorrect: 0
});

export const loadAllData = (): Record<number, StudentData> => {
  const stored = localStorage.getItem(STORAGE_KEY);
  let existingData: Record<number, any> = {};
  
  if (stored) {
    try {
      existingData = JSON.parse(stored);
    } catch (e) {
      existingData = {};
    }
  }
  
  const mergedData: Record<number, StudentData> = {};

  // 1. Assegurem que el perfil de Professorat (ID 1) existeix internament per a la gestió
  if (!existingData[1]) {
    mergedData[1] = {
      id: 1,
      name: "Professorat (Sistema)",
      icon: "👨‍🏫",
      progress: {
        SUMES: createEmptyProgress(),
        RESTES: createEmptyProgress(),
        MULTIPLICACIONS: createEmptyProgress(),
        DIVISIONS: createEmptyProgress()
      }
    };
  } else {
    mergedData[1] = existingData[1];
  }
  
  // 2. Inicialitzem només els alumnes reals de la llista (començant per ID 2)
  STUDENT_NAMES.forEach((name, index) => {
    const id = index + 2; // Reservem l'ID 1 pel professor
    
    if (existingData[id]) {
      mergedData[id] = {
        ...existingData[id],
        id: id,
        name: name, // Mantenim el nom actualitzat de la llista per si hi ha canvis
      };
    } else {
      mergedData[id] = {
        id: id,
        name: name,
        icon: TRANSPORT_ICONS[index % TRANSPORT_ICONS.length],
        progress: {
          SUMES: createEmptyProgress(),
          RESTES: createEmptyProgress(),
          MULTIPLICACIONS: createEmptyProgress(),
          DIVISIONS: createEmptyProgress()
        }
      };
    }
  });

  // 3. Afegim qualsevol alumne extra creat manualment pel professor que no estigui a la llista fixa
  Object.keys(existingData).forEach(key => {
    const id = parseInt(key);
    if (!mergedData[id]) {
      mergedData[id] = existingData[id];
    }
  });
  
  saveData(mergedData);
  return mergedData;
};

export const saveData = (data: Record<number, StudentData>) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const exportToCSV = (data: Record<number, StudentData>) => {
  const headers = ['ID', 'Nom', 'Sumes Lvl', 'Restes Lvl', 'Multi Lvl', 'Divi Lvl'];
  const rows = (Object.values(data) as StudentData[])
    .filter(s => s.id !== 1) // No exportem el perfil de sistema
    .map(s => [
      s.id,
      s.name,
      s.progress.SUMES.currentLevel,
      s.progress.RESTES.currentLevel,
      s.progress.MULTIPLICACIONS.currentLevel,
      s.progress.DIVISIONS.currentLevel
    ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(e => e.join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', 'progres_alumnes_frigolet.csv');
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
