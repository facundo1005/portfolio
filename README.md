# Portfolio Facu

Portfolio personal con identidad visual inspirada en el básquet: minimalista, editorial y deportivo.

## Cómo iniciarlo

Requisitos: Node.js 20 o superior (instalado: v26).

```bash
npm install      # solo la primera vez
npm run dev      # servidor de desarrollo → http://localhost:5173
```

Otros comandos:

| Comando             | Qué hace                                           |
| ------------------- | -------------------------------------------------- |
| `npm run build`     | Verifica tipos y genera la versión final en `dist/` |
| `npm run preview`   | Sirve `dist/` en http://localhost:4173             |
| `npm run typecheck` | Solo verificación de TypeScript                    |

## Stack

React 19 · Vite 8 · TypeScript · Tailwind CSS 4 · Motion (ex Framer Motion) · tipografías Archivo y Geist servidas desde el propio proyecto (Fontsource).

## Estructura

```
src/
├── content/site.ts            ← TODO el contenido personal (editar acá)
├── styles/index.css           ← tokens, animación del Home, grano, utilidades de microinteracción
├── sections/                  ← Hero, About, Education, Skills, Projects, Contact
├── components/
│   ├── motion/Reveal.tsx      ← Reveal, MaskReveal, Stagger/StaggerItem, DrawLine
│   ├── court/                 ← CourtLines (media cancha SVG), CourtDivider (separador)
│   ├── layout/                ← Header, SideRail, MenuOverlay, SectionShell
│   └── ui/                    ← Arrow, Ball, Logo, Placeholder
├── hooks/                     ← useActiveSection, useScrollProgress
└── lib/                       ← motion (tokens), scroll, spotlight
public/proyectos/              ← demos estáticas de proyectos
```

## Sistema de animaciones

- **`Reveal`**: fade + 16 px de desplazamiento al entrar en pantalla.
- **`MaskReveal`**: el texto sube desde debajo de su línea (títulos).
- **`Stagger` / `StaggerItem`**: entrada escalonada de listas y grillas (60 ms).
- **`DrawLine`** y **`CourtDivider`**: líneas que se dibujan con `scaleX`.
- Utilidades CSS: `link-underline`, `group-underline`, `spotlight` (brillo que sigue al cursor).
- Todo anima solo `transform` y `opacity`, se dispara una vez y respeta `prefers-reduced-motion`.

## Contenido pendiente

Todo texto entre corchetes `[ ... ]` en `src/content/site.ts` es un placeholder y se ve subrayado en punteado en pantalla.

## Antes de publicar

1. En `.env`, completá `VITE_SITE_URL` con el dominio final (sin barra al final). Lo usan las etiquetas de redes sociales (Open Graph/Twitter) para la imagen `public/og-image.png`.
2. En `public/robots.txt`, agregá la línea `Sitemap:` con el dominio, si generás un sitemap.
3. `npm.cmd run build` y subí la carpeta `dist/` (Vercel, Netlify o GitHub Pages).

Rendimiento: Archivo y Geist se sirven desde `public/fonts` (solo subconjunto latino) y se precargan en `index.html`.

## Windows: error "la ejecución de scripts está deshabilitada"

Si PowerShell bloquea `npm`, usá `npm.cmd run dev`.

## Sistema visual

- **Colores:** `ink #101010` (fondo) · `court #1C1C1C` · `chalk #FFFFFF` · `mist #BDBDBD` · `ball #F47B20` (solo acento).
- **Tipografía:** Archivo condensada 800 para títulos, Geist para texto, Geist Mono para etiquetas y datos.
- **Numeración:** cada sección tiene un número de camiseta (00–05), usado en toda la navegación.
- **Motion:** curvas `--ease-out`, `--ease-in-out` y `--ease-drawer`; entradas de 500–950 ms, hovers de 150 ms o menos, springs con rebote bajo (0.15). Todo respeta `prefers-reduced-motion`.
