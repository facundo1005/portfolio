import { useEffect, useState } from "react";
import { contact } from "../content/site";

/**
 * Devuelve el link de email adecuado para el dispositivo:
 * - Computadora: redacción de Gmail en el navegador.
 * - Celular/tablet: `mailto:`, que abre la app de correo del teléfono
 *   (Gmail web en el celular no abre la app y pide iniciar sesión).
 * Arranca con la versión de computadora (es la que llega prerenderizada)
 * y se ajusta al montar, sin desajustes de hidratación.
 */
export function useEmailHref() {
  const [href, setHref] = useState(contact.gmailCompose);

  useEffect(() => {
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const mobileUA = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    if (touch || mobileUA) setHref(contact.mailto);
  }, []);

  return href;
}
