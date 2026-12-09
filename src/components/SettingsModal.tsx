import { Volume2, X } from 'lucide-react';
import { useState } from 'react';
import type { BehaviorSettings, SoundType } from '../types/pomodoro';
import { playAlertSound } from '../utils/sound';

interface SettingsModalProps {
  settings: BehaviorSettings;
  onChange: (next: BehaviorSettings) => void;
  onClose: () => void;
}

const SOUND_OPTIONS: { value: SoundType; label: string }[] = [
  { value: 'bell', label: 'Campana (3 toques)' },
  { value: 'pulse', label: 'Pulso digital (3 toques)' },
  { value: 'double', label: 'Tono agudo (3 toques)' },
];

export function SettingsModal({ settings, onChange, onClose }: SettingsModalProps) {
  const isNotificationSupported = typeof Notification !== 'undefined';
  const initialBlocked = isNotificationSupported && Notification.permission === 'denied';
  const [notificationHint, setNotificationHint] = useState<string | null>(
    !isNotificationSupported
      ? 'Tu navegador actual no soporta notificaciones del sistema; el aviso visual dentro de la app seguirá funcionando.'
      : initialBlocked
        ? 'Las notificaciones están bloqueadas en tu navegador. Actívalas en el candado junto a la URL (pomodoro.nivonode.com.mx). El aviso visual dentro de la app seguirá funcionando.'
        : null,
  );

  const handleToggleNotifications = async () => {
    if (!settings.notificationsEnabled) {
      if (!isNotificationSupported) {
        setNotificationHint(
          'Tu navegador actual no soporta notificaciones del sistema; el aviso visual dentro de la app seguirá funcionando.',
        );
        return;
      }
      if (Notification.permission === 'default') {
        const perm = await Notification.requestPermission();
        if (perm !== 'granted') {
          setNotificationHint(
            'Permiso no concedido. Actívalas en el candado junto a la URL si deseas avisos de Windows. El aviso visual dentro de la app seguirá funcionando.',
          );
          return;
        }
      } else if (Notification.permission === 'denied') {
        setNotificationHint(
          'Las notificaciones están bloqueadas en tu navegador. Actívalas en el candado junto a la URL (pomodoro.nivonode.com.mx). El aviso visual dentro de la app seguirá funcionando.',
        );
        return;
      }
      setNotificationHint(null);
    }
    onChange({ ...settings, notificationsEnabled: !settings.notificationsEnabled });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060E1B]/80 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#112240] border border-[#233554] shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#1E2D4A] flex items-center justify-between">
          <div>
            <h2 id="settings-title" className="text-sm font-semibold text-[#F8FAFC]">
              Ajustes de comportamiento
            </h2>
            <p className="text-xs text-[#8892B0] mt-0.5">
              Automatización, audio y notificaciones del temporizador.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#8892B0] hover:text-[#E2E8F0] hover:bg-[#1D3557]/50 transition-colors cursor-pointer"
            aria-label="Cerrar ajustes"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Auto-start section */}
          <div className="space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#8892B0]">
              Flujo automático
            </h3>

            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-xs text-[#CBD5E1]">Auto-iniciar descansos al terminar enfoque</span>
              <input
                type="checkbox"
                checked={settings.autoStartBreaks}
                onChange={(e) =>
                  onChange({ ...settings, autoStartBreaks: e.target.checked })
                }
                className="w-4 h-4 rounded border-[#233554] bg-[#0A192F] cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-xs text-[#CBD5E1]">Auto-iniciar enfoque al terminar descanso</span>
              <input
                type="checkbox"
                checked={settings.autoStartFocus}
                onChange={(e) =>
                  onChange({ ...settings, autoStartFocus: e.target.checked })
                }
                className="w-4 h-4 rounded border-[#233554] bg-[#0A192F] cursor-pointer"
              />
            </label>
          </div>

          {/* Audio section */}
          <div className="space-y-3 pt-4 border-t border-[#1E2D4A]">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-medium uppercase tracking-wider text-[#8892B0]">
                Alerta sonora
              </h3>
              <label className="inline-flex items-center gap-2 text-xs text-[#CBD5E1] cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.soundEnabled}
                  onChange={(e) =>
                    onChange({ ...settings, soundEnabled: e.target.checked })
                  }
                  className="w-4 h-4 rounded border-[#233554] bg-[#0A192F] cursor-pointer"
                />
                Activada
              </label>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={settings.soundType}
                disabled={!settings.soundEnabled}
                onChange={(e) =>
                  onChange({ ...settings, soundType: e.target.value as SoundType })
                }
                className="flex-1 px-3 py-2 rounded-lg bg-[#0A192F] border border-[#233554] text-xs text-[#F8FAFC] focus:outline-none focus:border-[#64748B] disabled:opacity-50"
              >
                {SOUND_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                disabled={!settings.soundEnabled}
                onClick={() => playAlertSound(settings.soundType, settings.soundVolume)}
                className="px-3 py-2 rounded-lg text-xs font-medium bg-[#0A192F] hover:bg-[#172A45] text-[#CBD5E1] border border-[#233554] transition-colors flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Probar
              </button>
            </div>

            <label className="block space-y-1.5">
              <div className="flex items-center justify-between text-xs text-[#8892B0]">
                <span>Volumen</span>
                <span className="tabular-nums">{Math.round(settings.soundVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                disabled={!settings.soundEnabled}
                value={settings.soundVolume}
                onChange={(e) =>
                  onChange({ ...settings, soundVolume: Number(e.target.value) })
                }
                className="w-full accent-[#CBD5E1] disabled:opacity-50 cursor-pointer"
              />
            </label>
          </div>

          {/* Browser notifications */}
          <div className="space-y-2 pt-4 border-t border-[#1E2D4A]">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#8892B0]">
              Notificaciones del navegador
            </h3>

            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-xs text-[#CBD5E1]">Mostrar aviso al finalizar un bloque</span>
              <input
                type="checkbox"
                checked={settings.notificationsEnabled}
                onChange={handleToggleNotifications}
                className="w-4 h-4 rounded border-[#233554] bg-[#0A192F] cursor-pointer"
              />
            </label>

            {notificationHint && (
              <p className="text-xs text-[#94A3B8] bg-[#0A192F] border border-[#1E2D4A] rounded-lg p-2.5 leading-relaxed">
                {notificationHint}
              </p>
            )}
          </div>
        </div>

        <div className="px-5 py-3.5 bg-[#0D1E36] border-t border-[#1E2D4A] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-medium bg-[#1D3557] hover:bg-[#274775] text-[#F8FAFC] border border-[#334155] transition-colors cursor-pointer"
          >
            Listo
          </button>
        </div>
      </div>
    </div>
  );
}
