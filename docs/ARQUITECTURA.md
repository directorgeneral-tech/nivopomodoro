# Arquitectura y Decisiones Técnicas — NIVOPomodoro

## 1. Modelo de estados del temporizador

El temporizador opera con tres fases definidas en `src/types/pomodoro.ts`:
- `focus`: bloque principal de trabajo.
- `shortBreak`: pausa breve tras cada bloque de enfoque (excepto al completar la ronda).
- `longBreak`: pausa prolongada al completar `cyclesBeforeLongBreak` bloques (por defecto `4`).

### Transición automática de ciclo
1. Al terminar `focus`, `completedCycles` se incrementa en `1`.
2. Si `completedCycles >= cyclesBeforeLongBreak`, la siguiente fase es `longBreak`; en caso contrario es `shortBreak`.
3. Al terminar `longBreak`, `completedCycles` se reinicia a `0` y comienza una nueva ronda en `focus`.

## 2. Separación entre Tiempos y Comportamiento

- **Estilo de trabajo (`PresetSelector` + `CustomTimesPanel`):** define únicamente las duraciones (`focusMinutes`, `shortBreakMinutes`, `longBreakMinutes`, `cyclesBeforeLongBreak`).
- **Ajustes (`SettingsModal`):** define únicamente el comportamiento de ejecución:
  - `autoStartBreaks` y `autoStartFocus`
  - `soundEnabled`, `soundType` (`bell`, `pulse`, `double`) y `soundVolume`
  - `notificationsEnabled` mediante la API nativa `Notification`

## 3. Audio sin dependencias externas (`src/utils/sound.ts`)

Las alertas sonoras se generan mediante `AudioContext` (Web Audio API) en tiempo real. Esto evita descargar archivos `.mp3`/`.wav` externos y facilita el funcionamiento offline cuando se active el Service Worker de la PWA.

## 4. Implementación PWA y Notificaciones

`vite.config.ts` integra `vite-plugin-pwa` con `registerType: 'autoUpdate'` y Workbox (`globPatterns: ['**/*.{js,css,html,png,svg,ico,woff2}']`), generando `manifest.webmanifest` y el Service Worker (`sw.js`) automáticamente al compilar con `npm run build`. `index.html` enlaza `favicon.svg` (reloj de arena con arena Cyan `#00F5D4`) y los iconos `pwa-192x192.png` / `apple-touch-icon.png` sobre el color de tema `#0A192F`.

Al finalizar cualquier bloque, `App.tsx` dispara siempre `CompletionToast` dentro de la app (con `favicon.svg`) y, si el usuario otorgó permiso en **Ajustes**, envía también la notificación nativa del navegador (`Notification`).

## 5. Analítica de Eventos (`src/utils/analytics.ts`)

Integración con **PostHog** (`us.i.posthog.com`) usando `persistence: 'localStorage'`, `autocapture: false` y un `device_id` anónimo generado localmente. Todos los envíos están encapsulados en `try/catch` para no afectar el uso offline ni navegadores con bloqueadores. Eventos registrados: `app_opened`, `pwa_installed`, `preset_selected`, `timer_started`, `timer_paused`, `timer_reset`, `timer_skipped`, `block_completed` y `settings_changed`.
