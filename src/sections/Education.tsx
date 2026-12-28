import { motion } from "motion/react";
import { education, sections } from "../content/site";
import { SectionShell } from "../components/layout/SectionShell";
import { Reveal } from "../components/motion/Reveal";
import { EASE_IN_OUT, EASE_OUT, VIEWPORT } from "../lib/motion";

const section = sections.find((s) => s.id === "education")!;

/**
 * EDUCATION — timeline vertical.
 * La línea se dibuja (scaleY) al entrar en viewport y se desvanece hacia abajo:
 * la formación continúa. El estado ("En curso") ocupa el lugar de la fecha
 * junto al año de ingreso (2023).
 * Para sumar otra etapa (secundario, cursos), agregá otro <TimelineItem>.
 */
export function Education() {
  return (
    <SectionShell section={section}>
      <div className="mt-14 grid gap-8 md:mt-20 lg:grid-cols-12 lg:gap-10">
        <Reveal as="p" className="label-mono text-white/45 lg:col-span-3">
          Carrera
        </Reveal>

        <ol className="relative lg:col-span-9">
          {/* Línea del timeline */}
          <motion.span
            aria-hidden="true"
            className="absolute top-2 bottom-0 left-[7px] w-px origin-top bg-gradient-to-b from-white/30 via-white/15 to-transparent"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.4, ease: EASE_IN_OUT }}
          />

          <li className="relative pb-16 pl-12 md:pl-16">
            {/* Nodo */}
            <motion.span
              aria-hidden="true"
              className="absolute top-1 left-0 grid size-[15px] place-items-center rounded-full border border-ball bg-ink"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.3 }}
            >
              <span className="size-[7px] rounded-full bg-ball" />
            </motion.span>

            <Reveal as="p" delay={0.35} className="label-mono flex items-center gap-3 text-chalk">
              <span className="tabular-nums">
                <span className="sr-only">Desde </span>
                {education.start}
              </span>
              <span aria-hidden="true" className="h-px w-6 bg-[var(--line-strong)]" />
              <span>{education.status}</span>
            </Reveal>
            <Reveal delay={0.45}>
              <h3 className="font-condensed mt-5 max-w-[22ch] text-[clamp(2rem,4.4vw,3.75rem)] leading-[0.95] text-balance uppercase">
                {education.degree}
              </h3>
              <p className="mt-6 text-lg text-mist">
                <span className="sr-only">Institución: </span>
                {education.institution}
              </p>
            </Reveal>
          </li>
        </ol>
      </div>
    </SectionShell>
  );
}
