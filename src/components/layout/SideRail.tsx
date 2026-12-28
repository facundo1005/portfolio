import { motion } from "motion/react";
import { sections, type SectionId } from "../../content/site";
import { scrollToSection } from "../../lib/scroll";
import { useScrollProgress } from "../../hooks/useScrollProgress";

const ITEM_H = 30; // px por posición en la línea lateral

/**
 * Navegación lateral (desktop): una línea lateral de cancha con una marca
 * por sección. La pelota se desplaza hasta la sección activa con un spring.
 */
export function SideRail({ active }: { active: SectionId }) {
  const index = sections.findIndex((s) => s.id === active);
  const progress = useScrollProgress();

  return (
    <nav
      aria-label="Secciones"
      className="fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 lg:block xl:right-10"
    >
      <ol className="relative" style={{ height: sections.length * ITEM_H }}>
        {/* Línea lateral + progreso de scroll (se llena de arriba hacia abajo) */}
        <span
          aria-hidden="true"
          className="absolute top-0 right-[4.5px] h-full w-px bg-[var(--line-strong)]"
        />
        <motion.span
          aria-hidden="true"
          data-progress=""
          style={{ scaleY: progress }}
          className="absolute top-0 right-[4.5px] h-full w-px origin-top bg-chalk/70"
        />

        {/* Pelota */}
        <motion.span
          aria-hidden="true"
          className="absolute right-0 size-2.5 rounded-full bg-ball shadow-[0_0_0_4px_var(--color-ink)]"
          initial={false}
          animate={{ y: index * ITEM_H + ITEM_H / 2 - 5 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
        />

        {sections.map((s) => {
          const isActive = s.id === active;
          return (
            <li key={s.id} style={{ height: ITEM_H }}>
              <a
                href={`#${s.id}`}
                aria-current={isActive ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(s.id);
                }}
                className="group label-mono relative flex h-full items-center justify-end gap-3 pr-5"
              >
                <span
                  className={`text-[0.6875rem] whitespace-nowrap transition-opacity duration-150 ${
                    isActive
                      ? "text-chalk opacity-100"
                      : "text-mist opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  }`}
                >
                  {s.label}
                </span>
                <span
                  className={`tabular-nums transition-colors duration-150 ${
                    isActive ? "text-chalk" : "text-white/55 group-hover:text-mist"
                  }`}
                >
                  {s.number}
                </span>
                {/* Marca en la línea */}
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 right-0 h-px w-2.5 bg-white/30"
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
