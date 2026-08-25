import { MapPin, Phone, Mail } from "lucide-react";
import logoE4 from "@/assets/logo-e4.png";
import logoI9 from "@/assets/logo-i9.png";

const socialIcon =
  "w-10 h-10 rounded-md border border-primary/40 bg-primary/10 flex items-center justify-center text-primary hover:text-white hover:bg-primary hover:border-primary transition-all duration-300";

const InstagramGlyph = () => (
  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const LinkedInGlyph = () => (
  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export function Footer() {
  return (
    <footer className="py-14 md:py-20 bg-ink border-t border-white/5 flex justify-center">
      <div className="w-full max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr] gap-12 lg:gap-16">
          {/* Marca + social */}
          <div className="flex flex-col gap-6">
            <img src={logoE4} alt="E4 Automação" className="h-11 w-auto object-contain self-start" />
            <p className="text-[11px] leading-relaxed text-secondary max-w-xs">
              Engenharia em painéis elétricos industriais e automação para saneamento e indústria.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/e4automacao/"
                target="_blank"
                rel="noopener noreferrer"
                className={socialIcon}
                title="Instagram"
                aria-label="Instagram"
              >
                <InstagramGlyph />
              </a>
              <a
                href="https://br.linkedin.com/company/e4-automa%C3%A7%C3%A3o-industrial"
                target="_blank"
                rel="noopener noreferrer"
                className={socialIcon}
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <LinkedInGlyph />
              </a>
            </div>
          </div>

          {/* Navegação */}
          <div className="flex flex-col gap-5">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Navegação</span>
            <div className="flex flex-col gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-secondary">
              <a href="/#solucoes" className="hover:text-primary transition-colors w-fit">Soluções</a>
              <a href="/#quem-somos" className="hover:text-primary transition-colors w-fit">Quem Somos</a>
              <a href="/trabalhe-conosco" className="hover:text-primary transition-colors w-fit">Trabalhe Conosco</a>
              <a href="/blog" className="hover:text-primary transition-colors w-fit">Blog</a>
            </div>
          </div>

          {/* Contato */}
          <div className="flex flex-col gap-5">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Contato</span>
            <div className="flex flex-col gap-4 text-[11px] text-secondary leading-relaxed">
              <span className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5 stroke-[1.5]" />
                Av. Angelina Ricci Vezozzo, 1049 — Indústrias Leves — Londrina/PR
              </span>
              <a href="tel:+5543998701131" className="flex items-center gap-3 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-primary shrink-0 stroke-[1.5]" />
                (43) 99870-1131
              </a>
              <a href="mailto:comercial@e4automacao.com.br" className="flex items-center gap-3 hover:text-primary transition-colors">
                <Mail className="w-4 h-4 text-primary shrink-0 stroke-[1.5]" />
                comercial@e4automacao.com.br
              </a>
            </div>
          </div>
        </div>

        {/* Linha inferior */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[9px] font-black uppercase tracking-[0.2em] text-secondary">
          <span>© {new Date().getFullYear()} E4 Automação · CNPJ 47.810.899/0001-71</span>
          <a
            href="https://i9companymkt.online"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-primary transition-colors"
          >
            <span className="text-[7px] md:text-[8px] text-secondary/60">Desenvolvido por</span>
            <img
              src={logoI9}
              alt="i9 Company"
              loading="lazy"
              className="h-10 md:h-12 w-auto"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
