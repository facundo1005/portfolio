import { useEffect, useRef, useState } from "react";
import { contact, sections } from "../content/site";
import { SectionShell } from "../components/layout/SectionShell";
import { Reveal, Stagger, StaggerItem } from "../components/motion/Reveal";
import { Arrow } from "../components/ui/Arrow";

const section = sections.find((s) => s.id === "contact")!;

/**
 * CONTACT
 * Cierre con composición tipográfica: cada medio (Gmail, LinkedIn) en grande,
 * con subrayado naranja que se dibuja y flecha que se desplaza al hover.
 * El dato (email, perfil) va en chico. Debajo, botón para copiar el email.
 */
export function Contact() {
  return (
    <SectionShell section={section}>
      <Reveal
        as="p"
        className="mt-14 text-[clamp(1.125rem,1.7vw,1.375rem)] leading-[1.45] text-chalk/90 md:mt-20 md:whitespace-nowrap"
      >
        {contact.lead}
      </Reveal>

      {/* Medios de contacto: composición tipográfica de cierre */}
      <Stagger as="ul" className="mt-12 border-t border-[var(--line-strong)] md:mt-16">
        <StaggerItem as="li" className="border-b border-[var(--line)]">
          <ContactRow label="Gmail" value={contact.email} href={contact.gmailCompose} />
        </StaggerItem>
        {contact.links.map((link) => (
          <StaggerItem key={link.label} as="li" className="border-b border-[var(--line)]">
            <ContactRow label={link.label} value={link.handle} href={link.href} />
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-8">
        <CopyButton text={contact.email} />
      </Reveal>
    </SectionShell>
  );
}

/** Fila de contacto: nombre del medio en grande, dato en chico y flecha. Abre en pestaña nueva. */
function ContactRow({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${value} (se abre en una pestaña nueva)`}
      className="group flex flex-wrap items-end gap-x-8 gap-y-2 py-6 md:flex-nowrap md:py-8"
    >
      <span className="font-condensed group-underline text-[clamp(3rem,9vw,7.5rem)] leading-[0.85] uppercase transition-transform duration-300 ease-[var(--ease-out)] md:group-hover:translate-x-2">
        {label}
      </span>
      <span className="label-mono order-last w-full truncate normal-case tracking-[0.02em] pb-1 text-mist transition-colors duration-200 group-hover:text-chalk md:order-none md:w-auto md:pb-[0.6em]">
        {value}
      </span>
      <Arrow className="mb-[0.6em] ml-auto size-6 text-white/45 transition-[color] group-hover:text-ball md:size-8" />
    </a>
  );
}

/** Copia el email al portapapeles y confirma con un cambio de texto breve. */
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Sin permiso de portapapeles: el link mailto sigue disponible.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="pressable label-mono inline-flex h-10 items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 text-chalk transition-colors duration-150 hover:border-white/40"
    >
      <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden="true">
        {copied ? (
          <path d="m3 8.5 3 3 7-7" stroke="currentColor" strokeWidth="1.6" />
        ) : (
          <>
            <rect x="5" y="5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M11 3H4.5A1.5 1.5 0 0 0 3 4.5V11" stroke="currentColor" strokeWidth="1.3" />
          </>
        )}
      </svg>
      <span aria-live="polite">{copied ? "Copiado" : "Copiar email"}</span>
    </button>
  );
}
