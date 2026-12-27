import { useScroll, useSpring } from "motion/react";

/**
 * Progreso de scroll de la página (0 → 1), suavizado con un spring rápido
 * para que el indicador no tiemble con la rueda del mouse.
 * Es un MotionValue: actualiza el estilo sin re-renderizar React.
 */
export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  return useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });
}
