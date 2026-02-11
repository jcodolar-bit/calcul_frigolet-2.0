
import { Problem, OperationCategory } from '../types';

export const generateProblem = (category: OperationCategory, level: number): Problem => {
  let a, b, ans;

  if (category === 'SUMES') {
    switch (level) {
      case 1: ans = Math.floor(Math.random() * 8) + 3; a = Math.floor(Math.random() * (ans - 1)) + 1; b = ans - a; break;
      case 2: ans = Math.floor(Math.random() * 10) + 11; a = Math.floor(Math.random() * 9) + 5; b = ans - a; break;
      case 3: const f = Math.random() > 0.5 ? 10 : 100; a = (Math.floor(Math.random() * 9) + 1) * f; b = (Math.floor(Math.random() * 9) + 1) * f; ans = a + b; break;
      case 4: a = Math.floor(Math.random() * 70) + 15; b = Math.floor(Math.random() * 70) + 15; ans = a + b; break;
      case 5: const h1 = (Math.floor(Math.random() * 4) + 1) * 100; const t1 = (Math.floor(Math.random() * 9) + 1) * 10; const u1 = Math.floor(Math.random() * 9) + 1; const h2 = (Math.floor(Math.random() * 4) + 1) * 100; const t2 = (Math.floor(Math.random() * 9) + 1) * 10; const u2 = Math.floor(Math.random() * 9) + 1; ans = h1 + t1 + u1 + h2 + t2 + u2; return { question: `${h1}+${t1}+${u1}+${h2}+${t2}+${u2}`, answer: ans, display: `${h1}+${t1}+${u1}+${h2}+${t2}+${u2} = ?` };
      case 6: a = Math.floor(Math.random() * 700) + 150; b = Math.floor(Math.random() * 700) + 150; ans = a + b; break;
      case 7: a = Math.floor(Math.random() * 7000) + 1500; b = Math.floor(Math.random() * 7000) + 1500; ans = a + b; break;
      case 8: a = (Math.floor(Math.random() * 90) + 10) / 10; b = (Math.floor(Math.random() * 90) + 10) / 10; ans = parseFloat((a + b).toFixed(1)); return { question: `${a} + ${b}`, answer: ans, display: `${a.toString().replace('.', ',')} + ${b.toString().replace('.', ',')} = ?`, isDecimal: true };
      default: a = 1; b = 1; ans = 2;
    }
    return { question: `${a} + ${b}`, answer: ans, display: `${a.toLocaleString('de-DE')} + ${b.toLocaleString('de-DE')} = ?` };
  }

  if (category === 'RESTES') {
    switch (level) {
      case 1: a = Math.floor(Math.random() * 9) + 2; b = Math.floor(Math.random() * (a - 1)) + 1; ans = a - b; break;
      case 2: a = Math.floor(Math.random() * 10) + 11; b = Math.floor(Math.random() * 9) + 1; ans = a - b; break;
      case 3: a = 100; b = Math.floor(Math.random() * 90) + 5; ans = a - b; break;
      case 4: a = Math.floor(Math.random() * 80) + 20; b = Math.floor(Math.random() * (a - 10)) + 5; ans = a - b; break;
      case 5: a = 1000; b = Math.floor(Math.random() * 900) + 10; ans = a - b; break;
      case 6: a = Math.floor(Math.random() * 800) + 200; b = Math.floor(Math.random() * (a - 100)) + 50; ans = a - b; break;
      case 7: a = Math.floor(Math.random() * 8000) + 2000; b = Math.floor(Math.random() * (a - 1000)) + 500; ans = a - b; break;
      case 8: a = (Math.floor(Math.random() * 90) + 10) / 10; b = (Math.floor(Math.random() * (a * 10 - 5))) / 10; ans = parseFloat((a - b).toFixed(1)); return { question: `${a} - ${b}`, answer: ans, display: `${a.toString().replace('.', ',')} - ${b.toString().replace('.', ',')} = ?`, isDecimal: true };
      default: a = 10; b = 5; ans = 5;
    }
    return { question: `${a} - ${b}`, answer: ans, display: `${a.toLocaleString('de-DE')} - ${b.toLocaleString('de-DE')} = ?` };
  }

  if (category === 'MULTIPLICACIONS') {
    switch (level) {
      case 1: a = Math.floor(Math.random() * 8) + 2; b = Math.floor(Math.random() * 8) + 2; ans = a * b; break;
      case 2: a = (Math.floor(Math.random() * 8) + 2) * 10; b = (Math.floor(Math.random() * 8) + 2) * 10; ans = a * b; break;
      case 3: a = Math.floor(Math.random() * 8) + 11; b = Math.floor(Math.random() * 8) + 2; ans = a * b; break;
      case 4: a = Math.floor(Math.random() * 70) + 21; b = Math.floor(Math.random() * 8) + 2; ans = a * b; break;
      case 5: a = Math.floor(Math.random() * 8) + 11; b = Math.floor(Math.random() * 8) + 11; ans = a * b; break;
      case 6: a = 25; b = (Math.floor(Math.random() * 10) + 1) * 4; ans = a * b; break;
      case 7: a = Math.floor(Math.random() * 40) + 11; b = Math.floor(Math.random() * 40) + 11; ans = a * b; break;
      case 8: a = Math.floor(Math.random() * 400) + 100; b = Math.floor(Math.random() * 40) + 11; ans = a * b; break;
      default: a = 2; b = 3; ans = 6;
    }
    return { question: `${a} x ${b}`, answer: ans, display: `${a.toLocaleString('de-DE')} x ${b.toLocaleString('de-DE')} = ?` };
  }

  if (category === 'DIVISIONS') {
    switch (level) {
      case 1: b = Math.floor(Math.random() * 8) + 2; ans = Math.floor(Math.random() * 8) + 2; a = b * ans; break;
      case 2: b = Math.floor(Math.random() * 8) + 2; ans = (Math.floor(Math.random() * 9) + 1) * 10; if (Math.random() > 0.5) ans *= 10; a = b * ans; break;
      case 3: b = Math.floor(Math.random() * 7) + 3; const p1 = Math.floor(Math.random() * 5) + 5; const p2 = Math.floor(Math.random() * 4) + 1; a = (p1 * 10 * b) + (p2 * b); ans = a / b; break;
      case 4: b = Math.floor(Math.random() * 6) + 3; ans = Math.floor(Math.random() * 80) + 20; a = b * ans; break;
      case 5: b = Math.floor(Math.random() * 8) + 2; ans = Math.floor(Math.random() * 800) + 150; a = b * ans; break;
      case 6: b = (Math.floor(Math.random() * 8) + 2) * 10; a = Math.floor(Math.random() * 8000) + 1000; ans = parseFloat((a / b).toFixed(1)); return { question: `${a} : ${b}`, answer: ans, display: `${a.toLocaleString('de-DE')} : ${b.toLocaleString('de-DE')} = ?`, isDecimal: true };
      case 7: b = Math.floor(Math.random() * 40) + 11; ans = Math.floor(Math.random() * 80) + 20; a = b * ans; break;
      case 8: b = Math.floor(Math.random() * 400) + 100; ans = Math.floor(Math.random() * 100) + 20; a = b * ans; break;
      default: a = 10; b = 2; ans = 5;
    }
    return { question: `${a} : ${b}`, answer: ans, display: `${a.toLocaleString('de-DE')} : ${b.toLocaleString('de-DE')} = ?` };
  }

  return { question: '1+1', answer: 2, display: '1+1=?' };
};
