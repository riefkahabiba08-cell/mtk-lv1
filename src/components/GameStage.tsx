import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  HelpCircle,
  RotateCcw,
  Star,
} from 'lucide-react';
import {
  GasingQuestion,
  LEVEL_CONFIGS,
  LevelId,
  LevelProgress,
  REQUIRED_CORRECT_PER_LEVEL,
} from '../types/gasing';
import { generateQuestion, getQuestionSignature } from '../utils/questionGenerator';
import { soundFX } from '../utils/sound';
import { ConcreteVisuals } from './ConcreteVisuals';
import { NumberKeypad } from './NumberKeypad';

interface GameStageProps {
  levelId: LevelId;
  levelProgress: LevelProgress;
  soundEnabled: boolean;
  onBackToMap: () => void;
  onRecordAnswer: (levelId: LevelId, isCorrect: boolean) => number;
  onSelectLevel: (levelId: LevelId) => void;
}

export const GameStage: React.FC<GameStageProps> = ({
  levelId,
  levelProgress,
  soundEnabled,
  onBackToMap,
  onRecordAnswer,
  onSelectLevel,
}) => {
  const config = LEVEL_CONFIGS.find((c) => c.id === levelId) ?? LEVEL_CONFIGS[0];

  const [sessionCorrect, setSessionCorrect] = useState<number>(() =>
    levelProgress.completed ? 0 : levelProgress.correctCount
  );

  const [question, setQuestion] = useState<GasingQuestion>(() =>
    generateQuestion(levelId)
  );
  const [wrongAttempts, setWrongAttempts] = useState<number[]>([]);
  const [twoDigitInput, setTwoDigitInput] = useState<string>('');
  const [solvedAnswer, setSolvedAnswer] = useState<number | null>(null);
  const [feedbackState, setFeedbackState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [shakeKey, setShakeKey] = useState<number>(0);

  const [showNumbers, setShowNumbers] = useState<boolean>(false);
  const [visualMode, setVisualMode] = useState<'object' | 'dot'>('object');
  const [showVictoryModal, setShowVictoryModal] = useState<boolean>(false);
  const [trophyImgFailed, setTrophyImgFailed] = useState<boolean>(false);

  const advanceTimerRef = useRef<number | null>(null);

  const clearAdvanceTimer = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    clearAdvanceTimer();
    const freshQ = generateQuestion(levelId);
    setQuestion(freshQ);
    setWrongAttempts([]);
    setTwoDigitInput('');
    setSolvedAnswer(null);
    setFeedbackState('idle');
    setShowVictoryModal(false);
    setShowNumbers(false);
    setSessionCorrect(levelProgress.completed ? 0 : levelProgress.correctCount);
  }, [levelId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    return () => clearAdvanceTimer();
  }, [clearAdvanceTimer]);

  const loadNextQuestion = useCallback(() => {
    clearAdvanceTimer();
    const prevSig = getQuestionSignature(question);
    setQuestion(generateQuestion(levelId, prevSig));
    setWrongAttempts([]);
    setTwoDigitInput('');
    setSolvedAnswer(null);
    setFeedbackState('idle');
  }, [clearAdvanceTimer, levelId, question]);

  const handleSelectNumber = useCallback(
    (selected: number) => {
      if (solvedAnswer !== null || showVictoryModal) return;

      if (selected === question.answer) {
        setSolvedAnswer(selected);
        setFeedbackState('correct');

        onRecordAnswer(levelId, true);
        const nextSessionCount = Math.min(sessionCorrect + 1, REQUIRED_CORRECT_PER_LEVEL);
        setSessionCorrect(nextSessionCount);

        if (nextSessionCount >= REQUIRED_CORRECT_PER_LEVEL) {
          soundFX.levelComplete(soundEnabled);
          advanceTimerRef.current = window.setTimeout(() => {
            setShowVictoryModal(true);
          }, 900);
        } else {
          soundFX.correct(soundEnabled);
          advanceTimerRef.current = window.setTimeout(() => {
            loadNextQuestion();
          }, 1450);
        }
      } else {
        soundFX.wrong(soundEnabled);
        onRecordAnswer(levelId, false);
        setWrongAttempts((prev) => (prev.includes(selected) ? prev : [...prev, selected]));
        if (config.keypadMode !== 'range') {
          setTwoDigitInput('');
        }
        setFeedbackState('wrong');
        setShakeKey((k) => k + 1);
      }
    },
    [
      config.keypadMode,
      levelId,
      loadNextQuestion,
      onRecordAnswer,
      question.answer,
      sessionCorrect,
      showVictoryModal,
      solvedAnswer,
      soundEnabled,
    ]
  );

  const handleDigitPress = useCallback(
    (digit: string) => {
      if (solvedAnswer !== null || showVictoryModal) return;
      soundFX.tap(soundEnabled);
      setTwoDigitInput((prev) => (prev.length < 2 ? prev + digit : prev));
    },
    [solvedAnswer, showVictoryModal, soundEnabled]
  );

  const handleBackspace = useCallback(() => {
    if (solvedAnswer !== null || showVictoryModal) return;
    soundFX.tap(soundEnabled);
    setTwoDigitInput((prev) => prev.slice(0, -1));
  }, [solvedAnswer, showVictoryModal, soundEnabled]);

  const handleSubmitTwoDigit = useCallback(() => {
    const minLen = config.keypadMode === 'flex-digit' ? 1 : 2;
    if (twoDigitInput.length < minLen) return;
    handleSelectNumber(Number(twoDigitInput));
  }, [config.keypadMode, handleSelectNumber, twoDigitInput]);

  const handleReplay = () => {
    clearAdvanceTimer();
    setShowVictoryModal(false);
    setSessionCorrect(0);
    setWrongAttempts([]);
    setTwoDigitInput('');
    setSolvedAnswer(null);
    setFeedbackState('idle');
    setQuestion(generateQuestion(levelId, getQuestionSignature(question)));
  };

  const nextLevelId = (levelId < 12 ? levelId + 1 : null) as LevelId | null;
  const supportsObjectDotToggle = levelId === 1 || levelId === 6;

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Top Level Bar & 10-Star Tracker */}
      <section className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Peta Level</span>
          </button>

          <div>
            <div className="text-xs font-bold text-slate-500">
              SDN NGULING III · {config.shortTitle} · {config.gasingConcept}
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
              {config.title}
            </h1>
          </div>
        </div>

        {/* 10-Star Progress Tracker */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-1" aria-label={`Kemajuan ${sessionCorrect} dari 10 jawaban benar`}>
            {Array.from({ length: REQUIRED_CORRECT_PER_LEVEL }, (_, idx) => {
              const filled = idx < sessionCorrect;
              return (
                <Star
                  key={idx}
                  className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 ${
                    filled
                      ? 'text-amber-500 fill-amber-400 scale-105'
                      : 'text-slate-200 fill-slate-100'
                  }`}
                  aria-hidden="true"
                />
              );
            })}
          </div>
          <span className="font-display font-bold text-sm sm:text-base text-slate-800 tabular-nums whitespace-nowrap">
            {sessionCorrect} / {REQUIRED_CORRECT_PER_LEVEL} Benar
          </span>
        </div>
      </section>

      {/* Two-Zone Interactive Learning Stage */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left/Top Zone: Concrete Visual Stage */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 flex flex-col justify-between gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <span className="text-sm font-bold text-slate-700">
              Peraga Konkret GASING
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {supportsObjectDotToggle && (
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.tap(soundEnabled);
                      setVisualMode('object');
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      visualMode === 'object'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Gambar Benda
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.tap(soundEnabled);
                      setVisualMode('dot');
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      visualMode === 'dot'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Titik Warna
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  soundFX.tap(soundEnabled);
                  setShowNumbers((v) => !v);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                  showNumbers
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{showNumbers ? 'Tutup Bantuan Hitung' : 'Bantuan Hitung'}</span>
              </button>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center py-2">
            <ConcreteVisuals
              question={question}
              showNumbers={showNumbers || feedbackState === 'wrong'}
              visualMode={visualMode}
              isSolved={solvedAnswer !== null}
              onItemTap={() => soundFX.tap(soundEnabled)}
            />
          </div>

          <div className="min-h-[56px] flex items-center">
            {feedbackState === 'correct' && (
              <div className="w-full rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center justify-between gap-3 text-emerald-900">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
                  <span className="font-display font-bold text-base sm:text-lg">
                    Hebat! Jawabannya memang {question.answer}!
                  </span>
                </div>
                {sessionCorrect < REQUIRED_CORRECT_PER_LEVEL && (
                  <button
                    type="button"
                    onClick={loadNextQuestion}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Lanjut</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}

            {feedbackState === 'wrong' && (
              <div
                key={shakeKey}
                className="w-full rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 flex items-start gap-2.5 text-amber-950 animate-gentle-shake"
              >
                <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm">
                  <span className="font-bold">Yuk perhatikan lagi! </span>
                  <span>{question.hintText}</span>
                </div>
              </div>
            )}

            {feedbackState === 'idle' && (
              <div className="w-full rounded-2xl bg-slate-50 border border-slate-200/80 px-4 py-3 text-sm text-slate-600">
                Perhatikan peraga di atas atau klik <strong>Bantuan Hitung</strong>, lalu masukkan jawabanmu di sebelah kanan.
              </div>
            )}
          </div>
        </div>

        {/* Right/Bottom Zone: Question Prompt + Big Number Keypad */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4 text-center">
            <h2
              className={`font-display font-bold text-slate-900 leading-snug text-balance ${
                levelId === 12 ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-[26px]'
              }`}
            >
              {question.promptText}
            </h2>

            {/* Abstract Equation / Answer Display */}
            <div className="inline-flex items-center justify-center gap-2.5 sm:gap-3 px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 font-display text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums">
              {levelId === 1 && (
                <>
                  <span>Jumlah =</span>
                  <span
                    className={`min-w-[52px] px-3 py-1 rounded-xl border-2 ${
                      solvedAnswer !== null
                        ? 'bg-emerald-500 border-emerald-700 text-white'
                        : 'bg-white border-dashed border-sky-400 text-sky-600'
                    }`}
                  >
                    {solvedAnswer ?? '?'}
                  </span>
                </>
              )}
              {levelId === 2 && (
                <>
                  <span>{question.firstValue}</span>
                  <span className="text-slate-400">+</span>
                  <span>{question.secondValue}</span>
                  <span className="text-slate-400">=</span>
                  <span
                    className={`min-w-[52px] px-3 py-1 rounded-xl border-2 ${
                      solvedAnswer !== null
                        ? 'bg-emerald-500 border-emerald-700 text-white'
                        : 'bg-white border-dashed border-emerald-400 text-emerald-700'
                    }`}
                  >
                    {solvedAnswer ?? '?'}
                  </span>
                </>
              )}
              {levelId === 3 && (
                <>
                  <span>{question.firstValue}</span>
                  <span className="text-slate-400">+</span>
                  <span
                    className={`min-w-[52px] px-3 py-1 rounded-xl border-2 ${
                      solvedAnswer !== null
                        ? 'bg-amber-400 border-amber-600 text-amber-950'
                        : 'bg-white border-dashed border-amber-400 text-amber-700'
                    }`}
                  >
                    {solvedAnswer ?? '?'}
                  </span>
                  <span className="text-slate-400">=</span>
                  <span>10</span>
                </>
              )}
              {levelId === 4 && (
                <>
                  <span>10</span>
                  <span className="text-slate-400">+</span>
                  <span>{question.secondValue}</span>
                  <span className="text-slate-400">=</span>
                  <span
                    className={`min-w-[60px] px-3 py-1 rounded-xl border-2 ${
                      solvedAnswer !== null
                        ? 'bg-emerald-500 border-emerald-700 text-white'
                        : 'bg-white border-dashed border-rose-400 text-rose-700'
                    }`}
                  >
                    {solvedAnswer ?? '?'}
                  </span>
                </>
              )}
              {levelId === 5 && (
                <>
                  <span>{question.firstValue}</span>
                  <span className="text-slate-400">+</span>
                  <span>{question.secondValue}</span>
                  <span className="text-slate-400">=</span>
                  <span
                    className={`min-w-[60px] px-3 py-1 rounded-xl border-2 ${
                      solvedAnswer !== null
                        ? 'bg-emerald-500 border-emerald-700 text-white'
                        : 'bg-white border-dashed border-violet-400 text-violet-700'
                    }`}
                  >
                    {solvedAnswer ?? '?'}
                  </span>
                </>
              )}
              {levelId === 6 && (
                <>
                  <span>{question.firstValue}</span>
                  <span className="text-slate-400">−</span>
                  <span>{question.secondValue}</span>
                  <span className="text-slate-400">=</span>
                  <span
                    className={`min-w-[52px] px-3 py-1 rounded-xl border-2 ${
                      solvedAnswer !== null
                        ? 'bg-emerald-500 border-emerald-700 text-white'
                        : 'bg-white border-dashed border-teal-400 text-teal-700'
                    }`}
                  >
                    {solvedAnswer ?? '?'}
                  </span>
                </>
              )}
              {levelId === 7 && (
                <>
                  <span>{question.firstValue}</span>
                  <span className="text-slate-400">−</span>
                  <span>{question.secondValue}</span>
                  <span className="text-slate-400">=</span>
                  <span
                    className={`min-w-[52px] px-3 py-1 rounded-xl border-2 ${
                      solvedAnswer !== null
                        ? 'bg-emerald-500 border-emerald-700 text-white'
                        : 'bg-white border-dashed border-orange-400 text-orange-700'
                    }`}
                  >
                    {solvedAnswer ?? '?'}
                  </span>
                </>
              )}
              {(levelId === 8 || levelId === 9 || levelId === 10 || levelId === 11) && (
                <>
                  <span>
                    <span className="text-sky-600">{Math.floor(question.firstValue / 10)}</span>
                    <span className="text-emerald-600">{question.firstValue % 10}</span>
                  </span>
                  <span className="text-slate-400">
                    {levelId === 9 || levelId === 11 ? '−' : '+'}
                  </span>
                  <span>
                    <span className="text-sky-600">{Math.floor((question.secondValue ?? 0) / 10)}</span>
                    <span className="text-emerald-600">{(question.secondValue ?? 0) % 10}</span>
                  </span>
                  <span className="text-slate-400">=</span>
                  <div className="inline-flex items-center gap-1">
                    <span
                      className={`w-11 h-12 rounded-xl border-2 flex items-center justify-center ${
                        solvedAnswer !== null
                          ? 'bg-emerald-500 border-emerald-700 text-white'
                          : twoDigitInput[0]
                            ? 'bg-sky-100 border-sky-500 text-sky-800'
                            : 'bg-white border-dashed border-sky-400 text-sky-400'
                      }`}
                    >
                      {solvedAnswer !== null
                        ? Math.floor(solvedAnswer / 10)
                        : twoDigitInput[0] ?? '?'}
                    </span>
                    <span
                      className={`w-11 h-12 rounded-xl border-2 flex items-center justify-center ${
                        solvedAnswer !== null
                          ? 'bg-emerald-500 border-emerald-700 text-white'
                          : twoDigitInput[1]
                            ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
                            : 'bg-white border-dashed border-emerald-400 text-emerald-400'
                      }`}
                    >
                      {solvedAnswer !== null
                        ? solvedAnswer % 10
                        : twoDigitInput[1] ?? '?'}
                    </span>
                  </div>
                </>
              )}
              {levelId === 12 && (
                <>
                  <span className="text-2xl sm:text-3xl text-slate-600">Jawaban =</span>
                  <span
                    className={`min-w-[76px] px-3 py-1 rounded-xl border-2 ${
                      solvedAnswer !== null
                        ? 'bg-emerald-500 border-emerald-700 text-white'
                        : twoDigitInput
                          ? 'bg-green-100 border-green-500 text-green-900'
                          : 'bg-white border-dashed border-green-400 text-green-500'
                    }`}
                  >
                    {solvedAnswer ?? (twoDigitInput || '?')}
                  </span>
                </>
              )}
            </div>
          </div>

          <NumberKeypad
            mode={config.keypadMode}
            minNumber={config.keypadRange[0]}
            maxNumber={config.keypadRange[1]}
            disabledNumbers={wrongAttempts}
            correctAnswer={solvedAnswer}
            locked={solvedAnswer !== null || showVictoryModal}
            onSelect={handleSelectNumber}
            twoDigitValue={twoDigitInput}
            onDigitPress={handleDigitPress}
            onBackspace={handleBackspace}
            onSubmitTwoDigit={handleSubmitTwoDigit}
          />
        </div>
      </section>

      {/* Level Complete / Graduation Celebration Modal */}
      {showVictoryModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="victory-title"
        >
          <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full p-6 sm:p-8 text-center space-y-5 shadow-xl">
            <div className="mx-auto w-40 h-40 rounded-2xl overflow-hidden border border-amber-200 bg-amber-50 flex items-center justify-center">
              {!trophyImgFailed ? (
                <img
                  src="/src/assets/images/celebration_trophy_blocks_1797012892906.jpg"
                  alt="Piala bintang emas dan balok matematika"
                  referrerPolicy="no-referrer"
                  onError={() => setTrophyImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Star className="w-20 h-20 text-amber-500 fill-amber-400" aria-hidden="true" />
              )}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1.5">
                {levelId === 12 && <Award className="w-4 h-4 text-amber-500" aria-hidden="true" />}
                <span>
                  {levelId === 12
                    ? '120 dari 120 Bintang · Lulus Kelas 1 SD!'
                    : '10 dari 10 Jawaban Benar!'}
                </span>
              </div>
              <h2 id="victory-title" className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {levelId === 12
                  ? 'Selamat! Kamu Tuntas Semua 12 Level!'
                  : `Luar Biasa! ${config.shortTitle} Tuntas!`}
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                {levelId === 12
                  ? 'Kamu telah menamatkan seluruh materi Matematika GASING Kelas 1 SDN NGULING III: konsep konkret, pasangan 10, belasan, penjumlahan & pengurangan 2 digit, hingga soal cerita!'
                  : `Level ${levelId + 1} sekarang sudah terbuka dan siap kamu mainkan!`}
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              {nextLevelId ? (
                <button
                  type="button"
                  onClick={() => onSelectLevel(nextLevelId)}
                  className="w-full py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-lg shadow-[0_4px_0_0_#047857] active:translate-y-1 active:shadow-none transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Lanjut ke Level {nextLevelId}</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
              ) : null}

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Main Lagi</span>
                </button>
                <button
                  type="button"
                  onClick={onBackToMap}
                  className="py-3 px-4 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-800 font-semibold text-sm transition-colors cursor-pointer"
                >
                  Peta Level
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
