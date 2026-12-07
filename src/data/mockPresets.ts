import type { BehaviorSettings, PresetKey, TimerPreset } from '../types/pomodoro';

export const DEFAULT_PRESETS: Record<PresetKey, TimerPreset> = {
  classic: {
    key: 'classic',
    name: 'Clásico',
    subtitle: '25 / 5 · 15m',
    focusMinutes: 25,
    shortBreakMinutes: 5,
    longBreakMinutes: 15,
    cyclesBeforeLongBreak: 4,
  },
  deep: {
    key: 'deep',
    name: 'Flujo Profundo',
    subtitle: '50 / 10 · 20m',
    focusMinutes: 50,
    shortBreakMinutes: 10,
    longBreakMinutes: 20,
    cyclesBeforeLongBreak: 4,
  },
  extended: {
    key: 'extended',
    name: 'Extendido',
    subtitle: '50 / 15 · 30m',
    focusMinutes: 50,
    shortBreakMinutes: 15,
    longBreakMinutes: 30,
    cyclesBeforeLongBreak: 4,
  },
  custom: {
    key: 'custom',
    name: 'Personalizado',
    subtitle: 'A tu medida',
    focusMinutes: 30,
    shortBreakMinutes: 5,
    longBreakMinutes: 20,
    cyclesBeforeLongBreak: 4,
  },
};

export const DEFAULT_BEHAVIOR_SETTINGS: BehaviorSettings = {
  autoStartBreaks: false,
  autoStartFocus: false,
  soundEnabled: true,
  soundType: 'bell',
  soundVolume: 0.7,
  notificationsEnabled: false,
};
