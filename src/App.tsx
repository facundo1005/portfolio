import { useCallback, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { sections, type SectionId } from "./content/site";
import { useActiveSection } from "./hooks/useActiveSection";
import { scrollToSection } from "./lib/scroll";
import { Header } from "./components/layout/Header";
import { SideRail } from "./components/layout/SideRail";
import { MenuOverlay } from "./components/layout/MenuOverlay";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Education } from "./sections/Education";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Contact } from "./sections/Contact";
import { Arrow } from "./components/ui/Arrow";

const SECTION_IDS = sections.map((s) => s.id);

export default function App() {
  const activeId = useActiveSection(SECTION_IDS) as SectionId;
  const active = sections.find((s) => s.id === activeId) ?? sections[0];
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    // El contenido deja de ser `inert` tras el render: devolver el foco después
    setTimeout(() => menuButtonRef.current?.focus(), 0);
  }, []);

  const navigateFromMenu = useCallback((id: SectionId) => {
    setMenuOpen(false);
    // Esperar a que el menú libere el scroll antes de desplazarse
    setTimeout(() => scrollToSection(id), 0);
  }, []);

  return (
    // reducedMotion="user": Motion respeta prefers-reduced-motion automáticamente
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="label-mono sr-only z-[60] rounded-full bg-chalk px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Saltar al contenido
      </a>

      <div inert={menuOpen}>
        <Header active={active} onOpenMenu={() => setMenuOpen(true)} ref={menuButtonRef} />
        <SideRail active={activeId} />

        <main id="main">
          <Hero onStart={() => scrollToSection("about")} />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <footer className="border-t border-[var(--line)]">
          <div className="label-mono mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-8 text-white/55 md:px-10">
            <span>Portfolio personal</span>
            <button
              type="button"
              onClick={() => scrollToSection("home")}
              className="group link-underline inline-flex items-center gap-2 text-mist transition-colors duration-150 hover:text-chalk"
            >
              Volver arriba
              <Arrow direction="up" className="size-3" />
            </button>
          </div>
        </footer>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <MenuOverlay active={activeId} onClose={closeMenu} onNavigate={navigateFromMenu} />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
