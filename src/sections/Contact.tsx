import { contact, sections } from "../content/site";
import { SectionShell } from "../components/layout/SectionShell";
import { Reveal, Stagger, StaggerItem } from "../components/motion/Reveal";
import { Arrow } from "../components/ui/Arrow";
import { useEmailHref } from "../hooks/useEmailHref";

const section = sections.find((s) => s.id === "contact")!;

/**
 * CONTACT
 * Cierre con composición tipográfica: cada medio (Gmail, LinkedIn, GitHub) en grande,
 * con subrayado naranja que se dibuja y flecha que se desplaza al hover.
 * El dato (email, perfil) va en chico.
 */
export function Contact() {
  const emailHref = useEmailHref();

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
          <ContactRow label="Gmail" value={contact.email} href={emailHref} />
        </StaggerItem>
        {contact.links.map((link) => (
          <StaggerItem key={link.label} as="li" className="border-b border-[var(--line)]">
            <ContactRow label={link.label} value={link.handle} href={link.href} />
          </StaggerItem>
        ))}
      </Stagger>
    </SectionShell>
  );
}

/**
 * Fila de contacto: nombre del medio en grande, dato en chico y flecha.
 * Los links web abren en pestaña nueva; `mailto:` abre la app de correo.
 */
function ContactRow({ label, value, href }: { label: string; value: string; href: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={`${label}: ${value}${external ? " (se abre en una pestaña nueva)" : ""}`}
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
