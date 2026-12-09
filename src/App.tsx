import { useCallback, useEffect, useState } from 'react';
import { CompletionToast } from './components/CompletionToast';
import { CustomTimesPanel } from './components/CustomTimesPanel';
import { GuideModal } from './components/GuideModal';
import { Header } from './components/Header';
import { PresetSelector } from './components/PresetSelector';
import { RoundCelebrationModal } from './components/RoundCelebrationModal';
import { SettingsModal } from './components/SettingsModal';
import { TimerRing } from './components/TimerRing';
import { DEFAULT_BEHAVIOR_SETTINGS, DEFAULT_PRESETS } from './data/mockPresets';
import type { BehaviorSettings, Phase, PresetKey, TimerPreset } from './types/pomodoro';
import { initAnalytics, trackEvent } from './utils/analytics';
import { loadDailyStats, recordFocusBlock, type DailyStats } from './utils/dailyStats';
import { playAlertSound } from './utils/sound';

function getPhaseMinutes(preset: TimerPreset, phase: Phase): number {
  if (phase === 'focus') return preset.focusMinutes;
  if (phase === 'shortBreak') return preset.shortBreakMinutes;
  return preset.longBreakMinutes;
}

export function App() {
  const [presets, setPresets] = useState<Record<PresetKey, TimerPreset>>(DEFAULT_PRESETS);
  const [activePresetKey, setActivePresetKey] = useState<PresetKey>('classic');
  const [phase, setPhase] = useState<Phase>('focus');
  const [completedCycles, setCompletedCycles] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(
    DEFAULT_PRESETS.classic.focusMinutes * 60,
  );
  const [isRunning, setIsRunning] = useState(false);

  const [behaviorSettings, setBehaviorSettings] = useState<BehaviorSettings>(
    DEFAULT_BEHAVIOR_SETTINGS,
  );
  const [showCustomTimes, setShowCustomTimes] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [dailyStats, setDailyStats] = useState<DailyStats>(() => loadDailyStats());
  const [toastMessage, setToastMessage] = useState<{ title: string; body: string } | null>(null);

  const activeConfig = presets[activePresetKey];
  const totalSeconds = getPhaseMinutes(activeConfig, phase) * 60;

  useEffect(() => {
    initAnalytics();
  }, []);

  // Update browser tab title with live countdown
  useEffect(() => {
    const mins = Math.floor(remainingSeconds / 60)
      .toString()
      .padStart(2, '0');
    const secs = (remainingSeconds % 60).toString().padStart(2, '0');
    const phaseText =
      phase === 'focus' ? 'Enfoque' : phase === 'shortBreak' ? 'Descanso' : 'Descanso largo';
    document.title = isRunning ? `${mins}:${secs} · ${phaseText} | NIVOPomodoro` : 'NIVOPomodoro | NIVONODE';
  }, [remainingSeconds, phase, isRunning]);

  const notifyPhaseComplete = useCallback(
    (finishedPhase: Phase, nextPhase: Phase, nextCompletedCycles: number) => {
      if (behaviorSettings.soundEnabled) {
        playAlertSound(behaviorSettings.soundType, behaviorSettings.soundVolume);
      }

      const title =
        finishedPhase === 'focus' ? 'Bloque de enfoque completado' : 'Descanso terminado';
      const body =
        finishedPhase === 'focus'
          ? nextPhase === 'longBreak'
            ? `Completaste ${activeConfig.cyclesBeforeLongBreak} bloques. Toma ${activeConfig.longBreakMinutes} min de descanso largo.`
            : `Toma ${activeConfig.shortBreakMinutes} min de descanso corto (Ciclo ${nextCompletedCycles} de ${activeConfig.cyclesBeforeLongBreak} listo).`
          : 'Listo para iniciar el siguiente bloque de enfoque.';

      setToastMessage({ title, body });

      if (
        behaviorSettings.notificationsEnabled &&
        typeof Notification !== 'undefined' &&
        Notification.permission === 'granted'
      ) {
        new Notification('NIVOPomodoro', { body, icon: '/favicon.svg' });
      }
    },
    [behaviorSettings, activeConfig],
  );

  const advanceToNextPhase = useCallback(
    (fromTimerCompletion: boolean) => {
      let nextPhase: Phase = 'focus';
      let nextCompletedCycles = completedCycles;

      if (phase === 'focus') {
        nextCompletedCycles = completedCycles + 1;
        if (nextCompletedCycles >= activeConfig.cyclesBeforeLongBreak) {
          nextPhase = 'longBreak';
        } else {
          nextPhase = 'shortBreak';
        }
      } else {
        if (phase === 'longBreak') {
          nextCompletedCycles = 0;
        }
        nextPhase = 'focus';
      }

      const nextSeconds = getPhaseMinutes(activeConfig, nextPhase) * 60;
      setCompletedCycles(nextCompletedCycles);
      setPhase(nextPhase);
      setRemainingSeconds(nextSeconds);

      if (fromTimerCompletion) {
        if (phase === 'focus') {
          const updatedStats = recordFocusBlock(activeConfig.focusMinutes);
          setDailyStats(updatedStats);
          if (nextPhase === 'longBreak') {
            setShowCelebration(true);
          }
        }
        trackEvent('block_completed', {
          finished_phase: phase,
          next_phase: nextPhase,
          cycle: nextCompletedCycles,
          preset: activePresetKey,
        });
        notifyPhaseComplete(phase, nextPhase, nextCompletedCycles);
        const shouldAutoStart =
          nextPhase === 'focus'
            ? behaviorSettings.autoStartFocus
            : behaviorSettings.autoStartBreaks;
        setIsRunning(shouldAutoStart);
      } else {
        trackEvent('timer_skipped', {
          phase,
          preset: activePresetKey,
        });
        setIsRunning(false);
      }
    },
    [phase, completedCycles, activeConfig, activePresetKey, behaviorSettings, notifyPhaseComplete],
  );

  // Countdown tick
  useEffect(() => {
    if (!isRunning) return;

    const intervalId = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(intervalId);
          advanceToNextPhase(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isRunning, advanceToNextPhase]);

  const handleSelectPhase = (nextPhase: Phase) => {
    setIsRunning(false);
    setPhase(nextPhase);
    setRemainingSeconds(getPhaseMinutes(activeConfig, nextPhase) * 60);
  };

  const handleReset = () => {
    trackEvent('timer_reset', { phase, preset: activePresetKey });
    setIsRunning(false);
    setRemainingSeconds(getPhaseMinutes(activeConfig, phase) * 60);
  };

  const handleSelectPreset = (key: PresetKey) => {
    setActivePresetKey(key);
    if (key === 'custom') {
      setShowCustomTimes(true);
      return;
    }
    trackEvent('preset_selected', {
      preset: key,
      focus_minutes: presets[key].focusMinutes,
    });
    setShowCustomTimes(false);
    setIsRunning(false);
    setCompletedCycles(0);
    setPhase('focus');
    setRemainingSeconds(presets[key].focusMinutes * 60);
  };

  const handleApplyCustomTimes = (values: {
    focusMinutes: number;
    shortBreakMinutes: number;
    longBreakMinutes: number;
    cyclesBeforeLongBreak: number;
  }) => {
    const updatedCustom: TimerPreset = {
      ...presets.custom,
      ...values,
    };
    trackEvent('preset_selected', {
      preset: 'custom',
      focus_minutes: updatedCustom.focusMinutes,
      short_break_minutes: updatedCustom.shortBreakMinutes,
      long_break_minutes: updatedCustom.longBreakMinutes,
    });
    setPresets((prev) => ({ ...prev, custom: updatedCustom }));
    setActivePresetKey('custom');
    setShowCustomTimes(false);
    setIsRunning(false);
    setCompletedCycles(0);
    setPhase('focus');
    setRemainingSeconds(updatedCustom.focusMinutes * 60);
  };

  return (
    <div className="min-h-screen bg-[#0A192F] text-[#E2E8F0] flex flex-col justify-between selection:bg-[#00F5D4]/20 selection:text-[#00F5D4]">
      <Header
        soundEnabled={behaviorSettings.soundEnabled}
        onToggleSound={() =>
          setBehaviorSettings((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
        }
        onOpenGuide={() => {
          setShowGuideModal(true);
          trackEvent('guide_opened');
        }}
        onOpenSettings={() => setShowSettingsModal(true)}
      />

      <main className="flex-1 w-full max-w-2xl mx-auto px-6 py-8 flex flex-col items-center justify-center gap-8">
        <TimerRing
          phase={phase}
          remainingSeconds={remainingSeconds}
          totalSeconds={totalSeconds}
          completedCycles={completedCycles}
          cyclesBeforeLongBreak={activeConfig.cyclesBeforeLongBreak}
          dailyBlocks={dailyStats.blocks}
          dailyMinutes={dailyStats.minutes}
          isRunning={isRunning}
          onSelectPhase={handleSelectPhase}
          onStartPause={() => {
            setIsRunning((prev) => {
              const next = !prev;
              trackEvent(next ? 'timer_started' : 'timer_paused', {
                phase,
                preset: activePresetKey,
                remaining_seconds: remainingSeconds,
              });
              return next;
            });
          }}
          onReset={handleReset}
          onSkip={() => advanceToNextPhase(false)}
        />

        <PresetSelector
          presets={presets}
          activePresetKey={activePresetKey}
          activeConfig={activeConfig}
          onSelectPreset={handleSelectPreset}
        />

        {showCustomTimes && (
          <CustomTimesPanel
            initialValues={presets.custom}
            onApply={handleApplyCustomTimes}
            onClose={() => setShowCustomTimes(false)}
          />
        )}
      </main>

      <footer className="w-full max-w-3xl mx-auto px-6 py-4 border-t border-[#1E2D4A] flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
        <span>NIVONODE · Automatiza hoy. Escala mañana.</span>
        <span>pomodoro.nivonode.com.mx</span>
      </footer>

      {showGuideModal && <GuideModal onClose={() => setShowGuideModal(false)} />}

      {showSettingsModal && (
        <SettingsModal
          settings={behaviorSettings}
          onChange={(next) => {
            setBehaviorSettings(next);
            trackEvent('settings_changed', {
              auto_start_breaks: next.autoStartBreaks,
              auto_start_focus: next.autoStartFocus,
              sound_enabled: next.soundEnabled,
              sound_type: next.soundType,
              notifications_enabled: next.notificationsEnabled,
            });
          }}
          onClose={() => setShowSettingsModal(false)}
        />
      )}

      {toastMessage && (
        <CompletionToast
          title={toastMessage.title}
          body={toastMessage.body}
          onDismiss={() => setToastMessage(null)}
        />
      )}

      {showCelebration && (
        <RoundCelebrationModal
          cyclesCount={activeConfig.cyclesBeforeLongBreak}
          longBreakMinutes={activeConfig.longBreakMinutes}
          dailyBlocks={dailyStats.blocks}
          dailyMinutes={dailyStats.minutes}
          onStartLongBreak={() => {
            setShowCelebration(false);
            setIsRunning(true);
          }}
          onClose={() => setShowCelebration(false)}
        />
      )}
    </div>
  );
}

export default App;
