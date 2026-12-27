import type { CSSProperties } from "react";
import { fullName, profile } from "../content/site";
import { CourtLines } from "../components/court/CourtLines";
import { Ball } from "../components/ui/Ball";
import { Arrow } from "../components/ui/Arrow";
import { Placeholder } from "../components/ui/Placeholder";

/** Helper para pasar el delay de las animaciones CSS del hero. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/**
 * Marcas de posición sobre la cancha (estilo pizarra táctica): dos "O", una "X"
 * y un recorrido punteado hacia el aro. Aparecen después de que se dibuja la cancha.
 */
function PlayDiagram() {
  return (
    <g className="play-diagram" stroke="currentColor" strokeWidth={1.25} fill="none">
      <circle cx={118} cy={300} r={9} />
      <circle cx={392} cy={215} r={9} />
      <path d="M300 330l14 14m0-14-14 14" />
      <path d="M128 292C170 230 205 140 243 64" strokeDasharray="4 6" />
    </g>
  );
}

/**
 * HOME / HERO
 * Momento protagonista del sitio (ver línea de tiempo en styles/index.css):
 * la cancha se dibuja, el nombre entra por máscara y la pelota hace una
 * parábola hasta convertirse en el punto final del nombre.
 */
export function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden"
    >
      {/* Media cancha de fondo: puramente decorativa */}
      <CourtLines
        draw
        className="pointer-events-none absolute -top-[6%] -right-[42%] -z-10 w-[150vw] text-white/[0.075] sm:-right-[20%] sm:w-[100vw] lg:-top-[12%] lg:-right-[4%] lg:w-[min(64vw,1080px)]"
      >
        <PlayDiagram />
      </CourtLines>
      {/* Viñeta para asegurar contraste del texto sobre las líneas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_0%_100%,var(--color-ink)_30%,transparent_75%)]"
      />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 pt-[calc(var(--header-h)+1.5rem)] pb-8 md:px-10 md:pb-10">
        {/* Fila superior: ficha editorial + regla que se dibuja */}
        <p className="fade-up label-mono text-mist" style={delay(100)}>
          Portfolio personal
        </p>
        <span aria-hidden="true" className="draw-x mt-4 block h-px bg-[var(--line-strong)]" style={delay(250)} />

        <div className="mt-auto">
          {/* Nombre en dos líneas: cada una entra por su máscara, escalonadas */}
          <h1
            id="hero-title"
            className="font-condensed text-[clamp(4.25rem,min(20.5vw,23svh),17rem)] leading-[0.8] uppercase"
          >
            <span className="sr-only">{fullName}</span>
            <span aria-hidden="true" className="reveal-mask">
              <span className="reveal-line" style={delay(120)}>
                {profile.firstName}
              </span>
            </span>
            <span aria-hidden="true" className="flex items-end">
              <span className="reveal-mask">
                <span className="reveal-line" style={delay(200)}>
                  {profile.lastName}
                </span>
              </span>
              {/* La pelota = el punto final */}
              <span className="ball-x ml-[0.03em] mb-[0.045em]">
                <span className="ball-y">
                  <span className="ball-squash relative">
                    <Ball className="size-[0.13em]" />
                    <span className="ball-ring absolute inset-0 rounded-full border-2 border-ball" />
                  </span>
                </span>
              </span>
            </span>
          </h1>

          {/* Frase + acciones */}
          <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:items-end">
            <div className="fade-up md:col-span-7 lg:col-span-6" style={delay(620)}>
              <p className="max-w-[44ch] text-[clamp(1.125rem,1.7vw,1.375rem)] leading-[1.45] text-pretty text-chalk/90">
                <Placeholder text={profile.intro} />
              </p>
            </div>

            <div
              className="fade-up flex flex-wrap items-center gap-x-6 gap-y-4 md:col-span-5 md:justify-end lg:col-span-6"
              style={delay(720)}
            >
              <button
                type="button"
                onClick={onStart}
                className="pressable group inline-flex h-12 items-center gap-3 rounded-full bg-chalk pr-5 pl-2 font-medium text-ink"
              >
                <span className="grid size-8 place-items-center rounded-full bg-ink text-chalk transition-colors duration-200 ease-[var(--ease-soft)] group-hover:bg-ball">
                  <Arrow direction="down" className="size-3.5" />
                </span>
                Empezar el recorrido
              </button>
            </div>
          </div>

          {/* Box score: ficha de datos */}
          <div className="mt-12 md:mt-16">
            <dl className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
              {profile.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="fade-up border-t border-[var(--line-strong)] pt-3"
                  style={delay(820 + i * 60)}
                >
                  <dt className="label-mono flex items-center gap-2 text-white/45">
                    <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {stat.label}
                  </dt>
                  <dd className="mt-2 text-[0.95rem] leading-snug">
                    <Placeholder text={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
