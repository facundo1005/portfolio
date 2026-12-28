import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

/**
 * Entrada de servidor, usada solo al compilar (scripts/prerender.mjs).
 * Genera el HTML de la página para que el contenido llegue armado al navegador
 * y a los buscadores; después React lo "hidrata" en main.tsx.
 */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
