import { about, sections } from "../content/site";
import { SectionShell } from "../components/layout/SectionShell";
import { Reveal, Stagger, StaggerItem } from "../components/motion/Reveal";
import { spotlightMove } from "../lib/spotlight";

const section = sections.find((s) => s.id === "about")!;

/**
 * ABOUT ME — composición editorial asimétrica.
 * Izquierda: origen + frase de apertura grande. Derecha (desplazada): historia.
 * Debajo: "Cómo soy" como tablero de tres columnas numeradas.
 * Sin fotos, hobbies ni bloque de básquet, por decisión del usuario.
 */
export function About() {
  return (
    <SectionShell section={section}>
      <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-x-10">
        {/* Columna editorial izquierda */}
        <div className="lg:col-span-6">
          <Reveal as="p" className="label-mono flex items-center gap-2.5 text-mist">
            <svg viewBox="0 0 16 16" className="size-3.5 text-white/45" fill="none" aria-hidden="true">
              <path
                d="M8 14.5s4.5-4.2 4.5-8a4.5 4.5 0 1 0-9 0c0 3.8 4.5 8 4.5 8Z"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <circle cx="8" cy="6.5" r="1.6" fill="currentColor" />
            </svg>
            <span className="sr-only">Origen:</span>
            {about.origin}
          </Reveal>

          <Reveal
            as="p"
            delay={0.08}
            className="mt-6 max-w-[20ch] text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.08] font-medium tracking-[-0.02em] text-balance"
          >
            {about.lead}
          </Reveal>
        </div>

        {/* Historia: desplazada hacia abajo para romper la simetría */}
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-24">
          <Reveal as="p" className="label-mono mb-6 text-white/55">
            Historia
          </Reveal>
          <div className="space-y-5 text-mist">
            {about.story.map((paragraph, i) => (
              <Reveal key={i} as="p" delay={0.08 * i} className="max-w-[56ch]">
                {paragraph}
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Cómo soy: tablero numerado */}
      <div className="mt-20 md:mt-28">
        <Reveal as="p" className="label-mono text-white/45">
          Cómo soy
        </Reveal>
        <Stagger as="ol" className="mt-5 grid gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3">
          {about.traits.map((trait, i) => (
            <StaggerItem
              key={trait.title}
              as="li"
              onPointerMove={spotlightMove}
              className="spotlight group bg-ink p-6 md:p-8"
            >
                <span
                  aria-hidden="true"
                  className="font-condensed block text-[clamp(3rem,5vw,4.5rem)] leading-none text-transparent tabular-nums transition-[-webkit-text-stroke-color] duration-300 [-webkit-text-stroke:1px_rgb(255_255_255/0.25)] group-hover:[-webkit-text-stroke-color:var(--color-ball)]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-condensed mt-8 text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none uppercase">
                  {trait.title}
                </p>
                <p className="mt-3 max-w-[34ch] text-[0.95rem] leading-snug text-mist">{trait.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </SectionShell>
  );
}
