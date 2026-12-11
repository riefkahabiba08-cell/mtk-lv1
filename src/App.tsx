import { useCallback, useEffect, useState } from 'react';
import { GameStage } from './components/GameStage';
import { LevelMap } from './components/LevelMap';
import { TopBar } from './components/TopBar';
import {
  INITIAL_PROGRESS,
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
    return {
      1: parsed[1] ?? { ...INITIAL_PROGRESS[1] },
      2: parsed[2] ?? { ...INITIAL_PROGRESS[2] },
      3: parsed[3] ?? { ...INITIAL_PROGRESS[3] },
      4: parsed[4] ?? { ...INITIAL_PROGRESS[4] },
    };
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
  if (!progress[1].completed) return 1;
  if (!progress[2].completed) return 2;
  if (!progress[3].completed) return 3;
  return 4;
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
