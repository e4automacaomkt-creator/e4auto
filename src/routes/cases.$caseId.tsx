import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import logoE4 from "@/assets/logo-e4.png";
import caseEat from "@/assets/case-paracatu.jpg";
import caseUtr from "@/assets/case-cesan.jpg";
import caseInhumas from "@/assets/case-inhumas-new.jpg";
import caseCajueiro from "@/assets/case-petrolina-new.jpg";
import caseSabesp from "@/assets/case-sabesp-new.jpg";
import caseEmbasa from "@/assets/case-embasa.jpg";
import caseDeso from "@/assets/case-deso.jpg";
import { ArrowLeft, X, Menu, Phone, Mail, MapPin, Instagram, Linkedin, ShieldCheck, CheckCircle2 } from "lucide-react";

const cases = [
  {
    id: "paracatu",
    title: "EAT de Paracatu — MG",
    cliente: "COPASA — Companhia de Saneamento de Minas Gerais",
    localidade: "Elevatória de Água Tratada (EAT Santa Isabel) — Paracatu/MG",
    solucao: "Fornecimento completo da infraestrutura elétrica da Elevatória de Água Tratada Santa Isabel, com um conjunto de painéis de Partida de Motor (QCM) equipado com 4 inversores de frequência de 400CV, um Quadro Geral de Baixa Tensão (QGBT) de 2.000A e um painel de automação programado (PDA). A solução garantiu partida suave dos conjuntos motobomba, redução do consumo energético e controle operacional integrado, atendendo integralmente aos padrões técnicos da COPASA.",
    img: caseEat,
    detalhes: [
      "Inversores de Alta Potência (400CV)",
      "Sistema de Distribuição 2.000A",
      "Automação Customizada (PDA)",
      "Atendimento aos padrões COPASA"
    ]
  },
  {
    id: "cesan",
    title: "UTR CESAN — ES",
    cliente: "CESAN — Companhia Espírito-santense de Saneamento",
    localidade: "Mais de 150 estações de monitoramento no Estado do Espírito Santo",
    solucao: "Implementação de painéis de telemetria (UTR) em mais de 150 estações distribuídas pelo Espírito Santo, permitindo a coleta, transmissão e o controle remoto de dados operacionais em tempo real. As unidades de campo foram integradas ao Centro de Controle Operacional (CCO) com redundância de comunicação, assegurando supervisão contínua, resposta rápida a ocorrências e máxima confiabilidade na operação do sistema de saneamento.",
    img: caseUtr,
    detalhes: [
      "Telemetria em Tempo Real",
      "Integração com CCO",
      "+150 Unidades Monitoradas",
      "Redundância de Comunicação"
    ]
  },
  {
    id: "inhumas",
    title: "EEAB Inhumas 1 e 2 — PE",
    cliente: "COMPESA — Companhia Pernambucana de Saneamento",
    localidade: "Estações Elevatórias de Água Bruta (EEAB 1 e 2) — Inhumas/PE",
    solucao: "Conjunto de painéis de Partida de Motor (MCM) com 4 inversores de 400CV e 2 módulos reserva de 400CV, somados a 2 Quadros de Distribuição (MDG) de 1.600A para as Estações Elevatórias de Água Bruta 1 e 2. O projeto priorizou a alta disponibilidade operacional, com redundância de acionamentos para garantir o bombeamento ininterrupto e o pleno atendimento às normas técnicas da COMPESA.",
    img: caseInhumas,
    detalhes: [
      "Painéis MCM com Reservas",
      "Distribuição MDG 1.600A",
      "Normas Técnicas COMPESA",
      "Alta Disponibilidade"
    ]
  },
  {
    id: "cajueiro",
    title: "EEAB 01 Cajueiro + ETA Petrolina — PE",
    cliente: "COMPESA — Companhia Pernambucana de Saneamento",
    localidade: "EEAB e ETA — Garanhuns e Petrolina/PE",
    solucao: "Fornecimento de 06 painéis modulares (APM) de Partida de Motor de 500CV — cada um com 03 módulos de potência — e painéis de distribuição (MDG) de 900CV para a Estação Elevatória de Água Bruta e a Estação de Tratamento de Água. A arquitetura modular do APM permite montagem otimizada com componentes independentes e de fácil substituição, facilitando a manutenção, ampliando a escalabilidade e reduzindo o tempo de parada operacional.",
    img: caseCajueiro,
    detalhes: [
      "Arquitetura Modular (APM)",
      "Módulos de 500CV",
      "Fácil Manutenção/Substituição",
      "Escalabilidade Técnica"
    ]
  },
  {
    id: "sabesp",
    title: "SAA's e SES's — SP",
    cliente: "SABESP — Companhia de Saneamento Básico do Estado de São Paulo",
    localidade: "Sistemas de Abastecimento de Água e Esgotamento Sanitário no Estado de São Paulo",
    solucao: "Fornecimento de 31 painéis de comando de motor (PCM) com faixa de potência de 5 a 300CV, destinados à operação e manutenção dos Sistemas de Abastecimento de Água (SAA) e de Esgotamento Sanitário (SES) da SABESP. Cada painel foi customizado conforme o padrão técnico da concessionária, assegurando uniformidade, confiabilidade e facilidade de manutenção em larga escala.",
    img: caseSabesp,
    detalhes: [
      "Controle de Motores (PCM)",
      "Range 5 a 300 CV",
      "Padrão Técnico SABESP",
      "31 Painéis Customizados"
    ]
  },
  {
    id: "embasa",
    title: "EEAB's I, II, III e IV — BA",
    cliente: "EMBASA — Empresa Baiana de Águas e Saneamento",
    localidade: "Estações Elevatórias de Água Bruta (EEAB I a IV) — Bahia",
    solucao: "Fornecimento de 08 Soft-Starters de Média Tensão com corrente de 100A em 4,16 kV, destinados ao acionamento dos conjuntos motobomba de 600CV das Estações Elevatórias de Água Bruta. A solução em média tensão proporcionou partida controlada, redução de esforços mecânicos e elétricos nos motores e maior vida útil dos equipamentos, atendendo aos rigorosos padrões técnicos da EMBASA.",
    img: caseEmbasa,
    detalhes: [
      "Soft-Starter Média Tensão",
      "4,16 kV — 100A",
      "Motobombas de 600CV",
      "Padrão Técnico EMBASA"
    ]
  },
  {
    id: "deso",
    title: "EE0A e EE1A do Semiárido — SE",
    cliente: "DESO — Companhia de Saneamento de Sergipe",
    localidade: "Estações Elevatórias de Água (EE0A / EE1A) — Adutora do Semiárido/SE",
    solucao: "Fornecimento de 02 Soft-Starters de Média Tensão (4,16 kV) para o acionamento de 02 motobombas de 1.500CV, viabilizando a implantação da 2ª etapa do sistema de recalque da Adutora do Semiárido. A solução assegurou partida suave em alta potência, confiabilidade operacional e proteção dos conjuntos motobomba em uma das mais estratégicas obras de abastecimento de Sergipe.",
    img: caseDeso,
    detalhes: [
      "Soft-Starter Média Tensão",
      "4,16 kV — 1.500CV",
      "2ª Etapa Adutora Semiárido",
      "Padrão Técnico DESO"
    ]
  },
];

export const Route = createFileRoute("/cases/$caseId")({
  component: CaseDetailPage,
});

function CaseDetailPage() {
  const { caseId } = Route.useParams();
  const [lightbox, setLightbox] = useState(false);
  
  const currentCase = cases.find((c) => c.id === caseId);

  if (!currentCase) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-section-light">
        <div className="text-center">
          <h1 className="text-4xl font-black text-section-ink mb-6">Case não encontrado</h1>
          <Link to="/cases" className="text-primary hover:underline">Ver todos os cases</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-section-light text-section-ink font-['Montserrat',_sans-serif] antialiased">
      {/* Navigation is now global in __root.tsx */}

      <main className="pt-32 pb-20 flex justify-center">
        <div className="w-full max-w-7xl px-6">
          <Link to="/cases" className="flex items-center gap-2 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:translate-x-[-4px] transition-transform w-fit">
            <ArrowLeft className="h-3 w-3" /> Todos os Cases
          </Link>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-12">
              <div>
                <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-4 block">Case Study</span>
                <h1 className="text-4xl sm:text-6xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink leading-tight mb-8">
                  {currentCase.title}
                </h1>
              </div>

              <div className="space-y-8">
                <div className="p-8 bg-section-card border border-section-border rounded-2xl shadow-[0_4px_20px_-16px_rgba(28,111,146,0.25)]">
                  <div className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Cliente</div>
                  <p className="text-xl font-bold text-section-ink mb-6 leading-tight">{currentCase.cliente}</p>
                  
                  <div className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Localidade</div>
                  <p className="text-lg text-section-muted mb-6">{currentCase.localidade}</p>

                  <div className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Solução Implementada</div>
                  <p className="text-lg text-section-muted leading-relaxed">{currentCase.solucao}</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {currentCase.detalhes.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-section-card border border-section-border rounded-xl">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                      <span className="text-sm font-bold uppercase tracking-widest text-section-ink">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-primary/10 border border-primary/20 rounded-xl flex items-center gap-4">
                  <ShieldCheck className="h-8 w-8 text-primary shrink-0" />
                  <p className="text-sm font-bold uppercase tracking-widest text-section-ink">Garantia de conformidade com as normas técnicas vigentes e padrões das concessionárias.</p>
                </div>
              </div>

              <div className="pt-8">
                <Link to="/#contato" className="inline-flex items-center bg-primary text-white px-10 py-5 text-xs font-black uppercase tracking-[0.2em] hover:bg-primary-deep transition-all rounded-lg shadow-2xl">
                  Solicitar Projeto Similar
                </Link>
              </div>
            </div>

            <div className="sticky top-32">
              <button
                onClick={() => setLightbox(true)}
                aria-label="Ampliar foto"
                className="group block w-full rounded-2xl overflow-hidden shadow-[0_20px_50px_-24px_rgba(28,111,146,0.4)] border border-section-border bg-section-gray cursor-zoom-in"
              >
                <img src={currentCase.img} alt={currentCase.title} className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]" />
              </button>
              <p className="mt-3 text-center text-[10px] font-black uppercase tracking-[0.2em] text-section-muted">
                Clique na foto para ampliar
              </p>
            </div>
          </div>
        </div>
      </main>

      {lightbox && (
        <div
          onClick={() => setLightbox(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-10 cursor-zoom-out"
        >
          <button
            onClick={() => setLightbox(false)}
            aria-label="Fechar"
            className="absolute top-5 right-5 h-11 w-11 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={currentCase.img}
            alt={currentCase.title}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-full w-auto h-auto object-contain"
          />
        </div>
      )}

      {/* Footer is now global in __root.tsx */}
    </div>
  );
}
