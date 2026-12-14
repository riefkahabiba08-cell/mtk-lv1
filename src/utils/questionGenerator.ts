import { GasingQuestion, LevelId, ObjectTheme, StoryStep } from '../types/gasing';

const THEMES: ObjectTheme[] = ['apple', 'star', 'ball', 'fish', 'block', 'pencil'];

const THEME_LABELS: Record<ObjectTheme, string> = {
  apple: 'apel',
  star: 'bintang',
  ball: 'bola',
  fish: 'ikan',
  block: 'balok',
  pencil: 'pensil',
  coin: 'koin tabungan',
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

function buildStoryQuestion(uid: string, previousSignature?: string): GasingQuestion {
  const scenarios = [
    // 1. Buah apel — penjumlahan menyimpan (Pasangan 10)
    (): GasingQuestion => {
      const tensA = randomInt(1, 3);
      const onesA = randomInt(6, 9);
      const numA = tensA * 10 + onesA;
      const numB = randomInt(10 - onesA + 1, 9);
      const need = 10 - onesA;
      const rem = numB - need;
      const answer = numA + numB;
      const steps: StoryStep[] = [
        { label: 'Lengkapi puluhan', expression: `${numA} + ${need} = ${(tensA + 1) * 10}` },
        { label: 'Tambah sisanya', expression: `${(tensA + 1) * 10} + ${rem} = ${answer}` },
      ];
      return {
        id: uid,
        levelId: 12,
        firstValue: numA,
        secondValue: numB,
        answer,
        theme: 'apple',
        storyOperation: 'add',
        storySteps: steps,
        promptText: `Ibu memetik ${numA} apel merah, lalu ayah memberi ${numB} apel lagi. Berapa apel semuanya?`,
        hintText: `Pecah ${numB} menjadi ${need} dan ${rem}. ${numA} + ${need} = ${(tensA + 1) * 10}, lalu tambah ${rem} jadi ${answer}!`,
      };
    },
    // 2. Kelereng / bola — pengurangan meminjam / belasan
    (): GasingQuestion => {
      const tensA = randomInt(2, 4);
      const onesA = randomInt(1, 5);
      const numA = tensA * 10 + onesA;
      const tensB = randomInt(0, tensA - 2);
      const onesB = randomInt(onesA + 2, 9);
      const numB = tensB * 10 + onesB;
      const answer = numA - numB;
      const fromTen = 10 - onesB;
      const newOnes = fromTen + onesA;
      const remTens = (tensA - 1 - tensB) * 10;
      const steps: StoryStep[] = [
        { label: 'Bongkar 1 ikat 10', expression: `10 − ${onesB} = ${fromTen}, lalu + ${onesA} = ${newOnes}` },
        { label: 'Kurangi puluhan', expression: `${(tensA - 1) * 10} − ${tensB * 10} = ${remTens}, gabung jadi ${answer}` },
      ];
      return {
        id: uid,
        levelId: 12,
        firstValue: numA,
        secondValue: numB,
        answer,
        theme: 'ball',
        storyOperation: 'sub',
        storySteps: steps,
        promptText: `Budi memiliki ${numA} kelereng. Sebanyak ${numB} kelereng diberikan kepada adiknya. Berapa sisa kelereng Budi?`,
        hintText: `Bongkar 1 puluhan menjadi 10: ambil ${onesB} (sisa ${fromTen}) + ${onesA} = ${newOnes}. Sisa puluhan ${remTens}, jadi ${answer}!`,
      };
    },
    // 3. Balok — penjumlahan 2 digit kiri ke kanan
    (): GasingQuestion => {
      const tA = randomInt(1, 5);
      const tB = randomInt(1, 8 - tA);
      const oA = randomInt(1, 7);
      const oB = randomInt(1, 9 - oA);
      const numA = tA * 10 + oA;
      const numB = tB * 10 + oB;
      const answer = numA + numB;
      const steps: StoryStep[] = [
        { label: 'Jumlahkan puluhan', expression: `${tA * 10} + ${tB * 10} = ${(tA + tB) * 10}` },
        { label: 'Jumlahkan satuan', expression: `${oA} + ${oB} = ${oA + oB}, gabung jadi ${answer}` },
      ];
      return {
        id: uid,
        levelId: 12,
        firstValue: numA,
        secondValue: numB,
        answer,
        theme: 'block',
        storyOperation: 'add',
        storySteps: steps,
        promptText: `Di kotak mainan ada ${numA} balok kayu. Kakak menambah ${numB} balok lagi. Berapa jumlah balok sekarang?`,
        hintText: `Hitung dari kiri ke kanan: ${tA * 10} + ${tB * 10} = ${(tA + tB) * 10}, lalu ${oA} + ${oB} = ${oA + oB}. Hasilnya ${answer}!`,
      };
    },
    // 4. Tabungan koin — penjumlahan menyimpan 2 digit + 2 digit
    (): GasingQuestion => {
      const tA = randomInt(1, 4);
      const tB = randomInt(1, 7 - tA);
      const oA = randomInt(5, 9);
      const oB = randomInt(10 - oA + 1, 9);
      const numA = tA * 10 + oA;
      const numB = tB * 10 + oB;
      const answer = numA + numB;
      const need = 10 - oA;
      const rem = oB - need;
      const steps: StoryStep[] = [
        { label: 'Puluhan awal', expression: `${tA * 10} + ${tB * 10} = ${(tA + tB) * 10}` },
        { label: 'Bentuk puluhan baru', expression: `${oA} + ${oB} = 10 + ${rem}, total jadi ${answer}` },
      ];
      return {
        id: uid,
        levelId: 12,
        firstValue: numA,
        secondValue: numB,
        answer,
        theme: 'coin',
        storyOperation: 'add',
        storySteps: steps,
        promptText: `Siti menabung ${numA} koin minggu lalu dan ${numB} koin minggu ini. Berapa seluruh koin tabungan Siti?`,
        hintText: `Puluhan: ${(tA + tB) * 10}. Satuan: ${oA} + ${oB} = 10 + ${rem}. Gabungkan menjadi ${answer}!`,
      };
    },
    // 5. Pensil — pengurangan 2 digit tanpa meminjam
    (): GasingQuestion => {
      const tA = randomInt(3, 7);
      const tB = randomInt(1, tA - 1);
      const oA = randomInt(3, 9);
      const oB = randomInt(1, oA - 1);
      const numA = tA * 10 + oA;
      const numB = tB * 10 + oB;
      const answer = numA - numB;
      const steps: StoryStep[] = [
        { label: 'Kurangi puluhan', expression: `${tA * 10} − ${tB * 10} = ${(tA - tB) * 10}` },
        { label: 'Kurangi satuan', expression: `${oA} − ${oB} = ${oA - oB}, gabung jadi ${answer}` },
      ];
      return {
        id: uid,
        levelId: 12,
        firstValue: numA,
        secondValue: numB,
        answer,
        theme: 'pencil',
        storyOperation: 'sub',
        storySteps: steps,
        promptText: `Toko sekolah punya ${numA} pensil warna. Hari ini terjual ${numB} pensil. Berapa pensil yang tersisa?`,
        hintText: `Kurangi dari kiri ke kanan: ${tA * 10} − ${tB * 10} = ${(tA - tB) * 10}, lalu ${oA} − ${oB} = ${oA - oB}. Sisa ${answer}!`,
      };
    },
    // 6. Ikan / Bintang — pengurangan belasan (Pasangan 10)
    (): GasingQuestion => {
      const ones = randomInt(1, 6);
      const numA = 10 + ones;
      const numB = randomInt(ones + 2, 9);
      const fromTen = 10 - numB;
      const answer = fromTen + ones;
      const steps: StoryStep[] = [
        { label: 'Ambil dari 10', expression: `10 − ${numB} = ${fromTen}` },
        { label: 'Gabung sisa satuan', expression: `${fromTen} + ${ones} = ${answer}` },
      ];
      return {
        id: uid,
        levelId: 12,
        firstValue: numA,
        secondValue: numB,
        answer,
        theme: 'fish',
        storyOperation: 'sub',
        storySteps: steps,
        promptText: `Di kolam ada ${numA} ikan hias. Sebanyak ${numB} ikan dipindahkan ke akuarium. Berapa ikan yang masih di kolam?`,
        hintText: `Ingat pasangan 10: ambil ${numB} dari 10 (sisa ${fromTen}), lalu ${fromTen} + ${ones} = ${answer}!`,
      };
    },
  ];

  for (let attempt = 0; attempt < 15; attempt++) {
    const q = randomItem(scenarios)();
    const sig = `12-${q.storyOperation}-${q.firstValue}-${q.secondValue}`;
    if (sig !== previousSignature || attempt >= 10) {
      return q;
    }
  }
  return scenarios[0]();
}

export function generateQuestion(levelId: LevelId, previousSignature?: string): GasingQuestion {
  const uid = `${levelId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  if (levelId === 12) {
    return buildStoryQuestion(uid, previousSignature);
  }

  for (let attempt = 0; attempt < 25; attempt++) {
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
      const a = randomInt(5, 9);
      const b = randomInt(11 - a, 9);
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
      const ones = randomInt(1, 7);
      const total = 10 + ones;
      const sub = randomInt(ones + 2, 9);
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
        promptText: `${total} − ${sub} menjadi berapa?`,
        hintText: `Ambil ${sub} langsung dari ikat 10 (sisa ${fromTen}), lalu gabungkan ${fromTen} + ${ones} = ${answer}!`,
      };
    }

    if (levelId === 8) {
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

    if (levelId === 9) {
      // Pengurangan 2 digit dari kiri ke kanan tanpa meminjam
      const tensA = randomInt(3, 9);
      const tensB = randomInt(1, tensA - 1);
      const onesA = randomInt(2, 9);
      const onesB = randomInt(1, onesA - 1);
      const numA = tensA * 10 + onesA;
      const numB = tensB * 10 + onesB;
      const answer = numA - numB;
      const signature = `9-${numA}-${numB}`;
      if (signature === previousSignature && attempt < 15) continue;

      return {
        id: uid,
        levelId: 9,
        firstValue: numA,
        secondValue: numB,
        answer,
        theme: 'block',
        promptText: `${numA} − ${numB} menjadi berapa? Kurangi dari kiri ke kanan!`,
        hintText: `Puluhan: ${tensA * 10} − ${tensB * 10} = ${(tensA - tensB) * 10}. Satuan: ${onesA} − ${onesB} = ${onesA - onesB}. Gabungkan jadi ${answer}!`,
      };
    }

    if (levelId === 10) {
      // Penjumlahan dengan menyimpan (Teknik GASING / Pasangan 10) -> hasil <= 99
      const tensA = randomInt(1, 5);
      const tensB = randomInt(1, 8 - tensA); // memastikan tensA + tensB + 1 <= 9
      const onesA = randomInt(5, 9);
      const onesB = randomInt(10 - onesA + 1, 9);
      const numA = tensA * 10 + onesA;
      const numB = tensB * 10 + onesB;
      const answer = numA + numB;
      const need = 10 - onesA;
      const leftover = onesB - need;
      const signature = `10-${numA}-${numB}`;
      if (signature === previousSignature && attempt < 15) continue;

      return {
        id: uid,
        levelId: 10,
        firstValue: numA,
        secondValue: numB,
        answer,
        theme: 'block',
        promptText: `${numA} + ${numB} menjadi berapa dengan Teknik Pasangan 10?`,
        hintText: `Puluhan: ${tensA * 10} + ${tensB * 10} = ${(tensA + tensB) * 10}. Satuan: ${onesA} + ${need} = 10 baru, sisa ${leftover}. Total ${(tensA + tensB + 1) * 10} + ${leftover} = ${answer}!`,
      };
    }

    // Level 11: Pengurangan dengan Meminjam (Membongkar Puluhan)
    const tensA = randomInt(3, 8);
    const tensB = randomInt(1, tensA - 2); // hasil selalu 2 digit (>= 12)
    const onesA = randomInt(1, 7);
    const onesB = randomInt(onesA + 2, 9);
    const numA = tensA * 10 + onesA;
    const numB = tensB * 10 + onesB;
    const answer = numA - numB;
    const remOnes = 10 + onesA - onesB;
    const remTens = (tensA - 1 - tensB) * 10;
    const signature = `11-${numA}-${numB}`;
    if (signature === previousSignature && attempt < 15) continue;

    return {
      id: uid,
      levelId: 11,
      firstValue: numA,
      secondValue: numB,
      answer,
      theme: 'block',
      promptText: `${numA} − ${numB} menjadi berapa? Bongkar 1 ikatan puluhan!`,
      hintText: `Bongkar 1 puluhan jadi 10: satuan jadi 10 + ${onesA} = ${10 + onesA}, kurangi ${onesB} = ${remOnes}. Sisa puluhan ${(tensA - 1) * 10} − ${tensB * 10} = ${remTens}, gabung jadi ${answer}!`,
    };
  }

  return {
    id: uid,
    levelId,
    firstValue: levelId === 9 ? 56 : levelId === 10 ? 28 : 32,
    secondValue: levelId === 9 ? 24 : levelId === 10 ? 15 : 17,
    answer: levelId === 9 ? 32 : levelId === 10 ? 43 : 15,
    theme: 'block',
    promptText: 'Ayo hitung dengan metode GASING!',
    hintText: 'Perhatikan peraga puluhan dan satuan di layar.',
  };
}

export function getQuestionSignature(q: GasingQuestion): string {
  if (q.levelId === 1) return `1-${q.answer}`;
  if (q.levelId === 4) return `4-${q.secondValue}`;
  if (q.levelId === 12) return `12-${q.storyOperation}-${q.firstValue}-${q.secondValue}`;
  return `${q.levelId}-${q.firstValue}-${q.secondValue}`;
}
