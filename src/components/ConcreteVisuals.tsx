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

export const ConcreteVisuals: React.FC<ConcreteVisualsProps> = ({
  question,
  showNumbers,
  visualMode,
  isSolved,
  onItemTap,
}) => {
  // LEVEL 1: Tebak Cepat Gambar Benda (1-10) in GASING 5-frame/10-frame layout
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
        {/* Two concrete groups */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 w-full">
          {/* Group A */}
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

          {/* Group B */}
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

        {/* Combined 10-frame concrete bar showing how they unite */}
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
              Terisi {filledCount} · {isSolved ? `Lengkap 10!` : `Kosong ${missingCount}`}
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
                  {isInitial ? (
                    showNumbers ? (
                      idx + 1
                    ) : (
                      ''
                    )
                  ) : isSolved ? (
                    missingIndex
                  ) : showNumbers ? (
                    missingIndex
                  ) : (
                    '?'
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Equation Bridge */}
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
  const ones = question.secondValue ?? 1;
  return (
    <div className="flex flex-col items-center justify-center gap-5 w-full">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full">
        {/* Bundel 10 (Puluhan) */}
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

        {/* Satuan (1..9) */}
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

      {/* Concrete-to-Abstract Bridge */}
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
};
