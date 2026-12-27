/**
 * Navega a una sección. Libera el bloqueo de scroll del menú (si lo hubiera)
 * antes de desplazarse, y respeta `prefers-reduced-motion`.
 */
export function scrollToSection(id: string) {
  document.documentElement.style.overflow = "";
  const target = document.getElementById(id);
  if (!target) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", id === "home" ? location.pathname : `#${id}`);

  // Mover el foco a la sección para lectores de pantalla y teclado
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}
