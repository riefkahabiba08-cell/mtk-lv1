import React, { useEffect } from 'react';
import { Check, Delete } from 'lucide-react';

interface NumberKeypadProps {
  mode: 'range' | 'two-digit' | 'flex-digit';
  minNumber: number;
  maxNumber: number;
  disabledNumbers: number[];
  correctAnswer: number | null;
  locked: boolean;
  onSelect: (num: number) => void;
  // Multi-digit mode props (Levels 8-12)
  twoDigitValue?: string;
  onDigitPress?: (digit: string) => void;
  onBackspace?: () => void;
  onSubmitTwoDigit?: () => void;
}

const KEY_PALETTE = [
  'bg-sky-500 hover:bg-sky-400 border-sky-700 text-white shadow-[0_5px_0_0_#0369A1]',
  'bg-emerald-500 hover:bg-emerald-400 border-emerald-700 text-white shadow-[0_5px_0_0_#047857]',
  'bg-amber-400 hover:bg-amber-300 border-amber-600 text-amber-950 shadow-[0_5px_0_0_#B45309]',
  'bg-rose-500 hover:bg-rose-400 border-rose-700 text-white shadow-[0_5px_0_0_#BE123C]',
  'bg-indigo-500 hover:bg-indigo-400 border-indigo-700 text-white shadow-[0_5px_0_0_#4338CA]',
];

export const NumberKeypad: React.FC<NumberKeypadProps> = ({
  mode,
  minNumber,
  maxNumber,
  disabledNumbers,
  correctAnswer,
  locked,
  onSelect,
  twoDigitValue = '',
  onDigitPress,
  onBackspace,
  onSubmitTwoDigit,
}) => {
  const isDigitEntryMode = mode === 'two-digit' || mode === 'flex-digit';
  const minDigitsRequired = mode === 'flex-digit' ? 1 : 2;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (locked) return;

      if (mode === 'range' && minNumber === 1 && maxNumber === 10) {
        if (e.key >= '1' && e.key <= '9') {
          const val = Number(e.key);
          if (!disabledNumbers.includes(val)) onSelect(val);
        } else if (e.key === '0') {
          if (!disabledNumbers.includes(10)) onSelect(10);
        }
        return;
      }

      if (isDigitEntryMode) {
        if (e.key >= '0' && e.key <= '9') {
          onDigitPress?.(e.key);
        } else if (e.key === 'Backspace') {
          onBackspace?.();
        } else if (e.key === 'Enter' && twoDigitValue.length >= minDigitsRequired) {
          onSubmitTwoDigit?.();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    locked,
    mode,
    isDigitEntryMode,
    minDigitsRequired,
    minNumber,
    maxNumber,
    disabledNumbers,
    onSelect,
    onDigitPress,
    onBackspace,
    onSubmitTwoDigit,
    twoDigitValue,
  ]);

  if (isDigitEntryMode) {
    const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    const canSubmit = twoDigitValue.length >= minDigitsRequired && !locked;

    return (
      <div className="w-full space-y-3.5">
        <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
          {digits.map((digit, idx) => {
            const colorStyle = KEY_PALETTE[idx % KEY_PALETTE.length];
            const disabled = locked || twoDigitValue.length >= 2;
            return (
              <button
                key={digit}
                type="button"
                disabled={disabled}
                onClick={() => onDigitPress?.(digit)}
                className={`min-h-[60px] sm:min-h-[68px] rounded-2xl border-2 font-display font-bold text-2xl sm:text-3xl tabular-nums flex items-center justify-center transition-all duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-slate-900 select-none ${
                  disabled
                    ? `${colorStyle} opacity-55 cursor-not-allowed`
                    : `${colorStyle} active:translate-y-1 active:shadow-none cursor-pointer`
                }`}
                aria-label={`Ketuk angka ${digit}`}
              >
                {digit}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          <button
            type="button"
            disabled={locked || twoDigitValue.length === 0}
            onClick={onBackspace}
            className="min-h-[56px] rounded-2xl border-2 border-slate-300 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-800 font-display font-bold text-base flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <Delete className="w-5 h-5" aria-hidden="true" />
            <span>Hapus</span>
          </button>

          <button
            type="button"
            disabled={!canSubmit}
            onClick={onSubmitTwoDigit}
            className="col-span-2 min-h-[56px] rounded-2xl border-2 border-emerald-700 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-200 disabled:border-slate-300 disabled:text-slate-400 text-white font-display font-bold text-lg shadow-[0_4px_0_0_#047857] disabled:shadow-none active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 transition-all cursor-pointer disabled:cursor-not-allowed"
          >
            <Check className="w-5 h-5" aria-hidden="true" />
            <span>Cek Jawaban</span>
          </button>
        </div>

        <p className="text-xs text-slate-500 text-center">
          {mode === 'flex-digit' ? (
            <>Ketuk angka jawabanmu (1 atau 2 digit), lalu tekan Cek Jawaban.</>
          ) : (
            <>
              Ketuk angka <strong className="text-sky-700">Puluhan</strong> dulu lalu{' '}
              <strong className="text-emerald-700">Satuan</strong> (dari kiri ke kanan), lalu tekan Cek Jawaban.
            </>
          )}
        </p>
      </div>
    );
  }

  const numbers = Array.from(
    { length: maxNumber - minNumber + 1 },
    (_, i) => minNumber + i
  );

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
