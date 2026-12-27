/** La pelota: único elemento naranja "con cuerpo" del sistema visual. */
export function Ball({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`block rounded-full bg-ball ${className}`} />;
}
