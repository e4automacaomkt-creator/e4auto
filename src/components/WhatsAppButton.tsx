import { useState, useEffect } from "react";
import logoE4 from "@/assets/logo-e4.png";
import { X } from "lucide-react";

export function WhatsAppButton() {
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    let obs: IntersectionObserver | null = null;
    let raf = 0;
    const visibleFooters = new Set<Element>();

    const updateBottomState = () => {
      const distanceToBottom =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setFooterVisible(visibleFooters.size > 0 || distanceToBottom < 360);
    };

    const attach = () => {
      const footers = Array.from(document.querySelectorAll("footer"));
      if (!footers.length) {
        raf = requestAnimationFrame(attach);
        return;
      }
      obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) visibleFooters.add(entry.target);
            else visibleFooters.delete(entry.target);
          });
          updateBottomState();
        },
        // Esconde antes de qualquer rodapé aparecer, inclusive o rodapé do CNPJ.
        { threshold: 0, rootMargin: "0px 0px 260px 0px" }
      );
      footers.forEach((footer) => obs?.observe(footer));
      updateBottomState();
    };
    attach();
    window.addEventListener("scroll", updateBottomState, { passive: true });
    window.addEventListener("resize", updateBottomState);
    return () => {
      if (obs) obs.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updateBottomState);
      window.removeEventListener("resize", updateBottomState);
    };
  }, []);

  const whatsappServices = [
    { label: "Painéis Elétricos", msg: "Olá! Gostaria de um orçamento para Painéis Elétricos." },
    { label: "Automação Industrial", msg: "Olá! Gostaria de saber mais sobre Automação Industrial." },
    { label: "Consultoria Técnica", msg: "Olá! Gostaria de uma consultoria técnica." },
    { label: "Outros Assuntos", msg: "Olá! Gostaria de falar com um atendente." },
  ];

  const openWhatsApp = (msg: string) => {
    const phone = "5543998701131";
    const encodedMsg = encodeURIComponent(msg);
    window.open(`https://wa.me/${phone}?text=${encodedMsg}`, "_blank");
    setIsWhatsAppOpen(false);
  };

  return (
    <>
      {/* WhatsApp Popup */}
      {isWhatsAppOpen && (
        <div className="fixed bottom-[calc(env(safe-area-inset-bottom)+10rem)] right-5 z-[101] w-[calc(100vw-2.5rem)] sm:bottom-24 sm:right-6 sm:w-72 bg-zinc-900 border border-white/10 rounded-lg shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300 origin-bottom-right">
          <div className="bg-primary p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <img src={logoE4} alt="E4" className="w-6 h-auto brightness-0 invert" />
              </div>
              <div>
                <div className="text-white text-xs font-black uppercase tracking-wider">E4 Automação</div>
                <div className="text-[10px] text-white/80 font-medium">Online agora</div>
              </div>
            </div>
            <button onClick={() => setIsWhatsAppOpen(false)} className="text-white/80 hover:text-white transition-colors">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
          <div className="p-4 bg-zinc-900/50">
            <div className="bg-white/5 rounded-md p-3 text-[11px] text-white/90 leading-relaxed mb-4">
              Olá! Seja bem-vindo à E4 Automação. Como podemos ajudar hoje? Escolha um serviço abaixo:
            </div>
            <div className="space-y-2">
              {whatsappServices.map((service, i) => (
                <button
                  key={i}
                  onClick={() => openWhatsApp(service.msg)}
                  className="w-full text-left bg-zinc-800 hover:bg-primary/20 border border-white/5 hover:border-primary/30 p-3 rounded-md transition-all duration-300 group"
                >
                  <div className="text-[10px] font-bold text-white uppercase tracking-widest group-hover:text-primary transition-colors">
                    {service.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      
      {/* WhatsApp Button */}
      <div
        className={`fixed bottom-[calc(env(safe-area-inset-bottom)+5rem)] right-5 z-[110] flex flex-col items-end isolate sm:bottom-6 sm:right-6 transition-opacity duration-300 ${footerVisible ? "opacity-0 pointer-events-none" : "opacity-100"}`}
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        <button
          onClick={() => setIsWhatsAppOpen(!isWhatsAppOpen)}
          className="w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 relative group"
          aria-label="WhatsApp"
        >
          <svg
            viewBox="0 0 32 32"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="w-8 h-8 sm:w-9 sm:h-9 relative z-10 fill-white"
          >
            <path d="M16.001 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.72 6.4L3.2 28.8l6.58-1.72a12.74 12.74 0 0 0 6.22 1.6h.01c7.06 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.63-3.75-9.05A12.71 12.71 0 0 0 16.001 3.2zm0 23.36h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.4a10.58 10.58 0 0 1-1.62-5.66c0-5.86 4.77-10.62 10.63-10.62 2.84 0 5.5 1.11 7.51 3.12a10.55 10.55 0 0 1 3.11 7.52c0 5.86-4.77 10.63-10.62 10.63zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.5.14-.66.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.53-.71-.54l-.6-.01c-.21 0-.55.08-.84.4-.29.32-1.1 1.07-1.1 2.62 0 1.55 1.13 3.04 1.29 3.25.16.21 2.23 3.4 5.4 4.77.76.33 1.34.52 1.8.66.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.16-1.52.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z"/>
          </svg>
        </button>
      </div>
    </>
  );
}
