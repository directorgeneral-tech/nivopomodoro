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

## 4. Preparación para PWA

`index.html` ya incluye `theme-color` (`#0A192F`) y metadatos `apple-mobile-web-app-capable`. En la siguiente fase basta con instalar `vite-plugin-pwa`, generar los iconos de la app y configurar la estrategia de caché para assets estáticos.
