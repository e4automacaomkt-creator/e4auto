import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import jsPDF from "jspdf";
import { toPng } from "html-to-image";
import {
  Users,
  ShieldCheck,
  Download,
  Mail,
  Phone,
  MapPin,
  Globe,
  Settings,
  Trophy,
  History,
  CheckCircle2,
  Handshake,
  Award,
  Layers,
  Instagram,
  Linkedin,
  Loader2,
} from "lucide-react";

// Imagens importadas (mantendo as que funcionam bem via Vite)
import quemSomosImg from "@/assets/quem-somos-v2.jpg";
import caseSabesp from "@/assets/case-sabesp-new.jpg";
import caseCajueiro from "@/assets/case-petrolina-new.jpg";
import solucaoCcmImg from "@/assets/solucao-ccm.jpg";
import painelClpImg from "@/assets/painel-clp.jpg";
import painelTelemetriaImg from "@/assets/painel-telemetria.jpg";
import quadroQgbtImg from "@/assets/quadro-qgbt.jpg";

const clientesLogos = [
  { name: "SABESP", logo: "/logos/sabesp.png" },
  { name: "EMBASA", logo: "/logos/embasa.png" },
  { name: "SANEPAR", logo: "/logos/sanepar.svg" },
  { name: "CESAN", logo: "/logos/cesan.png" },
  { name: "COMPESA", logo: "/logos/compesa.png" },
  { name: "COPASA", logo: "/logos/copasa.png" },
  { name: "DESO", logo: "/logos/logo-deso.png" },
];

const parceirosLogos = [
  { name: "SCHNEIDER", logo: "/logos/schneider.svg" },
  { name: "WEG", logo: "/logos/weg.png" },
  { name: "SIEMENS", logo: "/logos/siemens.svg" },
  { name: "DANFOSS", logo: "/logos/danfoss.png" },
  { name: "PHOENIX CONTACT", logo: "/logos/phoenix.png" },
  { name: "ELETROPOLL", logo: "/logos/eletropoll.png" },
];

export const Route = createFileRoute("/apresentacaoe4")({
  component: ApresentacaoInstitucional,
  head: () => ({
    meta: [
      { title: "Apresentação Institucional | E4 Automação" },
      {
        name: "description",
        content:
          "Apresentação Institucional da E4 Automação - Soluções em Painéis Elétricos para o Saneamento.",
      },
    ],
  }),
});

function Slide({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section
      id={id}
      className={`w-full h-[100vh] bg-black relative overflow-hidden flex items-center justify-center print:break-after-page print:h-[210mm] print:w-[297mm] print:min-h-0 print:rounded-none ${className} slide-container`}
      style={{ pageBreakAfter: 'always', breakAfter: 'page' }}
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-black pointer-events-none" />

      {/* Container com proporção A4 para garantir que o PDF fique perfeito */}
      <div className="relative aspect-[1.414/1] w-full max-w-[1440px] max-h-full mx-auto p-6 md:p-10 flex flex-col justify-center items-center overflow-hidden">
        <div className="w-full h-full flex flex-col justify-center">
          {children}
        </div>
      </div>

      <div className="absolute bottom-4 left-12 right-12 flex justify-between items-center opacity-40 text-[9px] font-black uppercase tracking-[0.2em] print:hidden footer-slide">
        <div className="flex items-center gap-3">
          <img src="/logos/logo-e4.png" alt="E4" className="h-3 w-auto grayscale brightness-200" />
          <span>Soluções em Painéis Elétricos no Saneamento</span>
        </div>
        <span>Apresentação Institucional 2026</span>
      </div>
    </section>
  );
}

function ApresentacaoInstitucional() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setProgress(0);
    
    try {
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
        compress: true
      });

      const container = containerRef.current;
      if (!container) throw new Error("Container não encontrado");
      
      const slides = Array.from(container.querySelectorAll(".slide-container"));
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      // Pré-processamento: garantir que as fontes e imagens básicas estejam prontas
      // (Opcional, mas ajuda a evitar erros de "recurso não carregado")

      for (let i = 0; i < slides.length; i++) {
        const slide = slides[i] as HTMLElement;
        const currentProgress = Math.round((i / slides.length) * 100);
        setProgress(currentProgress);

        // Ocultar elementos desnecessários e forçar layout ideal para captura
        const footer = slide.querySelector(".footer-slide") as HTMLElement;
        if (footer) footer.style.opacity = "0";

        try {
          // Captura com parâmetros otimizados para estabilidade
          const dataUrl = await toPng(slide, {
            quality: 0.95,
            pixelRatio: 2, // Melhor qualidade para texto
            backgroundColor: "#000000",
            cacheBust: true,
            skipFonts: true, // Ignorar fontes externas para evitar erros de CORS/Timeout
            style: {
              transform: 'scale(1)',
              transformOrigin: 'top left'
            },
            // Dimensões fixas baseadas no container max-width para consistência
            width: 1440,
            height: 1018 // Proporção aproximada de A4 paisagem
          });

          if (i > 0) {
            pdf.addPage();
          }
          
          pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
        } catch (slideError) {
          console.warn(`Tentando fallback para o slide ${i + 1} devido a:`, slideError);
          // Fallback robusto usando toJpeg se o toPng falhar
          try {
            const { toJpeg } = await import("html-to-image");
            const dataUrl = await toJpeg(slide, { 
              quality: 0.85, 
              pixelRatio: 1.5, 
              skipFonts: true,
              backgroundColor: "#000000"
            });
            if (i > 0) pdf.addPage();
            pdf.addImage(dataUrl, "JPEG", 0, 0, pdfWidth, pdfHeight);
          } catch (innerError) {
            console.error(`Falha crítica no slide ${i + 1}:`, innerError);
            // Se falhar tudo, pelo menos adiciona uma página em branco ou com erro para não travar o loop
            if (i > 0) pdf.addPage();
            pdf.text(`Erro ao carregar slide ${i + 1}`, 10, 10);
          }
        } finally {
          if (footer) footer.style.opacity = "0.4";
        }
      }

      setProgress(100);
      pdf.save("Apresentacao_E4_Automacao_2026.pdf");
      
      // Delay pequeno para o usuário ver o 100%
      setTimeout(() => {
        setIsGenerating(false);
        setProgress(0);
      }, 500);

    } catch (error) {
      console.error("Erro geral ao gerar PDF:", error);
      setIsGenerating(false);
      setProgress(0);
      alert("Erro ao gerar PDF: Certifique-se de que todas as imagens carregaram e tente novamente.");
    }
  };


  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-primary selection:text-white font-['Montserrat',_sans-serif]">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&family=Orbitron:wght@400;700;900&display=swap');
        
        @media print {
          @page { 
            size: A4 landscape; 
            margin: 0; 
          }
          html, body { 
            height: auto !important;
            margin: 0 !important; 
            padding: 0 !important;
            overflow: visible !important;
            background: black !important; 
            -webkit-print-color-adjust: exact; 
            print-color-adjust: exact;
          }
          #root { 
            height: auto !important;
            overflow: visible !important;
          }
          section { 
            page-break-after: always !important; 
            break-after: page !important;
            height: 100vh !important;
            width: 100vw !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            position: relative !important;
          }
          header, footer, nav, .whatsapp-button, .print-hidden { display: none !important; }
        }
      `,
        }}
      />

      <button
        onClick={handleDownloadPDF}
        disabled={isGenerating}
        className="fixed top-8 right-8 z-[100] print-hidden flex items-center gap-3 bg-primary hover:bg-primary-deep disabled:bg-zinc-700 text-white px-6 py-4 rounded-xl font-black uppercase text-xs tracking-widest shadow-2xl transition-all hover:scale-105 active:scale-95"
      >
        {isGenerating ? (
          <div className="flex items-center gap-3">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{progress}%</span>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Download className="w-4 h-4" />
            <span>Baixar Apresentação (PDF)</span>
          </div>
        )}
      </button>


      <div className="flex flex-col" ref={containerRef}>
        {/* SLIDE 1: Capa — Hero redesenhado */}
        <Slide className="!p-0 bg-black">
          <div className="absolute inset-0">
            <img
              src={solucaoCcmImg}
              alt="Painéis Elétricos E4"
              className="absolute inset-0 w-full h-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
          </div>

          <div className="relative w-full h-full max-w-[1440px] mx-auto px-16 md:px-24 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center p-3">
                <img src="/logos/logo-e4.png" alt="E4 Automação" className="w-full h-auto" />
              </div>

              <div className="h-12 w-px bg-white/20" />
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">
                  E4 Automação Industrial
                </div>
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mt-1">
                  Londrina • PR • Brasil
                </div>
              </div>
            </div>

            <span className="text-xs md:text-sm font-black tracking-[0.5em] text-primary uppercase mb-6">
              Apresentação Comercial • 2026
            </span>

            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-['Montserrat',_sans-serif] font-black uppercase tracking-tight leading-[0.95] mb-8 max-w-5xl">
              Soluções em <br />
              <span className="text-primary">Painéis Elétricos</span> <br />
              no Saneamento
            </h1>

            <div className="h-px w-32 bg-primary mb-8" />

            <p className="text-base md:text-lg text-zinc-300 font-medium max-w-2xl leading-relaxed">
              Mais de 18 anos de expertise em fabricação de CCMs, painéis de automação,
              telemetria e QGBTs para as maiores companhias de saneamento do Brasil.
            </p>

            <div className="mt-12 flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">
              <span>Engenharia Própria</span>
              <span className="w-1 h-1 rounded-full bg-primary" />
              <span>Fabricação Própria</span>
              <span className="w-1 h-1 rounded-full bg-primary" />
              <span>Conformidade IEC 61439</span>
            </div>
          </div>
        </Slide>

        {/* SLIDE 2: Quem Somos */}
        <Slide className="bg-[#0A0A0A]">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs font-black tracking-[0.4em] text-primary uppercase mb-4 block">
                Institucional
              </span>
              <h2 className="text-4xl md:text-5xl font-['Montserrat',_sans-serif] font-black uppercase tracking-tight mb-8">
                Experiência Consolidada no Saneamento
              </h2>
              <div className="space-y-6 text-lg text-zinc-300 leading-relaxed border-l-4 border-primary pl-8">
                <p>
                  Com sede em <span className="text-white font-bold">Londrina-PR</span>, a E4 Automação
                  acumula mais de <span className="text-white font-bold">18 anos de expertise</span> no
                  setor de saneamento, cultivando relacionamentos duradouros com nossos clientes.
                </p>
                <p>
                  Oferecemos uma <span className="text-primary font-bold">solução integrada</span>,
                  desde o desenvolvimento do projeto até a instalação e manutenção, com equipe
                  altamente especializada em cada etapa.
                </p>
              </div>
            </div>
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={quemSomosImg}
                alt="Engenharia E4"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </div>
        </Slide>

        {/* SLIDE 3: Diferenciais */}
        <Slide className="bg-black">
          <div className="text-center mb-16">
            <span className="text-xs font-black tracking-[0.4em] text-primary uppercase mb-4 block">
              Vantagens Competitivas
            </span>
            <h2 className="text-4xl md:text-5xl font-['Montserrat',_sans-serif] font-black uppercase tracking-tight">
              Nossos Diferenciais
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Handshake,
                title: "Competitividade",
                desc: "Prazos ágeis, preços justos e excelência na qualidade, com parcerias diretas com os principais fabricantes do mercado.",
              },
              {
                icon: ShieldCheck,
                title: "Conhecimento Técnico",
                desc: "Domínio das normas e projetos das maiores companhias de saneamento do Brasil, agilizando aprovações.",
              },
              {
                icon: Award,
                title: "Garantia de Qualidade",
                desc: "Todos os painéis são rigorosamente testados em fábrica (TAF), atendendo às normas e aprovações de cada cliente.",
              },
              {
                icon: Layers,
                title: "Solução Integrada",
                desc: "Do projeto à instalação e manutenção, com equipe especializada para garantir excelência em cada etapa.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-8 bg-white/[0.02] border border-white/5 rounded-3xl flex flex-col items-center text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-base font-['Montserrat',_sans-serif] font-black uppercase mb-4 tracking-widest">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Slide>

        {/* SLIDE 4: Soluções Técnicas */}
        <Slide className="bg-[#0A0A0A]">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10">
              <img
                src={solucaoCcmImg}
                alt="Painéis Elétricos"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>
            <div>
              <span className="text-xs font-black tracking-[0.4em] text-primary uppercase mb-4 block">
                Portfólio de Engenharia
              </span>
              <h2 className="text-4xl md:text-5xl font-['Montserrat',_sans-serif] font-black uppercase tracking-tight mb-10">
                Painéis & Quadros
              </h2>
              <div className="grid grid-cols-1 gap-y-4">
                {[
                  "Centro de Comando de Motores (CCM)",
                  "Painel de Automação com CLP",
                  "Painel de Telemetria",
                  "Painel de Correção de Fator de Potência",
                  "Partida de Motor: Inversor de Frequência e Soft-Starter",
                  "Quadro Geral de Baixa Tensão (QGBT)",
                  "Quadro de Distribuição e Luz (QDL)",
                  "Painel certificado conforme IEC 61439",
                ].map((text, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 text-zinc-300 font-bold uppercase tracking-widest text-xs"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Slide>

        {/* SLIDE 5: Clientes e Parceiros */}
        <Slide className="bg-black">
          <div className="text-center mb-6">
            <span className="text-xs font-black tracking-[0.4em] text-primary uppercase mb-2 block">
              Ecossistema de Confiança
            </span>
            <h2 className="text-3xl md:text-4xl font-['Montserrat',_sans-serif] font-black uppercase tracking-tight">
              Principais Clientes
            </h2>
          </div>
          <div className="grid grid-cols-7 gap-2 items-center justify-items-center mb-6">
            {clientesLogos.map((cliente) => (
              <div key={cliente.name} className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center p-2 hover:bg-white/10 transition-colors group">
                  <img
                    src={cliente.logo}
                    alt={cliente.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <span className="text-[6px] font-black tracking-widest text-zinc-500 uppercase">
                  {cliente.name}
                </span>
              </div>
            ))}
          </div>
          
          <div className="pt-4 border-t border-white/5">
            <div className="text-center mb-4">
              <span className="text-[9px] font-black tracking-[0.4em] text-primary uppercase">
                Principais Parceiros Tecnológicos
              </span>
            </div>
            <div className="grid grid-cols-6 gap-x-4 gap-y-2 items-center justify-items-center">
              {parceirosLogos.map((p) => (
                <div key={p.name} className="flex flex-col items-center gap-1">
                  <div className="h-6 w-full flex items-center justify-center">
                    <img 
                      src={p.logo} 
                      alt={p.name} 
                      className={`max-h-full max-w-[80px] object-contain ${p.name === "PHOENIX CONTACT" || p.name === "SIEMENS" ? "brightness-0 invert" : ""}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Slide>

        {/* SLIDE 6: Cases de Sucesso */}
        <Slide className="bg-[#0A0A0A]">
          <div className="text-center mb-4">
            <span className="text-xs font-black tracking-[0.4em] text-primary uppercase mb-2 block">
              Experiência Comprovada
            </span>
            <h2 className="text-3xl md:text-4xl font-['Montserrat',_sans-serif] font-black uppercase tracking-tight">
              Cases de Sucesso
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1000px] mx-auto w-full px-4">
            {[
              {
                img: caseSabesp,
                tag: "#01 SABESP — SP",
                title: "+200 colunas de painéis",
                desc: "Entregues entre 2023 e 2025 em diversas unidades operacionais do estado de São Paulo.",
              },
              {
                img: caseCajueiro,
                tag: "#02 COMPESA — PE",
                title: "+260 colunas + APM Petrolina",
                desc: "2 modules APM para captação com bombas de 500CV (2023–2025).",
              },
              {
                img: painelTelemetriaImg,
                tag: "#03 CESAN — ES",
                title: "+100 estações de telemetria",
                desc: "Painéis com Unidades Terminais Remotas (UTRs) integradas ao CCO.",
              },
              {
                img: quadroQgbtImg,
                tag: "#04 COPASA — MG",
                title: "EAT Santa Isabel, Paracatu",
                desc: "QCM com 4 inversores de 400CV, QGBT 2.000A e PDA programado.",
              },
            ].map((c, i) => (
              <div
                key={i}
                className="group relative h-[240px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-zinc-900"
              >
                <img
                  src={c.img}
                  alt={c.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] text-primary mb-1">
                    {c.tag}
                  </p>
                  <h3 className="text-base font-['Montserrat',_sans-serif] font-black uppercase mb-1 leading-tight text-white">
                    {c.title}
                  </h3>
                  <p className="text-[10px] text-zinc-300 leading-tight font-medium">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Slide>

        {/* SLIDE 7: Números */}
        <Slide className="bg-black">
          <div className="grid md:grid-cols-3 gap-16 text-center">
            {[
              { label: "Anos de Experiência", value: "18+", icon: History },
              { label: "Colunas Entregues (Sabesp + Compesa)", value: "460+", icon: Trophy },
              { label: "Estações Telemetria (Cesan)", value: "100+", icon: Globe },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-primary/5 border border-primary/20 flex items-center justify-center mb-10">
                  <stat.icon className="w-10 h-10 text-primary" />
                </div>
                <div className="text-7xl md:text-8xl font-['Montserrat',_sans-serif] font-black text-white mb-4 tracking-tighter">
                  {stat.value}
                </div>
                <div className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-primary max-w-xs">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <p className="text-center mt-16 text-xs font-bold uppercase tracking-[0.3em] text-zinc-500 max-w-3xl mx-auto">
            Atendemos diretamente companhias de saneamento, e também obras, EPCistas e loteadoras
            que precisam atender às especificações e homologações exigidas.
          </p>
        </Slide>

        {/* SLIDE 8: Contato */}
        <Slide className="text-center bg-[#0A0A0A]">
          <div className="flex flex-col items-center justify-between h-full py-12">
            <div className="flex flex-col items-center">
              <div className="mb-8 flex items-center justify-center">
                <img src="/logos/logo-e4.png" alt="E4 Automação" className="h-20 w-auto grayscale brightness-200" />

              </div>
              <h2 className="text-4xl md:text-6xl font-['Montserrat',_sans-serif] font-black uppercase tracking-tighter mb-12">
                Vamos <span className="text-primary">Automatizar</span> <br /> essa parceria?
              </h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl mb-12">
                {[
                  { icon: Mail, label: "E-mail", val: "comercial@e4automacao.com.br" },
                  { icon: Phone, label: "Telefone / WhatsApp", val: "+55 43 99870 1131" },
                  {
                    icon: MapPin,
                    label: "Endereço",
                    val: "Av. Angelina Ricci Vezozzo, 1049 — Indústrias Leves, Londrina/PR",
                  },
                  { icon: Globe, label: "Website", val: "www.e4automacao.com.br" },
                ].map((c, i) => (
                  <div key={i} className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                      <c.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="text-[9px] font-black uppercase tracking-widest text-zinc-500">
                      {c.label}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-white leading-tight">
                      {c.val}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-3 gap-6 w-full max-w-4xl text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-6">
                <div className="flex flex-col items-center gap-1.5">
                  <span className="text-zinc-500">CNPJ</span>
                  <span className="text-white">47.810.899/0001-71</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <span className="text-zinc-500">Redes Sociais</span>
                  <div className="flex items-center gap-4">
                    <a href="https://www.instagram.com/e4automacao/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:text-primary transition-all group">
                      <Instagram className="w-3 h-3" />
                      <span className="font-bold">@e4automacao</span>
                    </a>
                    <a href="https://br.linkedin.com/company/e4-automa%C3%A7%C3%A3o-industrial" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:text-primary transition-all group">
                      <Linkedin className="w-3 h-3" />
                      <span className="font-bold">e4automacao</span>
                    </a>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <span className="text-zinc-500">Sede</span>
                  <span className="text-white">Londrina — PR</span>
                </div>
              </div>
            </div>

            <div className="w-full max-w-4xl mt-auto">
              <div className="p-4 border border-white/5 rounded-2xl bg-white/[0.01]">
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-500">
                  Engenharia Própria • Fabricação Própria • Suporte Especializado
                </p>
              </div>
            </div>
          </div>
        </Slide>
      </div>
    </div>
  );
}
