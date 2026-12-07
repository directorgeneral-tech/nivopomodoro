export type Phase = 'focus' | 'shortBreak' | 'longBreak';

export type PresetKey = 'classic' | 'deep' | 'extended' | 'custom';

export type SoundType = 'bell' | 'pulse' | 'double';

export interface TimerPreset {
  key: PresetKey;
  name: string;
  subtitle: string;
  focusMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  cyclesBeforeLongBreak: number;
}

export interface BehaviorSettings {
  autoStartBreaks: boolean;
  autoStartFocus: boolean;
  soundEnabled: boolean;
  soundType: SoundType;
  soundVolume: number; // 0 to 1
  notificationsEnabled: boolean;
}
