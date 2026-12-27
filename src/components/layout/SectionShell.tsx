import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { Section } from "../../content/site";
import { CourtDivider } from "../court/CourtDivider";
import { DrawLine, MaskReveal } from "../motion/Reveal";

/**
 * Estructura común de cada sección:
 * - separador de mitad de cancha con el número de la sección,
 * - número de camiseta de fondo con un parallax leve que acompaña el scroll,
 * - etiqueta + título revelado por máscara.
 * El contenido de cada sección (children) maneja sus propias animaciones.
 */
export function SectionShell({ section, children }: { section: Section; children?: ReactNode }) {
  const titleId = `${section.id}-title`;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Parallax del número de fondo: recorre ~120 px mientras la sección cruza el viewport.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const watermarkY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);

  return (
    <section id={section.id} ref={ref} aria-labelledby={titleId} className="relative overflow-hidden">
      <CourtDivider number={section.number} />

      {/* Número de camiseta de fondo (decorativo) */}
      <motion.span
        aria-hidden="true"
        style={{ y: watermarkY }}
        className="font-condensed pointer-events-none absolute -right-[0.04em] bottom-[-0.12em] text-[clamp(12rem,34vw,30rem)] leading-none text-transparent select-none [-webkit-text-stroke:1px_rgb(255_255_255/0.07)]"
      >
        {section.number}
      </motion.span>

      <div className="relative mx-auto max-w-[1440px] px-5 pt-[clamp(4rem,9vw,7.5rem)] pb-[clamp(5rem,12vw,10rem)] md:px-10 lg:pr-48">
        <p className="label-mono flex items-center gap-3 text-mist" aria-hidden="true">
          <span className="text-ball tabular-nums">{section.number}</span>
          <DrawLine className="w-8" delay={0.15} />
          <span className="text-white/55">{section.label}</span>
        </p>
        <h2
          id={titleId}
          className="font-condensed mt-6 text-[clamp(3.25rem,10vw,9rem)] leading-[0.85] uppercase"
        >
          <MaskReveal>{section.label}</MaskReveal>
        </h2>
        {children}
      </div>
    </section>
  );
}
