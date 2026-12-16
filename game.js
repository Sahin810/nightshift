// Shared data and helpers for Night Shift online
export { ROUNDS } from './questions.js';

export const CHARS = [
  { name: 'Snoozy Moon',    power: 'Second Chance', desc: 'Retry one wrong answer.',              col: '#2B2862', acc: '#C9A0F0' },
  { name: 'Caffeine Crash', power: 'Double Shot',   desc: "Double this round's points.",          col: '#8A4A12', acc: '#F07A10' },
  { name: 'Alarmzilla',     power: 'Wake-up Call',  desc: 'Get a hint for one question.', col: '#C23A5A', acc: '#7FA0F0' },
  { name: 'Dreamy Cloud',   power: 'Lucky Dream',   desc: 'Add 3 bonus points this round.',       col: '#4D8FC9', acc: '#1A9AA8' },
  { name: 'Brainy Beans',   power: 'Brain Boost',   desc: 'Remove 2 wrong answers on one question.', col: '#B8405A', acc: '#7A2A2A' },
  { name: 'Pillow Panic',   power: 'Sleep Shield',  desc: 'Cancel negative points this round.',   col: '#2E8B7E', acc: '#1648A8' },
];

export const ROUND_SECS = 100;
export const START = 30, MIN = 0, MAX = 60;
export const BASE = { 3: 6, 2: 2, 1: -2, 0: -6 };

// points for one round: n correct (0-3), usedPower = character index or -1
export function roundDelta(n, ch, usedPower) {
  let d = BASE[n];
  if (usedPower) {
    if (ch === 1) d *= 2;
    if (ch === 3) d += 3;
    if (ch === 5 && d < 0) d = 0;
  }
  return d;
}
export const clamp = s => Math.max(MIN, Math.min(MAX, s));
// which of the 6 cards a player gets in round r
export const cardFor = (seed, r) => (seed + r) % 6;
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function connect() {
  const { firebaseConfig } = await import('./config.js?v=' + Date.now());
  const B = 'https://www.gstatic.com/firebasejs/10.12.2';
  const app = await import(B + '/firebase-app.js');
  const fs = await import(B + '/firebase-firestore.js');
  const db = fs.getFirestore(app.initializeApp(firebaseConfig), firebaseConfig.databaseId || 'default');
  return { fs, db };
}
