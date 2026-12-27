import { fullName } from "../../content/site";
import { Ball } from "./Ball";

/** Logotipo: nombre completo en condensada + la pelota como punto final. */
export function Logo() {
  return (
    <span className="font-condensed flex items-end gap-[0.12em] text-[1.4rem] leading-none whitespace-nowrap uppercase">
      {fullName}
      <Ball className="mb-[0.12em] size-[0.24em]" />
    </span>
  );
}
