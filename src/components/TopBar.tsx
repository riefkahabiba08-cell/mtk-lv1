import React from 'react';
import { Lock, Volume2, VolumeX } from 'lucide-react';
import { LEVEL_CONFIGS, LevelId } from '../types/gasing';

interface TopBarProps {
  activeView: 'map' | LevelId;
  unlockedMaxLevel: LevelId;
  soundEnabled: boolean;
  onNavigate: (view: 'map' | LevelId) => void;
  onToggleSound: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  unlockedMaxLevel,
  soundEnabled,
  onNavigate,
  onToggleSound,
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('map')}
          className="font-display text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-slate-900 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Matematika GASING
        </button>

        {/* Zone 2: Concise single-line nav links (Level 1 - Level 8) */}
        <nav
          className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-xs xl:text-sm font-semibold text-slate-600"
          aria-label="Navigasi Level"
        >
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'map'
                ? 'text-slate-900 border-sky-600'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Peta
          </button>
          {LEVEL_CONFIGS.map((lvl) => {
            const isUnlocked = lvl.id <= unlockedMaxLevel;
            const isActive = activeView === lvl.id;
            return (
              <button
                key={lvl.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => isUnlocked && onNavigate(lvl.id)}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'text-slate-900 border-sky-600 cursor-pointer'
                    : isUnlocked
                      ? 'border-transparent hover:text-slate-900 cursor-pointer'
                      : 'border-transparent text-slate-400 cursor-not-allowed'
                }`}
                title={
                  isUnlocked
                    ? `${lvl.shortTitle}: ${lvl.title}`
                    : `Selesaikan Level ${lvl.id - 1} terlebih dahulu`
                }
              >
                {!isUnlocked && <Lock className="w-3 h-3" aria-hidden="true" />}
                <span>Lv {lvl.id}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-sky-600" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-500" aria-hidden="true" />
            )}
            <span>{soundEnabled ? 'Suara Nyala' : 'Suara Mati'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
