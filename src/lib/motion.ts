/**
 * Tokens de motion compartidos (espejo de las curvas CSS de styles/index.css).
 * Criterio: entradas con ease-out, movimiento en pantalla con ease-in-out,
 * desplazamientos cortos (8–24 px) y animaciones que se disparan una sola vez.
 */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export const DURATION = {
  fast: 0.18,
  base: 0.6,
  reveal: 0.8,
} as const;

/** Stagger entre elementos hermanos (30–80 ms). */
export const STAGGER = 0.06;

/** Margen del viewport para disparar reveals un poco antes de que el elemento esté centrado. */
export const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;
