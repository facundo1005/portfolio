import type { ReactNode, SVGProps } from "react";

/**
 * Media cancha vista desde arriba, a escala real (1 pie = 10 unidades).
 * viewBox 500 × 470 → 50 ft de ancho × 47 ft de fondo. Línea de fondo arriba.
 *
 * - `draw`: dibuja las líneas al montar (animación CSS `.court-draw`).
 * - `children`: capas extra en el mismo sistema de coordenadas (ej. spots del menú).
 */
type CourtLinesProps = SVGProps<SVGSVGElement> & {
  draw?: boolean;
  children?: ReactNode;
};

/** Trazos de la cancha. `pathLength=1` permite animar el dibujo sin medir longitudes. */
const COURT_PATHS = [
  // Perímetro (fondo, laterales, mitad de cancha)
  "M0 0H500V470H0Z",
  // Llave / pintura (16 ft × 19 ft)
  "M170 0V190H330V0",
  // Círculo de tiros libres: mitad superior (dentro de la llave) y mitad inferior
  "M190 190A60 60 0 0 1 310 190",
  "M190 190A60 60 0 0 0 310 190",
  // Línea de tres: rectas de esquina + arco de 23.75 ft desde el aro
  "M30 0V142A237.5 237.5 0 0 0 470 142V0",
  // Zona restringida
  "M210 40V52.5A40 40 0 0 0 290 52.5V40",
  // Círculo central (mitad visible) y círculo interior
  "M190 470A60 60 0 0 1 310 470",
  "M230 470A20 20 0 0 1 270 470",
  // Marcas de la llave
  "M160 70H170M160 80H170M160 110H170M160 140H170M330 70H340M330 80H340M330 110H340M330 140H340",
  // Tablero
  "M220 40H280",
] as const;

export function CourtLines({ draw = false, children, className, ...rest }: CourtLinesProps) {
  return (
    <svg
      viewBox="-2 -2 504 474"
      fill="none"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <g
        stroke="currentColor"
        strokeWidth={1.25}
        strokeLinecap="round"
      >
        {COURT_PATHS.map((d, i) => (
          <path
            key={i}
            d={d}
            pathLength={1}
            className={draw ? "court-draw" : undefined}
            style={draw ? { animationDelay: `${i * 40}ms` } : undefined}
          />
        ))}
        {/* Aro */}
        <circle
          cx={250}
          cy={52.5}
          r={7.5}
          pathLength={1}
          className={draw ? "court-draw" : undefined}
        />
      </g>
      {children}
    </svg>
  );
}
