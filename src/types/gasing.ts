export type LevelId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type ObjectTheme = 'apple' | 'star' | 'ball' | 'fish' | 'block' | 'pencil' | 'coin';

export type StoryOperation = 'add' | 'sub';

export interface StoryStep {
  label: string;
  expression: string;
}

export interface GasingQuestion {
  id: string;
  levelId: LevelId;
  firstValue: number;
  secondValue?: number;
  answer: number;
  theme: ObjectTheme;
  promptText: string;
  hintText: string;
  storyOperation?: StoryOperation;
  storySteps?: StoryStep[];
}

export interface LevelConfig {
  id: LevelId;
  title: string;
  shortTitle: string;
  subtitle: string;
  gasingConcept: string;
  accentHex: string;
  bgTintClass: string;
  textAccentClass: string;
  buttonBgClass: string;
  buttonShadowClass: string;
  borderAccentClass: string;
  keypadMode: 'range' | 'two-digit' | 'flex-digit';
  keypadRange: [number, number];
}

export interface LevelProgress {
  correctCount: number;
  attemptsCount: number;
  completed: boolean;
}

export type ProgressMap = Record<LevelId, LevelProgress>;

export const REQUIRED_CORRECT_PER_LEVEL = 10;

export const LEVEL_IDS: LevelId[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export const LEVEL_CONFIGS: LevelConfig[] = [
  {
    id: 1,
    title: 'Tebak Cepat Gambar Benda',
    shortTitle: 'Level 1',
    subtitle: 'Kenali banyak benda 1 sampai 10 dengan cepat tanpa menghitung satu-satu.',
    gasingConcept: 'Konsep 5 & 10 Konkret',
    accentHex: '#0284C7',
    bgTintClass: 'bg-sky-50',
    textAccentClass: 'text-sky-700',
    buttonBgClass: 'bg-sky-600 hover:bg-sky-500',
    buttonShadowClass: 'shadow-[0_4px_0_0_#0369A1]',
    borderAccentClass: 'border-sky-200',
    keypadMode: 'range',
    keypadRange: [1, 10],
  },
  {
    id: 2,
    title: 'Penjumlahan di Bawah 10',
    shortTitle: 'Level 2',
    subtitle: 'Gabungkan dua kelompok balok atau titik untuk melihat hasil di bawah 10.',
    gasingConcept: 'Menggabung Dua Kelompok',
    accentHex: '#059669',
    bgTintClass: 'bg-emerald-50',
    textAccentClass: 'text-emerald-700',
    buttonBgClass: 'bg-emerald-600 hover:bg-emerald-500',
    buttonShadowClass: 'shadow-[0_4px_0_0_#047857]',
    borderAccentClass: 'border-emerald-200',
    keypadMode: 'range',
    keypadRange: [1, 10],
  },
  {
    id: 3,
    title: 'Tebak Cepat Pasangan 10',
    shortTitle: 'Level 3',
    subtitle: 'Lengkapi Kotak 10! Cari tahu berapa lagi supaya jumlahnya pas menjadi 10.',
    gasingConcept: 'Pasangan Sahabat 10',
    accentHex: '#D97706',
    bgTintClass: 'bg-amber-50',
    textAccentClass: 'text-amber-700',
    buttonBgClass: 'bg-amber-500 hover:bg-amber-400',
    buttonShadowClass: 'shadow-[0_4px_0_0_#B45309]',
    borderAccentClass: 'border-amber-200',
    keypadMode: 'range',
    keypadRange: [1, 10],
  },
  {
    id: 4,
    title: 'Konsep Belasan (10 dan sekian)',
    shortTitle: 'Level 4',
    subtitle: 'Pahami angka 11 sampai 19 sebagai satu ikat 10 ditambah satuan di sebelahnya.',
    gasingConcept: '10 + Satuan = Belasan',
    accentHex: '#E11D48',
    bgTintClass: 'bg-rose-50',
    textAccentClass: 'text-rose-700',
    buttonBgClass: 'bg-rose-600 hover:bg-rose-500',
    buttonShadowClass: 'shadow-[0_4px_0_0_#BE123C]',
    borderAccentClass: 'border-rose-200',
    keypadMode: 'range',
    keypadRange: [10, 19],
  },
  {
    id: 5,
    title: 'Penjumlahan Belasan (Pasangan 10)',
    shortTitle: 'Level 5',
    subtitle: 'Jumlahkan dua angka satuan (hasil 11–18) dengan melengkapi Kotak 10 terlebih dahulu.',
    gasingConcept: 'Pecah Angka Jadi 10 + Sisa',
    accentHex: '#7C3AED',
    bgTintClass: 'bg-violet-50',
    textAccentClass: 'text-violet-700',
    buttonBgClass: 'bg-violet-600 hover:bg-violet-500',
    buttonShadowClass: 'shadow-[0_4px_0_0_#5B21B6]',
    borderAccentClass: 'border-violet-200',
    keypadMode: 'range',
    keypadRange: [10, 19],
  },
  {
    id: 6,
    title: 'Pengurangan Dasar (Di Bawah 10)',
    shortTitle: 'Level 6',
    subtitle: 'Hitung sisa benda yang masih utuh setelah sebagian benda diambil atau dicoret.',
    gasingConcept: 'Diambil & Dihitung Sisanya',
    accentHex: '#0D9488',
    bgTintClass: 'bg-teal-50',
    textAccentClass: 'text-teal-700',
    buttonBgClass: 'bg-teal-600 hover:bg-teal-500',
    buttonShadowClass: 'shadow-[0_4px_0_0_#115E59]',
    borderAccentClass: 'border-teal-200',
    keypadMode: 'range',
    keypadRange: [1, 10],
  },
  {
    id: 7,
    title: 'Pengurangan Belasan (Pasangan 10)',
    shortTitle: 'Level 7',
    subtitle: 'Kurangi bilangan belasan dengan mengambil langsung dari ikat 10 tanpa hitung mundur.',
    gasingConcept: 'Ambil dari 10 + Satuan',
    accentHex: '#EA580C',
    bgTintClass: 'bg-orange-50',
    textAccentClass: 'text-orange-700',
    buttonBgClass: 'bg-orange-600 hover:bg-orange-500',
    buttonShadowClass: 'shadow-[0_4px_0_0_#9A3412]',
    borderAccentClass: 'border-orange-200',
    keypadMode: 'range',
    keypadRange: [1, 10],
  },
  {
    id: 8,
    title: 'Penjumlahan 2 Digit Kiri ke Kanan',
    shortTitle: 'Level 8',
    subtitle: 'Jumlahkan bilangan dua digit tanpa menyimpan dengan menjumlah puluhan lalu satuan.',
    gasingConcept: 'Puluhan Biru + Satuan Hijau',
    accentHex: '#2563EB',
    bgTintClass: 'bg-blue-50',
    textAccentClass: 'text-blue-700',
    buttonBgClass: 'bg-blue-600 hover:bg-blue-500',
    buttonShadowClass: 'shadow-[0_4px_0_0_#1D4ED8]',
    borderAccentClass: 'border-blue-200',
    keypadMode: 'two-digit',
    keypadRange: [0, 9],
  },
  {
    id: 9,
    title: 'Pengurangan 2 Digit Kiri ke Kanan',
    shortTitle: 'Level 9',
    subtitle: 'Kurangkan bilangan dua digit tanpa meminjam: kurangi puluhan dulu, baru satuan.',
    gasingConcept: 'Kurangi Puluhan Lalu Satuan',
    accentHex: '#0891B2',
    bgTintClass: 'bg-cyan-50',
    textAccentClass: 'text-cyan-700',
    buttonBgClass: 'bg-cyan-600 hover:bg-cyan-500',
    buttonShadowClass: 'shadow-[0_4px_0_0_#0E7490]',
    borderAccentClass: 'border-cyan-200',
    keypadMode: 'two-digit',
    keypadRange: [0, 9],
  },
  {
    id: 10,
    title: 'Penjumlahan Menyimpan (Pasangan 10)',
    shortTitle: 'Level 10',
    subtitle: 'Jumlahkan dua bilangan hingga membentuk puluhan baru dengan melengkapi Kotak 10.',
    gasingConcept: 'Bentuk Puluhan Baru',
    accentHex: '#4F46E5',
    bgTintClass: 'bg-indigo-50',
    textAccentClass: 'text-indigo-700',
    buttonBgClass: 'bg-indigo-600 hover:bg-indigo-500',
    buttonShadowClass: 'shadow-[0_4px_0_0_#3730A3]',
    borderAccentClass: 'border-indigo-200',
    keypadMode: 'two-digit',
    keypadRange: [0, 9],
  },
  {
    id: 11,
    title: 'Pengurangan Meminjam (Bongkar Puluhan)',
    shortTitle: 'Level 11',
    subtitle: 'Buka satu ikatan 10 menjadi 10 satuan saat satuan yang dikurangi lebih kecil.',
    gasingConcept: 'Bongkar 1 Ikatan 10',
    accentHex: '#C026D3',
    bgTintClass: 'bg-fuchsia-50',
    textAccentClass: 'text-fuchsia-700',
    buttonBgClass: 'bg-fuchsia-600 hover:bg-fuchsia-500',
    buttonShadowClass: 'shadow-[0_4px_0_0_#86198F]',
    borderAccentClass: 'border-fuchsia-200',
    keypadMode: 'two-digit',
    keypadRange: [0, 9],
  },
  {
    id: 12,
    title: 'Tantangan Cerita Sehari-hari GASING',
    shortTitle: 'Level 12',
    subtitle: 'Selesaikan soal cerita buah, kelereng, balok, dan tabungan untuk lulus Kelas 1 SD!',
    gasingConcept: 'Tuntas Matematika Kelas 1',
    accentHex: '#16A34A',
    bgTintClass: 'bg-green-50',
    textAccentClass: 'text-green-700',
    buttonBgClass: 'bg-green-600 hover:bg-green-500',
    buttonShadowClass: 'shadow-[0_4px_0_0_#15803D]',
    borderAccentClass: 'border-green-200',
    keypadMode: 'flex-digit',
    keypadRange: [0, 9],
  },
];

export const INITIAL_PROGRESS: ProgressMap = {
  1: { correctCount: 0, attemptsCount: 0, completed: false },
  2: { correctCount: 0, attemptsCount: 0, completed: false },
  3: { correctCount: 0, attemptsCount: 0, completed: false },
  4: { correctCount: 0, attemptsCount: 0, completed: false },
  5: { correctCount: 0, attemptsCount: 0, completed: false },
  6: { correctCount: 0, attemptsCount: 0, completed: false },
  7: { correctCount: 0, attemptsCount: 0, completed: false },
  8: { correctCount: 0, attemptsCount: 0, completed: false },
  9: { correctCount: 0, attemptsCount: 0, completed: false },
  10: { correctCount: 0, attemptsCount: 0, completed: false },
  11: { correctCount: 0, attemptsCount: 0, completed: false },
  12: { correctCount: 0, attemptsCount: 0, completed: false },
};
