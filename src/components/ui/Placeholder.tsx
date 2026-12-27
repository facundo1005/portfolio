/**
 * Muestra un texto de contenido. Si el texto es un placeholder (`[ ... ]`),
 * lo marca visualmente como pendiente para que nunca pase por dato real.
 */
export function isPlaceholder(text: string) {
  return /^\[.*\]$/.test(text.trim());
}

export function Placeholder({ text, className = "" }: { text: string; className?: string }) {
  if (!isPlaceholder(text)) return <span className={className}>{text}</span>;

  return (
    <span
      className={`${className} text-mist/70 underline decoration-dashed decoration-mist/30 underline-offset-[0.25em]`}
      title="Contenido pendiente: reemplazar en src/content/site.ts"
    >
      {text}
    </span>
  );
}
