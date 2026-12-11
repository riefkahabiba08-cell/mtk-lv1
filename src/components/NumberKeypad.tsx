import React, { useEffect } from 'react';

interface NumberKeypadProps {
  minNumber: number;
  maxNumber: number;
  disabledNumbers: number[];
  correctAnswer: number | null;
  locked: boolean;
  onSelect: (num: number) => void;
}

const KEY_PALETTE = [
  'bg-sky-500 hover:bg-sky-400 border-sky-700 text-white shadow-[0_5px_0_0_#0369A1]',
  'bg-emerald-500 hover:bg-emerald-400 border-emerald-700 text-white shadow-[0_5px_0_0_#047857]',
  'bg-amber-400 hover:bg-amber-300 border-amber-600 text-amber-950 shadow-[0_5px_0_0_#B45309]',
  'bg-rose-500 hover:bg-rose-400 border-rose-700 text-white shadow-[0_5px_0_0_#BE123C]',
  'bg-indigo-500 hover:bg-indigo-400 border-indigo-700 text-white shadow-[0_5px_0_0_#4338CA]',
];

export const NumberKeypad: React.FC<NumberKeypadProps> = ({
  minNumber,
  maxNumber,
  disabledNumbers,
  correctAnswer,
  locked,
  onSelect,
}) => {
  const numbers = Array.from(
    { length: maxNumber - minNumber + 1 },
    (_, i) => minNumber + i
  );

  // Desktop keyboard support for 1-9 and 0 (=10) when range is 1..10
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (locked) return;
      if (minNumber === 1 && maxNumber === 10) {
        if (e.key >= '1' && e.key <= '9') {
          const val = Number(e.key);
          if (!disabledNumbers.includes(val)) onSelect(val);
        } else if (e.key === '0') {
          if (!disabledNumbers.includes(10)) onSelect(10);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [locked, minNumber, maxNumber, disabledNumbers, onSelect]);

  return (
    <div className="w-full">
      <div className="grid grid-cols-5 gap-2.5 sm:gap-3.5">
        {numbers.map((num, idx) => {
          const isWrongAttempt = disabledNumbers.includes(num);
          const isCorrectChoice = correctAnswer === num;
          const colorStyle = KEY_PALETTE[idx % KEY_PALETTE.length];

          let stateStyle = `${colorStyle} active:translate-y-1 active:shadow-none cursor-pointer`;
          if (isCorrectChoice) {
            stateStyle =
              'bg-emerald-500 border-emerald-700 text-white ring-4 ring-emerald-300 scale-105 shadow-[0_5px_0_0_#047857]';
          } else if (isWrongAttempt) {
            stateStyle =
              'bg-slate-200 border-slate-300 text-slate-400 shadow-none translate-y-1 cursor-not-allowed opacity-60';
          } else if (locked) {
            stateStyle = `${colorStyle} opacity-70 cursor-default`;
          }

          return (
            <button
              key={num}
              type="button"
              disabled={locked || isWrongAttempt}
              onClick={() => onSelect(num)}
              className={`min-h-[64px] sm:min-h-[76px] rounded-2xl border-2 font-display font-bold text-2xl sm:text-3xl tabular-nums flex items-center justify-center transition-all duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-slate-900 select-none ${stateStyle}`}
              aria-label={`Pilih angka ${num}`}
            >
              {num}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-slate-500 text-center">
        {minNumber === 1 && maxNumber === 10
          ? 'Ketuk tombol angka besar di atas (atau tekan tombol 1–0 di keyboard).'
          : 'Ketuk jawaban angka belasan yang sesuai (10 sampai 19).'}
      </p>
    </div>
  );
};
