import { ExternalLink, X } from 'lucide-react';

interface GuideModalProps {
  onClose: () => void;
}

export function GuideModal({ onClose }: GuideModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060E1B]/80 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-title"
    >
      <div className="w-full max-w-lg max-h-[85vh] flex flex-col rounded-2xl bg-[#112240] border border-[#233554] shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#1E2D4A] flex items-center justify-between shrink-0">
          <div>
            <h2 id="guide-title" className="text-sm font-semibold text-[#F8FAFC]">
              Guía de NIVOPomodoro
            </h2>
            <p className="text-xs text-[#8892B0] mt-0.5">
              Metodología, uso rápido, instalación PWA y acerca de NIVONODE.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#8892B0] hover:text-[#E2E8F0] hover:bg-[#1D3557]/50 transition-colors cursor-pointer"
            aria-label="Cerrar guía"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 overflow-y-auto text-xs leading-relaxed text-[#CBD5E1]">
          {/* 1. Metodología */}
          <section className="space-y-1.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
              1. ¿Qué es la técnica Pomodoro?
            </h3>
            <p>
              Creada por Francesco Cirillo en la década de 1980, divide el trabajo en bloques de
              concentración total seguidos de pausas breves. Tras completar 4 bloques de enfoque,
              se toma un descanso largo (15 a 30 min) para recuperar la mente.
            </p>
            <ul className="space-y-1 text-[#94A3B8] pt-1">
              <li>
                <span className="text-[#E2E8F0] font-medium">Clásico (25 / 5 · 15m):</span> ideal
                para tareas operativas o vencer la procrastinación.
              </li>
              <li>
                <span className="text-[#E2E8F0] font-medium">Intermedio (40 / 10 · 20m):</span>{' '}
                equilibrio para sesiones de análisis, diseño o redacción.
              </li>
              <li>
                <span className="text-[#E2E8F0] font-medium">Extendido (50 / 15 · 30m):</span>{' '}
                pensado para programación o trabajo de concentración profunda.
              </li>
            </ul>
          </section>

          {/* 2. Manual rápido */}
          <section className="space-y-1.5 pt-4 border-t border-[#1E2D4A]">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
              2. Manual rápido de uso
            </h3>
            <ul className="space-y-1 text-[#94A3B8]">
              <li>
                <span className="text-[#E2E8F0] font-medium">Anillo visual Cyan:</span> comienza en
                blanco y se llena progresivamente en Cyan hasta quedar 100% completo al llegar a{' '}
                <span className="tabular-nums">00:00</span>.
              </li>
              <li>
                <span className="text-[#E2E8F0] font-medium">Personalizado vs. Ajustes:</span> en{' '}
                <em>Personalizado</em> defines tus minutos y ciclos; en <em>Ajustes</em> configuras
                el auto-inicio, los tonos de 3 repeticiones y las notificaciones.
              </li>
              <li>
                <span className="text-[#E2E8F0] font-medium">Contador del día:</span> debajo del
                ciclo ves los bloques y minutos acumulados hoy en tu dispositivo.
              </li>
            </ul>
          </section>

          {/* 3. Instalación PWA */}
          <section className="space-y-1.5 pt-4 border-t border-[#1E2D4A]">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
              3. Cómo instalarla como app (PWA)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div className="p-3 rounded-xl bg-[#0A192F] border border-[#1E2D4A]">
                <div className="font-medium text-[#F8FAFC] mb-1">iPhone / iPad (Safari)</div>
                <p className="text-[#94A3B8]">
                  Toca <strong>Compartir</strong> y selecciona <strong>Agregar a Inicio</strong>.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#0A192F] border border-[#1E2D4A]">
                <div className="font-medium text-[#F8FAFC] mb-1">PC / Android (Edge o Chrome)</div>
                <p className="text-[#94A3B8]">
                  Haz clic en el ícono <strong>Instalar aplicación</strong> en la barra de
                  direcciones.
                </p>
              </div>
            </div>
          </section>

          {/* 4. Por qué NIVONODE */}
          <section className="space-y-2 pt-4 border-t border-[#1E2D4A]">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
              4. Por qué la desarrollamos en NIVONODE
            </h3>
            <p>
              En <strong>NIVONODE</strong> diseñamos soluciones de IA y automatización para
              empresas. Creamos herramientas gratuitas como <strong>NIVOPomodoro</strong> porque
              la productividad empieza por proteger el tiempo de enfoque antes de automatizar la
              operación.
            </p>
            <div className="p-3 rounded-xl bg-[#0A192F] border border-[#1E2D4A] flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[#F8FAFC] font-medium">Automatiza hoy. Escala mañana.</div>
                <div className="text-[#8892B0]">hola@nivonode.com.mx</div>
              </div>
              <a
                href="https://nivonode.com.mx?utm_source=nivopomodoro"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1D3557] hover:bg-[#274775] text-[#F8FAFC] border border-[#334155] transition-colors"
              >
                <span>nivonode.com.mx</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </section>
        </div>

        <div className="px-5 py-3.5 bg-[#0D1E36] border-t border-[#1E2D4A] flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-medium bg-[#1D3557] hover:bg-[#274775] text-[#F8FAFC] border border-[#334155] transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
