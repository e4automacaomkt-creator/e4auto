import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Calendar, User, Clock, Share2, Facebook, Twitter, Linkedin as LinkedinIcon, Mail } from "lucide-react";
import logoE4 from "@/assets/logo-e4.png";

const postData = {
  title: "Telemetria no Saneamento: Monitoramento em Tempo Real para Eficiência Hídrica no Brasil",
  date: "18 de Abril de 2026",
  author: "Equipe Técnica E4",
  readTime: "10 min de leitura",
  category: "Saneamento & Gestão",
  image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1200",
  content: [
    {
      type: "paragraph",
      text: "A gestão eficiente de recursos hídricos tornou-se um dos maiores desafios para as companhias de saneamento no Brasil. Com o aumento da demanda e a necessidade de redução de custos operacionais, a telemetria surge como a solução tecnológica definitiva para o monitoramento e controle de sistemas de água e esgoto em tempo real."
    },
    {
      type: "heading",
      text: "O Papel da Telemetria na Redução de Perdas"
    },
    {
      type: "paragraph",
      text: "Sistemas de telemetria permitem que as operadoras de saneamento recebam dados contínuos sobre pressão, vazão e níveis de reservatórios em pontos estratégicos da rede. Na E4 Automação, desenvolvemos painéis de telemetria que integram CLPs de alta performance com rádios ou modems GPRS, permitindo a identificação instantânea de vazamentos ou falhas em elevatórias."
    },
    {
      type: "paragraph",
      text: "Ao detectar uma queda brusca de pressão em um setor, o sistema central de controle (CCO) pode isolar a área remotamente, minimizando o desperdício de água tratada — um recurso valioso e caro para empresas como SABESP, COMPESA e SANEPAR."
    },
    {
      type: "heading",
      text: "Monitoramento Remoto e Automação de Estações"
    },
    {
      type: "paragraph",
      text: "A automação de elevatórias de água bruta (EEAB) e tratada (EEAT) através de telemetria elimina a necessidade de rondas manuais constantes em locais de difícil acesso. Nossas soluções permitem:"
    },
    {
      type: "list",
      items: [
        "Partida e parada de conjuntos motobombas via SCADA remoto.",
        "Monitoramento de grandezas elétricas para prevenção de queima de motores.",
        "Relatórios automáticos de consumo de energia e eficiência do sistema.",
        "Alarmes em tempo real via SMS ou e-mail para equipes de manutenção.",
        "Integração total com centros de comando existentes via protocolos Modbus, DNP3 ou MQTT."
      ]
    },
    {
      type: "heading",
      text: "Casos de Sucesso no Território Nacional"
    },
    {
      type: "paragraph",
      text: "Com mais de 150 estações de monitoramento implantadas no Estado do Espírito Santo para a CESAN, a E4 Automação consolidou sua expertise em grandes redes de telemetria. Nossos painéis são projetados para suportar as condições ambientais mais severas, garantindo que a comunicação nunca falhe, mesmo em tempestades ou áreas isoladas."
    },
    {
      type: "paragraph",
      text: "Investir em telemetria não é apenas uma atualização tecnológica, mas uma decisão estratégica para a sustentabilidade financeira e ambiental de qualquer sistema de saneamento moderno."
    }
  ]
};

export const Route = createFileRoute("/blog/telemetria-saneamento-monitoramento-tempo-real")({
  component: PostDetail,
  head: () => ({
    meta: [
      { title: `${postData.title} | E4 Automação` },
      { name: "description", content: "Entenda como a telemetria revoluciona a gestão do saneamento básico, reduzindo perdas e otimizando o controle de reservatórios e elevatórias." },
      { name: "keywords", content: "telemetria saneamento, monitoramento remoto água, controle de elevatórias, redução de perdas de água, automação saneamento Brasil" },
      { property: "og:title", content: postData.title },
      { property: "og:image", content: postData.image },
    ],
  }),
});

function PostDetail() {
  return (
    <div className="min-h-screen bg-section-light text-section-ink font-['Montserrat',_sans-serif] antialiased">
      {/* Navigation is now global in __root.tsx */}

      <main className="pt-32 pb-24">
        <article className="max-w-4xl mx-auto px-6">
          <a href="/blog" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary mb-12 hover:-translate-x-1 transition-transform">
            <ArrowLeft className="h-4 w-4" /> Voltar ao Knowledge Center
          </a>

          <header className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full border border-primary/20">
                {postData.category}
              </span>
              <div className="flex items-center gap-4 text-[10px] font-bold text-section-muted uppercase tracking-widest">
                <span className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {postData.date}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {postData.readTime}</span>
              </div>
            </div>
            <h1 className="text-2xl sm:text-5xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink leading-tight mb-8">
              {postData.title}
            </h1>
          </header>

          <div className="aspect-video w-full rounded-2xl overflow-hidden mb-16 shadow-xl shadow-primary/10 border border-section-border">
            <img src={postData.image} alt={postData.title} className="w-full h-full object-cover" />
          </div>

          <div className="prose max-w-none">
            {postData.content.map((block, i) => {
              if (block.type === "paragraph") {
                return <p key={i} className="text-section-muted text-base sm:text-lg leading-relaxed mb-8 tracking-wide font-medium">{block.text}</p>;
              }
              if (block.type === "heading") {
                return <h2 key={i} className="text-xl sm:text-2xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-section-ink mt-16 mb-8 border-l-4 border-primary pl-6">{block.text}</h2>;
              }
              if (block.type === "list" && block.items) {
                return (
                  <ul key={i} className="space-y-4 mb-12">
                    {block.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 text-section-muted text-base">
                        <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return null;
            })}
          </div>

          <div className="mt-20 p-8 sm:p-12 bg-section-card border border-section-border rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="max-w-md">
              <h3 className="text-xl font-['Orbitron',_sans-serif] font-black uppercase text-section-ink mb-4">Otimize seu sistema de saneamento</h3>
              <p className="text-sm text-section-muted uppercase tracking-widest leading-relaxed">Fale com nossos especialistas em telemetria industrial.</p>
            </div>
            <a href="/#contato" className="bg-primary text-white px-10 py-4 text-[10px] font-black uppercase tracking-widest hover:bg-primary-deep transition-all rounded-xl shadow-xl shadow-primary/20 whitespace-nowrap">
              Consultar Especialista
            </a>
          </div>

          <div className="mt-16 pt-12 border-t border-section-border flex items-center gap-6">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-section-muted">Compartilhar Artigo</span>
            <div className="flex gap-4">
              <button className="w-10 h-10 rounded-full bg-section-card border border-section-border flex items-center justify-center text-section-muted hover:bg-primary hover:text-white hover:border-primary transition-all"><LinkedinIcon className="h-4 w-4" /></button>
              <button className="w-10 h-10 rounded-full bg-section-card border border-section-border flex items-center justify-center text-section-muted hover:bg-primary hover:text-white hover:border-primary transition-all"><Facebook className="h-4 w-4" /></button>
              <button className="w-10 h-10 rounded-full bg-section-card border border-section-border flex items-center justify-center text-section-muted hover:bg-primary hover:text-white hover:border-primary transition-all"><Twitter className="h-4 w-4" /></button>
              <button className="w-10 h-10 rounded-full bg-section-card border border-section-border flex items-center justify-center text-section-muted hover:bg-primary hover:text-white hover:border-primary transition-all"><Mail className="h-4 w-4" /></button>
            </div>
          </div>
        </article>
      </main>

      {/* Footer is now global in __root.tsx */}
    </div>
  );
}
