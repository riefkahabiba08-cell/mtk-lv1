import { GasingQuestion, LevelId, ObjectTheme } from '../types/gasing';

const THEMES: ObjectTheme[] = ['apple', 'star', 'ball', 'fish', 'block', 'pencil'];

const THEME_LABELS: Record<ObjectTheme, string> = {
  apple: 'apel',
  star: 'bintang',
  ball: 'bola',
  fish: 'ikan',
  block: 'balok',
  pencil: 'pensil',
};

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildHintForLevel1(n: number, theme: ObjectTheme): string {
  const label = THEME_LABELS[theme];
  if (n <= 5) {
    return `Lihat baris atas! Hitung cepat ada ${n} ${label}.`;
  }
  const remainder = n - 5;
  return `Baris atas penuh berisi 5 ${label}, ditambah ${remainder} di baris bawah. 5 dan ${remainder} adalah ${n}!`;
}

export function generateQuestion(levelId: LevelId, previousSignature?: string): GasingQuestion {
  const uid = `${levelId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  for (let attempt = 0; attempt < 15; attempt++) {
    const theme = randomItem(THEMES);

    if (levelId === 1) {
      const answer = Math.floor(Math.random() * 10) + 1; // 1..10
      const signature = `1-${answer}`;
      if (signature === previousSignature && attempt < 10) continue;

      return {
        id: uid,
        levelId: 1,
        firstValue: answer,
        answer,
        theme,
        promptText: `Ada berapa ${THEME_LABELS[theme]} semuanya?`,
        hintText: buildHintForLevel1(answer, theme),
      };
    }

    if (levelId === 2) {
      // Penjumlahan di bawah 10 (hasil 2..9)
      const a = Math.floor(Math.random() * 8) + 1; // 1..8
      const maxB = 9 - a;
      const b = Math.floor(Math.random() * maxB) + 1; // 1..(9-a)
      const answer = a + b;
      const signature = `2-${a}-${b}`;
      if (signature === previousSignature && attempt < 10) continue;

      return {
        id: uid,
        levelId: 2,
        firstValue: a,
        secondValue: b,
        answer,
        theme: 'block',
        promptText: `${a} balok biru ditambah ${b} balok oranye menjadi berapa?`,
        hintText: `Mulai dari kelompok biru (${a}), lalu lanjut hitung ${b} balok oranye!`,
      };
    }

    if (levelId === 3) {
      // Tebak Cepat Pasangan 10: a + ? = 10 (a = 1..9)
      const a = Math.floor(Math.random() * 9) + 1;
      const answer = 10 - a;
      const signature = `3-${a}`;
      if (signature === previousSignature && attempt < 10) continue;

      return {
        id: uid,
        levelId: 3,
        firstValue: a,
        secondValue: answer,
        answer,
        theme: 'block',
        promptText: `Sudah ada ${a}. Butuh berapa lagi supaya pas jadi 10?`,
        hintText: `Hitung kotak kosong yang bertanda tanya (?) di dalam Kotak 10!`,
      };
    }

    // Level 4: Konsep Belasan (10 dan sekian -> 11..19)
    const ones = Math.floor(Math.random() * 9) + 1; // 1..9
    const answer = 10 + ones;
    const signature = `4-${ones}`;
    if (signature === previousSignature && attempt < 10) continue;

    return {
      id: uid,
      levelId: 4,
      firstValue: 10,
      secondValue: ones,
      answer,
      theme: 'block',
      promptText: `10 dan ${ones} menjadi berapa?`,
      hintText: `Kotak penuh bernilai 10, ditambah ${ones} satuan di sebelah kanan. Jadi 10 dan ${ones} = ${answer}!`,
    };
  }

  // Fallback guaranteed safe question
  return {
    id: uid,
    levelId,
    firstValue: levelId === 4 ? 10 : 5,
    secondValue: levelId === 1 ? undefined : levelId === 3 ? 5 : 3,
    answer: levelId === 1 ? 5 : levelId === 2 ? 8 : levelId === 3 ? 5 : 13,
    theme: 'apple',
    promptText: 'Ayo hitung bersama!',
    hintText: 'Perhatikan kelompok balok di layar.',
  };
}

export function getQuestionSignature(q: GasingQuestion): string {
  if (q.levelId === 1) return `1-${q.answer}`;
  if (q.levelId === 2) return `2-${q.firstValue}-${q.secondValue}`;
  if (q.levelId === 3) return `3-${q.firstValue}`;
  return `4-${q.secondValue}`;
}
