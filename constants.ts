
import { LevelDefinition, OperationCategory } from './types';

export const STORAGE_KEY = 'mental_math_classroom_v3';

export const STUDENT_NAMES = [
  "Alumne excel·lent! 🌟",
  "Gil Puigdevall", "Mei", "Rim", "Octavi", "Víctor", "Gina", "Blanca", "Paulo",
  "Albert", "Dària", "Aniol", "Amàlia", "Lia", "Gil Marcè", "Nicol", "Ona Lua",
  "Abril", "Nim", "Joel", "Nil", "Eva", "Uriel", "Martí", "Maura", "Cristof",
  "Lleó", "Carlota", "Niu"
];

export const TRANSPORT_ICONS = [
  "🚗", "🚲", "🛵", "🚂", "✈️", "🚀", "🚢", "🚁", "🚜", "🚒", 
  "🚑", "🚓", "🚌", "🚕", "🏎️", "🛶", "⛵", "🛸", "🛹", "🛴", 
  "🚊", "🚄", "🚠", "🛩️", "🚐", "🚚", "🚛", "🛰️", "🚃", "🚋", 
  "🚞", "🚤", "🛳️", "⛴️", "🛥️", "🛺", "🚴", "🚇", "🚝", "🚠"
];

export const CATEGORIES: { id: OperationCategory; label: string; icon: string; color: string }[] = [
  { id: 'SUMES', label: 'SUMES', icon: '➕', color: 'bg-blue-500' },
  { id: 'RESTES', label: 'RESTES', icon: '➖', color: 'bg-red-500' },
  { id: 'MULTIPLICACIONS', label: 'MULTIPLICACIONS', icon: '✖️', color: 'bg-amber-500' },
  { id: 'DIVISIONS', label: 'DIVISIONS', icon: '➗', color: 'bg-green-500' },
];

export const SUMES_LEVELS: LevelDefinition[] = [
  { id: 1, title: 'Nivell 1', description: 'Resultat 10 o més petit', example: '3 + 7 = 10' },
  { id: 2, title: 'Nivell 2', description: 'Resultats entre 11 i 20', example: '7 + 6 = 13' },
  { id: 3, title: 'Nivell 3', description: 'Nombres acabats en zeros', example: '600 + 800 = 1.400' },
  { id: 4, title: 'Nivell 4', description: 'Dos nombres de dues xifres', example: '46 + 69 = 115' },
  { id: 5, title: 'Nivell 5', description: 'Tres xifres descompostos', example: '300+80+3+300+70+4 = 757' },
  { id: 6, title: 'Nivell 6', description: 'Dos nombres de tres xifres', example: '839 + 251 = 1.090' },
  { id: 7, title: 'Nivell 7', description: 'Dos nombres de quatre xifres', example: '5.903 + 2.684 = 8.587' },
  { id: 8, title: 'Nivell 8', description: 'Suma amb un decimal', example: '8,6 + 6,4 = 15' },
];

export const RESTES_LEVELS: LevelDefinition[] = [
  { id: 1, title: 'Nivell 1', description: 'Entre 1 i 10', example: '10 - 6 = 4' },
  { id: 2, title: 'Nivell 2', description: 'Una xifra a dues xifres', example: '15 - 9 = 6' },
  { id: 3, title: 'Nivell 3', description: 'De dues xifres al 100', example: '100 - 15 = 85' },
  { id: 4, title: 'Nivell 4', description: 'Dues xifres menys dues xifres', example: '83 - 37 = 46' },
  { id: 5, title: 'Nivell 5', description: 'De tres xifres al 1.000', example: '1.000 - 357 = 643' },
  { id: 6, title: 'Nivell 6', description: 'Dos nombres de tres xifres', example: '827 - 169 = 658' },
  { id: 7, title: 'Nivell 7', description: 'Dos nombres de quatre xifres', example: '3.317 - 2.392 = 925' },
  { id: 8, title: 'Nivell 8', description: 'Resta amb un decimal', example: '8,7 - 5,9 = 2,8' },
];

export const MULTI_LEVELS: LevelDefinition[] = [
  { id: 1, title: 'Nivell 1', description: 'Taules de multiplicar', example: '7 x 8 = 56' },
  { id: 2, title: 'Nivell 2', description: 'Taules amb múltiples de 10', example: '60 x 40 = 2.400' },
  { id: 3, title: 'Nivell 3', description: 'Dues xifres (<20) x una xifra', example: '17 x 4 = 68' },
  { id: 4, title: 'Nivell 4', description: 'Dues xifres (>20) x una xifra', example: '86 x 5 = 430' },
  { id: 5, title: 'Nivell 5', description: 'Producte de dos nombres < 20', example: '14 x 15 = 210' },
  { id: 6, title: 'Nivell 6', description: 'Productes de 25 (truc 100)', example: '25 x 16 = 400' },
  { id: 7, title: 'Nivell 7', description: 'Producte de dos de dues xifres', example: '35 x 27 = 945' },
  { id: 8, title: 'Nivell 8', description: 'Nombre gran x dues xifres', example: '491 x 47 = 23.077' },
];

export const DIVI_LEVELS: LevelDefinition[] = [
  { id: 1, title: 'Nivell 1', description: 'Divisions de les taules', example: '42 : 6 = 7' },
  { id: 2, title: 'Nivell 2', description: 'Múltiples de 10 i 100', example: '4.200 : 7 = 600' },
  { id: 3, title: 'Nivell 3', description: 'Dues xifres descomponibles', example: '84 : 6 = 14' },
  { id: 4, title: 'Nivell 4', description: 'Tres xifres descomponibles', example: '256 : 8 = 32' },
  { id: 5, title: 'Nivell 5', description: 'Quatre xifres descomponibles', example: '3.540 : 6 = 590' },
  { id: 6, title: 'Nivell 6', description: 'Entre 2 xifres (decimals)', example: '5.436 : 60 = 90,6' },
  { id: 7, title: 'Nivell 7', description: 'Entre dues xifres (exacta)', example: '1.632 : 32 = 51' },
  { id: 8, title: 'Nivell 8', description: 'Entre tres xifres (exacta)', example: '30.361 : 313 = 97' },
];

export const getLevelsByCategory = (category: OperationCategory): LevelDefinition[] => {
  switch (category) {
    case 'SUMES': return SUMES_LEVELS;
    case 'RESTES': return RESTES_LEVELS;
    case 'MULTIPLICACIONS': return MULTI_LEVELS;
    case 'DIVISIONS': return DIVI_LEVELS;
    default: return SUMES_LEVELS;
  }
};

export const getStreakRequired = (level: number): number => 10;
