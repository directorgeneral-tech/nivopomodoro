import { useState } from 'react';
import type { TimerPreset } from '../types/pomodoro';

interface CustomTimesPanelProps {
  initialValues: TimerPreset;
  onApply: (values: {
    focusMinutes: number;
    shortBreakMinutes: number;
    longBreakMinutes: number;
    cyclesBeforeLongBreak: number;
  }) => void;
  onClose: () => void;
}

export function CustomTimesPanel({ initialValues, onApply, onClose }: CustomTimesPanelProps) {
  const [focusMinutes, setFocusMinutes] = useState(initialValues.focusMinutes);
  const [shortBreakMinutes, setShortBreakMinutes] = useState(initialValues.shortBreakMinutes);
  const [longBreakMinutes, setLongBreakMinutes] = useState(initialValues.longBreakMinutes);
  const [cyclesBeforeLongBreak, setCyclesBeforeLongBreak] = useState(
    initialValues.cyclesBeforeLongBreak,
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApply({
      focusMinutes: Math.max(1, Math.min(120, Number(focusMinutes) || 25)),
      shortBreakMinutes: Math.max(1, Math.min(45, Number(shortBreakMinutes) || 5)),
      longBreakMinutes: Math.max(5, Math.min(60, Number(longBreakMinutes) || 15)),
      cyclesBeforeLongBreak: Math.max(2, Math.min(8, Number(cyclesBeforeLongBreak) || 4)),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl p-5 rounded-2xl bg-[#112240] border border-[#233554] space-y-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-[#F8FAFC]">Tiempos personalizados</h3>
          <p className="text-xs text-[#8892B0] mt-0.5">
            Ajusta la duración de cada bloque según tu ritmo de trabajo.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-[#8892B0] hover:text-[#E2E8F0] cursor-pointer"
        >
          Cerrar
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <label className="block">
          <span className="text-xs text-[#8892B0] block mb-1">Enfoque (min)</span>
          <input
            type="number"
            min={1}
            max={120}
            value={focusMinutes}
            onChange={(e) => setFocusMinutes(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-lg bg-[#0A192F] border border-[#233554] text-sm text-[#F8FAFC] tabular-nums focus:outline-none focus:border-[#64748B]"
          />
        </label>

        <label className="block">
          <span className="text-xs text-[#8892B0] block mb-1">Descanso corto</span>
          <input
            type="number"
            min={1}
            max={45}
            value={shortBreakMinutes}
            onChange={(e) => setShortBreakMinutes(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-lg bg-[#0A192F] border border-[#233554] text-sm text-[#F8FAFC] tabular-nums focus:outline-none focus:border-[#64748B]"
          />
        </label>

        <label className="block">
          <span className="text-xs text-[#8892B0] block mb-1">Descanso largo</span>
          <input
            type="number"
            min={5}
            max={60}
            value={longBreakMinutes}
            onChange={(e) => setLongBreakMinutes(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-lg bg-[#0A192F] border border-[#233554] text-sm text-[#F8FAFC] tabular-nums focus:outline-none focus:border-[#64748B]"
          />
        </label>

        <label className="block">
          <span className="text-xs text-[#8892B0] block mb-1">Ciclos / ronda</span>
          <input
            type="number"
            min={2}
            max={8}
            value={cyclesBeforeLongBreak}
            onChange={(e) => setCyclesBeforeLongBreak(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-lg bg-[#0A192F] border border-[#233554] text-sm text-[#F8FAFC] tabular-nums focus:outline-none focus:border-[#64748B]"
          />
        </label>
      </div>

      <div className="flex justify-end pt-2 border-t border-[#1E2D4A]">
        <button
          type="submit"
          className="px-4 py-2 rounded-lg text-xs font-medium bg-[#1D3557] hover:bg-[#274775] text-[#F8FAFC] border border-[#334155] transition-colors cursor-pointer"
        >
          Aplicar tiempos
        </button>
      </div>
    </form>
  );
}
