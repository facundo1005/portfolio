import { projects, sections, type Project } from "../content/site";
import { SectionShell } from "../components/layout/SectionShell";
import { Reveal, Stagger, StaggerItem } from "../components/motion/Reveal";
import { Arrow } from "../components/ui/Arrow";
import { spotlightMove } from "../lib/spotlight";

const section = sections.find((s) => s.id === "projects")!;

/**
 * PROJECTS — tarjetas editoriales.
 * Borde fino, número grande con contorno, contexto, descripción, tecnologías
 * y links. Al hover: borde más visible, número en naranja y brillo que sigue al cursor.
 * Para sumar un proyecto, agregalo en src/content/site.ts.
 */
export function Projects() {
  return (
    <SectionShell section={section}>
      <Reveal as="p" className="mt-14 max-w-[48ch] text-lg text-mist md:mt-20">
        Pruebas, prácticas y proyectos en los que voy aplicando lo que aprendo.
      </Reveal>

      <Stagger as="ol" className="mt-12 grid gap-6 md:mt-16">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </Stagger>
    </SectionShell>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <StaggerItem
      as="li"
      onPointerMove={spotlightMove}
      className="spotlight group border border-[var(--line-strong)] transition-colors duration-300 ease-[var(--ease-soft)] hover:border-white/30"
    >
      <article className="p-6 md:p-10">
        {/* Encabezado de la tarjeta */}
        <div className="flex items-start justify-between gap-6">
          <span
            aria-hidden="true"
            className="font-condensed text-[clamp(3.5rem,7vw,6rem)] leading-[0.8] text-transparent tabular-nums transition-[-webkit-text-stroke-color] duration-300 [-webkit-text-stroke:1px_rgb(255_255_255/0.3)] group-hover:[-webkit-text-stroke-color:var(--color-ball)]"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          {project.context && (
            <p className="label-mono max-w-[44ch] text-right leading-snug text-white/45">{project.context}</p>
          )}
        </div>

        <div className="mt-10 grid gap-8 border-t border-[var(--line)] pt-8 lg:grid-cols-12 lg:gap-10">
          {project.image ? (
            <ProjectImage project={project} />
          ) : (
            <h3 className="font-condensed text-[clamp(2.25rem,4.4vw,4rem)] leading-[0.92] uppercase lg:col-span-5">
              {project.title}
            </h3>
          )}

          <div className={project.image ? "lg:col-span-6" : "lg:col-span-7"}>
            {project.image && (
              <h3 className="font-condensed mb-6 text-[clamp(2.25rem,4vw,3.5rem)] leading-[0.92] uppercase">
                {project.title}
              </h3>
            )}
            <p className="max-w-[60ch] text-mist">{project.description}</p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologías">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="label-mono rounded-full border border-[var(--line-strong)] px-3 py-1.5 text-white/70"
                >
                  {t}
                </li>
              ))}
            </ul>

            {(project.demo || project.repo) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.demo && <ProjectLink href={project.demo} label="Ver demo" title={project.title} primary />}
                {project.repo && <ProjectLink href={project.repo} label="Código" title={project.title} />}
              </div>
            )}
          </div>
        </div>
      </article>
    </StaggerItem>
  );
}

/**
 * Captura del proyecto en un marco fino. Si hay demo, la imagen la abre.
 * Hover: acercamiento muy leve (solo transform). Carga diferida y tamaño
 * declarado para que no haya saltos de layout.
 */
function ProjectImage({ project }: { project: Project }) {
  const image = project.image!;
  const frame =
    "group/img relative block aspect-[16/10] overflow-hidden border border-[var(--line-strong)] bg-court lg:col-span-6";
  const img = (
    <img
      src={image.src}
      alt={image.alt}
      width={1600}
      height={1000}
      loading="lazy"
      decoding="async"
      className="size-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out)] group-hover/img:scale-[1.03]"
    />
  );

  if (!project.demo) return <div className={frame}>{img}</div>;

  return (
    <a
      href={project.demo}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver demo: ${project.title} (se abre en una pestaña nueva)`}
      className={frame}
    >
      {img}
    </a>
  );
}

function ProjectLink({
  href,
  label,
  title,
  primary = false,
}: {
  href: string;
  label: string;
  title: string;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${title} (se abre en una pestaña nueva)`}
      className={`pressable group/link label-mono inline-flex h-11 items-center gap-2.5 rounded-full border px-5 transition-colors duration-200 ease-[var(--ease-soft)] ${
        primary
          ? "border-chalk bg-chalk text-ink hover:border-ball hover:bg-ball"
          : "border-[var(--line-strong)] text-chalk hover:border-white/50"
      }`}
    >
      {label}
      <Arrow className="size-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
    </a>
  );
}
