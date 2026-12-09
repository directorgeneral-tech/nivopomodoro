import { BookOpen, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';

interface HeaderProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenGuide: () => void;
  onOpenSettings: () => void;
}

export function Header({
  soundEnabled,
  onToggleSound,
  onOpenGuide,
  onOpenSettings,
}: HeaderProps) {
  return (
    <header className="w-full max-w-3xl mx-auto px-6 pt-6 pb-4 flex items-center justify-between border-b border-[#1E2D4A]">
      <div className="flex items-center gap-3">
        <img
          src="/nivonode-logo.png"
          alt="NIVONODE"
          className="h-5 w-auto object-contain select-none"
        />
        <span className="h-4 w-px bg-[#233554]" aria-hidden="true" />
        <span className="text-sm font-medium tracking-wide text-[#CBD5E1]">NIVOPomodoro</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleSound}
          className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[#112240] border border-[#1E2D4A] transition-colors flex items-center gap-1.5 cursor-pointer"
          title={soundEnabled ? 'Silenciar alertas' : 'Activar alertas sonoras'}
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5" />
          ) : (
            <VolumeX className="w-3.5 h-3.5" />
          )}
          <span className="hidden sm:inline">{soundEnabled ? 'Sonido activo' : 'Silencio'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenGuide}
          className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[#112240] border border-[#1E2D4A] transition-colors flex items-center gap-1.5 cursor-pointer"
          title="Guía de uso, metodología e instalación PWA"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Guía</span>
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[#112240] border border-[#1E2D4A] transition-colors flex items-center gap-1.5 cursor-pointer"
          title="Ajustes de comportamiento"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Ajustes</span>
        </button>
      </div>
    </header>
  );
}
