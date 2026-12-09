import type { Phase } from '../types/pomodoro';

interface TimerRingProps {
  phase: Phase;
  remainingSeconds: number;
  totalSeconds: number;
  completedCycles: number;
  cyclesBeforeLongBreak: number;
  dailyBlocks: number;
  dailyMinutes: number;
  isRunning: boolean;
  onSelectPhase: (phase: Phase) => void;
  onStartPause: () => void;
  onReset: () => void;
  onSkip: () => void;
}

const RADIUS = 116;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const PHASE_LABELS: Record<Phase, string> = {
  focus: 'Enfoque',
  shortBreak: 'Descanso corto',
  longBreak: 'Descanso largo',
};

const PHASE_SUBTITLES: Record<Phase, string> = {
  focus: 'Bloque de enfoque',
  shortBreak: 'Descanso corto',
  longBreak: 'Descanso largo',
};

function formatTime(secs: number): string {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export function TimerRing({
  phase,
  remainingSeconds,
  totalSeconds,
  completedCycles,
  cyclesBeforeLongBreak,
  dailyBlocks,
  dailyMinutes,
  isRunning,
  onSelectPhase,
  onStartPause,
  onReset,
  onSkip,
}: TimerRingProps) {
  const remainingRatio = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;
  const strokeDashoffset = CIRCUMFERENCE * remainingRatio;
  const currentCycle = Math.min(completedCycles + 1, cyclesBeforeLongBreak);

  return (
    <div className="flex flex-col items-center gap-7 w-full">
      {/* Phase Selector */}
      <div
        className="inline-flex p-1 rounded-xl bg-[#112240] border border-[#1E2D4A]"
        role="tablist"
        aria-label="Fase del temporizador"
      >
        {(['focus', 'shortBreak', 'longBreak'] as Phase[]).map((p) => {
          const active = p === phase;
          return (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectPhase(p)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-[#1D3557] text-[#F8FAFC] shadow-sm'
                  : 'text-[#8892B0] hover:text-[#E2E8F0]'
              }`}
            >
              {PHASE_LABELS[p]}
            </button>
          );
        })}
      </div>

      {/* Circular Timer: White base ring progressively filling with Cyan (#00F5D4) */}
      <div className="relative flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 260 260" aria-hidden="true">
          <circle
            cx="130"
            cy="130"
            r={RADIUS}
            fill="none"
            stroke="#E2E8F0"
            strokeOpacity="0.22"
            strokeWidth="8"
          />
          <circle
            cx="130"
            cy="130"
            r={RADIUS}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="8"
          />
          <circle
            cx="130"
            cy="130"
            r={RADIUS}
            fill="none"
            stroke="#00F5D4"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            className="transition-[stroke-dashoffset] duration-500 ease-out"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8892B0] mb-1">
            {PHASE_SUBTITLES[phase]}
          </span>
          <div className="text-6xl sm:text-7xl font-semibold tracking-tight text-[#F8FAFC] tabular-nums">
            {formatTime(remainingSeconds)}
          </div>
          <div className="mt-3 text-xs text-[#8892B0] tabular-nums">
            Ciclo {currentCycle} de {cyclesBeforeLongBreak}
          </div>
        </div>
      </div>

      {/* 4-Block Cirillo Cycle Indicator */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-2.5" aria-label="Progreso del ciclo Pomodoro">
          {Array.from({ length: cyclesBeforeLongBreak }).map((_, i) => {
            const isDone = i < completedCycles;
            const isCurrent = i === completedCycles && phase === 'focus';
            return (
              <span
                key={i}
                className={`h-2.5 rounded-full transition-all ${
                  isDone
                    ? 'w-2.5 bg-[#E2E8F0]'
                    : isCurrent
                      ? 'w-7 bg-[#94A3B8]'
                      : 'w-2.5 bg-[#1E2D4A]'
                }`}
              />
            );
          })}
        </div>
        <span className="text-xs text-[#64748B]">
          {cyclesBeforeLongBreak} bloques de enfoque antes del descanso largo
        </span>
        <span className="text-xs text-[#8892B0] tabular-nums">
          Hoy: {dailyBlocks} {dailyBlocks === 1 ? 'bloque' : 'bloques'} · {dailyMinutes} min
        </span>
      </div>

      {/* Controls — Primary CTA exclusively uses #00F5D4 */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onReset}
          className="px-4 py-3 rounded-xl text-xs font-medium text-[#94A3B8] hover:text-[#E2E8F0] bg-[#112240] hover:bg-[#172A45] border border-[#1E2D4A] transition-colors cursor-pointer"
        >
          Reiniciar
        </button>

        <button
          type="button"
          onClick={onStartPause}
          className="px-8 py-3 rounded-xl text-sm font-semibold bg-[#00F5D4] text-[#0A192F] hover:brightness-110 active:scale-[0.98] transition-all shadow-lg shadow-[#00F5D4]/10 min-w-[144px] cursor-pointer"
        >
          {isRunning ? 'Pausar' : 'Iniciar'}
        </button>

        <button
          type="button"
          onClick={onSkip}
          className="px-4 py-3 rounded-xl text-xs font-medium text-[#94A3B8] hover:text-[#E2E8F0] bg-[#112240] hover:bg-[#172A45] border border-[#1E2D4A] transition-colors cursor-pointer"
        >
          Saltar
        </button>
      </div>
    </div>
  );
}
