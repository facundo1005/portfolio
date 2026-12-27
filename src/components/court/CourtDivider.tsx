import { motion } from "motion/react";
import { EASE_OUT, VIEWPORT } from "../../lib/motion";

/**
 * Separador editorial entre secciones, inspirado en la línea de mitad de cancha:
 * dos líneas que se dibujan desde el centro hacia afuera y un círculo central.
 */
export function CourtDivider({ number }: { number: string }) {
  const transition = { duration: 1.1, ease: EASE_OUT };

  return (
    <div aria-hidden="true" className="mx-auto flex max-w-[1440px] items-center px-5 md:px-10">
      <motion.span
        className="h-px flex-1 origin-right bg-[var(--line-strong)]"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT}
        transition={transition}
      />
      <motion.span
        className="label-mono relative mx-4 grid size-11 shrink-0 place-items-center rounded-full border border-[var(--line-strong)] text-[0.625rem] text-white/50 tabular-nums"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        {number}
      </motion.span>
      <motion.span
        className="h-px flex-1 origin-left bg-[var(--line-strong)]"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT}
        transition={transition}
      />
    </div>
  );
}
