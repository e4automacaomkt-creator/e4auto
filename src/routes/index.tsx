import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { LayoutGrid, Handshake, Droplet, BadgeCheck, Wrench, Phone, Mail, MapPin, ArrowRight, Cpu, Zap, Gauge, Power, ShieldCheck, CircuitBoard, MessageSquare, X, Menu, Loader2, Instagram, Linkedin, Target, Eye, Gem, Award, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import heroImg from "@/assets/hero-industrial.jpg";
import logoE4 from "@/assets/logo-e4.png";
import logoDeso from "@/assets/logo-deso.png";
import logoAbb from "@/assets/logo-abb.svg";
import logoCaern from "@/assets/logo-caern.png";
import logoRittal from "@/assets/logo-rittal.png";
import logoWeidmuller from "@/assets/logo-weidmuller.png";
import certAlliance from "@/assets/cert-alliance-v2.png";
import certAltivar from "@/assets/cert-altivar-v2.png";
import certIec from "@/assets/cert-iec-v2.png";
import orcamentoImg from "@/assets/orcamento.jpg";
import qdlImg from "@/assets/qdl-quadro-distribuicao.jpg";
import caseEat from "@/assets/case-paracatu.jpg";
import caseUtr from "@/assets/case-cesan.jpg";
import caseInhumas from "@/assets/case-inhumas-new.jpg";
import caseCajueiro from "@/assets/case-petrolina-new.jpg";
import caseSabesp from "@/assets/case-sabesp-new.jpg";
import caseEmbasa from "@/assets/case-embasa.jpg";
import caseDeso from "@/assets/case-deso.jpg";
import quemSomosImg from "@/assets/quem-somos-v2.jpg";
import solucaoCcmImg from "@/assets/serv-ccm-1.jpg";
import painelClpImg from "@/assets/serv-clp-1.jpg";
import painelTelemetriaImg from "@/assets/serv-telemetria-1.jpg";
import painelFatorPotenciaImg from "@/assets/serv-fator-potencia-1.jpg";
import painelPartidaMotorImg from "@/assets/serv-soft-inversores-1.jpg";
import painelBoosterImg from "@/assets/serv-booster-1.jpg";
import painelAoTempoImg from "@/assets/serv-painel-tempo-1.jpg";
import painelCcImg from "@/assets/serv-painel-cc-1.jpg";
import quadroQdlImg from "@/assets/serv-qdl-inox-1.jpg";
import quadroQgbtImg from "@/assets/serv-qgbt-1.jpg";
import quadroQdlfImg from "@/assets/serv-qdlf-1.jpg";

const caseIds: Record<number, string> = {
  0: "paracatu",
  1: "cesan",
  2: "inhumas",
  3: "cajueiro",
  4: "sabesp",
  5: "embasa",
  6: "deso"
};

function BrandLogo({ name, logo, invert, onLight, boost, scale }: { name: string; logo?: string; invert?: boolean; onLight?: boolean; boost?: boolean; scale?: number }) {
  const [failed, setFailed] = useState(false);
  if (logo && !failed) {
    return (
      <img
        src={logo}
        alt={name}
        onError={() => setFailed(true)}
        style={scale ? { transform: `scale(${scale})`, transformOrigin: "center" } : undefined}
        className={`${boost ? "h-12 md:h-13" : "h-10 md:h-11"} w-[132px] sm:w-[150px] md:w-[160px] object-contain transition-all duration-300 ${invert ? "brightness-0 invert" : ""}`}
      />
    );
  }
  return (
    <span className={`font-['Orbitron',_sans-serif] text-base md:text-lg font-black uppercase tracking-widest whitespace-nowrap ${onLight ? "text-section-ink" : "text-white"}`}>
      {name}
    </span>
  );
}

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "E4 Automação | Painéis Elétricos Industriais e Automação no Brasil" },
      { name: "description", content: "Líder em painéis elétricos certificados IEC 61439, CCM, CLP e Telemetria para saneamento (SABESP, COPASA) e indústrias. Engenharia de alta performance no Brasil." },
      { name: "keywords", content: "painéis elétricos industriais, automação industrial, IEC 61439, CCM, CLP, telemetria saneamento, montagem de painéis elétricos, engenharia elétrica Londrina" },
      { property: "og:title", content: "E4 Automação | Painéis Elétricos e Automação Industrial" },
      { property: "og:description", content: "Soluções integradas em automação para saneamento e grandes indústrias brasileiras." },
      { property: "og:image", content: heroImg },
    ],
  }),
});

  const diferenciais = [
    { icon: LayoutGrid, title: "Solução integrada e especializada", desc: "Do projeto à manutenção, com engenharia própria em cada etapa." },
    { icon: Handshake, title: "Competitividade e parcerias estratégicas", desc: "Aliança com fabricantes globais para preço e prazo imbatíveis." },
    { icon: Droplet, title: "Experiência consolidada em saneamento", desc: "+18 anos atendendo as maiores companhias do Brasil." },
    { icon: BadgeCheck, title: "Garantia de qualidade nos produtos", desc: "Testes rigorosos em fábrica e certificação IEC 61439." },
  ];

  const certificados = [
    { icon: Award, img: certAlliance, brand: "schneider", selo: "Schneider Electric", title: "Alliance Registered", desc: "Parceria oficial reconhecida pela Schneider Electric." },
    { icon: Cpu, img: certAltivar, brand: "schneider", selo: "Schneider Electric", title: "Altivar Process Modular", desc: "Especialização em inversores de processo modulares." },
    { icon: ShieldCheck, img: certIec, brand: "norma", selo: "Norma Internacional", title: "Painéis Certificados IEC 61439", desc: "Conformidade com a norma internacional de quadros elétricos." },
  ];

const clientes = [
  { name: "SABESP", logo: "https://companieslogo.com/img/orig/SBS_BIG-ca6ee966.png?t=1742695401", scale: 0.9 },
  { name: "EMBASA", logo: "https://upload.wikimedia.org/wikipedia/pt/thumb/9/93/Embasa.png/1280px-Embasa.png", scale: 0.92 },
  { name: "SANEPAR", logo: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Logotipo_Sanepar.svg", scale: 0.92 },
  { name: "CESAN", logo: "https://www.sindaema.org.br/wp-content/uploads/2024/10/sindaema.png", scale: 1.45 },
  { name: "COMPESA", logo: "https://images.seeklogo.com/logo-png/53/2/compesa-logo-png_seeklogo-535903.png", scale: 1.3 },
  { name: "COPASA", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Copasa_Logo_v01.png", scale: 0.92 },
  { name: "DESO", logo: logoDeso, scale: 1.95 },
  { name: "SANESUL", logo: "https://upload.wikimedia.org/wikipedia/commons/5/56/LOGOMARCA_SANESUL_2014.png", scale: 1.3 },
  { name: "CAGECE", logo: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Logotipo_da_Cagece.jpg", scale: 0.95 },
  { name: "CAERN", logo: logoCaern, scale: 0.98 },
];
const parceiros = [
  { name: "Schneider Electric", logo: "https://upload.wikimedia.org/wikipedia/commons/9/95/Schneider_Electric_2007.svg", scale: 1.18 },
  { name: "WEG", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/WEG_Equipamentos_El%C3%A9tricos.svg/330px-WEG_Equipamentos_El%C3%A9tricos.svg.png" },
  { name: "Danfoss", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Danfoss-Logo.svg/960px-Danfoss-Logo.svg.png", scale: 1.2 },
  { name: "Siemens", logo: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Siemens-logo.svg", scale: 1.35 },
  { name: "Phoenix Contact", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Phoenix_Contact_Logo.svg/3840px-Phoenix_Contact_Logo.svg.png", scale: 1.25 },
  { name: "Eletropoll", logo: "https://eletropoll.com.br/wp-content/uploads/2022/02/Eletropoll.png" },
  { name: "ABB", logo: logoAbb },
  { name: "Rittal", logo: logoRittal, scale: 1.1 },
  { name: "Weidmüller", logo: logoWeidmuller, scale: 1.12 },
];

const paineis = [
  { icon: CircuitBoard, label: "Centro de Comando de Motores — CCM", img: solucaoCcmImg },
  { icon: Cpu, label: "Painel de Automação CLP", img: painelClpImg },
  { icon: Gauge, label: "Painel de Telemetria", img: painelTelemetriaImg },
  { icon: Zap, label: "Painel de Correção de Fator de Potência", img: painelFatorPotenciaImg },
  { icon: Power, label: "Painel Soft-Inversores", img: painelPartidaMotorImg },
  { icon: Droplet, label: "Painel Booster", img: painelBoosterImg },
  { icon: ShieldCheck, label: "Painel ao Tempo", img: painelAoTempoImg },
  { icon: Power, label: "Painel CC (Corrente Contínua)", img: painelCcImg },
];

const quadros = [
  { icon: Zap, label: "Quadro de Distribuição e Luz — QDL Inox", img: quadroQdlImg },
  { icon: Zap, label: "Quadro Geral de Baixa Tensão — QGBT", img: quadroQgbtImg },
  { icon: Zap, label: "Quadro de Distribuição de Luz e Força — QDLF", img: quadroQdlfImg },
];

const cases = [
  {
    title: "EAT de Paracatu — MG",
    cliente: "COPASA — Companhia de Saneamento de Minas Gerais",
    localidade: "Elevatória de Água Tratada (EAT Santa Isabel) — Paracatu/MG",
    solucao: "Fornecimento completo da infraestrutura elétrica da Elevatória de Água Tratada Santa Isabel, com um conjunto de painéis de Partida de Motor (QCM) equipado com 4 inversores de frequência de 400CV, um Quadro Geral de Baixa Tensão (QGBT) de 2.000A e um painel de automação programado (PDA). A solução garantiu partida suave dos conjuntos motobomba, redução do consumo energético e controle operacional integrado, atendendo integralmente aos padrões técnicos da COPASA.",
    img: caseEat,
  },
  {
    title: "UTR CESAN — ES",
    cliente: "CESAN — Companhia Espírito-santense de Saneamento",
    localidade: "Mais de 150 estações de monitoramento no Estado do Espírito Santo",
    solucao: "Implementação de painéis de telemetria (UTR) em mais de 150 estações distribuídas pelo Espírito Santo, permitindo a coleta, transmissão e o controle remoto de dados operacionais em tempo real. As unidades de campo foram integradas ao Centro de Controle Operacional (CCO) com redundância de comunicação, assegurando supervisão contínua, resposta rápida a ocorrências e máxima confiabilidade na operação do sistema de saneamento.",
    img: caseUtr,
  },
  {
    title: "EEAB Inhumas 1 e 2 — PE",
    cliente: "COMPESA — Companhia Pernambucana de Saneamento",
    localidade: "Estações Elevatórias de Água Bruta (EEAB 1 e 2) — Inhumas/PE",
    solucao: "Conjunto de painéis de Partida de Motor (MCM) com 4 inversores de 400CV e 2 módulos reserva de 400CV, somados a 2 Quadros de Distribuição (MDG) de 1.600A para as Estações Elevatórias de Água Bruta 1 e 2. O projeto priorizou a alta disponibilidade operacional, com redundância de acionamentos para garantir o bombeamento ininterrupto e o pleno atendimento às normas técnicas da COMPESA.",
    img: caseInhumas,
  },
  {
    title: "EEAB 01 Cajueiro + ETA Petrolina — PE",
    cliente: "COMPESA — Companhia Pernambucana de Saneamento",
    localidade: "EEAB e ETA — Garanhuns e Petrolina/PE",
    solucao: "Fornecimento de 06 painéis modulares (APM) de Partida de Motor de 500CV — cada um com 03 módulos de potência — e painéis de distribuição (MDG) de 900CV para a Estação Elevatória de Água Bruta e a Estação de Tratamento de Água. A arquitetura modular do APM permite montagem otimizada com componentes independentes e de fácil substituição, facilitando a manutenção, ampliando a escalabilidade e reduzindo o tempo de parada operacional.",
    img: caseCajueiro,
  },
  {
    title: "SAA's e SES's — SP",
    cliente: "SABESP — Companhia de Saneamento Básico do Estado de São Paulo",
    localidade: "Sistemas de Abastecimento de Água e Esgotamento Sanitário no Estado de São Paulo",
    solucao: "Fornecimento de 31 painéis de comando de motor (PCM) com faixa de potência de 5 a 300CV, destinados à operação e manutenção dos Sistemas de Abastecimento de Água (SAA) e de Esgotamento Sanitário (SES) da SABESP. Cada painel foi customizado conforme o padrão técnico da concessionária, assegurando uniformidade, confiabilidade e facilidade de manutenção em larga escala.",
    img: caseSabesp,
  },
  {
    title: "EEAB's I, II, III e IV — BA",
    cliente: "EMBASA — Empresa Baiana de Águas e Saneamento",
    localidade: "Estações Elevatórias de Água Bruta (EEAB I a IV) — Bahia",
    solucao: "Fornecimento de 08 Soft-Starters de Média Tensão com corrente de 100A em 4,16 kV, destinados ao acionamento dos conjuntos motobomba de 600CV das Estações Elevatórias de Água Bruta. A solução em média tensão proporcionou partida controlada, redução de esforços mecânicos e elétricos nos motores e maior vida útil dos equipamentos, atendendo aos rigorosos padrões técnicos da EMBASA.",
    img: caseEmbasa,
  },
  {
    title: "EE0A e EE1A do Semiárido — SE",
    cliente: "DESO — Companhia de Saneamento de Sergipe",
    localidade: "Estações Elevatórias de Água (EE0A / EE1A) — Adutora do Semiárido/SE",
    solucao: "Fornecimento de 02 Soft-Starters de Média Tensão (4,16 kV) para o acionamento de 02 motobombas de 1.500CV, viabilizando a implantação da 2ª etapa do sistema de recalque da Adutora do Semiárido. A solução assegurou partida suave em alta potência, confiabilidade operacional e proteção dos conjuntos motobomba em uma das mais estratégicas obras de abastecimento de Sergipe.",
    img: caseDeso,
  },
];

  function Index() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeCase, setActiveCase] = useState<number | null>(0);
    const [showCaseModal, setShowCaseModal] = useState(false);
    const prevCaseOffsets = useRef<Record<number, number>>({});
    const [clientPage, setClientPage] = useState(0);
    const [partnerPage, setPartnerPage] = useState(0);
    const [brandItemsPerPage, setBrandItemsPerPage] = useState(1);
    const [clientItemsPerPage, setClientItemsPerPage] = useState(1);
    // Pausa o auto-play de cada carrossel logo após o usuário interagir,
    // religando apenas quando ele parar de mexer (evita pular 2 de uma vez).
    const RESUME_DELAY = 9000;
    const casesPauseRef = useRef(0);
    const clientPauseRef = useRef(0);
    const partnerPauseRef = useRef(0);
    const certPauseRef = useRef(0);
    const [form, setForm] = useState({ nome: "", email: "", empresa: "", telefone: "", servico: "", mensagem: "" });
    const [submitting, setSubmitting] = useState(false);
    const scrollClientes = (dir: number) => {
      clientPauseRef.current = Date.now();
      setClientPage((page) => {
        const pageCount = Math.max(1, Math.ceil(clientes.length / clientItemsPerPage));
        return (page + dir + pageCount) % pageCount;
      });
    };
    const scrollParceiros = (dir: number) => {
      partnerPauseRef.current = Date.now();
      setPartnerPage((page) => {
        const pageCount = Math.max(1, Math.ceil(parceiros.length / brandItemsPerPage));
        return (page + dir + pageCount) % pageCount;
      });
    };
    const certScrollRef = useRef<HTMLDivElement>(null);
    const scrollCert = (dir: number) => {
      certPauseRef.current = Date.now();
      const el = certScrollRef.current;
      if (!el) return;
      const card = el.querySelector("[data-cert-card]") as HTMLElement | null;
      const amount = card ? card.offsetWidth + 24 : el.clientWidth;
      el.scrollBy({ left: dir * amount, behavior: "smooth" });
    };
    const clientPageCount = Math.max(1, Math.ceil(clientes.length / clientItemsPerPage));
    const safeClientPage = Math.min(clientPage, clientPageCount - 1);
    const visibleClientes = clientes.slice(safeClientPage * clientItemsPerPage, safeClientPage * clientItemsPerPage + clientItemsPerPage);
    const partnerPageCount = Math.max(1, Math.ceil(parceiros.length / brandItemsPerPage));
    const safePartnerPage = Math.min(partnerPage, partnerPageCount - 1);
    const visibleParceiros = parceiros.slice(safePartnerPage * brandItemsPerPage, safePartnerPage * brandItemsPerPage + brandItemsPerPage);

    // Auto-play do carrossel
    useEffect(() => {
      if (showCaseModal) return; // pausa o carrossel quando a foto está aberta
      const interval = setInterval(() => {
        if (Date.now() - casesPauseRef.current < RESUME_DELAY) return;
        setActiveCase((prev) => {
          const current = prev ?? 0;
          return current === cases.length - 1 ? 0 : current + 1;
        });
      }, 8000); // Muda a cada 8 segundos (carrossel mais lento)
      return () => clearInterval(interval);
    }, [showCaseModal]);

    // Auto-play do carrossel de Clientes
    useEffect(() => {
      const id = setInterval(() => {
        if (Date.now() - clientPauseRef.current < RESUME_DELAY) return;
        setClientPage((p) => {
          const pc = Math.max(1, Math.ceil(clientes.length / clientItemsPerPage));
          return (p + 1) % pc;
        });
      }, 5000);
      return () => clearInterval(id);
    }, [clientItemsPerPage]);

    // Auto-play do carrossel de Parceiros
    useEffect(() => {
      const id = setInterval(() => {
        if (Date.now() - partnerPauseRef.current < RESUME_DELAY) return;
        setPartnerPage((p) => {
          const pc = Math.max(1, Math.ceil(parceiros.length / brandItemsPerPage));
          return (p + 1) % pc;
        });
      }, 6000);
      return () => clearInterval(id);
    }, [brandItemsPerPage]);

    // Auto-play do carrossel de Certificações (mobile/tablet)
    useEffect(() => {
      const id = setInterval(() => {
        if (Date.now() - certPauseRef.current < RESUME_DELAY) return;
        const el = certScrollRef.current;
        if (!el || window.innerWidth >= 1024) return; // desktop é grid estático
        const card = el.querySelector("[data-cert-card]") as HTMLElement | null;
        const amount = card ? card.offsetWidth + 24 : el.clientWidth;
        const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;
        el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + amount, behavior: "smooth" });
      }, 5000);
      return () => clearInterval(id);
    }, []);

    useEffect(() => {
      const updateClientItems = () => {
        if (window.innerWidth >= 1024) {
          setBrandItemsPerPage(4);
          setClientItemsPerPage(5);
        } else if (window.innerWidth >= 768) {
          setBrandItemsPerPage(3);
          setClientItemsPerPage(5);
        } else if (window.innerWidth >= 640) {
          setBrandItemsPerPage(2);
          setClientItemsPerPage(2);
        } else {
          setBrandItemsPerPage(1);
          setClientItemsPerPage(1);
        }
      };
      updateClientItems();
      window.addEventListener("resize", updateClientItems);
      return () => window.removeEventListener("resize", updateClientItems);
    }, []);

    // Observer para animações no scroll (especialmente para mobile)
    useEffect(() => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      document.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }, []);

    const contactSchema = z.object({
     nome: z.string().trim().min(2, "Informe seu nome").max(100),
     email: z.string().trim().email("E-mail inválido").max(255),
     empresa: z.string().trim().max(150).optional().or(z.literal("")),
     telefone: z.string().trim().max(30).optional().or(z.literal("")),
     servico: z.string().trim().max(60).optional().or(z.literal("")),
     mensagem: z.string().trim().max(1000).optional().or(z.literal("")),
   });

   const handleContactSubmit = async (e: React.FormEvent) => {
     e.preventDefault();
     const parsed = contactSchema.safeParse(form);
     if (!parsed.success) {
       toast.error(parsed.error.issues[0]?.message ?? "Preencha o formulário corretamente");
       return;
     }
     setSubmitting(true);
     const { error } = await supabase.from("contact_submissions").insert({
       nome: parsed.data.nome,
       email: parsed.data.email,
       empresa: parsed.data.empresa || null,
       telefone: parsed.data.telefone || null,
       servico: parsed.data.servico || null,
       mensagem: parsed.data.mensagem || null,
     });
     setSubmitting(false);
     if (error) {
       toast.error("Erro ao enviar. Tente novamente em instantes.");
       return;
     }
     toast.success("Solicitação enviada! Entraremos em contato em breve.");
     setForm({ nome: "", email: "", empresa: "", telefone: "", servico: "", mensagem: "" });
   };


    return (
      <div className="min-h-screen bg-background text-foreground font-['Montserrat',_sans-serif] antialiased overflow-x-hidden">
       {/* Header is now global in __root.tsx */}

        {/* Hero MOBILE — vídeo vertical ocupa a tela; texto e botões ficam abaixo, sem sobrepor o vídeo */}
        <section id="top" className="md:hidden bg-hero bg-[radial-gradient(120%_85%_at_50%_0%,oklch(0.34_0.045_256)_0%,var(--hero)_45%,oklch(0.255_0.01_256)_100%)]">
          <div className="relative h-[100svh] min-h-[560px] overflow-hidden">
            <video
              src="/hero-video-mobile.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Engenharia de Painéis Elétricos E4 Automação"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            {/* leve degradê só nas bordas para integrar o vídeo sem cobrir o conteúdo */}
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-hero via-hero/80 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center justify-center animate-[bounce_1.8s_ease-in-out_infinite]" aria-hidden="true">
              <ChevronDown className="h-8 w-8 text-white/90 drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]" strokeWidth={2.2} />
            </div>
          </div>
          {/* Bloco de texto abaixo do vídeo */}
          <div className="px-6 pt-12 pb-14">
            <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-4 block">Engenharia Industrial • +18 Anos</span>
            <h1 className="text-2xl sm:text-4xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-white leading-tight mb-4">
              Painéis Elétricos & <span className="text-primary">Automação</span> de Alta Performance
            </h1>
            <p className="text-sm text-white/80 font-medium leading-relaxed mb-8 max-w-md">
              Do projeto à entrega — soluções em painéis e quadros para saneamento e indústria.
            </p>
            <div className="flex flex-col items-start sm:flex-row sm:items-center gap-3">
              <a href="#contato" className="inline-flex w-72 max-w-full shrink-0 items-center justify-center overflow-hidden whitespace-nowrap [text-wrap:nowrap] [word-break:keep-all] bg-primary text-white px-6 py-3.5 text-[13px] font-black uppercase tracking-[0.06em] leading-none hover:bg-primary-deep transition-all shadow-xl rounded-lg text-center">
                Solicitar Orçamento
              </a>
              <a href="#solucoes" className="inline-flex w-72 max-w-full shrink-0 items-center justify-center overflow-hidden whitespace-nowrap [text-wrap:nowrap] [word-break:keep-all] border border-white/30 bg-black/30 backdrop-blur-sm text-white px-6 py-3.5 text-[13px] font-black uppercase tracking-[0.06em] leading-none hover:bg-white/10 transition-all rounded-lg text-center">
                Nossas Soluções
              </a>
            </div>
          </div>
        </section>

        {/* Hero DESKTOP/TABLET — headline à esquerda, vídeo vertical à direita transbordando para a sessão seguinte */}
        <section className="hidden md:flex relative bg-hero bg-[radial-gradient(110%_90%_at_15%_0%,oklch(0.34_0.05_256)_0%,var(--hero)_50%,oklch(0.255_0.01_256)_100%)] overflow-hidden justify-center z-10">
           <div className="w-full max-w-7xl px-6 pt-20 lg:pt-36 pb-0 relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/[0.06] skew-x-[-12deg] translate-x-32" />
            <div className="relative">
              {/* COLUNA ESQUERDA — texto + features travados à esquerda, com folga à direita p/ o vídeo flutuante */}
               <div className="pb-16 pt-2 max-w-[52%] pr-8 lg:pb-28 lg:max-w-[58%] lg:pr-10 lg:-ml-32">
               <span className="text-[11px] font-black tracking-[0.45em] text-primary uppercase mb-6 block">Engenharia Industrial • +18 Anos</span>
               <h1 className="text-3xl lg:text-4xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-white leading-[1.05] mb-5 max-w-2xl">
                 Painéis Elétricos & <span className="text-primary">Automação</span> de Alta Performance
               </h1>
               <p className="text-sm lg:text-base text-white/75 font-medium leading-relaxed mb-8 max-w-lg">
                 Do projeto à entrega — soluções em painéis e quadros para as maiores companhias de saneamento e indústrias do Brasil.
               </p>
                 <div className="flex flex-wrap gap-4 mb-12">
                  <a href="#contato" className="inline-flex w-60 items-center justify-center text-center whitespace-nowrap bg-primary text-white px-6 py-4 text-xs font-black uppercase tracking-[0.16em] hover:bg-primary-deep transition-all shadow-xl rounded-lg">
                    Solicitar Orçamento
                  </a>
                  <a href="#solucoes" className="inline-flex w-60 items-center justify-center text-center whitespace-nowrap border border-white/30 bg-black/30 backdrop-blur-sm text-white px-6 py-4 text-xs font-black uppercase tracking-[0.16em] hover:bg-white/10 transition-all rounded-lg">
                    Nossas Soluções
                  </a>
               </div>
               {/* Faixa de destaques — 4 em uma única linha reta, abaixo dos botões (igual à referência) */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8 border-t border-white/10 pt-7 lg:pt-8">
                 {diferenciais.map((d, i) => (
                   <div key={i} className="flex flex-col gap-3">
                            <d.icon className="h-6 w-6 lg:h-6 lg:w-6 text-primary" strokeWidth={1.5} />
                     <div>
                               <h3 className="text-xs lg:text-[12px] font-bold text-white leading-snug mb-1.5">{d.title}</h3>
                               <p className="text-[11px] lg:text-[10px] text-white/55 leading-snug">{d.desc}</p>
                     </div>
                   </div>
                 ))}
               </div>
              </div>
                {/* COLUNA DIREITA — vídeo flutuante (absolute) com tamanho fixo, transbordando p/ a seção branca abaixo */}
                  <div className="absolute top-2 right-0 lg:-mr-24 w-[300px] lg:w-[400px] z-30 group">
                  <div className="absolute -inset-1.5 bg-gradient-to-br from-primary/40 to-primary-deep/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-80 transition duration-1000" />
                  <div className="relative rounded-[2rem] overflow-hidden border border-white/15 shadow-[0_40px_90px_-25px_rgba(0,0,0,0.85)]">
                   <video
                     src="/hero-video-mobile.mp4"
                     autoPlay
                     muted
                     loop
                     playsInline
                     preload="auto"
                     aria-label="Engenharia de Painéis Elétricos E4 Automação"
                          className="block w-full h-[480px] lg:h-[610px] object-cover object-center lg:scale-110 origin-center"
                   />
                    <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[2rem] pointer-events-none" />
                 </div>
               </div>
            </div>
          </div>
        </section>

        {/* Produtos e Serviços - Grid limpo com descrições técnicas */}
        <section id="solucoes" className="py-20 md:py-32 bg-section-light border-y border-section-border relative overflow-hidden flex justify-center">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/[0.03] skew-x-[-12deg] translate-x-24" />
          <div className="w-full max-w-7xl px-3 md:px-6 relative">
            <div className="max-w-2xl mb-10 md:mb-16">
              <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-4 block">Portfólio de Engenharia</span>
              <h2 className="text-2xl sm:text-5xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink leading-tight">Soluções <span className="text-primary">Técnicas</span></h2>
            </div>

             {/* Painéis */}
             <div className="mb-12">
               <h3 className="text-xl sm:text-2xl font-['Orbitron',_sans-serif] font-black uppercase tracking-widest text-section-ink mb-6">Painéis</h3>
               <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 md:gap-6 items-stretch">
                  {paineis.map((s, i) => {
                   const slug = s.label.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-").replace(/[^\w-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "");
                   return (
                       <a key={i} href={`/servicos/${slug}`} className="group relative flex flex-col bg-section-card overflow-hidden rounded-2xl border border-section-border/70 shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_24px_48px_-24px_rgba(28,111,146,0.45)] hover:-translate-y-1 transition-all duration-500 scroll-reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                         <div className="relative w-full aspect-square md:aspect-[5/4] overflow-hidden bg-section-gray">
                          <img src={s.img} alt={s.label} className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-[1.08]" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-transparent" />
                          <div className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-md bg-section-card/95 backdrop-blur-sm border border-white/50 shadow-sm">
                            <s.icon className="h-4 w-4 md:h-[18px] md:w-[18px] text-primary" />
                          </div>
                        </div>
                         <div className="p-3.5 md:p-4 flex flex-col flex-grow">
                           <h3 className="text-[9.5px] md:text-sm font-['Orbitron',_sans-serif] font-black uppercase tracking-wide text-section-ink leading-tight break-words min-h-[2.6em]">{s.label}</h3>
                           <div className="mt-auto pt-4 mt-4 border-t border-section-border/70 flex items-center gap-1.5 text-primary text-[8px] md:text-[10px] font-black uppercase tracking-widest">
                            <span>Ver Detalhes</span>
                            <ArrowRight className="h-2.5 w-2.5 md:h-3 md:w-3 transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </a>
                   );
                 })}
               </div>

               {/* Destaque IEC 61439 */}
                <div className="mt-8 flex items-center gap-4 p-5 md:p-6 rounded-lg border border-primary/40 bg-primary/10">
                 <ShieldCheck className="h-6 w-6 md:h-8 md:w-8 text-primary shrink-0" />
                  <p className="text-[11px] md:text-sm font-bold uppercase tracking-widest text-section-ink">
                   Destaque: Painéis certificados conforme a norma <span className="text-primary">IEC 61439</span>.
                 </p>
               </div>
             </div>

             {/* Quadros */}
             <div>
               <h3 className="text-xl sm:text-2xl font-['Orbitron',_sans-serif] font-black uppercase tracking-widest text-section-ink mb-6">Quadros</h3>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 md:gap-6 items-stretch">
                  {quadros.map((s, i) => {
                   const slug = s.label.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-").replace(/[^\w-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "");
                   return (
                       <a key={i} href={`/servicos/${slug}`} className="group relative flex flex-col bg-section-card overflow-hidden rounded-2xl border border-section-border/70 shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_24px_48px_-24px_rgba(28,111,146,0.45)] hover:-translate-y-1 transition-all duration-500 scroll-reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                         <div className="relative w-full aspect-square md:aspect-[5/4] overflow-hidden bg-section-gray">
                          <img src={s.img} alt={s.label} className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-[1.08]" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-transparent" />
                          <div className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-md bg-section-card/95 backdrop-blur-sm border border-white/50 shadow-sm">
                            <s.icon className="h-4 w-4 md:h-[18px] md:w-[18px] text-primary" />
                          </div>
                        </div>
                         <div className="p-3.5 md:p-4 flex flex-col flex-grow">
                           <h3 className="text-[9.5px] md:text-sm font-['Orbitron',_sans-serif] font-black uppercase tracking-wide text-section-ink leading-tight break-words min-h-[2.6em]">{s.label}</h3>
                           <div className="mt-auto pt-4 mt-4 border-t border-section-border/70 flex items-center gap-1.5 text-primary text-[8px] md:text-[10px] font-black uppercase tracking-widest">
                            <span>Ver Detalhes</span>
                            <ArrowRight className="h-2.5 w-2.5 md:h-3 md:w-3 transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </a>
                   );
                 })}
               </div>
             </div>
           </div>
         </section>

        {/* Quem Somos */}
         <section id="quem-somos" className="pt-8 pb-16 lg:py-32 bg-section-gray relative overflow-hidden flex justify-center">
           <div className="w-full max-w-7xl px-6 relative">
           <div className="grid lg:grid-cols-2 gap-16 items-start">
               <a 
                href="#contato"
                    className="relative group rounded-3xl overflow-hidden aspect-[4/3] max-w-xs mr-auto lg:max-w-md lg:aspect-square lg:max-h-[420px] lg:w-full lg:mx-auto scroll-reveal block"
              >
                <img 
                  src={quemSomosImg} 
                  alt="E4 Automação - Equipe Técnica" 
                  key="quem-somos-img"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-[0.82]" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-white/10"></div>
                <div className="absolute bottom-10 left-10">
                  <div className="text-5xl font-['Orbitron',_sans-serif] font-black text-primary mb-2">+18</div>
                  <div className="text-xs font-black uppercase tracking-[0.3em] text-white">Anos de Expertise</div>
                </div>
              </a>
              <div className="space-y-8 scroll-reveal" style={{ transitionDelay: '200ms' }}>
                <div>
                  <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-4 block">Nossa Trajetória</span>
                  <h2 className="text-2xl sm:text-5xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink leading-tight">Quem <span className="text-primary">Somos</span></h2>
                </div>
                <div className="space-y-6 text-section-ink text-base md:text-lg font-medium leading-relaxed">
                  <p className="border-l-2 border-primary pl-6 text-section-ink">
                    A E4 Automação atua há mais de 18 anos no setor de saneamento, com foco no atendimento às exigências técnicas e operacionais das principais companhias do país.
                  </p>
                  <div className="grid gap-4">
                    {[
                      "Todos os painéis testados rigorosamente em fábrica",
                      "Solução integrada: projeto, automação, comissionamento e startup",
                      "Confiança e agilidade na aprovação de projetos técnicos",
                      "Atendimento integral às exigências e expectativas do mercado"
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 group">
                        <div className="h-2 w-2 rounded-lg bg-primary group-hover:scale-125 transition-transform"></div>
                        <span className="text-section-ink group-hover:text-primary transition-colors">{item}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm md:text-base text-section-ink/90 italic">
                    Nosso tempo de mercado e familiaridade com as normas vigentes proporcionam maior confiança e agilidade na aprovação de projetos e na entrega dos quadros, atendendo às mais rigorosas exigências técnicas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Missão, Visão e Valores — seção exclusiva */}
        <section id="missao-visao-valores" className="py-20 md:py-28 bg-section-light border-y border-section-border overflow-hidden flex justify-center">
          <div className="w-full max-w-7xl px-6">
            <div className="text-center mb-14 md:mb-20">
              <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-4 block">Nossos Propósitos</span>
              <h2 className="text-2xl sm:text-5xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink leading-tight">Missão, Visão e <span className="text-primary">Valores</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {[
                { icon: Target, title: "Missão", desc: "Entregar soluções em automação e painéis elétricos com excelência técnica, segurança e confiabilidade." },
                { icon: Eye, title: "Visão", desc: "Ser referência nacional em automação e quadros elétricos para o setor de saneamento e indústria." },
                { icon: Gem, title: "Valores", desc: "Qualidade, compromisso, inovação e parceria de longo prazo em cada projeto entregue." },
              ].map((v, i) => (
                <div key={i} className="group relative flex flex-col items-start gap-5 p-6 lg:p-8 bg-section-card border border-section-border rounded-2xl overflow-hidden shadow-[0_6px_22px_-14px_rgba(28,111,146,0.3)] hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-500">
                  <span className="absolute top-0 left-0 h-full w-0 bg-primary/5 group-hover:w-full transition-all duration-500" />
                  <div className="relative shrink-0 h-12 w-12 lg:h-14 lg:w-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <v.icon className="h-6 w-6 lg:h-7 lg:w-7 text-primary" />
                  </div>
                  <div className="relative">
                    <h4 className="text-sm lg:text-base font-['Orbitron',_sans-serif] font-black uppercase tracking-widest text-section-ink mb-3">{v.title}</h4>
                    <p className="text-xs lg:text-sm text-section-muted leading-relaxed normal-case">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Diferenciais — Engenharia e solidez */}
          <section id="diferenciais" className="py-24 md:py-32 bg-section-light border-y border-section-border overflow-hidden flex justify-center">
           <div className="w-full max-w-7xl px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <div className="max-w-2xl animate-in fade-in slide-in-from-left duration-1000">
                <h2 className="text-2xl sm:text-5xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink leading-tight">Diferenciais <span className="text-primary">E4</span></h2>
              </div>
              <div className="h-px flex-1 bg-section-border mx-8 hidden md:block" />
              <p className="text-section-muted text-[11px] max-w-[15rem] font-medium uppercase tracking-widest leading-relaxed">Engenharia, precisão e solidez técnica em cada projeto.</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 sm:gap-8">
              {diferenciais.map((d, i) => (
                <div
                  key={i}
                  className="scroll-reveal group flex flex-col items-center text-center"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="flex items-center justify-center h-14 w-14 sm:h-20 sm:w-20 rounded-2xl bg-section-card border border-section-border shadow-[0_8px_28px_-18px_rgba(28,111,146,0.4)] group-hover:border-primary/40 group-hover:-translate-y-1 transition-all duration-500 mb-3.5 sm:mb-4">
                    <d.icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary stroke-[1.4] group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <h3 className="text-[9.5px] md:text-[11px] font-['Orbitron',_sans-serif] font-black uppercase tracking-wide text-section-ink leading-snug transition-colors duration-500">
                    {d.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certificações — banda intercalada */}
        <section id="certificacoes" className="py-24 md:py-32 bg-section-gray border-y border-section-border flex justify-center">
          <div className="w-full max-w-7xl px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-16">
              <div>
                <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-3 block">Conformidade Técnica</span>
                <h2 className="text-2xl sm:text-5xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink">Certificações</h2>
              </div>
               <div className="flex items-center gap-3">
                 <Link to="/certificados" className="shrink-0 inline-flex items-center gap-2 text-primary text-[10px] font-black uppercase tracking-[0.3em] hover:translate-x-1 transition-transform">
                   Saiba mais <ArrowRight className="h-3 w-3" />
                 </Link>
              </div>
            </div>
            <div
              ref={certScrollRef}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 max-w-[min(19.5rem,calc(100vw-3rem))] md:max-w-lg mx-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0 lg:max-w-5xl lg:mx-auto"
            >
               {certificados.map((cert, i) => (
                 <div
                   key={i}
                   data-cert-card
                      className="group relative flex flex-col shrink-0 snap-center w-full aspect-[1/0.72] lg:aspect-auto lg:w-auto lg:shrink bg-section-card rounded-2xl border border-section-border overflow-hidden shadow-[0_8px_30px_-18px_rgba(28,111,146,0.45)] hover:border-primary/40 hover:shadow-[0_18px_44px_-18px_rgba(28,111,146,0.55)] hover:-translate-y-1 transition-all duration-500"
                 >
                   {/* faixa superior de status */}
                   <div className="h-1 w-full bg-gradient-to-r from-primary to-primary-deep" />
                   {/* topo com imagem */}
                     <div className="relative h-[48%] md:h-40 lg:h-40 overflow-hidden bg-white">
                     <img
                       src={cert.img}
                       alt={cert.title}
                       loading="lazy"
                       width={768}
                       height={512}
                       className="absolute inset-0 w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                     />
                     <div className="absolute inset-0 pointer-events-none" />
                   </div>
                   {/* corpo */}
                    <div className="relative flex flex-col flex-1 p-4 lg:p-5">
                     {/* ícone sobreposto */}
                      <div className="absolute -top-5 right-4 h-10 w-10 lg:-top-6 lg:right-5 lg:h-11 lg:w-11 rounded-lg bg-primary shadow-[0_10px_24px_-10px_rgba(28,111,146,0.7)] flex items-center justify-center ring-4 ring-white">
                        <cert.icon className="h-4.5 w-4.5 lg:h-5 lg:w-5 text-white stroke-[1.5]" />
                     </div>
                      <span className="text-[7px] lg:text-[8px] font-black uppercase tracking-[0.25em] lg:tracking-[0.3em] text-primary block mb-1.5 pr-10">{cert.selo}</span>
                      <h3 className="text-[11px] md:text-xs lg:text-sm font-['Orbitron',_sans-serif] font-black uppercase tracking-wide text-section-ink leading-snug mb-1.5 pr-7 lg:pr-8">{cert.title}</h3>
                      <p className="text-[10px] md:text-[13px] lg:text-[13px] text-section-muted leading-snug lg:leading-relaxed">{cert.desc}</p>
                   </div>
                 </div>
               ))}
            </div>
            {/* Setas abaixo do carrossel (mobile/tablet) */}
            <div className="flex items-center justify-center gap-3 mt-8 lg:hidden">
              <button
                type="button"
                onClick={() => scrollCert(-1)}
                aria-label="Certificações anteriores"
                className="shrink-0 h-10 w-10 rounded-full bg-section-card border border-section-border shadow-[0_10px_28px_-12px_rgba(28,111,146,0.55)] flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCert(1)}
                aria-label="Próximas certificações"
                className="shrink-0 h-10 w-10 rounded-full bg-section-card border border-section-border shadow-[0_10px_28px_-12px_rgba(28,111,146,0.55)] flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Clientes - Carrossel horizontal com setas */}
         <section id="clientes" className="py-24 bg-section-light border-y border-section-border flex justify-center overflow-hidden">
           <div className="w-full max-w-7xl px-6">
            <div className="flex items-center gap-8 mb-16">
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-section-muted shrink-0">Principais Clientes Atendidos</h2>
              <div className="h-px w-full bg-section-border" />
            </div>
             <div className="flex items-center gap-3 md:gap-5">
              <button
                type="button"
                onClick={() => scrollClientes(-1)}
                aria-label="Clientes anteriores"
                className="shrink-0 h-11 w-11 rounded-full bg-section-card border border-section-border shadow-[0_10px_28px_-12px_rgba(28,111,146,0.55)] flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
               <div className="grid flex-1 min-w-0 grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-5 gap-4 md:gap-6 py-2 justify-items-center">
                {visibleClientes.map((c, i) => (
                  <div
                    key={`${c.name}-${safeClientPage}-${i}`}
                    className="flex min-w-0 items-center justify-center h-20 md:h-28 w-full max-w-[220px] md:max-w-none px-4 md:px-6 bg-section-card border border-section-border rounded-xl shadow-[0_4px_16px_-12px_rgba(28,111,146,0.3)] hover:border-primary/30 hover:shadow-[0_10px_28px_-16px_rgba(28,111,146,0.4)] transition-all duration-300 overflow-hidden"
                  >
                    <BrandLogo name={c.name} logo={c.logo} onLight scale={"scale" in c ? c.scale : undefined} />
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => scrollClientes(1)}
                aria-label="Próximos clientes"
                className="shrink-0 h-11 w-11 rounded-full bg-section-card border border-section-border shadow-[0_10px_28px_-12px_rgba(28,111,146,0.55)] flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </section>

       {/* Footer / CTA - Functional and corporate */}
         <section id="cases" className="py-32 bg-ink border-y border-ink flex justify-center">
          <div className="w-full max-w-7xl px-6">
            <div className="max-w-2xl mb-16 flex items-end justify-between gap-4">
              <div>
                <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-4 block">Projetos Entregues</span>
                <h2 className="text-2xl sm:text-5xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-white leading-tight">
                  Cases <span className="text-primary">E4</span>
                </h2>
              </div>
              <Link to="/cases" className="text-primary text-[10px] font-black uppercase tracking-[0.3em] hover:translate-x-1 transition-transform mb-2 flex items-center gap-2">
                Ver Todos <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
             {(() => {
               const active = activeCase ?? 0;
               const prev = (active - 1 + cases.length) % cases.length;
               const next = (active + 1) % cases.length;
               const goPrev = () => { casesPauseRef.current = Date.now(); setActiveCase(prev); };
               const goNext = () => { casesPauseRef.current = Date.now(); setActiveCase(next); };
               const n = cases.length;
               const offsetOf = (i: number) => {
                 let o = i - active;
                 if (o > n / 2) o -= n;
                 if (o < -n / 2) o += n;
                 return o;
               };
               return (
               <>
               {/* Filmstrip horizontal — Desktop */}
               <div className="hidden lg:block">
                 <div className="relative h-[560px] overflow-hidden">
                   {cases.map((c, i) => {
                      const o = offsetOf(i);
                      const abs = Math.abs(o);
                      if (abs > 1) return null;
                     const isCenter = o === 0;
                       const scale = isCenter ? 0.78 : abs === 1 ? 0.52 : abs === 2 ? 0.38 : 0.28;
                      const opacity = isCenter ? 1 : abs === 1 ? 0.3 : abs === 2 ? 0.15 : 0.08;
                      const translate = o * 250;
                      // Evita o "fantasma" voando: quando o card dá a volta (wrap),
                      // teleporta sem animar a transição de posição.
                      const prevO = prevCaseOffsets.current[i];
                      const wrapped = prevO !== undefined && Math.abs(o - prevO) > 2;
                      prevCaseOffsets.current[i] = o;
                     return (
                       <button
                         key={c.title}
                         type="button"
                         aria-label={isCenter ? `Abrir ${c.title}` : `Ver ${c.title}`}
                         onClick={() => { casesPauseRef.current = Date.now(); isCenter ? setShowCaseModal(true) : setActiveCase(i); }}
                         style={{
                           transform: `translate(calc(-50% + ${translate}px), -50%) scale(${scale})`,
                           opacity,
                           zIndex: 20 - abs,
                           transition: wrapped ? "none" : undefined,
                         }}
                         className={`group absolute left-1/2 top-1/2 w-[400px] flex flex-col overflow-hidden rounded-2xl border bg-section-card transition-all duration-700 ease-out ${isCenter ? "border-primary/40 shadow-[0_40px_80px_-28px_rgba(0,0,0,0.7)]" : "border-white/10 shadow-2xl hover:opacity-100"}`}
                       >
                         <div className="relative w-full aspect-square overflow-hidden">
                           <img src={c.img} alt={c.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                           {!isCenter && <div className="absolute inset-0 bg-ink/40" />}
                         </div>
                          <div className="px-6 h-[116px] flex flex-col items-center justify-center text-center">
                            <span className="text-[10px] font-black tracking-[0.35em] text-primary uppercase block mb-2">{c.cliente.split(" — ")[0]}</span>
                            <h3 className="text-xl font-['Orbitron',_sans-serif] font-black uppercase text-section-ink leading-tight line-clamp-2">
                              {c.title}
                            </h3>
                          </div>
                       </button>
                     );
                   })}
                 </div>
                 {/* Controles */}
                 <div className="flex items-center justify-center gap-5 mt-6">
                   <button type="button" aria-label="Case anterior" onClick={goPrev} className="shrink-0 h-10 w-10 rounded-full bg-primary text-white shadow-[0_10px_28px_-12px_rgba(0,0,0,0.6)] hover:bg-primary-deep transition-all flex items-center justify-center">
                     <ChevronLeft className="h-5 w-5" />
                   </button>
                   <div className="flex items-center gap-2">
                     {cases.map((_, i) => (
                       <button key={i} aria-label={`Ir para o case ${i + 1}`} onClick={() => { casesPauseRef.current = Date.now(); setActiveCase(i); }} className={`h-2 transition-all rounded-lg ${i === active ? "w-8 bg-primary" : "w-2 bg-white/20 hover:bg-white/40"}`} />
                     ))}
                   </div>
                   <button type="button" aria-label="Próximo case" onClick={goNext} className="shrink-0 h-10 w-10 rounded-full bg-primary text-white shadow-[0_10px_28px_-12px_rgba(0,0,0,0.6)] hover:bg-primary-deep transition-all flex items-center justify-center">
                     <ChevronRight className="h-5 w-5" />
                   </button>
                 </div>
               </div>

                {/* Carrossel — Mobile */}
                  <div className="lg:hidden max-w-[16rem] sm:max-w-[18rem] mx-auto">
                <button
                  type="button"
                  onClick={() => setShowCaseModal(true)}
                  className="w-full text-left group relative scroll-reveal flex flex-col overflow-hidden rounded-2xl border border-section-border bg-section-card shadow-[0_10px_30px_-20px_rgba(28,111,146,0.35)] hover:shadow-[0_16px_36px_-20px_rgba(28,111,146,0.45)] hover:border-primary/30 transition-all duration-500"
                >
                  <div className="relative w-full aspect-square overflow-hidden">
                    <img
                      src={cases[active].img}
                      alt={cases[active].title}
                      loading="lazy"
                      width={800}
                      height={800}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                   <div className="px-5 h-[84px] flex flex-col items-center justify-center text-center">
                     <span className="text-[10px] font-black tracking-[0.3em] text-primary uppercase block mb-1.5">{cases[active].cliente.split(" — ")[0]}</span>
                     <h3 className="text-base font-['Orbitron',_sans-serif] font-black uppercase text-section-ink leading-tight line-clamp-2">
                       {cases[active].title}
                     </h3>
                   </div>
                </button>

               {/* Controles de navegação (fora do card) */}
               <div className="flex items-center justify-center gap-5 mt-6">
                 <button
                   type="button"
                   aria-label="Case anterior"
                   onClick={goPrev}
                   className="shrink-0 h-10 w-10 rounded-full bg-primary text-white shadow-[0_10px_28px_-12px_rgba(28,111,146,0.7)] hover:bg-primary-deep transition-all flex items-center justify-center"
                 >
                   <ChevronLeft className="h-5 w-5" />
                 </button>
                 <div className="flex items-center gap-2">
                   {cases.map((_, i) => (
                     <button
                       key={i}
                       aria-label={`Ir para o case ${i + 1}`}
                       onClick={() => { casesPauseRef.current = Date.now(); setActiveCase(i); }}
                       className={`h-2 transition-all rounded-lg ${
                         i === active ? "w-8 bg-primary" : "w-2 bg-white/20 hover:bg-white/40"
                       }`}
                     />
                   ))}
                 </div>
                 <button
                   type="button"
                   aria-label="Próximo case"
                   onClick={goNext}
                   className="shrink-0 h-10 w-10 rounded-full bg-primary text-white shadow-[0_10px_28px_-12px_rgba(28,111,146,0.7)] hover:bg-primary-deep transition-all flex items-center justify-center"
                 >
                   <ChevronRight className="h-5 w-5" />
                 </button>
               </div>
             </div>
              </>
              );
             })()}
          </div>
        </section>

         {/* Modal Case */}
         {showCaseModal && activeCase !== null && (
           <div
             onClick={() => setShowCaseModal(false)}
             className="fixed inset-0 z-[100] bg-section-ink/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
           >
             <div
               onClick={(e) => e.stopPropagation()}
               className="relative bg-section-light border border-section-border rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-[0_30px_70px_-30px_rgba(28,111,146,0.6)]"
             >
               <button
                 onClick={() => setShowCaseModal(false)}
                 aria-label="Fechar"
                 className="absolute top-4 right-4 z-10 h-10 w-10 flex items-center justify-center rounded-lg bg-white/90 border border-section-border hover:bg-primary hover:text-white text-section-ink transition-colors shadow-md"
               >
                <X className="h-5 w-5" />
              </button>
              <img
                src={cases[activeCase].img}
                alt={cases[activeCase].title}
                className="w-full max-h-[60vh] object-contain bg-section-gray"
              />
              <div className="p-6 sm:p-10">
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-3">
                  Case E4
                </div>
                <h3 className="text-2xl sm:text-3xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink leading-tight mb-8">
                  {cases[activeCase].title}
                </h3>
                <div className="space-y-6">
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Cliente</div>
                    <p className="text-sm text-section-ink/90 leading-relaxed">{cases[activeCase].cliente}</p>
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Localidade</div>
                    <p className="text-sm text-section-muted leading-relaxed">{cases[activeCase].localidade}</p>
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Solução</div>
                    <p className="text-sm text-section-muted leading-relaxed">{cases[activeCase].solucao}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Parceiros de Tecnologia */}
         <section id="parceiros" className="py-24 bg-section-light border-y border-section-border flex justify-center overflow-hidden">
            <div className="w-full max-w-7xl px-6">
            <div className="flex items-center gap-8 mb-16">
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-section-muted shrink-0">Parceiros de Tecnologia</h2>
              <div className="h-px w-full bg-section-border" />
            </div>
            <div className="flex items-center gap-3 md:gap-5">
              <button
                type="button"
                onClick={() => scrollParceiros(-1)}
                aria-label="Parceiros anteriores"
                className="shrink-0 h-11 w-11 rounded-full bg-section-card border border-section-border shadow-[0_10px_28px_-12px_rgba(28,111,146,0.55)] flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex flex-1 min-w-0 flex-wrap justify-center gap-4 md:gap-6 py-2">
                {visibleParceiros.map((p, i) => (
                  <div key={`${p.name}-${safePartnerPage}-${i}`} className="flex min-w-0 items-center justify-center h-20 md:h-28 w-full max-w-[220px] sm:max-w-none sm:w-[calc(50%-0.5rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)] px-4 md:px-6 bg-section-card border border-section-border rounded-xl shadow-[0_4px_16px_-12px_rgba(28,111,146,0.3)] hover:border-primary/30 hover:shadow-[0_10px_28px_-16px_rgba(28,111,146,0.4)] transition-all duration-300 overflow-hidden">
                    <BrandLogo name={p.name} logo={"logo" in p ? p.logo : undefined} onLight scale={"scale" in p ? p.scale : undefined} />
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => scrollParceiros(1)}
                aria-label="Próximos parceiros"
                className="shrink-0 h-11 w-11 rounded-full bg-section-card border border-section-border shadow-[0_10px_28px_-12px_rgba(28,111,146,0.55)] flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </section>

        
        <footer id="contato" className="bg-graphite pt-12 md:pt-32 pb-8 md:pb-12 border-t border-white/10 relative overflow-hidden flex justify-center">
         <img src={orcamentoImg} alt="Painéis elétricos e automação industrial E4 Automação" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
         <div className="absolute inset-0 bg-graphite/85" />
         <div className="absolute inset-0 bg-gradient-to-br from-graphite via-graphite/95 to-graphite/90" />
         <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-e4-blue/60 to-transparent" />
           <div className="w-full max-w-7xl px-6 relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr,480px] gap-12 lg:gap-24 mb-24 items-start">
             <div>
                  <h2 className="text-base sm:text-3xl lg:text-4xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-white leading-[1.15] mb-7 sm:mb-8">
                  Vamos <span className="text-e4-blue">Automatizar</span> Esta Parceria?
                </h2>
                <p className="text-white/80 uppercase tracking-[0.1em] sm:tracking-[0.2em] text-[10px] sm:text-xs font-black mb-12 border-l-2 border-primary pl-6 leading-relaxed">
                  Prontos para viabilizar sua infraestrutura técnica com máxima precisão.
                </p>
               <div className="flex flex-col gap-6">
                  <a href="mailto:comercial@e4automacao.com.br" className="group flex items-center gap-4 sm:gap-6 min-w-0">
                    <div className="h-12 w-12 shrink-0 bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                      <Mail className="h-5 w-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">E-mail Corporativo</div>
                       <div className="text-[13px] sm:text-sm font-bold text-white tracking-normal break-all">comercial@e4automacao.com.br</div>
                    </div>
                  </a>
                 <a href="tel:+5543998701131" className="group flex items-center gap-6">
                   <div className="h-12 w-12 bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                     <Phone className="h-5 w-5 text-white" />
                   </div>
                   <div>
                     <div className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Central de Atendimento</div>
                      <div className="text-sm font-bold text-white uppercase tracking-widest">(43) 99870-1131</div>
                   </div>
                 </a>
                 <div className="group flex items-center gap-6">
                   <div className="h-12 w-12 bg-white/5 flex items-center justify-center">
                     <MapPin className="h-5 w-5 text-white" />
                   </div>
                   <div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Localização</div>
                     <div className="text-sm font-bold text-white uppercase tracking-widest">Londrina / PR</div>
                   </div>
                 </div>
               </div>
             </div>
              <div className="relative w-full max-w-md mx-auto md:mr-0">
                  <div className="relative bg-white/95 backdrop-blur-sm p-7 md:p-8 rounded-3xl border border-white/20 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)]">
                   <h3 className="text-lg md:text-xl font-['Orbitron',_sans-serif] font-black uppercase text-section-ink tracking-[0.08em] mb-1 text-center lg:text-left">
                     Solicitar <span className="text-e4-blue">Orçamento</span>
                   </h3>
                   <p className="text-[11px] text-section-muted mb-7 text-center lg:text-left">Resposta em até 24 horas úteis.</p>
                   <form className="grid grid-cols-1 gap-5" onSubmit={handleContactSubmit}>
                     <div className="space-y-1.5 group/input">
                       <label className="text-[10px] font-black uppercase tracking-widest text-section-muted group-focus-within/input:text-primary transition-colors">Nome Completo</label>
                       <input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} required maxLength={100} type="text" className="w-full bg-transparent border-b border-section-border py-2 text-sm text-section-ink focus:border-primary outline-none transition-colors placeholder:text-section-muted/40" placeholder="João Silva" />
                     </div>
                     <div className="space-y-1.5 group/input">
                       <label className="text-[10px] font-black uppercase tracking-widest text-section-muted group-focus-within/input:text-primary transition-colors">E-mail Corporativo</label>
                       <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required maxLength={255} type="email" className="w-full bg-transparent border-b border-section-border py-2 text-sm text-section-ink focus:border-primary outline-none transition-colors placeholder:text-section-muted/40" placeholder="contato@empresa.com" />
                     </div>
                     <div className="space-y-1.5 group/input">
                       <label className="text-[10px] font-black uppercase tracking-widest text-section-muted group-focus-within/input:text-primary transition-colors">Empresa</label>
                       <input value={form.empresa} onChange={(e) => setForm({ ...form, empresa: e.target.value })} maxLength={150} type="text" className="w-full bg-transparent border-b border-section-border py-2 text-sm text-section-ink focus:border-primary outline-none transition-colors placeholder:text-section-muted/40" placeholder="Nome da sua empresa" />
                     </div>
                     <div className="space-y-1.5 group/input">
                       <label className="text-[10px] font-black uppercase tracking-widest text-section-muted group-focus-within/input:text-primary transition-colors">Telefone / WhatsApp</label>
                       <input value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} maxLength={30} type="tel" className="w-full bg-transparent border-b border-section-border py-2 text-sm text-section-ink focus:border-primary outline-none transition-colors placeholder:text-section-muted/40" placeholder="(00) 00000-0000" />
                     </div>
                     <div className="space-y-1.5 group/input">
                       <label className="text-[10px] font-black uppercase tracking-widest text-section-muted group-focus-within/input:text-primary transition-colors">Serviço de Interesse</label>
                       <div className="relative">
                         <select value={form.servico} onChange={(e) => setForm({ ...form, servico: e.target.value })} className="w-full bg-transparent border-b border-section-border py-2 text-sm text-section-ink focus:border-primary outline-none transition-colors appearance-none cursor-pointer">
                           <option value="">Selecione o serviço</option>
                           <option value="paineis">Painéis Elétricos (CCM, CLP, Telemetria)</option>
                           <option value="quadros">Quadros de Distribuição (QGBT, QDL)</option>
                           <option value="automacao">Automação Industrial Completa</option>
                           <option value="manutencao">Manutenção e Consultoria</option>
                         </select>
                         <div className="absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none text-section-muted/50">
                           <ArrowRight className="h-3.5 w-3.5 rotate-90" />
                         </div>
                       </div>
                     </div>
                     <div className="space-y-1.5 group/input">
                       <label className="text-[10px] font-black uppercase tracking-widest text-section-muted group-focus-within/input:text-primary transition-colors">Mensagem / Detalhes</label>
                       <textarea value={form.mensagem} onChange={(e) => setForm({ ...form, mensagem: e.target.value })} maxLength={1000} rows={2} className="w-full bg-transparent border-b border-section-border py-2 text-sm text-section-ink focus:border-primary outline-none transition-colors resize-none placeholder:text-section-muted/40" placeholder="Descreva brevemente sua necessidade"></textarea>
                     </div>
                       <button type="submit" disabled={submitting} className="flex items-center justify-center gap-2 whitespace-nowrap [text-wrap:nowrap] [word-break:keep-all] bg-primary text-white px-5 py-3.5 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.08em] hover:bg-primary-deep transition-colors w-full rounded-lg mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
                        {submitting ? (<><Loader2 className="h-4 w-4 shrink-0 animate-spin" /> Enviando...</>) : (<>Enviar Solicitação <ArrowRight className="h-3.5 w-3.5 shrink-0" /></>)}
                      </button>
                   </form>
                 </div>
               </div>
            </div>
 
             {/* Footer is now global in __root.tsx */}
          </div>
        </footer>
        <div className="h-4 bg-graphite"></div>

      </div>
    );
  }
