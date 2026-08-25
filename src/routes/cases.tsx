import { createFileRoute, Link } from "@tanstack/react-router";
import caseEat from "@/assets/case-paracatu.jpg";
import caseUtr from "@/assets/case-cesan.jpg";
import caseInhumas from "@/assets/case-inhumas-new.jpg";
import caseCajueiro from "@/assets/case-petrolina-new.jpg";
import caseSabesp from "@/assets/case-sabesp-new.jpg";
import caseEmbasa from "@/assets/case-embasa.jpg";
import caseDeso from "@/assets/case-deso.jpg";
import { ArrowLeft, ArrowRight } from "lucide-react";

const cases = [
  {
    id: "paracatu",
    title: "EAT de Paracatu — MG",
    cliente: "COPASA — Companhia de Saneamento de Minas Gerais",
    localidade: "Elevatória de Água Tratada (EAT Santa Isabel) — Paracatu/MG",
    solucao: "Fornecimento completo da infraestrutura elétrica da Elevatória de Água Tratada Santa Isabel, com um conjunto de painéis de Partida de Motor (QCM) equipado com 4 inversores de frequência de 400CV, um Quadro Geral de Baixa Tensão (QGBT) de 2.000A e um painel de automação programado (PDA). A solução garantiu partida suave dos conjuntos motobomba, redução do consumo energético e controle operacional integrado, atendendo integralmente aos padrões técnicos da COPASA.",
    img: caseEat,
  },
  {
    id: "cesan",
    title: "UTR CESAN — ES",
    cliente: "CESAN — Companhia Espírito-santense de Saneamento",
    localidade: "Mais de 150 estações de monitoramento no Estado do Espírito Santo",
    solucao: "Implementação de painéis de telemetria (UTR) em mais de 150 estações distribuídas pelo Espírito Santo, permitindo a coleta, transmissão e o controle remoto de dados operacionais em tempo real. As unidades de campo foram integradas ao Centro de Controle Operacional (CCO) com redundância de comunicação, assegurando supervisão contínua, resposta rápida a ocorrências e máxima confiabilidade na operação do sistema de saneamento.",
    img: caseUtr,
  },
  {
    id: "inhumas",
    title: "EEAB Inhumas 1 e 2 — PE",
    cliente: "COMPESA — Companhia Pernambucana de Saneamento",
    localidade: "Estações Elevatórias de Água Bruta (EEAB 1 e 2) — Inhumas/PE",
    solucao: "Conjunto de painéis de Partida de Motor (MCM) com 4 inversores de 400CV e 2 módulos reserva de 400CV, somados a 2 Quadros de Distribuição (MDG) de 1.600A para as Estações Elevatórias de Água Bruta 1 e 2. O projeto priorizou a alta disponibilidade operacional, com redundância de acionamentos para garantir o bombeamento ininterrupto e o pleno atendimento às normas técnicas da COMPESA.",
    img: caseInhumas,
  },
  {
    id: "cajueiro",
    title: "EEAB 01 Cajueiro + ETA Petrolina — PE",
    cliente: "COMPESA — Companhia Pernambucana de Saneamento",
    localidade: "EEAB e ETA — Garanhuns e Petrolina/PE",
    solucao: "Fornecimento de 06 painéis modulares (APM) de Partida de Motor de 500CV — cada um com 03 módulos de potência — e painéis de distribuição (MDG) de 900CV para a Estação Elevatória de Água Bruta e a Estação de Tratamento de Água. A arquitetura modular do APM permite montagem otimizada com componentes independentes e de fácil substituição, facilitando a manutenção, ampliando a escalabilidade e reduzindo o tempo de parada operacional.",
    img: caseCajueiro,
  },
  {
    id: "sabesp",
    title: "SAA's e SES's — SP",
    cliente: "SABESP — Companhia de Saneamento Básico do Estado de São Paulo",
    localidade: "Sistemas de Abastecimento de Água e Esgotamento Sanitário no Estado de São Paulo",
    solucao: "Fornecimento de 31 painéis de comando de motor (PCM) com faixa de potência de 5 a 300CV, destinados à operação e manutenção dos Sistemas de Abastecimento de Água (SAA) e de Esgotamento Sanitário (SES) da SABESP. Cada painel foi customizado conforme o padrão técnico da concessionária, assegurando uniformidade, confiabilidade e facilidade de manutenção em larga escala.",
    img: caseSabesp,
  },
  {
    id: "embasa",
    title: "EEAB's I, II, III e IV — BA",
    cliente: "EMBASA — Empresa Baiana de Águas e Saneamento",
    localidade: "Estações Elevatórias de Água Bruta (EEAB I a IV) — Bahia",
    solucao: "Fornecimento de 08 Soft-Starters de Média Tensão com corrente de 100A em 4,16 kV, destinados ao acionamento dos conjuntos motobomba de 600CV das Estações Elevatórias de Água Bruta. A solução em média tensão proporcionou partida controlada, redução de esforços mecânicos e elétricos nos motores e maior vida útil dos equipamentos, atendendo aos rigorosos padrões técnicos da EMBASA.",
    img: caseEmbasa,
  },
  {
    id: "deso",
    title: "EE0A e EE1A do Semiárido — SE",
    cliente: "DESO — Companhia de Saneamento de Sergipe",
    localidade: "Estações Elevatórias de Água (EE0A / EE1A) — Adutora do Semiárido/SE",
    solucao: "Fornecimento de 02 Soft-Starters de Média Tensão (4,16 kV) para o acionamento de 02 motobombas de 1.500CV, viabilizando a implantação da 2ª etapa do sistema de recalque da Adutora do Semiárido. A solução assegurou partida suave em alta potência, confiabilidade operacional e proteção dos conjuntos motobomba em uma das mais estratégicas obras de abastecimento de Sergipe.",
    img: caseDeso,
  },
];

export const Route = createFileRoute("/cases")({
  component: CasesPage,
});

function CasesPage() {
  return (
    <div className="min-h-screen bg-section-light text-section-ink font-['Montserrat',_sans-serif] antialiased">
      {/* Navigation is now global in __root.tsx */}

      <section className="pt-32 md:pt-40 pb-12 md:pb-20 bg-section-gray border-b border-section-border relative overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <Link to="/" className="flex items-center gap-2 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6 hover:translate-x-[-4px] transition-transform">
              <ArrowLeft className="h-3 w-3" /> Voltar
            </Link>
            <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-4 block">Portfólio de Projetos</span>
            <h1 className="text-4xl sm:text-6xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink leading-tight">
              Nossos <span className="text-primary">Cases</span>
            </h1>
          </div>
        </div>
      </section>

      <main className="py-16 md:py-24 flex justify-center">
        <div className="w-full max-w-7xl px-6">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl sm:text-3xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink">
              Todos os Álbuns
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {cases.map((c) => (
              <CaseCover key={c.id} c={c} />
            ))}
          </div>
        </div>
      </main>

      {/* Footer is now global in __root.tsx */}
    </div>
  );
}

function CaseCover({ c }: { c: (typeof cases)[number] }) {
  return (
    <Link
      to="/cases/$caseId"
      params={{ caseId: c.id }}
      className="group flex flex-col h-full bg-section-card overflow-hidden rounded-2xl border border-section-border shadow-[0_4px_20px_-16px_rgba(28,111,146,0.25)] hover:shadow-[0_16px_36px_-20px_rgba(28,111,146,0.35)] hover:border-primary/30 transition-all duration-500"
    >
      <div className="relative w-full aspect-square overflow-hidden">
        <img
          src={c.img}
          alt={c.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="px-5 py-4 flex items-center justify-between gap-3 border-t border-section-border">
        <h3 className="text-sm sm:text-base font-['Orbitron',_sans-serif] font-black uppercase text-section-ink leading-tight group-hover:text-primary transition-colors">
          {c.title}
        </h3>
        <ArrowRight className="h-4 w-4 text-primary shrink-0 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
