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

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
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

  for (let attempt = 0; attempt < 20; attempt++) {
    const theme = randomItem(THEMES);

    if (levelId === 1) {
      const answer = randomInt(1, 10);
      const signature = `1-${answer}`;
      if (signature === previousSignature && attempt < 15) continue;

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
      const a = randomInt(1, 8);
      const b = randomInt(1, 9 - a);
      const answer = a + b;
      const signature = `2-${a}-${b}`;
      if (signature === previousSignature && attempt < 15) continue;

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
      const a = randomInt(1, 9);
      const answer = 10 - a;
      const signature = `3-${a}`;
      if (signature === previousSignature && attempt < 15) continue;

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

    if (levelId === 4) {
      const ones = randomInt(1, 9);
      const answer = 10 + ones;
      const signature = `4-${ones}`;
      if (signature === previousSignature && attempt < 15) continue;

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

    if (levelId === 5) {
      // Penjumlahan Belasan (Teknik Pasangan 10): hasil 11..18 (misal 8+5, 7+6, 9+4)
      const a = randomInt(5, 9); // mulai dari 5..9 agar Kotak 1 jelas hampir penuh
      const minB = 11 - a; // memastikan a + b >= 11
      const b = randomInt(minB, 9);
      const answer = a + b;
      const needForTen = 10 - a;
      const leftover = b - needForTen;
      const signature = `5-${a}-${b}`;
      if (signature === previousSignature && attempt < 15) continue;

      return {
        id: uid,
        levelId: 5,
        firstValue: a,
        secondValue: b,
        answer,
        theme: 'block',
        promptText: `${a} + ${b} menjadi berapa dengan Teknik Pasangan 10?`,
        hintText: `Pecah ${b} menjadi ${needForTen} dan ${leftover}. ${a} + ${needForTen} = 10 penuh, lalu 10 + ${leftover} = ${answer}!`,
      };
    }

    if (levelId === 6) {
      // Pengurangan Dasar (Di Bawah 10): bilangan 2..10 dikurangi 1..(a-1)
      const a = randomInt(3, 10);
      const b = randomInt(1, a - 1);
      const answer = a - b;
      const signature = `6-${a}-${b}`;
      if (signature === previousSignature && attempt < 15) continue;

      const label = THEME_LABELS[theme];
      return {
        id: uid,
        levelId: 6,
        firstValue: a,
        secondValue: b,
        answer,
        theme,
        promptText: `Ada ${a} ${label}, diambil ${b}. Berapa sisanya?`,
        hintText: `Hitung hanya ${label} yang masih utuh berwarna cerah (${answer} ${label})!`,
      };
    }

    if (levelId === 7) {
      // Pengurangan Belasan (Teknik Pasangan 10): 11..18 dikurangi satuan > satuan, hasil < 10
      const ones = randomInt(1, 7); // 11..17
      const total = 10 + ones;
      const sub = randomInt(ones + 2, 9); // ambil dari ikat 10 (misal 13 - 8, 15 - 7)
      const fromTen = 10 - sub;
      const answer = fromTen + ones;
      const signature = `7-${total}-${sub}`;
      if (signature === previousSignature && attempt < 15) continue;

      return {
        id: uid,
        levelId: 7,
        firstValue: total,
        secondValue: sub,
        answer,
        theme: 'block',
        promptText: `${total} - ${sub} menjadi berapa?`,
        hintText: `Ambil ${sub} langsung dari ikat 10 (sisa ${fromTen}), lalu gabungkan ${fromTen} + ${ones} = ${answer}!`,
      };
    }

    // Level 8: Penjumlahan 2 Digit dari Kiri ke Kanan (Tanpa Menyimpan)
    const tensA = randomInt(1, 7);
    const tensB = randomInt(1, 9 - tensA);
    const onesA = randomInt(1, 8);
    const onesB = randomInt(1, 9 - onesA);
    const numA = tensA * 10 + onesA;
    const numB = tensB * 10 + onesB;
    const answer = numA + numB;
    const signature = `8-${numA}-${numB}`;
    if (signature === previousSignature && attempt < 15) continue;

    return {
      id: uid,
      levelId: 8,
      firstValue: numA,
      secondValue: numB,
      answer,
      theme: 'block',
      promptText: `${numA} + ${numB} menjadi berapa? Hitung dari kiri ke kanan!`,
      hintText: `Puluhan: ${tensA * 10} + ${tensB * 10} = ${(tensA + tensB) * 10}. Satuan: ${onesA} + ${onesB} = ${onesA + onesB}. Gabungkan jadi ${answer}!`,
    };
  }

  // Fallback guaranteed safe question
  if (levelId === 5) {
    return {
      id: uid,
      levelId: 5,
      firstValue: 8,
      secondValue: 5,
      answer: 13,
      theme: 'block',
      promptText: '8 + 5 menjadi berapa dengan Teknik Pasangan 10?',
      hintText: 'Pecah 5 menjadi 2 dan 3. 8 + 2 = 10 penuh, lalu 10 + 3 = 13!',
    };
  }
  if (levelId === 6) {
    return {
      id: uid,
      levelId: 6,
      firstValue: 8,
      secondValue: 3,
      answer: 5,
      theme: 'apple',
      promptText: 'Ada 8 apel, diambil 3. Berapa sisanya?',
      hintText: 'Hitung hanya apel yang masih utuh berwarna cerah (5 apel)!',
    };
  }
  if (levelId === 7) {
    return {
      id: uid,
      levelId: 7,
      firstValue: 13,
      secondValue: 8,
      answer: 5,
      theme: 'block',
      promptText: '13 - 8 menjadi berapa?',
      hintText: 'Ambil 8 langsung dari ikat 10 (sisa 2), lalu gabungkan 2 + 3 = 5!',
    };
  }
  if (levelId === 8) {
    return {
      id: uid,
      levelId: 8,
      firstValue: 24,
      secondValue: 32,
      answer: 56,
      theme: 'block',
      promptText: '24 + 32 menjadi berapa? Hitung dari kiri ke kanan!',
      hintText: 'Puluhan: 20 + 30 = 50. Satuan: 4 + 2 = 6. Gabungkan jadi 56!',
    };
  }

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
  if (q.levelId === 4) return `4-${q.secondValue}`;
  if (q.levelId === 5) return `5-${q.firstValue}-${q.secondValue}`;
  if (q.levelId === 6) return `6-${q.firstValue}-${q.secondValue}`;
  if (q.levelId === 7) return `7-${q.firstValue}-${q.secondValue}`;
  return `8-${q.firstValue}-${q.secondValue}`;
}
