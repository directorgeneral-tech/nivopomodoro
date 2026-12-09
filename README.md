# NIVOPomodoro

Temporizador minimalista de enfoque basado en la **técnica Pomodoro** de Francesco Cirillo, desarrollado con **Vite + React + TypeScript + Tailwind CSS** bajo la identidad visual oficial de **NIVONODE**.

- **Dominio objetivo:** `pomodoro.nivonode.com.mx` (Cloudflare Workers + Assets)
- **Estado actual:** Fase 3 — PWA habilitada + Analítica de eventos de uso con PostHog (`us.i.posthog.com`).

---

## Metodología implementada

La técnica Pomodoro divide el trabajo en bloques de concentración seguidos de pausas estructuradas:

- **Clásico (Cirillo):** 25 min de enfoque · 5 min de descanso corto · 15 min de descanso largo (cada 4 bloques).
- **Intermedio:** 40 min de enfoque · 10 min de descanso corto · 20 min de descanso largo (cada 4 bloques).
- **Extendido:** 50 min de enfoque · 15 min de descanso corto · 30 min de descanso largo (cada 4 bloques).
- **Personalizado:** Configuración libre de minutos de enfoque, descanso corto, descanso largo y cantidad de ciclos por ronda.

### Experiencia visual y controles
- **Anillo de progreso en Cyan (`#00F5D4`):** Inicia completamente en blanco (`#E2E8F0`) y se llena progresivamente en Cyan conforme avanza el conteo regresivo, hasta quedar 100% Cyan al llegar a `00:00`.
- **Ajustes de comportamiento:** Separados de los tiempos para controlar el auto-inicio de descansos/enfoque, tipo de alerta sonora sintetizada sin archivos externos (`Campana suave`, `Pulso digital`, `Doble tono`), volumen y notificaciones del navegador.
- **Aviso visual al finalizar bloque:** Toast dentro de la app (`CompletionToast`) con el favicon del reloj de arena Cyan, además de la notificación nativa del navegador cuando está habilitada.

---

## Identidad visual (NIVONODE)

- **Fondo principal:** `#0A192F` (azul noche profundo, tema oscuro)
- **Acento:** `#00F5D4` (cian neón) aplicado exclusivamente en el nodo del logo, el botón principal (`Iniciar` / `Pausar`) y el progreso del anillo
- **Tipografía:** `Inter` con números tabulares (`tabular-nums`)
- **Logo:** [public/nivonode-logo.png](public/nivonode-logo.png) (sin modificaciones)

---

## Instalación y ejecución local

### Requisitos
- Node.js 20+ (recomendado Node 22)
- npm 10+

### Pasos
```bash
git clone https://github.com/directorgeneral-tech/nivopomodoro.git
cd nivopomodoro
npm install
npm run dev
```

Por defecto Vite abrirá la aplicación en `http://localhost:5173`. Si ese puerto está ocupado en tu equipo, puedes indicar otro:

```bash
npm run dev -- --port 5179
```

### Compilación para producción
```bash
npm run build
npm run preview
```

---

## Estructura del proyecto

```text
nivopomodoro/
├── docs/
│   └── ARQUITECTURA.md          # Documentación técnica y hoja de ruta PWA
├── public/
│   ├── apple-touch-icon.png     # Icono iOS (180x180)
│   ├── favicon.svg              # Favicon reloj de arena con arena Cyan (#00F5D4)
│   ├── nivonode-logo.png        # Logo oficial de NIVONODE
│   ├── pwa-192x192.png          # Icono PWA (192x192)
│   └── pwa-512x512.png          # Icono PWA (512x512, estándar y maskable)
├── src/
│   ├── components/
│   │   ├── CompletionToast.tsx        # Aviso visual en pantalla al finalizar un bloque
│   │   ├── CustomTimesPanel.tsx       # Editor de tiempos personalizados
│   │   ├── GuideModal.tsx             # Guía de metodología, uso, PWA y marca NIVONODE
│   │   ├── Header.tsx                 # Cabecera con logo, silencio rápido, guía y ajustes
│   │   ├── PresetSelector.tsx         # Selector de estilos de trabajo
│   │   ├── RoundCelebrationModal.tsx  # Celebración al completar ronda (4/4)
│   │   ├── SettingsModal.tsx          # Ajustes de comportamiento (auto-inicio, audio, notificaciones)
│   │   └── TimerRing.tsx              # Reloj circular, fases, indicador de ciclos y contador diario
│   ├── data/
│   │   └── mockPresets.ts             # Perfiles y configuración inicial por defecto
│   ├── types/
│   │   └── pomodoro.ts                # Tipos TypeScript
│   ├── utils/
│   │   ├── analytics.ts               # Eventos anónimos con PostHog (resiliente offline)
│   │   ├── dailyStats.ts              # Contador diario en localStorage
│   │   └── sound.ts                   # Síntesis de alertas sonoras (3 toques) con Web Audio API
│   ├── App.tsx                  # Estado principal del temporizador y transiciones de ciclo
│   ├── index.css                # Configuración Tailwind CSS v4 y estilos base
│   └── main.tsx                 # Punto de entrada React
├── index.html                   # Metadatos HTML y preparación base para PWA
├── package.json
└── vite.config.ts
```

---

## Despliegue en Cloudflare Pages (`pomodoro.nivonode.com.mx`)

1. Conecta el repositorio `directorgeneral-tech/nivopomodoro` en **Cloudflare Pages**.
2. Configura el build:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Agrega el dominio personalizado **`pomodoro.nivonode.com.mx`** en la pestaña *Custom domains* de Cloudflare Pages.

---

## Configuración PWA (Fase 2 implementada)

- **`manifest.webmanifest`:** Generado automáticamente en `dist/manifest.webmanifest` vía `vite-plugin-pwa` con `display: "standalone"`, `theme_color: "#0A192F"` y `background_color: "#0A192F"`.
- **Iconos:** `public/pwa-192x192.png`, `public/pwa-512x512.png` (estándar y `maskable`) y `public/apple-touch-icon.png`.
- **Service Worker:** Generado con Workbox (`registerType: "autoUpdate"`) para caché offline de todos los assets estáticos.
