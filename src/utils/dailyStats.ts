export interface DailyStats {
  date: string;
  blocks: number;
  minutes: number;
}

const STORAGE_KEY = 'nivopomodoro_daily_stats';

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadDailyStats(): DailyStats {
  const today = getTodayKey();
  if (typeof window === 'undefined') {
    return { date: today, blocks: 0, minutes: 0 };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { date: today, blocks: 0, minutes: 0 };
    const parsed = JSON.parse(raw) as DailyStats;
    if (parsed.date !== today) {
      return { date: today, blocks: 0, minutes: 0 };
    }
    return {
      date: today,
      blocks: Number(parsed.blocks) || 0,
      minutes: Number(parsed.minutes) || 0,
    };
  } catch {
    return { date: today, blocks: 0, minutes: 0 };
  }
}

export function recordFocusBlock(focusMinutes: number): DailyStats {
  const current = loadDailyStats();
  const updated: DailyStats = {
    date: current.date,
    blocks: current.blocks + 1,
    minutes: current.minutes + focusMinutes,
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}
