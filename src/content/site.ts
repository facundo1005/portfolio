/**
 * CONTENIDO DEL SITIO
 * --------------------------------------------------------------
 * Toda la información personal vive acá, separada de los componentes.
 * Cualquier valor envuelto en corchetes `[ ... ]` es un PLACEHOLDER:
 * el componente <Placeholder> lo muestra con estilo de "pendiente"
 * para que sea evidente en pantalla hasta reemplazarlo por el dato real.
 */

/** Carrera actual: se usa en el Home y en Education. */
const DEGREE = "Tecnicatura Universitaria en Informática Aplicada al Diseño Multimedia y de Sitios Web";

/** Origen (dato del usuario). Se muestra en About me. */
const ORIGIN = "Paraná, Entre Ríos";

export const profile = {
  firstName: "Facundo",
  lastName: "Martinez",
  /** Presentación: redactada por diseño a pedido del usuario. Solo usa datos que él dio. */
  intro:
    "Estudiante enfocado en la programación: me gusta convertir ideas en código que funciona y aprender algo nuevo en cada proyecto. El básquet sigue siendo parte de mi historia.",
  /** Ficha tipo "box score" del Home. */
  stats: [
    { label: "Carrera", value: DEGREE },
    /** Redactado por diseño a pedido del usuario. */
    { label: "Estado", value: "En formación y abierto a nuevas oportunidades" },
  ],
} as const;

export const fullName = `${profile.firstName} ${profile.lastName}`;

/**
 * EDUCATION
 * Secundario y cursos son opcionales: se agregan solo si el usuario los provee.
 */
export const education = {
  degree: DEGREE,
  institution: "Universidad Nacional del Litoral (UNL)",
  /** Año de ingreso a la carrera (dato del usuario). */
  start: "2023",
  /** Estado de la carrera (el usuario prefiere "En curso"). */
  status: "En curso",
};

/**
 * ABOUT ME
 * Todo entre corchetes es pendiente: se completa con la información del usuario.
 */
export const about = {
  /**
   * Historia: redactada por diseño a pedido del usuario, a partir de lo que contó
   * (llegó a la programación y a la carrera por los juegos y el gusto por la computadora).
   */
  lead: "Todo empezó con los videojuegos y las ganas de entender qué había detrás de la pantalla.",
  story: [
    "Mi relación con la tecnología arrancó jugando. Con el tiempo, el interés pasó de los juegos a la computadora en sí: cómo funciona, cómo se construye lo que vemos y todo lo que se puede crear con ella.",
    "Ese gusto fue el que me llevó a la programación y a estudiar la Tecnicatura Universitaria en Informática Aplicada al Diseño Multimedia y de Sitios Web, donde hoy sigo aprendiendo a convertir esa curiosidad en proyectos.",
  ],
  /** Lugar de origen: se muestra integrado al bloque de historia (sin fotos, por decisión del usuario). */
  origin: ORIGIN,
  /**
   * Tres rasgos: elegidos por diseño a pedido del usuario, derivados de lo que contó
   * (historia con los juegos, el básquet y la presentación orientada a aprender).
   */
  traits: [
    {
      title: "Constante",
      text: "Avanzo paso a paso y no suelto un problema hasta resolverlo.",
    },
    {
      title: "Trabajo en equipo",
      text: "Creo que las mejores ideas aparecen cuando se comparten y se construyen con otros.",
    },
    {
      title: "Ganas de aprender",
      text: "Cada proyecto es una oportunidad para sumar algo nuevo.",
    },
  ],
};

/**
 * SKILLS (solo técnicas: las personales viven en About me).
 * `core`: tecnologías principales, de la base a lo más avanzado (`type` = descripción técnica).
 * `groups`: el resto del stack, agrupado como lo listó el usuario.
 */
export const skills = {
  role: "Front-End Developer",
  core: [
    { name: "HTML5", type: "Estructura" },
    { name: "CSS3", type: "Estilos" },
    { name: "JavaScript", type: "Lenguaje" },
    { name: "React", type: "Librería de UI" },
  ],
  groups: [
    { title: "Frameworks CSS", items: ["Bootstrap", "Tailwind CSS"] },
    { title: "Herramientas y prácticas", items: ["Git & GitHub", "Responsive Design", "UI/UX Basics"] },
  ],
};

/**
 * PROJECTS
 * Para sumar un proyecto, agregá un objeto a la lista. `demo` y `repo` son opcionales:
 * si no hay link, el botón no aparece.
 */
export type Project = {
  title: string;
  /** Línea corta de contexto (materia, año, tipo de trabajo). Opcional. */
  context?: string;
  description: string;
  tech: string[];
  demo?: string;
  repo?: string;
  /** Captura del proyecto (1600×1000, en public/images/projects). Opcional. */
  image?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    // Fuente: README del proyecto (TP_Integrador_Refugio_Patitas.zip)
    title: "Refugio Patitas Traviesas",
    context: "TP Integrador · Programación Web III · 2026",
    description:
      "Sistema web para gestionar los animales de un refugio y sus solicitudes de adopción: altas, filtros, aprobación y rechazo, e historial. Incluye validaciones, protección contra CSRF, XSS e inyección SQL, y transacciones para que un animal nunca quede prometido a dos familias.",
    tech: ["Java 17", "Jakarta MVC", "JSP", "MySQL", "JDBC", "HTML + CSS"],
    // Demo visual estática (public/proyectos/refugio-patitas): la app real necesita GlassFish + MySQL.
    demo: "proyectos/refugio-patitas/index.html",
    repo: "https://github.com/facundo1005/refugio-patitas",
    image: {
      src: "/images/projects/refugio-patitas.jpg",
      alt: "Pantalla de Animales de Refugio Patitas Traviesas: listado con filtros por especie y estado y acciones por animal",
    },
  },
];

/**
 * CONTACT
 * Para sumar una red (ej. GitHub), agregá un objeto a `links`.
 */
export const contact = {
  lead: "Si te interesa mi perfil o querés proponerme un proyecto, escribime.",
  email: "fm472760@gmail.com",
  /** Abre la ventana "Redactar" de Gmail en el navegador con el destinatario y el asunto cargados. */
  gmailCompose:
    "https://mail.google.com/mail/?view=cm&fs=1&to=fm472760@gmail.com&su=" +
    encodeURIComponent("Contacto desde tu portfolio"),
  /** En celulares se usa este: abre la app de correo del teléfono. */
  mailto: "mailto:fm472760@gmail.com?subject=" + encodeURIComponent("Contacto desde tu portfolio"),
  links: [
    {
      label: "LinkedIn",
      handle: "/in/facundo-martinez-9ba7b8433",
      href: "https://www.linkedin.com/in/facundo-martinez-9ba7b8433/",
    },
    {
      label: "GitHub",
      handle: "/facundo1005",
      href: "https://github.com/facundo1005",
    },
  ],
};

/**
 * Secciones del sitio.
 * `number`  → numeración tipo camiseta (00–05), usada en toda la navegación.
 * `spot`    → posición en la media cancha del menú (coordenadas del viewBox 500×470).
 *             El recorrido avanza como una jugada: del círculo central hacia el aro.
 */
export const sections = [
  { id: "home", number: "00", label: "Inicio", spot: { x: 250, y: 440 } },
  { id: "about", number: "01", label: "Sobre mí", spot: { x: 250, y: 300 } },
  { id: "education", number: "02", label: "Formación", spot: { x: 92, y: 225 } },
  { id: "skills", number: "03", label: "Habilidades", spot: { x: 408, y: 225 } },
  { id: "projects", number: "04", label: "Proyectos", spot: { x: 250, y: 190 } },
  { id: "contact", number: "05", label: "Contacto", spot: { x: 250, y: 52 } },
] as const;

export type Section = (typeof sections)[number];
export type SectionId = Section["id"];
