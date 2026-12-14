import { useCallback, useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { GameStage } from './components/GameStage';
import { LevelMap } from './components/LevelMap';
import { TopBar } from './components/TopBar';
import {
  INITIAL_PROGRESS,
  LEVEL_CONFIGS,
  LEVEL_IDS,
  LevelId,
  ProgressMap,
  REQUIRED_CORRECT_PER_LEVEL,
} from './types/gasing';

const STORAGE_KEY = 'matematika_gasing_k1_progress_v1';
const SOUND_STORAGE_KEY = 'matematika_gasing_k1_sound_v1';

function loadProgress(): ProgressMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressMap>;
    const merged = { ...INITIAL_PROGRESS };
    for (const id of LEVEL_IDS) {
      if (parsed[id]) {
        merged[id] = {
          correctCount: parsed[id]?.correctCount ?? 0,
          attemptsCount: parsed[id]?.attemptsCount ?? 0,
          completed: Boolean(parsed[id]?.completed),
        };
      }
    }
    return merged;
  } catch {
    return INITIAL_PROGRESS;
  }
}

function loadSoundPref(): boolean {
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

function computeUnlockedMaxLevel(progress: ProgressMap): LevelId {
  for (const id of LEVEL_IDS) {
    if (!progress[id].completed) {
      return id;
    }
  }
  return 12;
}

export default function App() {
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress());
  const [activeView, setActiveView] = useState<'map' | LevelId>('map');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundPref());

  const unlockedMaxLevel = computeUnlockedMaxLevel(progress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota / privacy mode failures
    }
  }, [progress]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, String(soundEnabled));
    } catch {
      // Ignore storage failures
    }
  }, [soundEnabled]);

  const handleNavigate = useCallback(
    (view: 'map' | LevelId) => {
      if (view !== 'map' && view > unlockedMaxLevel) {
        return;
      }
      setActiveView(view);
    },
    [unlockedMaxLevel]
  );

  const handleRecordAnswer = useCallback(
    (levelId: LevelId, isCorrect: boolean): number => {
      let updatedCorrect = progress[levelId].correctCount;
      setProgress((prev) => {
        const current = prev[levelId];
        const nextCorrect = isCorrect
          ? Math.min(current.correctCount + 1, REQUIRED_CORRECT_PER_LEVEL)
          : current.correctCount;
        updatedCorrect = nextCorrect;
        const nextCompleted =
          current.completed || nextCorrect >= REQUIRED_CORRECT_PER_LEVEL;

        return {
          ...prev,
          [levelId]: {
            correctCount: nextCorrect,
            attemptsCount: current.attemptsCount + 1,
            completed: nextCompleted,
          },
        };
      });
      return isCorrect
        ? Math.min(progress[levelId].correctCount + 1, REQUIRED_CORRECT_PER_LEVEL)
        : updatedCorrect;
    },
    [progress]
  );

  const handleResetProgress = useCallback(() => {
    setProgress(INITIAL_PROGRESS);
    setActiveView('map');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-slate-900">
      <TopBar
        activeView={activeView}
        unlockedMaxLevel={unlockedMaxLevel}
        soundEnabled={soundEnabled}
        onNavigate={handleNavigate}
        onToggleSound={() => setSoundEnabled((s) => !s)}
      />

      {/* Responsive Mobile/Tablet Level Strip (non-sticky) */}
      <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-2.5 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          <button
            type="button"
            onClick={() => handleNavigate('map')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'map'
                ? 'bg-sky-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Peta Level
          </button>
          {LEVEL_CONFIGS.map((lvl) => {
            const isUnlocked = lvl.id <= unlockedMaxLevel;
            const isActive = activeView === lvl.id;
            return (
              <button
                key={lvl.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => handleNavigate(lvl.id)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-sky-600 text-white cursor-pointer'
                    : isUnlocked
                      ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer'
                      : 'bg-slate-50 text-slate-400 cursor-not-allowed'
                }`}
              >
                {!isUnlocked && <Lock className="w-3 h-3" aria-hidden="true" />}
                <span>Lv {lvl.id}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeView === 'map' ? (
        <LevelMap
          progress={progress}
          unlockedMaxLevel={unlockedMaxLevel}
          onSelectLevel={(id) => handleNavigate(id)}
          onResetProgress={handleResetProgress}
        />
      ) : (
        <GameStage
          levelId={activeView}
          levelProgress={progress[activeView]}
          soundEnabled={soundEnabled}
          onBackToMap={() => setActiveView('map')}
          onRecordAnswer={handleRecordAnswer}
          onSelectLevel={(id) => setActiveView(id)}
        />
      )}
    </div>
  );
}
