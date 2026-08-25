import { useState } from "react";
import logoE4 from "@/assets/logo-e4.png";
import { Link } from "@tanstack/react-router";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "/#quem-somos", label: "Quem Somos" },
    { href: "/#solucoes", label: "Soluções Técnicas" },
    { href: "/#cases", label: "Cases" },
    { href: "/trabalhe-conosco", label: "Trabalhe Conosco" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10 flex justify-center">
      <div className="w-full max-w-7xl px-4 md:px-6 h-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-5 xl:gap-7 min-w-0 lg:-ml-32">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img src={logoE4} alt="E4 Automação" className="h-10 md:h-12 w-auto object-contain" />
          </Link>

          {/* Divisória fina entre logomarca e menu */}
          <span className="hidden lg:block h-8 w-px bg-white/15 shrink-0" />

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[10px] xl:text-[11px] font-bold tracking-[0.1em] xl:tracking-[0.12em] uppercase text-white/70">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-primary transition-colors whitespace-nowrap">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3 lg:-mr-24">
          <a href="/#contato" className="hidden md:inline-flex items-center bg-primary text-white px-5 xl:px-8 py-2.5 xl:py-3 text-[9px] xl:text-[11px] font-black uppercase tracking-widest hover:bg-primary-deep transition-all rounded-lg shadow-[0_0_20px_rgba(28,111,146,0.4)] whitespace-nowrap">
            Consultoria Técnica
          </a>
          
          {/* Mobile Menu Toggle — ícone animado personalizado E4 */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden group relative grid h-11 w-11 place-items-center rounded-lg border transition-all duration-300 ${
              isMenuOpen
                ? "border-primary/60 bg-primary/15"
                : "border-white/15 bg-white/5 hover:border-primary/50 hover:bg-primary/10"
            }`}
            aria-label="Menu"
            aria-expanded={isMenuOpen}
          >
            <span className="relative flex h-4 w-5 flex-col justify-between">
              <span
                className={`block h-[2px] w-full rounded-full transition-all duration-300 ease-out ${
                  isMenuOpen ? "translate-y-[7px] rotate-45 bg-primary" : "bg-white group-hover:bg-primary"
                }`}
              />
              <span
                className={`block h-[2px] rounded-full transition-all duration-300 ease-out ${
                  isMenuOpen ? "w-0 opacity-0" : "w-3/4 bg-white group-hover:w-full group-hover:bg-primary"
                }`}
              />
              <span
                className={`block h-[2px] w-full rounded-full transition-all duration-300 ease-out ${
                  isMenuOpen ? "-translate-y-[7px] -rotate-45 bg-primary" : "bg-white group-hover:bg-primary"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-20 inset-x-0 bg-black/95 backdrop-blur-xl border-b border-white/10 animate-in slide-in-from-top fade-in duration-300 max-h-[calc(100vh-80px)] overflow-y-auto">
          <nav className="flex flex-col p-6 gap-1 text-[11px] font-black uppercase tracking-widest text-white/70">
            {navLinks.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="group flex items-center justify-between py-3.5 border-b border-white/5 hover:text-primary transition-colors animate-in fade-in slide-in-from-left-3"
                style={{ animationDelay: `${idx * 60}ms`, animationFillMode: "both" }}
              >
                <span>{link.label}</span>
                <span className="h-[6px] w-[6px] rounded-full bg-primary/0 group-hover:bg-primary transition-colors" />
              </a>
            ))}
            <a href="/#contato" onClick={() => setIsMenuOpen(false)} className="mt-5 inline-flex items-center justify-center bg-primary text-white px-8 py-4 text-[11px] font-black uppercase tracking-widest rounded-lg shadow-[0_0_20px_rgba(28,111,146,0.4)] hover:bg-primary-deep transition-all">
              Consultoria Técnica
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
