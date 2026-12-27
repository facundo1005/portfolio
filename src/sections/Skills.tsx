import { sections, skills } from "../content/site";
import { SectionShell } from "../components/layout/SectionShell";
import { Reveal, Stagger, StaggerItem } from "../components/motion/Reveal";
import { spotlightMove } from "../lib/spotlight";

const section = sections.find((s) => s.id === "skills")!;

/**
 * SKILLS — grilla minimalista tipo tablero de estadísticas.
 * Principales: celdas con borde fino, brillo que sigue al cursor y una
 * marca de posición que aparece al hover. Resto del stack: filas agrupadas.
 * Sin niveles ni porcentajes.
 */
export function Skills() {
  return (
    <SectionShell section={section}>
      <Reveal
        as="p"
        className="mt-14 text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.15] font-medium tracking-[-0.015em] md:mt-20"
      >
        {skills.role}
      </Reveal>

      {/* Principales */}
      <Stagger
        as="ul"
        className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] md:mt-16 lg:grid-cols-4"
      >
        {skills.core.map((skill, i) => (
          <StaggerItem
            key={skill.name}
            as="li"
            onPointerMove={spotlightMove}
            className="spotlight group relative bg-ink p-5 md:p-7"
          >
            <p className="label-mono flex items-center gap-2 text-white/45">
              <span className="tabular-nums transition-colors duration-200 group-hover:text-ball">
                {String(i + 1).padStart(2, "0")}
              </span>
              {skill.type}
            </p>
            <p className="font-condensed mt-10 text-[clamp(1.75rem,3.4vw,3.25rem)] leading-none uppercase md:mt-14">
              {skill.name}
            </p>
            {/* Marca de posición */}
            <span
              aria-hidden="true"
              className="absolute top-5 right-5 size-2 scale-50 rounded-full bg-ball opacity-0 transition-[opacity,transform] duration-300 ease-[var(--ease-out)] group-hover:scale-100 group-hover:opacity-100 md:top-7 md:right-7"
            />
          </StaggerItem>
        ))}
      </Stagger>

      {/* Resto del stack, agrupado */}
      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-6">
        {skills.groups.map((group) => (
          <div key={group.title}>
            <Reveal as="p" className="label-mono text-white/45">
              {group.title}
            </Reveal>
            <Stagger as="ul" className="mt-4 border-t border-[var(--line-strong)]">
              {group.items.map((item) => (
                <StaggerItem
                  key={item}
                  as="li"
                  className="group relative border-b border-[var(--line)] py-3.5 text-[clamp(1.125rem,1.8vw,1.5rem)] leading-tight font-medium tracking-[-0.01em]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-0 h-px w-4 origin-left scale-x-0 bg-ball transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-x-100"
                  />
                  <span className="inline-block text-chalk/85 transition-[transform,color] duration-300 ease-[var(--ease-out)] group-hover:translate-x-6 group-hover:text-chalk">
                    {item}
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
