interface RoundCelebrationModalProps {
  cyclesCount: number;
  longBreakMinutes: number;
  dailyBlocks: number;
  dailyMinutes: number;
  onStartLongBreak: () => void;
  onClose: () => void;
}

export function RoundCelebrationModal({
  cyclesCount,
  longBreakMinutes,
  dailyBlocks,
  dailyMinutes,
  onStartLongBreak,
  onClose,
}: RoundCelebrationModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060E1B]/80 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-title"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-[#0A192F] border border-[#233554] p-7 sm:p-8 text-center shadow-2xl">
        {/* Left geometric firework bursts */}
        <svg
          className="spark-left absolute left-3 sm:left-5 top-5 w-20 h-20 pointer-events-none"
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="40" cy="40" r="3" fill="#00F5D4" />
          <path
            d="M40 12V24M40 56V68M12 40H24M56 40H68M20 20L29 29M51 51L60 60M60 20L51 29M29 51L20 60"
            stroke="#00F5D4"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="22" cy="14" r="2" fill="#E2E8F0" />
          <circle cx="62" cy="28" r="2" fill="#E2E8F0" />
          <circle cx="18" cy="54" r="1.8" fill="#00F5D4" />
        </svg>

        <svg
          className="spark-left spark-delay absolute left-6 sm:left-10 bottom-5 w-14 h-14 pointer-events-none"
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 16V28M40 52V64M16 40H28M52 40H64M23 23L31 31M49 49L57 57"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="40" cy="40" r="2.5" fill="#00F5D4" />
        </svg>

        {/* Right geometric firework bursts */}
        <svg
          className="spark-right absolute right-3 sm:right-5 top-5 w-20 h-20 pointer-events-none"
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="40" cy="40" r="3" fill="#00F5D4" />
          <path
            d="M40 12V24M40 56V68M12 40H24M56 40H68M20 20L29 29M51 51L60 60M60 20L51 29M29 51L20 60"
            stroke="#00F5D4"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="58" cy="14" r="2" fill="#E2E8F0" />
          <circle cx="18" cy="28" r="2" fill="#E2E8F0" />
          <circle cx="62" cy="54" r="1.8" fill="#00F5D4" />
        </svg>

        <svg
          className="spark-right spark-delay absolute right-6 sm:right-10 bottom-5 w-14 h-14 pointer-events-none"
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 16V28M40 52V64M16 40H28M52 40H64M23 23L31 31M49 49L57 57"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="40" cy="40" r="2.5" fill="#00F5D4" />
        </svg>

        {/* Center Content */}
        <div className="relative z-10 flex flex-col items-center gap-3">
          <span className="badge-pulse inline-flex items-center px-3 py-1 rounded-full bg-[#112240] border border-[#233554] text-xs font-medium text-[#00F5D4] tracking-wide uppercase tabular-nums">
            Ronda {cyclesCount} / {cyclesCount} completada
          </span>

          <h2
            id="celebration-title"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]"
          >
            Felicitaciones
          </h2>

          <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
            Completaste una ronda completa de enfoque. Es momento de tomar tu descanso largo de{' '}
            <span className="font-semibold text-[#F8FAFC] tabular-nums">
              {longBreakMinutes} min
            </span>
            .
          </p>

          <div className="mt-1 px-4 py-2 rounded-xl bg-[#112240] border border-[#1E2D4A] text-xs text-[#94A3B8] tabular-nums">
            Hoy acumulas:{' '}
            <span className="font-semibold text-[#F8FAFC]">
              {dailyBlocks} {dailyBlocks === 1 ? 'bloque' : 'bloques'} · {dailyMinutes} min
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onStartLongBreak}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#00F5D4] text-[#0A192F] hover:brightness-110 transition-all cursor-pointer"
            >
              Iniciar descanso largo
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-medium bg-[#112240] text-[#CBD5E1] border border-[#1E2D4A] hover:bg-[#172A45] transition-colors cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
