import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CheckCircle2, LayoutGrid, Cpu, Gauge, Power, Zap, CircuitBoard, Droplet, ShieldCheck, X } from "lucide-react";
import ccm1 from "@/assets/serv-ccm-1.jpg";
import ccm2 from "@/assets/serv-ccm-2.jpg";
import clp1 from "@/assets/serv-clp-1.jpg";
import clp2 from "@/assets/serv-clp-2.jpg";
import tel1 from "@/assets/serv-telemetria-1.jpg";
import tel2 from "@/assets/serv-telemetria-2.jpg";
import fat1 from "@/assets/serv-fator-potencia-1.jpg";
import fat2 from "@/assets/serv-fator-potencia-2.jpg";
import soft1 from "@/assets/serv-soft-inversores-1.jpg";
import soft2 from "@/assets/serv-soft-inversores-2.jpg";
import qdlinox1 from "@/assets/serv-qdl-inox-1.jpg";
import qdlinox2 from "@/assets/serv-qdl-inox-2.jpg";
import booster1 from "@/assets/serv-booster-1.jpg";
import booster2 from "@/assets/serv-booster-2.jpg";
import qgbt1 from "@/assets/serv-qgbt-1.jpg";
import qgbt2 from "@/assets/serv-qgbt-2.jpg";
import tempo1 from "@/assets/serv-painel-tempo-1.jpg";
import tempo2 from "@/assets/serv-painel-tempo-2.jpg";
import tempo3 from "@/assets/serv-painel-tempo-3.jpg";
import cc1 from "@/assets/serv-painel-cc-1.jpg";
import cc2 from "@/assets/serv-painel-cc-2.jpg";
import qdlf1 from "@/assets/serv-qdlf-1.jpg";
import qdlf2 from "@/assets/serv-qdlf-2.jpg";

const serviceDetails: Record<string, any> = {
  "centro-de-comando-de-motores-ccm": {
    title: "CCM — Centro de Comando de Motores",
    category: "Automação Industrial",
    description: "Centros de Comando de Motores (CCM) projetados para máxima eficiência e segurança operacional em ambientes industriais de grande porte.",
    features: ["Partida Direta e Estrela-Triângulo", "Soft-Starters e Inversores de Frequência", "Gavetas Fixas ou Extraíveis", "Comunicação em Rede (Profibus, Modbus, Ethernet)"],
    image: ccm1,
    gallery: [ccm1, ccm2],
    icon: LayoutGrid
  },
  "painel-de-automacao-clp": {
    title: "Painel de Automação CLP",
    category: "Inteligência Industrial",
    description: "Programação e integração de Controladores Lógicos Programáveis para controle total de processos industriais.",
    features: ["Lógica de Controle Avançada", "IHM e Sistemas Supervisórios", "Integração Multimarcas", "Otimização de Ciclos de Produção"],
    image: clp1,
    gallery: [clp1, clp2],
    icon: Cpu
  },
  "painel-de-telemetria": {
    title: "Painel de Telemetria",
    category: "Monitoramento Remoto",
    description: "Sistemas de monitoramento e controle à distância para infraestruturas críticas e saneamento.",
    features: ["Monitoramento em Tempo Real", "Históricos e Relatórios", "Alarmes via SMS/E-mail", "Conectividade via Rádio ou Satélite"],
    image: tel1,
    gallery: [tel1, tel2],
    icon: Gauge
  },
  "painel-de-correcao-de-fator-de-potencia": {
    title: "Correção de Fator de Potência",
    category: "Eficiência Energética",
    description: "Painéis projetados para otimizar o consumo de energia reativa e evitar multas por baixo fator de potência.",
    features: ["Bancos de Capacitores Automáticos", "Controladores Digitais de Fator de Potência", "Proteção Individual por Estágio", "Redução de Perdas Térmicas"],
    image: fat1,
    gallery: [fat1, fat2],
    icon: Zap
  },
  "painel-soft-inversores": {
    title: "Painel Soft-Inversores",
    category: "Acionamentos",
    description: "Soluções de acionamento eletrônico com soft-starters e inversores de frequência para motores de alta performance, garantindo partidas suaves e controle de velocidade.",
    features: ["Redução de Stress Mecânico", "Economia de Energia", "Controle Preciso de Velocidade e Torque", "Proteção Completa do Motor"],
    image: soft1,
    gallery: [soft1, soft2],
    icon: Power
  },
  "painel-booster": {
    title: "Painel Booster",
    category: "Pressurização e Bombeamento",
    description: "Painéis de comando para sistemas booster de pressurização, com controle de pressão e operação automática de conjuntos motobomba.",
    features: ["Controle de Pressão em Tempo Real", "Alternância e Revezamento de Bombas", "Inversores de Frequência Integrados", "Proteção Completa do Conjunto Motobomba"],
    image: booster1,
    gallery: [booster1, booster2],
    icon: Droplet
  },
  "painel-ao-tempo": {
    title: "Painel ao Tempo",
    category: "Instalação Externa",
    description: "Painéis projetados para instalação externa, com enclausuramento robusto e proteção contra intempéries para ambientes severos.",
    features: ["Enclausuramento em Aço Inox", "Grau de Proteção IP elevado", "Resistência a Intempéries e UV", "Ventilação e Climatização Interna"],
    image: tempo1,
    gallery: [tempo1, tempo2, tempo3],
    icon: ShieldCheck
  },
  "painel-cc-corrente-continua": {
    title: "Painel CC — Corrente Contínua",
    category: "Energia em Corrente Contínua",
    description: "Painéis de corrente contínua com retificadores e bancos de baterias para alimentação ininterrupta de cargas críticas.",
    features: ["Retificadores e Carregadores", "Bancos de Baterias", "Supervisão e Alarmes", "Alta Confiabilidade Operacional"],
    image: cc1,
    gallery: [cc1, cc2],
    icon: Power
  },
  "quadro-geral-de-baixa-tensao-qgbt": {
    title: "QGBT — Quadro Geral de Baixa Tensão",
    category: "Distribuição",
    description: "Quadros de distribuição principal para indústrias e grandes edifícios comerciais.",
    features: ["Alta Capacidade de Interrupção", "Barramentos Dimensionados", "Seccionamento Geral e Derivações", "Medição de Energia Integrada"],
    image: qgbt1,
    gallery: [qgbt1, qgbt2],
    icon: Zap
  },
  "quadro-de-distribuicao-e-luz-qdl-inox": {
    title: "QDL Inox — Quadro de Distribuição e Luz",
    category: "Distribuição",
    description: "Quadros de distribuição para iluminação e tomadas em aço inox, com foco em organização, durabilidade e segurança.",
    features: ["Estrutura em Aço Inox", "Circuitos Identificados", "Proteção DR e DPS", "Fácil Manutenção"],
    image: qdlinox1,
    gallery: [qdlinox1, qdlinox2],
    icon: Zap
  },
  "quadro-de-distribuicao-de-luz-e-forca-qdlf": {
    title: "QDLF — Quadro de Distribuição de Luz e Força",
    category: "Distribuição",
    description: "Quadros de distribuição de luz e força que integram circuitos de iluminação e cargas de força em um único painel organizado.",
    features: ["Circuitos de Luz e Força Integrados", "Barramentos Dimensionados", "Proteção DR e DPS", "Identificação Completa de Circuitos"],
    image: qdlf1,
    gallery: [qdlf1, qdlf2],
    icon: Zap
  }
};

export const Route = createFileRoute("/servicos/$serviceId")({
  component: ServicePage,
});

function ServicePage() {
  const { serviceId } = Route.useParams();
  const service = serviceDetails[serviceId] || serviceDetails["centro-de-comando-de-motores-ccm"];
  const Icon = service.icon;
  const gallery: string[] = service.gallery || [service.image];
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground font-['Montserrat',_sans-serif] antialiased">
      {/* Hero — estrutural preto, igual à home */}
      <section className="relative pt-32 pb-20 min-h-[62vh] flex items-center overflow-hidden bg-black">
        <img src={service.image} alt={service.title} className="absolute inset-0 w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/55 to-black" />
        <div className="relative w-full max-w-7xl mx-auto px-6">
          <div className="max-w-4xl animate-in fade-in slide-in-from-bottom duration-1000">
            <span className="inline-block py-2 px-5 bg-primary text-white text-[10px] font-black uppercase tracking-[0.4em] mb-6 rounded-full shadow-xl">
              {service.category}
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-['Orbitron',_sans-serif] font-black uppercase leading-[1.05] tracking-[0.05em] text-white mb-8">
              {service.title}
            </h1>
            <a href="/#contato" className="inline-flex items-center justify-center gap-3 bg-primary text-white px-8 md:px-10 py-4 md:py-5 text-[10px] md:text-xs font-black uppercase tracking-[0.25em] hover:bg-primary-deep transition-all rounded-xl shadow-2xl hover:scale-105 active:scale-95">
              Solicitar Orçamento
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Sobre a Solução — banda branca */}
      <section className="py-20 md:py-28 bg-section-light border-y border-section-border flex justify-center">
        <div className="w-full max-w-[1100px] px-6">
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center">
            <div className="relative rounded-2xl overflow-hidden border border-section-border shadow-[0_18px_44px_-22px_rgba(28,111,146,0.45)]">
              <img src={gallery[0]} alt={service.title} className="w-full aspect-[4/3] object-cover" />
            </div>
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 text-[10px] font-black tracking-[0.4em] text-primary uppercase">
                <Icon className="h-4 w-4" /> Sobre a Solução
              </span>
              <h2 className="text-2xl sm:text-3xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink leading-tight">
                {service.title}
              </h2>
              <p className="text-base md:text-lg text-section-muted font-medium leading-relaxed normal-case">
                {service.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria de Fotos Reais */}
      <section className="py-20 md:py-28 bg-section-light border-b border-section-border flex justify-center">
        <div className="w-full max-w-[1100px] px-6">
          <div className="mb-10 md:mb-14">
            <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-4 block">Projetos Executados</span>
            <h2 className="text-2xl sm:text-4xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink leading-tight">
              Galeria <span className="text-primary">Técnica</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => setLightbox(img)}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-section-border bg-section-card shadow-[0_10px_30px_-18px_rgba(28,111,146,0.4)] hover:-translate-y-1 hover:border-primary/40 transition-all duration-500"
              >
                <img src={img} alt={`${service.title} — foto ${i + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais Técnicos — banda cinza claro */}
      <section className="py-20 md:py-28 bg-section-gray border-b border-section-border flex justify-center">
        <div className="w-full max-w-[1100px] px-6">
          <div className="mb-10 md:mb-14">
            <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-4 block">Engenharia E4</span>
            <h2 className="text-2xl sm:text-4xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink leading-tight">
              Diferenciais <span className="text-primary">Técnicos</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {service.features.map((feature: string, i: number) => (
              <div key={i} className="flex items-center gap-5 p-6 bg-section-card border border-section-border rounded-2xl shadow-[0_6px_22px_-16px_rgba(28,111,146,0.3)] hover:border-primary/40 hover:-translate-y-1 transition-all duration-500 group">
                <div className="flex-shrink-0 bg-primary/10 p-3 rounded-lg group-hover:bg-primary transition-colors">
                  <CheckCircle2 className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
                </div>
                <span className="text-sm md:text-base font-bold text-section-ink uppercase tracking-wide leading-snug">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final — estrutural preto, igual ao rodapé/contato */}
      <section className="py-20 md:py-28 bg-black flex justify-center">
        <div className="w-full max-w-[1100px] px-6 text-center">
          <h3 className="text-2xl sm:text-4xl font-['Orbitron',_sans-serif] font-black uppercase text-white tracking-[0.05em] mb-6 leading-tight">
            Pronto para <span className="text-primary">potencializar</span> sua indústria?
          </h3>
          <p className="text-white/70 text-sm md:text-base font-medium normal-case mb-10 max-w-2xl mx-auto leading-relaxed">
            Nossos engenheiros estão à disposição para projetar a solução técnica ideal para sua planta industrial ou sistema de saneamento.
          </p>
          <a href="/#contato" className="inline-flex items-center justify-center gap-3 bg-primary text-white px-8 md:px-12 py-4 md:py-5 text-[10px] md:text-xs font-black uppercase tracking-[0.25em] hover:bg-primary-deep transition-all rounded-xl shadow-2xl hover:scale-105 active:scale-95">
            Falar com Especialista
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 md:p-10 animate-in fade-in duration-300"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-5 right-5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors"
            aria-label="Fechar"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={lightbox}
            alt={service.title}
            className="max-h-full max-w-full object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}