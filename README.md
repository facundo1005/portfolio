# Facundo Martinez — Portfolio

**🔗 [facundo-martinez.vercel.app](https://facundo-martinez.vercel.app)**

[![Vista previa del portfolio de Facundo Martinez](public/og-image-v2.png)](https://facundo-martinez.vercel.app)

Portfolio personal de **Facundo Martinez**, Front-End Developer y estudiante de la Tecnicatura Universitaria en Informática Aplicada al Diseño Multimedia y de Sitios Web (UNL).

Un sitio de una sola página con diseño **editorial y minimalista**, que usa el básquet como identidad visual: líneas de cancha, numeración tipo camiseta y una pelota naranja como único acento de color.

---

## Características

- **Seis secciones:** Inicio, Sobre mí, Formación, Habilidades, Proyectos y Contacto.
- **Navegación con identidad propia:**
  - menú a pantalla completa con una media cancha donde cada sección es una posición;
  - riel lateral que muestra la sección activa y el progreso de lectura;
  - marcador en el encabezado que cambia como un tablero ("03 / 05").
- **Animación de entrada en el Home:** la cancha se dibuja, el nombre aparece línea por línea y la pelota hace una parábola hasta convertirse en el punto final del nombre.
- **Sistema de animaciones reutilizable:** revelado de títulos, entradas escalonadas, líneas que se dibujan y parallax suave. Todo anima solo `transform` y `opacity`.
- **Microinteracciones discretas:** subrayados animados, flechas que se desplazan y un brillo tenue que sigue al cursor en las tarjetas.
- **Proyectos con demo integrada:** [Refugio Patitas Traviesas](https://github.com/facundo1005/refugio-patitas) tiene una demo visual navegable dentro del propio sitio.
- **Accesibilidad:** contraste WCAG AA, navegación completa por teclado, enlace para saltar al contenido y respeto de `prefers-reduced-motion`.
- **Rendimiento:** tipografías del subconjunto latino servidas desde el propio sitio y precargadas, sin imágenes pesadas.
- **SEO:** metadatos, imagen para redes sociales (Open Graph / Twitter), datos estructurados de Schema.org, `sitemap.xml` y `robots.txt`.
- **Responsive:** probado desde 320 px hasta 1920 px, también con el celular en horizontal.

## Stack

| Área | Tecnología |
| --- | --- |
| Framework | [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org) |
| Build | [Vite](https://vite.dev) |
| Estilos | [Tailwind CSS 4](https://tailwindcss.com) |
| Animaciones | [Motion](https://motion.dev) (ex Framer Motion) y CSS |
| Tipografías | [Archivo](https://github.com/Omnibus-Type/Archivo), [Geist y Geist Mono](https://github.com/vercel/geist-font) |
| Publicación | [Vercel](https://vercel.com) |

## Sistema visual

| Token | Color | Uso |
| --- | --- | --- |
| `ink` | `#101010` | Fondo |
| `court` | `#1C1C1C` | Superficies |
| `chalk` | `#FFFFFF` | Texto principal |
| `mist` | `#BDBDBD` | Texto secundario |
| `ball` | `#F47B20` | Único acento: pelota, estado activo y foco |

- **Tipografía:** Archivo condensada en peso 800 para títulos, Geist para textos y Geist Mono para etiquetas y datos.
- **Numeración:** cada sección tiene un número de camiseta (00–05) que se repite en toda la navegación.
- **Movimiento:** entradas de 0,5 a 0,95 s con curvas suaves y hovers de 150 ms o menos. Las animaciones se disparan una sola vez y nunca bloquean el scroll.

## Correrlo localmente

Requiere [Node.js](https://nodejs.org) 20 o superior.

```bash
git clone https://github.com/facundo1005/portfolio.git
cd portfolio
npm install
npm run dev
```

Se abre en **http://localhost:5173**.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Verifica tipos y genera la versión final en `dist/` |
| `npm run preview` | Sirve la versión final en http://localhost:4173 |
| `npm run typecheck` | Solo verificación de TypeScript |

> **Windows:** si PowerShell muestra "la ejecución de scripts está deshabilitada", usá `npm.cmd` en lugar de `npm` (por ejemplo, `npm.cmd run dev`).

## Estructura

```
src/
├── content/site.ts          ← todo el contenido del sitio (textos, skills, proyectos, contacto)
├── sections/                ← Inicio (Hero), Sobre mí, Formación, Habilidades, Proyectos, Contacto
├── components/
│   ├── motion/Reveal.tsx    ← primitivas de animación reutilizables
│   ├── court/               ← media cancha en SVG y separadores entre secciones
│   ├── layout/              ← Header, SideRail, MenuOverlay, SectionShell
│   └── ui/                  ← Arrow, Ball, Logo
├── hooks/                   ← sección activa y progreso de scroll
├── lib/                     ← tokens de animación, navegación y efecto spotlight
└── styles/index.css         ← tokens de diseño, animación del Home y microinteracciones
public/
├── fonts/                   ← tipografías y sus licencias
├── proyectos/               ← demos estáticas de proyectos
└── og-image-v2.png          ← imagen para redes sociales
```

Para actualizar textos, sumar un proyecto o cambiar los datos de contacto alcanza con editar `src/content/site.ts`.

## Publicación

El sitio se publica en **Vercel** y se vuelve a publicar solo con cada cambio que llega a la rama `main`. La variable `VITE_SITE_URL` (en `.env`) define el dominio que usan las etiquetas para redes sociales.

## Créditos

- Tipografías **Archivo** y **Geist** bajo licencia [SIL Open Font License 1.1](public/fonts/).
- Diseño, gráficos de cancha e imagen para redes hechos especialmente para este sitio. Sin fotos de stock.

## Contacto

- **Portfolio:** [facundo-martinez.vercel.app](https://facundo-martinez.vercel.app)
- **LinkedIn:** [facundo-martinez-9ba7b8433](https://www.linkedin.com/in/facundo-martinez-9ba7b8433/)
- **Email:** [fm472760@gmail.com](mailto:fm472760@gmail.com)
