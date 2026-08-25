import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, ShieldCheck, ArrowLeft, Award } from "lucide-react";
import certAlliance from "@/assets/cert-alliance-v2.png";
import certAltivar from "@/assets/cert-altivar-v2.png";
import certIec from "@/assets/cert-iec-v2.png";

export const Route = createFileRoute("/certificados")({
  component: Certificados,
  head: () => ({
    meta: [
      { title: "Certificações | E4 Automação — Schneider Electric e IEC 61439" },
      { name: "description", content: "Conheça as certificações da E4 Automação: parcerias oficiais Schneider Electric (Alliance Registered e Altivar Process Modular) e painéis certificados pela norma IEC 61439." },
      { property: "og:title", content: "Certificações E4 Automação" },
      { property: "og:description", content: "Parcerias oficiais Schneider Electric e painéis certificados conforme a norma internacional IEC 61439." },
    ],
  }),
});

const certificados = [
  {
    icon: BadgeCheck,
    selo: "Schneider Electric",
    title: "Alliance Registered",
    img: certAlliance,
    desc:
      "Reconhecimento oficial concedido pela Schneider Electric a parceiros que comprovam capacitação técnica e padrão de qualidade na integração de seus produtos. Essa parceria garante acesso a suporte especializado, treinamentos contínuos e às soluções mais atuais do fabricante, assegurando projetos alinhados às melhores práticas globais.",
  },
  {
    icon: Award,
    selo: "Schneider Electric",
    title: "Altivar Process Modular",
    img: certAltivar,
    desc:
      "Especialização da E4 Automação na linha Altivar Process Modular (APM), os inversores de frequência modulares da Schneider Electric voltados a aplicações de processo e saneamento. A certificação atesta domínio na montagem, parametrização e manutenção de sistemas de partida de alta potência com módulos independentes e de fácil substituição.",
  },
  {
    icon: ShieldCheck,
    selo: "Norma Internacional",
    title: "Painéis Certificados IEC 61439",
    img: certIec,
    desc:
      "Nossos conjuntos de manobra e comando de baixa tensão são projetados e ensaiados em conformidade com a norma IEC 61439, referência internacional para quadros elétricos. A certificação comprova a verificação de aquecimento, resistência a curto-circuito, isolamento e robustez mecânica — garantindo segurança operacional, confiabilidade e desempenho comprovado em campo.",
  },
];

function Certificados() {
  return (
    <div className="min-h-screen bg-section-light text-section-ink font-['Montserrat',_sans-serif] antialiased">
      <section className="pt-32 pb-12 md:pt-40 md:pb-20 bg-section-gray border-b border-section-border">
        <div className="w-full max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <Link to="/" hash="certificacoes" className="inline-flex items-center gap-2 text-primary text-[10px] font-black uppercase tracking-[0.3em] hover:-translate-x-1 transition-transform mb-6">
              <ArrowLeft className="h-3 w-3" /> Voltar
            </Link>
            <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-4 block">Conformidade Técnica</span>
            <h1 className="text-4xl sm:text-6xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink leading-tight mb-6">
              Certificações <span className="text-primary">E4</span>
            </h1>
            <p className="text-section-muted text-base md:text-lg font-medium leading-relaxed">
              Engenharia, precisão e solidez técnica comprovadas. Conheça as certificações e parcerias que asseguram a qualidade de cada projeto entregue pela E4 Automação.
            </p>
          </div>
        </div>
      </section>

      <main className="py-16 md:py-24 flex justify-center">
        <div className="w-full max-w-7xl px-6 space-y-8">
          {certificados.map((cert, i) => (
            <div
              key={i}
              className="group grid md:grid-cols-2 gap-0 overflow-hidden bg-section-card border border-section-border rounded-2xl shadow-[0_8px_30px_-18px_rgba(28,111,146,0.4)] hover:border-primary/30 hover:shadow-[0_18px_44px_-18px_rgba(28,111,146,0.5)] transition-all duration-500"
            >
              <div className={`relative h-64 md:h-auto overflow-hidden bg-white ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <img
                  src={cert.img}
                  alt={cert.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 pointer-events-none" />
              </div>
              <div className="relative flex flex-col justify-center p-8 md:p-12">
                <div className="h-14 w-14 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5">
                  <cert.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-2">{cert.selo}</div>
                <h2 className="text-lg md:text-2xl font-['Orbitron',_sans-serif] font-black uppercase tracking-widest text-section-ink leading-tight mb-4">{cert.title}</h2>
                <p className="text-sm md:text-base text-section-muted leading-relaxed">{cert.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}