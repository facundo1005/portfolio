/**
 * Flecha reutilizable. Se desplaza suavemente cuando su ancestro `.group`
 * recibe hover o foco de teclado.
 * - `diagonal`: link externo (↗).  - `down`: navegación hacia abajo (↓).  - `right`: avanzar (→).
 */
type Direction = "diagonal" | "down" | "up" | "right";

const PATHS: Record<Direction, string> = {
  diagonal: "M5 11 11 5m0 0H6m5 0v5",
  down: "M8 2v12m0 0 5-5m-5 5-5-5",
  up: "M8 14V2m0 0 5 5M8 2 3 7",
  right: "M2 8h12m0 0-5-5m5 5-5 5",
};

const MOVE: Record<Direction, string> = {
  diagonal: "group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5",
  down: "group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5",
  up: "group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5",
  right: "group-hover:translate-x-1 group-focus-visible:translate-x-1",
};

export function Arrow({ direction = "diagonal", className = "" }: { direction?: Direction; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-200 ease-[var(--ease-out)] ${MOVE[direction]} ${className}`}
    >
      <path d={PATHS[direction]} stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
