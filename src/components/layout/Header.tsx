import { forwardRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { fullName, sections, type Section } from "../../content/site";
import { scrollToSection } from "../../lib/scroll";
import { EASE_OUT } from "../../lib/motion";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { Logo } from "../ui/Logo";

type HeaderProps = {
  active: Section;
  onOpenMenu: () => void;
};

/**
 * Barra superior. Izquierda: logotipo (vuelve al inicio).
 * Derecha: marcador con la sección actual (número de camiseta) + botón de menú.
 */
export const Header = forwardRef<HTMLButtonElement, HeaderProps>(function Header(
  { active, onOpenMenu },
  menuButtonRef,
) {
  const progress = useScrollProgress();

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[var(--header-h)] bg-gradient-to-b from-ink via-ink/80 to-transparent">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 md:px-10">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
          className="pressable"
          aria-label={`${fullName}: volver al inicio`}
        >
          <Logo />
        </a>

        <div className="flex items-center gap-5">
          {/* Marcador tipo tablero: número actual (cambia como un contador) / total · sección */}
          <div className="label-mono hidden items-center gap-2 text-mist sm:flex" aria-live="polite">
            <span className="sr-only">Sección actual:</span>
            <span className="relative inline-flex h-[1em] overflow-hidden text-chalk tabular-nums">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={active.number}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.32, ease: EASE_OUT }}
                >
                  {active.number}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="text-white/30 tabular-nums" aria-hidden="true">
              / {sections[sections.length - 1].number}
            </span>
            <span className="h-px w-5 bg-[var(--line-strong)]" aria-hidden="true" />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={active.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                {active.label}
              </motion.span>
            </AnimatePresence>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={onOpenMenu}
            aria-haspopup="dialog"
            className="pressable label-mono group flex h-10 items-center gap-3 rounded-full border border-[var(--line-strong)] pr-3 pl-4 text-chalk transition-colors duration-150 hover:border-white/40"
          >
            Menú
            <span aria-hidden="true" className="flex w-4 flex-col gap-[5px]">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-2/3 bg-current transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-[33%]" />
            </span>
          </button>
        </div>
      </div>

      {/* Progreso de scroll en pantallas sin riel lateral */}
      <motion.span
        aria-hidden="true"
        data-progress=""
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-chalk/60 lg:hidden"
      />
    </header>
  );
});
