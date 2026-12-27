import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { sections, type SectionId } from "../../content/site";
import { CourtLines } from "../court/CourtLines";
import { Logo } from "../ui/Logo";

type MenuOverlayProps = {
  active: SectionId;
  onClose: () => void;
  onNavigate: (id: SectionId) => void;
};

const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * Menú a pantalla completa: "la pizarra del entrenador".
 * Cada sección es una posición en la media cancha. Al pasar por un ítem,
 * la pelota viaja a esa posición. La lista es la navegación accesible;
 * la cancha es su representación visual.
 */
export function MenuOverlay({ active, onClose, onNavigate }: MenuOverlayProps) {
  const [focused, setFocused] = useState<SectionId>(active);
  const closeRef = useRef<HTMLButtonElement>(null);
  const current = sections.find((s) => s.id === focused) ?? sections[0];

  // Foco inicial, bloqueo de scroll y cierre con Escape
  useEffect(() => {
    closeRef.current?.focus();
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.45, ease: EASE_DRAWER } }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.28, ease: EASE_DRAWER } }}
    >
      {/* Barra superior del menú */}
      <div className="mx-auto flex h-[var(--header-h)] w-full max-w-[1440px] shrink-0 items-center justify-between px-5 md:px-10">
        <Logo />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="pressable label-mono flex h-10 items-center gap-3 rounded-full border border-[var(--line-strong)] pr-3 pl-4 transition-colors duration-150 hover:border-white/40"
        >
          Cerrar
          <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
            <path d="m3.5 3.5 9 9m0-9-9 9" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
      </div>

      <div className="mx-auto grid w-full max-w-[1440px] flex-1 gap-10 px-5 pt-6 pb-10 md:px-10 lg:grid-cols-12 lg:items-center lg:gap-6">
        {/* Lista de secciones */}
        <nav aria-label="Secciones" className="lg:col-span-6">
          <ol>
            {sections.map((s, i) => {
              const isActive = s.id === active;
              const isFocused = s.id === focused;
              return (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.12 + i * 0.035 }}
                  className="border-b border-[var(--line)] first:border-t"
                >
                  <a
                    href={`#${s.id}`}
                    aria-current={isActive ? "true" : undefined}
                    onMouseEnter={() => setFocused(s.id)}
                    onFocus={() => setFocused(s.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(s.id);
                    }}
                    className="group flex items-baseline gap-4 py-2 md:gap-6 md:py-[min(0.75rem,1.2svh)]"
                  >
                    <span
                      className={`label-mono w-6 tabular-nums transition-colors duration-150 ${
                        isActive ? "text-ball" : "text-white/55"
                      }`}
                    >
                      {s.number}
                    </span>
                    <span
                      className={`font-condensed text-[clamp(2rem,min(6.2vw,7.2svh),4.75rem)] leading-[0.9] whitespace-nowrap uppercase transition-colors duration-150 ${
                        isFocused ? "text-chalk" : "text-white/45"
                      }`}
                    >
                      {s.label}
                    </span>
                  </a>
                </motion.li>
              );
            })}
          </ol>
        </nav>

        {/* Pizarra: media cancha con posiciones */}
        <motion.div
          className="hidden lg:col-span-5 lg:col-start-8 lg:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.2 }}
        >
          <CourtLines className="w-full text-white/20">
            {sections.map((s) => (
              <g
                key={s.id}
                onMouseEnter={() => setFocused(s.id)}
                onClick={() => onNavigate(s.id)}
                className="cursor-pointer"
              >
                {/* Área de click generosa */}
                <circle cx={s.spot.x} cy={s.spot.y} r={22} fill="transparent" />
                <circle
                  cx={s.spot.x}
                  cy={s.spot.y}
                  r={4}
                  className={`transition-[fill] duration-150 ${
                    s.id === focused ? "fill-transparent" : "fill-white/35"
                  }`}
                />
                <text
                  x={s.spot.x}
                  y={s.spot.y - 13}
                  textAnchor="middle"
                  className="fill-white/35 font-mono text-[11px] tracking-[0.08em]"
                >
                  {s.number}
                </text>
              </g>
            ))}

            {/* La pelota viaja entre posiciones */}
            <motion.circle
              r={9}
              className="pointer-events-none fill-ball"
              initial={false}
              animate={{ cx: current.spot.x, cy: current.spot.y }}
              transition={{ type: "spring", duration: 0.55, bounce: 0.18 }}
            />
          </CourtLines>

          <p className="label-mono mt-6 flex items-center gap-3 text-mist" aria-hidden="true">
            <span className="text-chalk tabular-nums">{current.number}</span>
            <span className="h-px w-8 bg-[var(--line-strong)]" />
            {current.label}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
