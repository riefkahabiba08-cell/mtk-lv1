import React, { useState } from 'react';
import { ArrowRight, Award, CheckCircle2, Lock, Play, RotateCcw, Star } from 'lucide-react';
import {
  LEVEL_CONFIGS,
  LevelId,
  ProgressMap,
  REQUIRED_CORRECT_PER_LEVEL,
} from '../types/gasing';

interface LevelMapProps {
  progress: ProgressMap;
  unlockedMaxLevel: LevelId;
  onSelectLevel: (levelId: LevelId) => void;
  onResetProgress: () => void;
}

function LevelMiniPreview({ levelId }: { levelId: LevelId }) {
  if (levelId === 1) {
    return (
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className="w-4 h-4 rounded-full bg-sky-500 border border-sky-700" />
        ))}
        <span className="w-4 h-4 rounded-full bg-sky-300 border border-sky-500" />
      </div>
    );
  }
  if (levelId === 2) {
    return (
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="w-4 h-4 rounded bg-sky-500 border border-sky-700" />
        <span className="w-4 h-4 rounded bg-sky-500 border border-sky-700" />
        <span className="text-xs font-bold text-slate-500 px-0.5">+</span>
        <span className="w-4 h-4 rounded bg-orange-500 border border-orange-700" />
        <span className="w-4 h-4 rounded bg-orange-500 border border-orange-700" />
        <span className="w-4 h-4 rounded bg-orange-500 border border-orange-700" />
      </div>
    );
  }
  if (levelId === 3) {
    return (
      <div className="grid grid-cols-5 gap-1 w-fit" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            className={`w-3.5 h-3.5 rounded-xs border ${
              i < 6
                ? 'bg-emerald-500 border-emerald-700'
                : 'bg-white border-dashed border-amber-500'
            }`}
          />
        ))}
      </div>
    );
  }
  if (levelId === 4) {
    return (
      <div className="flex items-center gap-2" aria-hidden="true">
        <div className="grid grid-cols-5 gap-0.5 p-1 bg-amber-100 rounded border border-amber-300">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className="w-2 h-2 rounded-[2px] bg-amber-500" />
          ))}
        </div>
        <span className="text-xs font-bold text-slate-500">+</span>
        <div className="flex gap-0.5">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-rose-500" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-rose-500" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-rose-500" />
        </div>
      </div>
    );
  }
  if (levelId === 5) {
    return (
      <div className="flex items-center gap-2" aria-hidden="true">
        <div className="grid grid-cols-5 gap-0.5 p-1 bg-white rounded border border-rose-200">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className={`w-2 h-2 rounded-[2px] ${i < 8 ? 'bg-rose-500' : 'bg-sky-400'}`} />
          ))}
        </div>
        <div className="grid grid-cols-5 gap-0.5 p-1 bg-white rounded border border-sky-200">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className={`w-2 h-2 rounded-[2px] ${i < 3 ? 'bg-sky-500' : 'bg-slate-200'}`} />
          ))}
        </div>
      </div>
    );
  }
  if (levelId === 6) {
    return (
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span key={n} className="w-4 h-4 rounded-full bg-teal-500 border border-teal-700" />
        ))}
        {[1, 2].map((n) => (
          <span
            key={n}
            className="w-4 h-4 rounded-full bg-slate-200 border border-rose-400 flex items-center justify-center text-[10px] font-bold text-rose-600"
          >
            ×
          </span>
        ))}
      </div>
    );
  }
  if (levelId === 7) {
    return (
      <div className="flex items-center gap-2" aria-hidden="true">
        <div className="flex gap-0.5 p-1 bg-amber-100 rounded border border-amber-300">
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              className={`w-1.5 h-4 rounded-[1px] ${i < 3 ? 'bg-slate-300' : 'bg-emerald-500'}`}
            />
          ))}
        </div>
        <span className="text-xs font-bold text-slate-500">+</span>
        <div className="flex gap-0.5">
          <span className="w-1.5 h-4 rounded-[1px] bg-orange-500" />
          <span className="w-1.5 h-4 rounded-[1px] bg-orange-500" />
          <span className="w-1.5 h-4 rounded-[1px] bg-orange-500" />
        </div>
      </div>
    );
  }
  if (levelId === 8) {
    return (
      <div className="flex items-center gap-2 font-display font-bold text-sm tabular-nums" aria-hidden="true">
        <span>
          <span className="text-sky-600">2</span>
          <span className="text-emerald-600">4</span>
        </span>
        <span className="text-slate-400">+</span>
        <span>
          <span className="text-sky-600">3</span>
          <span className="text-emerald-600">2</span>
        </span>
        <span className="text-slate-400">=</span>
        <span>
          <span className="text-sky-600">5</span>
          <span className="text-emerald-600">6</span>
        </span>
      </div>
    );
  }
  if (levelId === 9) {
    return (
      <div className="flex items-center gap-2 font-display font-bold text-sm tabular-nums" aria-hidden="true">
        <span>
          <span className="text-sky-600">5</span>
          <span className="text-emerald-600">6</span>
        </span>
        <span className="text-slate-400">−</span>
        <span>
          <span className="text-sky-600">2</span>
          <span className="text-emerald-600">4</span>
        </span>
        <span className="text-slate-400">=</span>
        <span>
          <span className="text-sky-600">3</span>
          <span className="text-emerald-600">2</span>
        </span>
      </div>
    );
  }
  if (levelId === 10) {
    return (
      <div className="flex items-center gap-2 font-display font-bold text-sm tabular-nums" aria-hidden="true">
        <span>
          <span className="text-sky-600">2</span>
          <span className="text-emerald-600">8</span>
        </span>
        <span className="text-slate-400">+</span>
        <span>
          <span className="text-sky-600">1</span>
          <span className="text-amber-600">5</span>
        </span>
        <span className="text-slate-400">→</span>
        <span className="text-indigo-700">10 Baru</span>
      </div>
    );
  }
  if (levelId === 11) {
    return (
      <div className="flex items-center gap-2 font-display font-bold text-sm tabular-nums" aria-hidden="true">
        <span className="text-fuchsia-700">32 − 17</span>
        <span className="text-slate-400">→</span>
        <span className="text-amber-700">Bongkar 10</span>
      </div>
    );
  }
  // Level 12
  return (
    <div className="flex items-center gap-2 font-display font-bold text-xs text-green-800" aria-hidden="true">
      <Award className="w-4 h-4 text-green-600" />
      <span>Soal Cerita · Tuntas Kelas 1</span>
    </div>
  );
}

export const LevelMap: React.FC<LevelMapProps> = ({
  progress,
  unlockedMaxLevel,
  onSelectLevel,
  onResetProgress,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const completedLevels = LEVEL_CONFIGS.filter((l) => progress[l.id].completed).length;
  const totalStars = LEVEL_CONFIGS.reduce(
    (sum, l) => sum + Math.min(progress[l.id].correctCount, REQUIRED_CORRECT_PER_LEVEL),
    0
  );
  const maxStars = LEVEL_CONFIGS.length * REQUIRED_CORRECT_PER_LEVEL; // 120 Bintang
  const allCompleted = completedLevels === LEVEL_CONFIGS.length;
  const nextActiveLevel: LevelId =
    LEVEL_CONFIGS.find((l) => l.id <= unlockedMaxLevel && !progress[l.id].completed)?.id ??
    unlockedMaxLevel;

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="text-sm font-semibold text-sky-700 flex flex-wrap items-center gap-2">
              <span className="text-slate-900 font-bold">SDN NGULING III</span>
              <span aria-hidden="true">·</span>
              <span>Kelas 1 SD</span>
              <span aria-hidden="true">·</span>
              <span>Metode GASING Yohanes Surya</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {totalStars}/{maxStars} Bintang
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight text-balance">
              {allCompleted
                ? 'Selamat! Kamu Tuntas Matematika GASING Kelas 1 SDN NGULING III'
                : 'Belajar Berhitung Jadi Gampang, Asyik, dan Menyenangkan'}
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              {allCompleted
                ? 'Semua 12 level dan 120 bintang telah diraih! Kamu sudah menguasai berhitung cepat, pasangan 10, penjumlahan, pengurangan, hingga soal cerita.'
                : 'Dari gambar benda, Kotak 10, operasi dua digit, hingga soal cerita sehari-hari. Selesaikan 10 jawaban benar di tiap level untuk membuka 12 level berurutan!'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onSelectLevel(nextActiveLevel)}
              className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-display font-bold text-lg shadow-[0_5px_0_0_#0369A1] active:translate-y-1 active:shadow-none transition-all duration-150 cursor-pointer whitespace-nowrap"
            >
              <Play className="w-5 h-5 fill-current" aria-hidden="true" />
              <span>
                {allCompleted
                  ? 'Main Lagi Tantangan Level 12'
                  : progress[nextActiveLevel].correctCount > 0
                    ? `Lanjutkan Level ${nextActiveLevel}`
                    : `Mulai Level ${nextActiveLevel}`}
              </span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="text-sm font-semibold text-slate-600 tabular-nums">
              {completedLevels} dari {LEVEL_CONFIGS.length} Level Selesai
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex">
          {!heroImgFailed ? (
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-sky-50 min-h-[220px] lg:h-full">
              <img
                src="/src/assets/images/hero_gasing_blocks_1797012892588.jpg"
                alt="Ilustrasi balok hitung warna-warni, kotak sepuluh dengan apel, dan sempoa di atas meja belajar"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-full rounded-2xl border border-sky-200 bg-sky-50 min-h-[220px] flex flex-col items-center justify-center p-6 text-center gap-3">
              <div className="grid grid-cols-5 gap-2">
                {Array.from({ length: 10 }, (_, i) => (
                  <span
                    key={i}
                    className={`w-8 h-8 rounded-lg border-2 ${
                      i < 5
                        ? 'bg-sky-500 border-sky-700'
                        : 'bg-amber-400 border-amber-600'
                    }`}
                  />
                ))}
              </div>
              <span className="font-display font-bold text-sky-900">
                Konsep Konkret 5 + 5 = 10
              </span>
            </div>
          )}
        </div>
      </section>

      {/* 12 Sequential Level Cards */}
      <section aria-labelledby="peta-level-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2 id="peta-level-heading" className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Peta 12 Level Berurutan
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1">
              Kumpulkan hingga 120 bintang dengan menyelesaikan 10 soal benar di setiap level sampai tuntas.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {LEVEL_CONFIGS.map((lvl) => {
            const lvlProgress = progress[lvl.id];
            const isUnlocked = lvl.id <= unlockedMaxLevel;
            const isCompleted = lvlProgress.completed;
            const correctShown = Math.min(lvlProgress.correctCount, REQUIRED_CORRECT_PER_LEVEL);
            const pct = Math.round((correctShown / REQUIRED_CORRECT_PER_LEVEL) * 100);

            return (
              <article
                key={lvl.id}
                className={`rounded-3xl border p-5 flex flex-col justify-between gap-5 transition-all duration-150 ${
                  isUnlocked
                    ? 'bg-white border-slate-200 shadow-xs hover:border-slate-300'
                    : 'bg-slate-100/80 border-slate-200/90 opacity-85'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className={isUnlocked ? lvl.textAccentClass : 'text-slate-500'}>
                      {lvl.shortTitle} · {lvl.gasingConcept}
                    </span>
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-label="Selesai" />
                    ) : !isUnlocked ? (
                      <Lock className="w-4 h-4 text-slate-400 shrink-0" aria-label="Terkunci" />
                    ) : null}
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-900 leading-snug">
                    {lvl.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lvl.subtitle}
                  </p>

                  <div
                    className={`rounded-2xl p-3 border min-h-[52px] flex items-center ${
                      isUnlocked ? `${lvl.bgTintClass} ${lvl.borderAccentClass}` : 'bg-white/60 border-slate-200'
                    }`}
                  >
                    <LevelMiniPreview levelId={lvl.id} />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <Star
                          className={`w-3.5 h-3.5 ${
                            isCompleted ? 'text-amber-500 fill-amber-400' : 'text-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span>Kemajuan</span>
                      </span>
                      <span className="tabular-nums font-bold text-slate-800">
                        {correctShown}/{REQUIRED_CORRECT_PER_LEVEL} Benar
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: isCompleted ? '#059669' : lvl.accentHex,
                        }}
                      />
                    </div>
                  </div>

                  {isUnlocked ? (
                    <button
                      type="button"
                      onClick={() => onSelectLevel(lvl.id)}
                      className={`w-full py-3 px-4 rounded-2xl font-display font-bold text-base text-white transition-all duration-150 active:translate-y-1 active:shadow-none cursor-pointer ${lvl.buttonBgClass} ${lvl.buttonShadowClass}`}
                    >
                      {isCompleted
                        ? 'Main Lagi'
                        : correctShown > 0
                          ? 'Lanjutkan'
                          : 'Mulai Level'}
                    </button>
                  ) : (
                    <div className="w-full py-3 px-4 rounded-2xl bg-slate-200 text-slate-600 font-semibold text-xs text-center flex items-center justify-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Selesaikan Level {lvl.id - 1} dulu</span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quiet Footer Action */}
      <footer className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
        <span>SDN NGULING III · Matematika GASING Kelas 1 SD · 12 Level · Belajar Konkret Sebelum Abstrak</span>
        <div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-800 font-medium transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ulangi Progres dari Awal</span>
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-slate-700 font-semibold">Yakin hapus semua bintang?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3 py-1 rounded-lg bg-rose-600 text-white font-semibold hover:bg-rose-500 cursor-pointer"
              >
                Ya, Ulangi
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1 rounded-lg bg-slate-200 text-slate-700 font-semibold hover:bg-slate-300 cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </footer>
    </main>
  );
};
