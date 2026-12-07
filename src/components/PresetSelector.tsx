import type { PresetKey, TimerPreset } from '../types/pomodoro';

interface PresetSelectorProps {
  presets: Record<PresetKey, TimerPreset>;
  activePresetKey: PresetKey;
  activeConfig: TimerPreset;
  onSelectPreset: (key: PresetKey) => void;
}

export function PresetSelector({
  presets,
  activePresetKey,
  activeConfig,
  onSelectPreset,
}: PresetSelectorProps) {
  const orderedKeys: PresetKey[] = ['classic', 'deep', 'extended', 'custom'];

  return (
    <section className="w-full max-w-xl pt-5 border-t border-[#1E2D4A]">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-medium uppercase tracking-wider text-[#8892B0]">
          Estilo de trabajo
        </h2>
        <span className="text-xs text-[#CBD5E1] tabular-nums">
          {activeConfig.focusMinutes} min · {activeConfig.shortBreakMinutes} min ·{' '}
          {activeConfig.longBreakMinutes} min
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {orderedKeys.map((key) => {
          const item = presets[key];
          const active = key === activePresetKey;
          const subtitle =
            key === 'custom'
              ? active
                ? `${activeConfig.focusMinutes} / ${activeConfig.shortBreakMinutes} · ${activeConfig.longBreakMinutes}m`
                : item.subtitle
              : item.subtitle;

          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectPreset(key)}
              className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                active
                  ? 'border-[#64748B] bg-[#112240]'
                  : 'border-[#1E2D4A] bg-[#0D1E36] hover:bg-[#112240]'
              }`}
            >
              <div className={`text-xs font-semibold ${active ? 'text-[#F8FAFC]' : 'text-[#CBD5E1]'}`}>
                {item.name}
              </div>
              <div className="text-xs text-[#8892B0] mt-0.5 tabular-nums">{subtitle}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
