import type { PointerEvent, ReactNode } from "react";
import { motion, type Variants } from "motion/react";
import { DURATION, EASE_OUT, STAGGER, VIEWPORT } from "../../lib/motion";

/*
 * Primitivas de animación reutilizables. Todas animan solo opacity/transform,
 * se disparan una vez al entrar en viewport y respetan prefers-reduced-motion
 * a través de <MotionConfig reducedMotion="user"> (definido en App).
 */

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Retraso en segundos. */
  delay?: number;
  /** Desplazamiento vertical inicial en px. */
  y?: number;
  as?: "div" | "p" | "li" | "span" | "article" | "dl";
};

/** Fade + desplazamiento vertical corto al entrar en viewport. */
export function Reveal({ children, className, delay = 0, y = 16, as = "div" }: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DURATION.base, ease: EASE_OUT, delay }}
    >
      {children}
    </Tag>
  );
}

/**
 * Revelado por máscara para títulos: el texto sube desde debajo de su propia
 * línea (translateY 100% → 0) dentro de un contenedor con overflow oculto.
 */
export function MaskReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    // Padding superior + margen negativo: deja lugar a las tildes de las mayúsculas
    // (Í, Ó) dentro de la máscara sin mover el título de su posición.
    <span className={`block overflow-hidden pt-[0.2em] -mt-[0.2em] pb-[0.06em] -mb-[0.06em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        whileInView={{ y: "0%" }}
        viewport={VIEWPORT}
        transition={{ duration: DURATION.reveal, ease: EASE_OUT, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const staggerParent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: STAGGER } },
};

const staggerChild: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE_OUT } },
};

/** Contenedor que escalona la entrada de sus <StaggerItem>. */
export function Stagger({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol" | "dl";
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={staggerParent} initial="hidden" whileInView="visible" viewport={VIEWPORT}>
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
  onPointerMove,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
  onPointerMove?: (e: PointerEvent<HTMLElement>) => void;
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={staggerChild} onPointerMove={onPointerMove}>
      {children}
    </Tag>
  );
}

/** Línea que se dibuja de izquierda a derecha (scaleX) al entrar en viewport. */
export function DrawLine({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`block h-px origin-left bg-[var(--line-strong)] ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1, ease: EASE_OUT, delay }}
    />
  );
}
