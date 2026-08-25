import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import banner1 from "@/assets/banner-1.jpg";
import banner2 from "@/assets/banner-2.jpg";
import banner3 from "@/assets/banner-3.jpg";
import banner4 from "@/assets/banner-4.jpg";
import banner5 from "@/assets/banner-5.jpg";

const banners = [
  {
    img: banner1,
    kicker: "Centro de Comando de Motores",
    title: "Painéis CCM de Alta Performance",
    desc: "Engenharia completa do projeto à montagem, com certificação IEC 61439.",
  },
  {
    img: banner2,
    kicker: "Automação & Telemetria",
    title: "Controle Industrial Inteligente",
    desc: "Painéis CLP e sistemas de telemetria para monitoramento em tempo real.",
  },
  {
    img: banner3,
    kicker: "Saneamento",
    title: "Soluções para Estações de Bombeamento",
    desc: "+18 anos de experiência atendendo as maiores companhias de saneamento.",
  },
  {
    img: banner4,
    kicker: "Distribuição de Energia",
    title: "Quadros QGBT & QDL Sob Medida",
    desc: "Quadros de baixa tensão projetados para máxima segurança e eficiência.",
  },
  {
    img: banner5,
    kicker: "Engenharia Industrial",
    title: "Montagem de Painéis Elétricos",
    desc: "Estrutura própria com testes rigorosos em fábrica antes da entrega.",
  },
];

export function HeroBannerCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5500, stopOnInteraction: false }),
  ]);
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="top" className="relative bg-black pt-20">
      {/* Faixa de atendimento */}
      <div className="bg-primary text-white">
        <div className="mx-auto max-w-7xl px-6 py-2.5 flex items-center justify-center gap-2 text-center">
          <MapPin className="h-4 w-4 shrink-0" />
          <span className="text-[11px] sm:text-xs font-black uppercase tracking-[0.2em]">
            Felipe Silva • Atendimento em Londrina e Região
          </span>
        </div>
      </div>

      <div className="relative overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {banners.map((b, i) => (
            <div key={i} className="relative flex-[0_0_100%] min-w-0">
              <div className="relative h-[68vh] min-h-[460px] max-h-[760px] w-full">
                <img
                  src={b.img}
                  alt={b.title}
                  width={1920}
                  height={896}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {/* overlay para legibilidade do texto à esquerda */}
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/10" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                <div className="relative h-full mx-auto max-w-7xl px-6 flex items-center">
                  <div className="max-w-xl">
                    <span className="text-[11px] font-black tracking-[0.4em] text-primary-glow uppercase mb-4 block">
                      {b.kicker}
                    </span>
                    <h2 className="text-2xl sm:text-5xl xl:text-6xl font-['Orbitron',_sans-serif] font-black uppercase tracking-tight text-white leading-[1.05] mb-5">
                      {b.title}
                    </h2>
                    <p className="text-sm sm:text-lg text-white/80 font-medium leading-relaxed mb-8 max-w-md">
                      {b.desc}
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <a
                        href="#contato"
                        className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 text-xs font-black uppercase tracking-[0.2em] hover:bg-primary-deep transition-all shadow-xl rounded-lg"
                      >
                        Solicitar Orçamento <ArrowRight className="h-4 w-4" />
                      </a>
                      <a
                        href="#solucoes"
                        className="inline-flex items-center border border-white/30 bg-black/30 backdrop-blur-sm text-white px-8 py-4 text-xs font-black uppercase tracking-[0.2em] hover:bg-white/10 transition-all rounded-lg"
                      >
                        Nossas Soluções
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Setas */}
        <button
          type="button"
          aria-label="Banner anterior"
          onClick={() => emblaApi?.scrollPrev()}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 grid place-items-center h-11 w-11 rounded-lg bg-black/40 hover:bg-primary text-white border border-white/15 transition-all"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Próximo banner"
          onClick={() => emblaApi?.scrollNext()}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 grid place-items-center h-11 w-11 rounded-lg bg-black/40 hover:bg-primary text-white border border-white/15 transition-all"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2.5">
          {banners.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ir para banner ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`h-1.5 rounded-full transition-all ${
                selected === i ? "w-8 bg-primary" : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}