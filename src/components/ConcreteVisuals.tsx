import React from 'react';
import { GasingQuestion, ObjectTheme } from '../types/gasing';

interface ConcreteVisualsProps {
  question: GasingQuestion;
  showNumbers: boolean;
  visualMode: 'object' | 'dot';
  isSolved: boolean;
  onItemTap?: () => void;
}

function ItemSvg({ theme, className = 'w-10 h-10 sm:w-12 sm:h-12' }: { theme: ObjectTheme; className?: string }) {
  switch (theme) {
    case 'apple':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 14 C32 8, 38 6, 42 8" stroke="#65A30D" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="40" cy="12" rx="7" ry="4" transform="rotate(-20 40 12)" fill="#84CC16" />
          <path d="M32 18 C20 14, 10 24, 12 38 C14 50, 23 56, 30 54 C31 53.6, 33 53.6, 34 54 C41 56, 50 50, 52 38 C54 24, 44 14, 32 18 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="2.5" />
          <path d="M21 26 C19 30, 19 36, 21 40" stroke="#FCA5A5" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M32 7 L39.5 22.5 L56.5 24.8 L44 36.8 L47.1 53.8 L32 45.6 L16.9 53.8 L20 36.8 L7.5 24.8 L24.5 22.5 Z"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="27" cy="30" r="2.2" fill="#854D0E" />
          <circle cx="37" cy="30" r="2.2" fill="#854D0E" />
          <path d="M28 36 Q32 40 36 36" stroke="#854D0E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'ball':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="23" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.8" />
          <path d="M13 21 Q32 32 51 21" stroke="#E0F2FE" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M13 43 Q32 32 51 43" stroke="#E0F2FE" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="24" cy="21" r="4" fill="#BAE6FD" opacity="0.7" />
        </svg>
      );
    case 'fish':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M46 32 L58 21 L58 43 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="2.4" strokeLinejoin="round" />
          <ellipse cx="29" cy="32" rx="19" ry="14" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
          <circle cx="20" cy="28" r="3.2" fill="#FFFFFF" />
          <circle cx="19" cy="28" r="1.6" fill="#1E293B" />
          <path d="M28 24 Q33 32 28 40" stroke="#FED7AA" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'pencil':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g transform="rotate(-35 32 32)">
            <rect x="24" y="10" width="16" height="8" rx="2" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
            <rect x="24" y="18" width="16" height="26" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
            <line x1="29" y1="18" x2="29" y2="44" stroke="#D97706" strokeWidth="2" />
            <line x1="35" y1="18" x2="35" y2="44" stroke="#D97706" strokeWidth="2" />
            <polygon points="24,44 40,44 32,57" fill="#FDE68A" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="29,52 35,52 32,57" fill="#1E293B" />
          </g>
        </svg>
      );
    case 'coin':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="23" fill="#FBBF24" stroke="#B45309" strokeWidth="3" />
          <circle cx="32" cy="32" r="16" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <path d="M32 21 L35.2 28 L42.5 29 L37 34 L38.5 41.5 L32 37.8 L25.5 41.5 L27 34 L21.5 29 L28.8 28 Z" fill="#D97706" />
        </svg>
      );
    case 'block':
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="11" y="11" width="42" height="42" rx="10" fill="#34D399" stroke="#047857" strokeWidth="3" />
          <rect x="17" y="17" width="30" height="30" rx="6" fill="#6EE7B7" opacity="0.45" />
        </svg>
      );
  }
}

function ColorDot({
  color,
  indexNumber,
  showNumber,
  onClick,
}: {
  color: 'sky' | 'orange' | 'emerald' | 'amber' | 'rose';
  indexNumber: number;
  showNumber: boolean;
  onClick?: () => void;
}) {
  const styles = {
    sky: 'bg-sky-500 border-sky-700 text-white shadow-[0_3px_0_0_#0369A1]',
    orange: 'bg-orange-500 border-orange-700 text-white shadow-[0_3px_0_0_#C2410C]',
    emerald: 'bg-emerald-500 border-emerald-700 text-white shadow-[0_3px_0_0_#047857]',
    amber: 'bg-amber-400 border-amber-600 text-amber-950 shadow-[0_3px_0_0_#B45309]',
    rose: 'bg-rose-500 border-rose-700 text-white shadow-[0_3px_0_0_#BE123C]',
  }[color];

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl border-2 flex items-center justify-center font-display font-bold text-lg transition-transform duration-150 hover:scale-105 active:scale-95 ${styles}`}
      aria-label={`Balok ke-${indexNumber}`}
    >
      {showNumber ? indexNumber : ''}
    </button>
  );
}

function TenBundleGraphic({
  color = 'sky',
  compact = false,
  crossedOut = false,
  highlighted = false,
}: {
  color?: 'sky' | 'amber' | 'indigo';
  compact?: boolean;
  crossedOut?: boolean;
  highlighted?: boolean;
}) {
  const bg = crossedOut
    ? 'bg-slate-100 border-slate-300 text-slate-400 opacity-45'
    : color === 'sky'
      ? 'bg-sky-100 border-sky-400 text-sky-900'
      : color === 'indigo'
        ? 'bg-indigo-100 border-indigo-400 text-indigo-900'
        : 'bg-amber-100 border-amber-400 text-amber-950';
  const blockBg = crossedOut
    ? 'bg-slate-300 border-slate-400'
    : color === 'sky'
      ? 'bg-sky-500 border-sky-700'
      : color === 'indigo'
        ? 'bg-indigo-500 border-indigo-700'
        : 'bg-amber-400 border-amber-600';

  return (
    <div
      className={`relative rounded-xl border-2 p-1.5 flex flex-col items-center gap-1 transition-all ${bg} ${
        highlighted ? 'ring-2 ring-amber-400' : ''
      }`}
    >
      <div className="grid grid-cols-5 gap-0.5">
        {Array.from({ length: 10 }, (_, idx) => (
          <span
            key={idx}
            className={`${compact ? 'w-2.5 h-2.5' : 'w-3.5 h-3.5'} rounded-[3px] border ${blockBg}`}
          />
        ))}
      </div>
      <span className="font-display font-bold text-[11px] leading-none tabular-nums">10</span>
      {crossedOut && (
        <svg viewBox="0 0 40 40" className="absolute inset-0 w-full h-full p-1 pointer-events-none" aria-hidden="true">
          <line x1="6" y1="6" x2="34" y2="34" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="34" y1="6" x2="6" y2="34" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

export const ConcreteVisuals: React.FC<ConcreteVisualsProps> = ({
  question,
  showNumbers,
  visualMode,
  isSolved,
  onItemTap,
}) => {
  // LEVEL 1: Tebak Cepat Gambar Benda (1-10)
  if (question.levelId === 1) {
    const total = question.firstValue;
    const slots = Array.from({ length: 10 }, (_, idx) => idx < total);

    return (
      <div className="flex flex-col items-center justify-center gap-5 w-full">
        <div className="bg-sky-50/80 border-2 border-sky-200 rounded-3xl p-4 sm:p-6 w-full max-w-[460px]">
          <div className="flex items-center justify-between text-xs font-semibold text-sky-800 mb-3 px-1">
            <span>Kotak 10 (5 di atas · 5 di bawah)</span>
            {showNumbers && <span className="tabular-nums">Total: {total}</span>}
          </div>
          <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
            {slots.map((filled, i) => (
              <div
                key={i}
                className={`relative aspect-square rounded-2xl border-2 flex items-center justify-center transition-all duration-150 ${
                  filled
                    ? 'bg-white border-sky-200 shadow-xs'
                    : 'bg-sky-100/40 border-dashed border-sky-200/80'
                }`}
              >
                {filled && (
                  <button
                    type="button"
                    onClick={onItemTap}
                    className="w-full h-full flex items-center justify-center rounded-2xl transition-transform duration-150 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-sky-600"
                    aria-label={`Benda ${i + 1}`}
                  >
                    {visualMode === 'dot' ? (
                      <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-sky-500 border-2 border-sky-700 shadow-xs inline-block" />
                    ) : (
                      <ItemSvg theme={question.theme} className="w-9 h-9 sm:w-12 sm:h-12" />
                    )}
                    {showNumbers && (
                      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center tabular-nums shadow-xs">
                        {i + 1}
                      </span>
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm sm:text-base font-medium text-slate-600 text-center">
          {total > 5
            ? 'Petunjuk GASING: Baris atas penuh 5, lihat sisa di baris bawah!'
            : 'Petunjuk GASING: Lihat langsung banyaknya di baris atas!'}
        </p>
      </div>
    );
  }

  // LEVEL 2: Penjumlahan di Bawah 10 (a + b < 10)
  if (question.levelId === 2) {
    const a = question.firstValue;
    const b = question.secondValue ?? 1;
    const sum = a + b;

    return (
      <div className="flex flex-col items-center justify-center gap-6 w-full">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 w-full">
          <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 flex flex-col items-center gap-3 min-w-[140px]">
            <span className="text-xs font-bold text-sky-800 tracking-wide">Kelompok Biru ({a})</span>
            <div className="flex flex-wrap justify-center gap-2 max-w-[220px]">
              {Array.from({ length: a }, (_, idx) => (
                <ColorDot
                  key={`a-${idx}`}
                  color="sky"
                  indexNumber={idx + 1}
                  showNumber={showNumbers}
                  onClick={onItemTap}
                />
              ))}
            </div>
          </div>

          <div className="text-3xl sm:text-4xl font-display font-bold text-slate-700 select-none">+</div>

          <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-4 flex flex-col items-center gap-3 min-w-[140px]">
            <span className="text-xs font-bold text-orange-800 tracking-wide">Kelompok Oranye ({b})</span>
            <div className="flex flex-wrap justify-center gap-2 max-w-[220px]">
              {Array.from({ length: b }, (_, idx) => (
                <ColorDot
                  key={`b-${idx}`}
                  color="orange"
                  indexNumber={a + idx + 1}
                  showNumber={showNumbers}
                  onClick={onItemTap}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4 w-full max-w-[480px]">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-2">
            <span>Gabungan dalam Kotak 10</span>
            <span className="tabular-nums font-display text-sm text-slate-800">
              {a} + {b} = {isSolved ? sum : '?'}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {Array.from({ length: 10 }, (_, idx) => {
              const isFirst = idx < a;
              const isSecond = idx >= a && idx < sum;
              return (
                <div
                  key={idx}
                  className={`h-10 sm:h-11 rounded-xl border-2 flex items-center justify-center font-display font-bold text-sm transition-all duration-200 ${
                    isFirst
                      ? 'bg-sky-500 border-sky-700 text-white'
                      : isSecond
                        ? 'bg-orange-500 border-orange-700 text-white'
                        : 'bg-white border-dashed border-slate-200 text-slate-300'
                  }`}
                >
                  {showNumbers && (isFirst || isSecond) ? idx + 1 : ''}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // LEVEL 3: Tebak Cepat Pasangan 10 (a + ? = 10)
  if (question.levelId === 3) {
    const filledCount = question.firstValue;
    const missingCount = question.answer;

    return (
      <div className="flex flex-col items-center justify-center gap-5 w-full">
        <div className="bg-amber-50/70 border-2 border-amber-200 rounded-3xl p-4 sm:p-6 w-full max-w-[480px]">
          <div className="flex items-center justify-between text-xs font-bold text-amber-900 mb-3 px-1">
            <span>Kotak Pasangan 10</span>
            <span className="tabular-nums">
              Terisi {filledCount} · {isSolved ? 'Lengkap 10!' : `Kosong ${missingCount}`}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
            {Array.from({ length: 10 }, (_, idx) => {
              const isInitial = idx < filledCount;
              const missingIndex = idx - filledCount + 1;
              return (
                <button
                  type="button"
                  key={idx}
                  onClick={onItemTap}
                  className={`aspect-square rounded-2xl border-2 flex items-center justify-center font-display font-bold text-xl transition-all duration-200 ${
                    isInitial
                      ? 'bg-emerald-500 border-emerald-700 text-white shadow-[0_3px_0_0_#047857]'
                      : isSolved
                        ? 'bg-amber-400 border-amber-600 text-amber-950 shadow-[0_3px_0_0_#B45309] scale-100'
                        : 'bg-white border-dashed border-amber-400 text-amber-600 hover:bg-amber-100/50'
                  }`}
                  aria-label={isInitial ? `Balok ${idx + 1}` : `Kotak kosong ${missingIndex}`}
                >
                  {isInitial
                    ? showNumbers
                      ? idx + 1
                      : ''
                    : isSolved
                      ? missingIndex
                      : showNumbers
                        ? missingIndex
                        : '?'}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 text-3xl sm:text-4xl font-display font-bold text-slate-900 tabular-nums">
          <span className="px-4 py-2 rounded-2xl bg-emerald-100 text-emerald-900 border-2 border-emerald-300">
            {filledCount}
          </span>
          <span className="text-slate-500">+</span>
          <span
            className={`px-4 py-2 rounded-2xl border-2 min-w-[68px] text-center ${
              isSolved
                ? 'bg-amber-300 text-amber-950 border-amber-500'
                : 'bg-white text-amber-700 border-dashed border-amber-400'
            }`}
          >
            {isSolved ? missingCount : '?'}
          </span>
          <span className="text-slate-500">=</span>
          <span className="px-4 py-2 rounded-2xl bg-slate-900 text-white">10</span>
        </div>
      </div>
    );
  }

  // LEVEL 4: Konsep Belasan (10 dan sekian -> 11..19)
  if (question.levelId === 4) {
    const ones = question.secondValue ?? 1;
    return (
      <div className="flex flex-col items-center justify-center gap-5 w-full">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full">
          <div className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-4 flex flex-col items-center gap-3">
            <div className="flex items-center justify-between w-full px-1">
              <span className="text-xs font-bold text-amber-900">1 Kotak Penuh</span>
              <span className="text-sm font-display font-bold text-amber-900 tabular-nums">10</span>
            </div>
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2 p-2.5 bg-amber-100/70 rounded-2xl border border-amber-300">
              {Array.from({ length: 10 }, (_, idx) => (
                <div
                  key={idx}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-amber-400 border-2 border-amber-600 flex items-center justify-center font-display font-bold text-xs text-amber-950 shadow-[0_2px_0_0_#B45309]"
                >
                  {showNumbers ? idx + 1 : ''}
                </div>
              ))}
            </div>
          </div>

          <div className="text-xl sm:text-2xl font-display font-bold text-slate-600 px-1">dan</div>

          <div className="bg-rose-50 border-2 border-rose-200 rounded-3xl p-4 flex flex-col items-center gap-3 min-w-[200px]">
            <div className="flex items-center justify-between w-full px-1">
              <span className="text-xs font-bold text-rose-900">Satuan</span>
              <span className="text-sm font-display font-bold text-rose-900 tabular-nums">{ones}</span>
            </div>
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2 p-2.5 bg-white/80 rounded-2xl border border-rose-200 min-h-[88px] items-center">
              {Array.from({ length: ones }, (_, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={onItemTap}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rose-500 border-2 border-rose-700 flex items-center justify-center font-display font-bold text-xs text-white shadow-[0_2px_0_0_#BE123C] transition-transform hover:scale-105 active:scale-95"
                  aria-label={`Satuan ke-${idx + 1}`}
                >
                  {showNumbers ? 10 + idx + 1 : ''}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 text-3xl sm:text-4xl font-display font-bold text-slate-900 tabular-nums">
          <span className="px-4 py-2 rounded-2xl bg-amber-100 text-amber-950 border-2 border-amber-300">10</span>
          <span className="text-slate-500">+</span>
          <span className="px-4 py-2 rounded-2xl bg-rose-100 text-rose-950 border-2 border-rose-300">{ones}</span>
          <span className="text-slate-500">=</span>
          <span
            className={`px-4 py-2 rounded-2xl border-2 min-w-[74px] text-center ${
              isSolved
                ? 'bg-emerald-500 text-white border-emerald-700'
                : 'bg-white text-slate-400 border-dashed border-slate-300'
            }`}
          >
            {isSolved ? question.answer : '?'}
          </span>
        </div>
      </div>
    );
  }

  // LEVEL 5: Penjumlahan Belasan (Teknik Pasangan 10)
  if (question.levelId === 5) {
    const a = question.firstValue;
    const b = question.secondValue ?? 5;
    const need = 10 - a;
    const leftover = b - need;
    const splitActive = showNumbers || isSolved;

    return (
      <div className="flex flex-col items-center justify-center gap-5 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          <div className="bg-rose-50/70 border-2 border-rose-200 rounded-3xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-bold text-rose-900 px-1">
              <span>Kotak Pertama</span>
              <span className="tabular-nums">
                {splitActive ? `${a} merah + ${need} biru = 10` : `${a} merah (kurang ${need})`}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {Array.from({ length: 10 }, (_, idx) => {
                const isRed = idx < a;
                const isMovedBlue = splitActive && idx >= a;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={onItemTap}
                    className={`aspect-square rounded-xl border-2 flex items-center justify-center font-display font-bold text-sm transition-all duration-300 ${
                      isRed
                        ? 'bg-rose-500 border-rose-700 text-white shadow-[0_3px_0_0_#BE123C]'
                        : isMovedBlue
                          ? 'bg-sky-500 border-sky-700 text-white ring-2 ring-amber-300 shadow-[0_3px_0_0_#0369A1] scale-100'
                          : 'bg-white border-dashed border-rose-300 text-rose-400'
                    }`}
                    aria-label={isRed ? `Balok merah ${idx + 1}` : 'Slot kosong melengkapi 10'}
                  >
                    {isRed
                      ? showNumbers
                        ? idx + 1
                        : ''
                      : isMovedBlue
                        ? idx + 1
                        : '?'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-sky-50/70 border-2 border-sky-200 rounded-3xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-bold text-sky-900 px-1">
              <span>Kotak Kedua</span>
              <span className="tabular-nums">
                {splitActive ? `Pindah ${need} · Sisa ${leftover}` : `${b} balok biru`}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {Array.from({ length: 10 }, (_, idx) => {
                const isPresentInitially = idx < b;
                const movedToBox1 = splitActive && idx < need;
                const remainsInBox2 = splitActive && idx >= need && idx < b;
                const unsplitBlue = !splitActive && isPresentInitially;

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={onItemTap}
                    className={`aspect-square rounded-xl border-2 flex items-center justify-center font-display font-bold text-sm transition-all duration-300 ${
                      unsplitBlue || remainsInBox2
                        ? 'bg-sky-500 border-sky-700 text-white shadow-[0_3px_0_0_#0369A1]'
                        : movedToBox1
                          ? 'bg-sky-100 border-dashed border-sky-400 text-sky-500 opacity-60'
                          : 'bg-white/60 border-dashed border-slate-200'
                    }`}
                    aria-label={isPresentInitially ? `Balok biru ${idx + 1}` : 'Slot kosong'}
                  >
                    {movedToBox1
                      ? '→'
                      : remainsInBox2
                        ? 10 + (idx - need + 1)
                        : unsplitBlue && showNumbers
                          ? idx + 1
                          : ''}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className={`w-full rounded-2xl border px-4 py-3 text-center transition-colors ${
            splitActive
              ? 'bg-violet-50 border-violet-200 text-violet-950'
              : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}
        >
          {splitActive ? (
            <div className="flex flex-wrap items-center justify-center gap-2 font-display font-bold text-base sm:text-lg tabular-nums">
              <span>{b} dipecah menjadi {need} dan {leftover}</span>
              <span aria-hidden="true">·</span>
              <span className="text-rose-700">({a} + {need})</span>
              <span>+</span>
              <span className="text-sky-700">{leftover}</span>
              <span>=</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-violet-600 text-white">
                10 + {leftover} = {isSolved ? question.answer : '?'}
              </span>
            </div>
          ) : (
            <p className="text-sm font-medium">
              Klik <strong>Bantuan Hitung</strong> untuk melihat {need} balok biru pindah melengkapi Kotak Pertama jadi 10!
            </p>
          )}
        </div>
      </div>
    );
  }

  // LEVEL 6: Pengurangan Dasar (Di Bawah 10)
  if (question.levelId === 6) {
    const total = question.firstValue;
    const removed = question.secondValue ?? 1;
    const remaining = total - removed;

    return (
      <div className="flex flex-col items-center justify-center gap-5 w-full">
        <div className="bg-teal-50/70 border-2 border-teal-200 rounded-3xl p-4 sm:p-6 w-full max-w-[480px]">
          <div className="flex items-center justify-between text-xs font-bold text-teal-900 mb-3 px-1">
            <span>Mula-mula {total} · Diambil {removed}</span>
            <span className="tabular-nums">
              {showNumbers || isSolved ? `Sisa utuh: ${remaining}` : 'Hitung yang masih utuh'}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
            {Array.from({ length: 10 }, (_, idx) => {
              const exists = idx < total;
              const isIntact = idx < remaining;
              const isCrossedOut = exists && !isIntact;

              return (
                <div
                  key={idx}
                  className={`relative aspect-square rounded-2xl border-2 flex items-center justify-center transition-all duration-200 ${
                    isIntact
                      ? showNumbers || isSolved
                        ? 'bg-white border-emerald-400 ring-2 ring-emerald-200 shadow-xs'
                        : 'bg-white border-teal-200 shadow-xs'
                      : isCrossedOut
                        ? 'bg-slate-100 border-slate-200'
                        : 'bg-teal-100/30 border-dashed border-teal-200/70'
                  }`}
                >
                  {exists && (
                    <button
                      type="button"
                      onClick={onItemTap}
                      className={`w-full h-full flex items-center justify-center rounded-2xl transition-transform ${
                        isIntact
                          ? 'hover:scale-110 active:scale-95'
                          : 'opacity-30 grayscale'
                      }`}
                      aria-label={isIntact ? `Benda utuh ${idx + 1}` : 'Benda sudah diambil'}
                    >
                      {visualMode === 'dot' ? (
                        <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-teal-500 border-2 border-teal-700 inline-block" />
                      ) : (
                        <ItemSvg theme={question.theme} className="w-9 h-9 sm:w-11 sm:h-11" />
                      )}
                    </button>
                  )}

                  {isCrossedOut && (
                    <svg
                      viewBox="0 0 48 48"
                      className="absolute inset-0 w-full h-full p-2 pointer-events-none"
                      aria-hidden="true"
                    >
                      <line x1="8" y1="8" x2="40" y2="40" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
                      <line x1="40" y1="8" x2="8" y2="40" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
                    </svg>
                  )}

                  {isIntact && (showNumbers || isSolved) && (
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center tabular-nums shadow-xs">
                      {idx + 1}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-sm sm:text-base font-medium text-slate-600 text-center">
          Yang dicoret merah sudah diambil ({removed}). Hitung benda cerah yang tersisa!
        </p>
      </div>
    );
  }

  // LEVEL 7: Pengurangan Belasan (Teknik Pasangan 10)
  if (question.levelId === 7) {
    const total = question.firstValue;
    const sub = question.secondValue ?? 8;
    const ones = total - 10;
    const fromTen = 10 - sub;
    const showBreakdown = showNumbers || isSolved;

    return (
      <div className="flex flex-col items-center justify-center gap-5 w-full">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full">
          <div className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-4 flex flex-col items-center gap-3">
            <div className="flex items-center justify-between w-full gap-3 px-1">
              <span className="text-xs font-bold text-amber-900">1 Ikat 10 Stik</span>
              <span className="text-xs font-display font-bold text-amber-900 tabular-nums">
                {showBreakdown ? `10 − ${sub} = ${fromTen}` : '10 stik'}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2 p-2.5 bg-white/80 rounded-2xl border border-amber-200">
              {Array.from({ length: 10 }, (_, idx) => {
                const isTaken = showBreakdown && idx < sub;
                const isRemainingFromTen = showBreakdown && idx >= sub;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={onItemTap}
                    className={`relative w-7 h-12 sm:w-8 sm:h-14 rounded-lg border-2 flex items-center justify-center font-display font-bold text-xs transition-all duration-200 ${
                      isTaken
                        ? 'bg-slate-100 border-slate-300 text-slate-400 opacity-45'
                        : isRemainingFromTen
                          ? 'bg-emerald-500 border-emerald-700 text-white ring-2 ring-emerald-200 shadow-[0_2px_0_0_#047857]'
                          : 'bg-amber-400 border-amber-600 text-amber-950 shadow-[0_2px_0_0_#B45309]'
                    }`}
                    aria-label={isTaken ? 'Stik diambil' : `Stik ikat 10 ke-${idx + 1}`}
                  >
                    {isTaken ? (
                      <span className="text-rose-600 text-base font-bold">✕</span>
                    ) : isRemainingFromTen ? (
                      idx - sub + 1
                    ) : (
                      ''
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-xl font-display font-bold text-slate-600">dan</div>

          <div className="bg-orange-50 border-2 border-orange-200 rounded-3xl p-4 flex flex-col items-center gap-3 min-w-[170px]">
            <div className="flex items-center justify-between w-full gap-3 px-1">
              <span className="text-xs font-bold text-orange-900">Stik Satuan</span>
              <span className="text-xs font-display font-bold text-orange-900 tabular-nums">{ones} stik</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2 p-2.5 bg-white/80 rounded-2xl border border-orange-200 min-h-[76px] items-center">
              {Array.from({ length: ones }, (_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={onItemTap}
                  className={`w-7 h-12 sm:w-8 sm:h-14 rounded-lg border-2 flex items-center justify-center font-display font-bold text-xs transition-all ${
                    showBreakdown
                      ? 'bg-orange-500 border-orange-700 text-white ring-2 ring-orange-200 shadow-[0_2px_0_0_#C2410C]'
                      : 'bg-orange-400 border-orange-600 text-white shadow-[0_2px_0_0_#C2410C]'
                  }`}
                  aria-label={`Stik satuan ke-${idx + 1}`}
                >
                  {showBreakdown ? fromTen + idx + 1 : ''}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`w-full rounded-2xl border px-4 py-3 text-center transition-colors ${
            showBreakdown
              ? 'bg-orange-50 border-orange-200 text-orange-950'
              : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}
        >
          {showBreakdown ? (
            <div className="flex flex-wrap items-center justify-center gap-2 font-display font-bold text-base sm:text-lg tabular-nums">
              <span>Ambil {sub} dari ikat 10 → sisa</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-emerald-600 text-white">{fromTen}</span>
              <span>+</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-orange-500 text-white">{ones}</span>
              <span>=</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white">
                {isSolved ? question.answer : '?'}
              </span>
            </div>
          ) : (
            <p className="text-sm font-medium">
              Ingat Pasangan 10: ambil {sub} langsung dari ikat 10, lalu gabung sisanya dengan {ones}!
            </p>
          )}
        </div>
      </div>
    );
  }

  // LEVEL 8: Penjumlahan 2 Digit dari Kiri ke Kanan (Tanpa Menyimpan)
  if (question.levelId === 8) {
    const numA = question.firstValue;
    const numB = question.secondValue ?? 11;
    const tensA = Math.floor(numA / 10);
    const onesA = numA % 10;
    const tensB = Math.floor(numB / 10);
    const onesB = numB % 10;
    const sumTens = (tensA + tensB) * 10;
    const sumOnes = onesA + onesB;
    const showSteps = showNumbers || isSolved;

    return (
      <div className="flex flex-col items-center justify-center gap-5 w-full">
        <div className="flex items-center justify-center gap-5 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 text-sky-700">
            <span className="w-3 h-3 rounded-xs bg-sky-500 inline-block" />
            <span>Puluhan (Biru)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-emerald-700">
            <span className="w-3 h-3 rounded-xs bg-emerald-500 inline-block" />
            <span>Satuan (Hijau)</span>
          </span>
        </div>

        <div className="w-full space-y-3">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-4">
            <div className="font-display text-3xl sm:text-4xl font-bold tabular-nums tracking-tight shrink-0">
              <span className="text-sky-600">{tensA}</span>
              <span className="text-emerald-600">{onesA}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 flex-1 justify-end">
              <div className="flex flex-wrap items-center gap-1.5">
                {Array.from({ length: tensA }, (_, i) => (
                  <TenBundleGraphic key={`ta-${i}`} color="sky" compact />
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1 p-1.5 bg-emerald-50 border border-emerald-200 rounded-xl">
                {Array.from({ length: onesA }, (_, i) => (
                  <span
                    key={`oa-${i}`}
                    className="w-4 h-4 rounded-xs bg-emerald-500 border border-emerald-700"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-4">
            <div className="font-display text-3xl sm:text-4xl font-bold tabular-nums tracking-tight shrink-0 flex items-center gap-2">
              <span className="text-slate-400 text-2xl">+</span>
              <span>
                <span className="text-sky-600">{tensB}</span>
                <span className="text-emerald-600">{onesB}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 flex-1 justify-end">
              <div className="flex flex-wrap items-center gap-1.5">
                {Array.from({ length: tensB }, (_, i) => (
                  <TenBundleGraphic key={`tb-${i}`} color="sky" compact />
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1 p-1.5 bg-emerald-50 border border-emerald-200 rounded-xl">
                {Array.from({ length: onesB }, (_, i) => (
                  <span
                    key={`ob-${i}`}
                    className="w-4 h-4 rounded-xs bg-emerald-500 border border-emerald-700"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div
            className={`rounded-2xl border p-3 text-center transition-colors ${
              showSteps ? 'bg-sky-50 border-sky-300 text-sky-950' : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-wide text-sky-700">1. Puluhan</div>
            <div className="font-display font-bold text-lg tabular-nums mt-0.5">
              {tensA * 10} + {tensB * 10} = {showSteps ? sumTens : '?'}
            </div>
          </div>

          <div
            className={`rounded-2xl border p-3 text-center transition-colors ${
              showSteps ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-700">2. Satuan</div>
            <div className="font-display font-bold text-lg tabular-nums mt-0.5">
              {onesA} + {onesB} = {showSteps ? sumOnes : '?'}
            </div>
          </div>

          <div
            className={`rounded-2xl border p-3 text-center transition-colors ${
              isSolved
                ? 'bg-blue-600 border-blue-700 text-white'
                : showSteps
                  ? 'bg-blue-50 border-blue-300 text-blue-950'
                  : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            <div className={`text-[11px] font-bold uppercase tracking-wide ${isSolved ? 'text-blue-100' : 'text-blue-700'}`}>
              3. Gabungkan
            </div>
            <div className="font-display font-bold text-lg tabular-nums mt-0.5">
              {showSteps ? `${sumTens} + ${sumOnes} = ${isSolved ? question.answer : '?'}` : 'Puluhan + Satuan'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LEVEL 9: Pengurangan 2 Digit dari Kiri ke Kanan (Tanpa Meminjam)
  if (question.levelId === 9) {
    const numA = question.firstValue;
    const numB = question.secondValue ?? 24;
    const tensA = Math.floor(numA / 10);
    const onesA = numA % 10;
    const tensB = Math.floor(numB / 10);
    const onesB = numB % 10;
    const remTens = (tensA - tensB) * 10;
    const remOnes = onesA - onesB;
    const showSteps = showNumbers || isSolved;

    return (
      <div className="flex flex-col items-center justify-center gap-5 w-full">
        <div className="flex items-center justify-center gap-5 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 text-sky-700">
            <span className="w-3 h-3 rounded-xs bg-sky-500 inline-block" />
            <span>Puluhan (Biru)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-emerald-700">
            <span className="w-3 h-3 rounded-xs bg-emerald-500 inline-block" />
            <span>Satuan (Hijau)</span>
          </span>
        </div>

        {/* Bilangan Awal dengan ikatan puluhan dan satuan yang dicoret sebanyak numB */}
        <div className="w-full bg-cyan-50/60 border-2 border-cyan-200 rounded-3xl p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-cyan-950 px-1">
            <span>
              Mula-mula{' '}
              <span className="font-display text-base">
                <span className="text-sky-700">{tensA}</span>
                <span className="text-emerald-700">{onesA}</span>
              </span>
            </span>
            <span>
              Dikurangi{' '}
              <span className="font-display text-base">
                <span className="text-sky-700">{tensB}</span>
                <span className="text-emerald-700">{onesB}</span>
              </span>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Puluhan */}
            <div className="flex flex-col items-center gap-2 bg-white border border-sky-200 rounded-2xl p-3 flex-1 w-full">
              <span className="text-xs font-bold text-sky-800">
                Puluhan: {tensA * 10} − {tensB * 10}
              </span>
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {Array.from({ length: tensA }, (_, idx) => {
                  const isRemoved = idx >= tensA - tensB;
                  return (
                    <TenBundleGraphic
                      key={`sub-t-${idx}`}
                      color="sky"
                      compact
                      crossedOut={isRemoved}
                    />
                  );
                })}
              </div>
            </div>

            {/* Satuan */}
            <div className="flex flex-col items-center gap-2 bg-white border border-emerald-200 rounded-2xl p-3 sm:min-w-[190px] w-full sm:w-auto">
              <span className="text-xs font-bold text-emerald-800">
                Satuan: {onesA} − {onesB}
              </span>
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {Array.from({ length: onesA }, (_, idx) => {
                  const isRemoved = idx >= onesA - onesB;
                  return (
                    <div
                      key={`sub-o-${idx}`}
                      className={`relative w-7 h-7 rounded-lg border-2 flex items-center justify-center font-display font-bold text-xs ${
                        isRemoved
                          ? 'bg-slate-100 border-slate-300 text-rose-600 opacity-45'
                          : 'bg-emerald-500 border-emerald-700 text-white'
                      }`}
                    >
                      {isRemoved ? '✕' : showSteps ? idx + 1 : ''}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div
            className={`rounded-2xl border p-3 text-center transition-colors ${
              showSteps ? 'bg-sky-50 border-sky-300 text-sky-950' : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-wide text-sky-700">1. Kurangi Puluhan</div>
            <div className="font-display font-bold text-lg tabular-nums mt-0.5">
              {tensA * 10} − {tensB * 10} = {showSteps ? remTens : '?'}
            </div>
          </div>

          <div
            className={`rounded-2xl border p-3 text-center transition-colors ${
              showSteps ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-700">2. Kurangi Satuan</div>
            <div className="font-display font-bold text-lg tabular-nums mt-0.5">
              {onesA} − {onesB} = {showSteps ? remOnes : '?'}
            </div>
          </div>

          <div
            className={`rounded-2xl border p-3 text-center transition-colors ${
              isSolved
                ? 'bg-cyan-600 border-cyan-700 text-white'
                : showSteps
                  ? 'bg-cyan-50 border-cyan-300 text-cyan-950'
                  : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            <div className={`text-[11px] font-bold uppercase tracking-wide ${isSolved ? 'text-cyan-100' : 'text-cyan-700'}`}>
              3. Gabungkan
            </div>
            <div className="font-display font-bold text-lg tabular-nums mt-0.5">
              {showSteps ? `${remTens} + ${remOnes} = ${isSolved ? question.answer : '?'}` : 'Puluhan + Satuan'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LEVEL 10: Penjumlahan dengan Menyimpan (Teknik GASING / Pasangan 10)
  if (question.levelId === 10) {
    const numA = question.firstValue;
    const numB = question.secondValue ?? 15;
    const tensA = Math.floor(numA / 10);
    const onesA = numA % 10;
    const tensB = Math.floor(numB / 10);
    const onesB = numB % 10;
    const need = 10 - onesA;
    const leftover = onesB - need;
    const showSteps = showNumbers || isSolved;

    return (
      <div className="flex flex-col items-center justify-center gap-4 w-full">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Kelompok Puluhan */}
          <div className="bg-sky-50/70 border-2 border-sky-200 rounded-2xl p-3.5 flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-sky-900">
              <span>Puluhan Awal</span>
              <span className="tabular-nums">
                {tensA * 10} + {tensB * 10} = {(tensA + tensB) * 10}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {Array.from({ length: tensA + tensB }, (_, i) => (
                <TenBundleGraphic key={`c-t-${i}`} color="sky" compact />
              ))}
              {showSteps && (
                <TenBundleGraphic color="indigo" compact highlighted />
              )}
            </div>
            {showSteps && (
              <span className="text-[11px] font-bold text-indigo-700">
                + 1 Puluhan Baru (10) dari satuan!
              </span>
            )}
          </div>

          {/* Kotak 10 Pelengkap Puluhan Baru */}
          <div className="bg-indigo-50/70 border-2 border-indigo-200 rounded-2xl p-3.5 flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-indigo-900">
              <span>Satuan: {onesA} + {onesB}</span>
              <span className="tabular-nums">
                {showSteps ? `${onesA} + ${need} = 10, sisa ${leftover}` : `${onesA} butuh ${need} jadi 10`}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {Array.from({ length: 10 }, (_, idx) => {
                const isFirst = idx < onesA;
                const isFilledPartner = showSteps && idx >= onesA;
                return (
                  <div
                    key={idx}
                    className={`h-8 rounded-lg border-2 flex items-center justify-center font-display font-bold text-xs transition-all ${
                      isFirst
                        ? 'bg-emerald-500 border-emerald-700 text-white'
                        : isFilledPartner
                          ? 'bg-amber-400 border-amber-600 text-amber-950 ring-1 ring-indigo-300'
                          : 'bg-white border-dashed border-indigo-300 text-indigo-400'
                    }`}
                  >
                    {isFirst ? (showSteps ? idx + 1 : '') : isFilledPartner ? idx + 1 : '?'}
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 pt-1">
              <span>Sisa satuan di luar kotak:</span>
              <div className="flex items-center gap-1">
                {Array.from({ length: showSteps ? leftover : onesB }, (_, i) => (
                  <span
                    key={i}
                    className="w-4 h-4 rounded-xs bg-amber-400 border border-amber-600 inline-block"
                  />
                ))}
                <span className="font-display font-bold ml-1 tabular-nums">
                  {showSteps ? leftover : onesB}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Step Breakdown */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div
            className={`rounded-2xl border p-3 text-center transition-colors ${
              showSteps ? 'bg-sky-50 border-sky-300 text-sky-950' : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-wide text-sky-700">1. Puluhan Awal</div>
            <div className="font-display font-bold text-base sm:text-lg tabular-nums mt-0.5">
              {tensA * 10} + {tensB * 10} = {showSteps ? (tensA + tensB) * 10 : '?'}
            </div>
          </div>

          <div
            className={`rounded-2xl border p-3 text-center transition-colors ${
              showSteps ? 'bg-amber-50 border-amber-300 text-amber-950' : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-wide text-amber-700">2. Bentuk 10 Baru</div>
            <div className="font-display font-bold text-base sm:text-lg tabular-nums mt-0.5">
              {onesA} + {onesB} = {showSteps ? `10 + ${leftover}` : '?'}
            </div>
          </div>

          <div
            className={`rounded-2xl border p-3 text-center transition-colors ${
              isSolved
                ? 'bg-indigo-600 border-indigo-700 text-white'
                : showSteps
                  ? 'bg-indigo-50 border-indigo-300 text-indigo-950'
                  : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            <div className={`text-[11px] font-bold uppercase tracking-wide ${isSolved ? 'text-indigo-100' : 'text-indigo-700'}`}>
              3. Total Akhir
            </div>
            <div className="font-display font-bold text-base sm:text-lg tabular-nums mt-0.5">
              {showSteps ? `${(tensA + tensB + 1) * 10} + ${leftover} = ${isSolved ? question.answer : '?'}` : 'Gabung Semua'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LEVEL 11: Pengurangan dengan Meminjam (Membongkar Puluhan)
  if (question.levelId === 11) {
    const numA = question.firstValue;
    const numB = question.secondValue ?? 17;
    const tensA = Math.floor(numA / 10);
    const onesA = numA % 10;
    const tensB = Math.floor(numB / 10);
    const onesB = numB % 10;
    const remTens = (tensA - 1 - tensB) * 10;
    const fromUnbundledTen = 10 - onesB;
    const remOnes = fromUnbundledTen + onesA;
    const showSteps = showNumbers || isSolved;

    return (
      <div className="flex flex-col items-center justify-center gap-4 w-full">
        <div className="w-full bg-fuchsia-50/60 border-2 border-fuchsia-200 rounded-3xl p-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-fuchsia-950">
            <span>
              {numA} − {numB}: satuan {onesA} tidak cukup dikurangi {onesB}
            </span>
            <span>Bongkar 1 ikatan 10!</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Puluhan tersisa */}
            <div className="bg-white border border-sky-200 rounded-2xl p-3 flex flex-col gap-2">
              <span className="text-xs font-bold text-sky-800">
                Puluhan utuh ({tensA - 1} ikatan = {(tensA - 1) * 10})
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {Array.from({ length: tensA - 1 }, (_, idx) => {
                  const isTakenTen = showSteps && idx >= tensA - 1 - tensB;
                  return (
                    <TenBundleGraphic
                      key={`b-t-${idx}`}
                      color="sky"
                      compact
                      crossedOut={isTakenTen}
                    />
                  );
                })}
              </div>
              {showSteps && (
                <span className="text-[11px] font-semibold text-sky-700 tabular-nums">
                  {(tensA - 1) * 10} − {tensB * 10} = {remTens}
                </span>
              )}
            </div>

            {/* 1 Ikatan 10 yang Dibongkar + Satuan Awal */}
            <div className="bg-white border border-fuchsia-200 rounded-2xl p-3 flex flex-col gap-2">
              <span className="text-xs font-bold text-fuchsia-900">
                1 Ikatan 10 Dibongkar + {onesA} Satuan
              </span>
              <div className="grid grid-cols-5 gap-1">
                {Array.from({ length: 10 }, (_, idx) => {
                  const isTaken = showSteps && idx < onesB;
                  return (
                    <div
                      key={`unb-${idx}`}
                      className={`h-6 rounded-md border flex items-center justify-center font-display font-bold text-[11px] transition-all ${
                        isTaken
                          ? 'bg-slate-100 border-slate-300 text-rose-600 opacity-45'
                          : 'bg-amber-400 border-amber-600 text-amber-950'
                      }`}
                    >
                      {isTaken ? '✕' : showSteps ? idx - onesB + 1 : ''}
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-semibold text-emerald-800">Satuan awal ({onesA}):</span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: onesA }, (_, i) => (
                    <span
                      key={i}
                      className="w-5 h-5 rounded-md bg-emerald-500 border border-emerald-700 text-white font-display font-bold text-[10px] flex items-center justify-center"
                    >
                      {showSteps ? fromUnbundledTen + i + 1 : ''}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div
            className={`rounded-2xl border p-3 text-center transition-colors ${
              showSteps ? 'bg-amber-50 border-amber-300 text-amber-950' : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-wide text-amber-700">1. Bongkar 10</div>
            <div className="font-display font-bold text-base sm:text-lg tabular-nums mt-0.5">
              {showSteps ? `10 − ${onesB} = ${fromUnbundledTen}` : `10 + ${onesA} = ${10 + onesA}`}
            </div>
          </div>

          <div
            className={`rounded-2xl border p-3 text-center transition-colors ${
              showSteps ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-700">2. Sisa Satuan</div>
            <div className="font-display font-bold text-base sm:text-lg tabular-nums mt-0.5">
              {showSteps ? `${fromUnbundledTen} + ${onesA} = ${remOnes}` : `${10 + onesA} − ${onesB}`}
            </div>
          </div>

          <div
            className={`rounded-2xl border p-3 text-center transition-colors ${
              isSolved
                ? 'bg-fuchsia-600 border-fuchsia-700 text-white'
                : showSteps
                  ? 'bg-fuchsia-50 border-fuchsia-300 text-fuchsia-950'
                  : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            <div className={`text-[11px] font-bold uppercase tracking-wide ${isSolved ? 'text-fuchsia-100' : 'text-fuchsia-700'}`}>
              3. Gabung Hasil
            </div>
            <div className="font-display font-bold text-base sm:text-lg tabular-nums mt-0.5">
              {showSteps ? `${remTens} + ${remOnes} = ${isSolved ? question.answer : '?'}` : 'Puluhan + Satuan'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LEVEL 12: Tantangan Campuran & Cerita Sehari-hari GASING
  const valA = question.firstValue;
  const valB = question.secondValue ?? 0;
  const tensA = Math.floor(valA / 10);
  const onesA = valA % 10;
  const tensB = Math.floor(valB / 10);
  const onesB = valB % 10;
  const isAdd = question.storyOperation !== 'sub';
  const showSteps = showNumbers || isSolved;

  return (
    <div className="flex flex-col items-center justify-center gap-4 w-full">
      <div className="w-full bg-green-50/70 border-2 border-green-200 rounded-3xl p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white border border-green-200 flex items-center justify-center shrink-0">
              <ItemSvg theme={question.theme} className="w-9 h-9" />
            </div>
            <div>
              <div className="text-xs font-bold text-green-800">
                Cerita Sehari-hari · {isAdd ? 'Penjumlahan' : 'Pengurangan'}
              </div>
              <div className="font-display font-bold text-xl text-slate-900 tabular-nums">
                {valA} {isAdd ? '+' : '−'} {valB} = {isSolved ? question.answer : '?'}
              </div>
            </div>
          </div>
        </div>

        {/* Concrete Visual Summary of Story Quantities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-white border border-green-200 rounded-2xl p-3 flex flex-col gap-2">
            <span className="text-xs font-bold text-slate-700 tabular-nums">Mula-mula: {valA}</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {Array.from({ length: tensA }, (_, i) => (
                <TenBundleGraphic key={`st-a-${i}`} color="sky" compact />
              ))}
              {onesA > 0 && (
                <div className="flex flex-wrap items-center gap-1 p-1 bg-emerald-50 border border-emerald-200 rounded-lg">
                  {Array.from({ length: onesA }, (_, i) => (
                    <ItemSvg key={`so-a-${i}`} theme={question.theme} className="w-5 h-5" />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white border border-green-200 rounded-2xl p-3 flex flex-col gap-2">
            <span className="text-xs font-bold text-slate-700 tabular-nums">
              {isAdd ? `Ditambah: ${valB}` : `Diambil / Berkurang: ${valB}`}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {Array.from({ length: tensB }, (_, i) => (
                <TenBundleGraphic key={`st-b-${i}`} color="amber" compact crossedOut={!isAdd} />
              ))}
              {onesB > 0 && (
                <div
                  className={`flex flex-wrap items-center gap-1 p-1 rounded-lg border ${
                    isAdd ? 'bg-amber-50 border-amber-200' : 'bg-rose-50 border-rose-200 opacity-65'
                  }`}
                >
                  {Array.from({ length: onesB }, (_, i) => (
                    <ItemSvg key={`so-b-${i}`} theme={question.theme} className="w-5 h-5" />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bantuan Hitung Bertahap untuk Soal Cerita */}
      {question.storySteps && (
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {question.storySteps.map((step, index) => (
            <div
              key={index}
              className={`rounded-2xl border p-3 text-center transition-colors ${
                showSteps
                  ? 'bg-green-50 border-green-300 text-green-950'
                  : 'bg-white border-slate-200 text-slate-500'
              }`}
            >
              <div className="text-[11px] font-bold uppercase tracking-wide text-green-700">
                Langkah {index + 1} · {step.label}
              </div>
              <div className="font-display font-bold text-base tabular-nums mt-0.5">
                {showSteps ? step.expression : 'Klik Bantuan Hitung untuk melihat'}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
