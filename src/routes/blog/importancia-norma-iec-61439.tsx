import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Calendar, User, Clock, Share2, Facebook, Twitter, Linkedin as LinkedinIcon, Mail } from "lucide-react";
import logoE4 from "@/assets/logo-e4.png";

// Conteúdo estático do post para exemplo/SEO
const postData = {
  title: "A Importância da Norma IEC 61439 nos Painéis Elétricos Modernos para a Indústria Brasileira",
  date: "25 de Abril de 2026",
  author: "Eng. André Santos",
  readTime: "8 min de leitura",
  category: "Engenharia & Normas",
  image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200",
  content: [
    {
      type: "paragraph",
      text: "No cenário industrial brasileiro, a segurança e a confiabilidade dos sistemas elétricos são pilares fundamentais para a continuidade operacional. Com o avanço das tecnologias de automação, a complexidade dos painéis elétricos aumentou significativamente, tornando indispensável a adoção de normas internacionais rigorosas, como a IEC 61439."
    },
    {
      type: "heading",
      text: "O que é a Norma IEC 61439?"
    },
    {
      type: "paragraph",
      text: "A IEC 61439 é a norma internacional que define os requisitos para conjuntos de manobra e comando de baixa tensão. Ela substituiu a antiga IEC 60439 e trouxe uma abordagem muito mais focada na verificação de projeto, garantindo que o painel elétrico não seja apenas um 'armário com componentes', mas um sistema integrado e testado."
    },
    {
      type: "paragraph",
      text: "Para empresas que atuam em setores críticos, como o saneamento básico (atendendo companhias como SABESP, COPASA ou EMBASA), a conformidade com esta norma é frequentemente um requisito obrigatório em editais. Isso ocorre porque a IEC 61439 garante que o painel suportará os esforços térmicos e eletrodinâmicos em caso de curto-circuito, protegendo tanto o patrimônio quanto os operadores."
    },
    {
      type: "heading",
      text: "Vantagens Competitivas e Segurança Operacional"
    },
    {
      type: "paragraph",
      text: "Ao optar por painéis certificados e montados seguindo os preceitos da E4 Automação, sua indústria ganha em diversos aspectos:"
    },
    {
      type: "list",
      items: [
        "Redução de paradas não programadas por falhas elétricas.",
        "Facilidade de manutenção devido à padronização e documentação técnica.",
        "Aumento da vida útil dos componentes eletrônicos (CLPs, Inversores, Soft-starters).",
        "Total conformidade com as normas brasileiras (NR-10 e NR-12).",
        "Valorização do ativo industrial perante seguradoras e auditorias."
      ]
    },
    {
      type: "paragraph",
      text: "Na E4 Automação, nossa engenharia é dedicada a transformar projetos complexos em soluções de alta performance. Utilizamos componentes de parceiros globais como Schneider Electric e WEG, garantindo que cada quadro de distribuição ou CCM (Centro de Comando de Motores) entregue atinja o ápice da eficiência energética."
    },
    {
      type: "heading",
      text: "O Futuro da Automação no Saneamento"
    },
    {
      type: "paragraph",
      text: "A integração de protocolos de comunicação modernos e sistemas de telemetria dentro de painéis certificados permite o monitoramento remoto em tempo real. Isso é vital para a gestão eficiente de recursos hídricos e tratamento de esgoto, áreas onde a E4 possui vasta experiência com mais de 150 estações de monitoramento implantadas."
    }
  ]
};

export const Route = createFileRoute("/blog/importancia-norma-iec-61439")({
  component: PostDetail,
  head: () => ({
    meta: [
      { title: `${postData.title} | Blog E4 Automação` },
      { name: "description", content: "Saiba por que a norma IEC 61439 é essencial para a segurança de painéis elétricos industriais e como a E4 Automação garante essa conformidade." },
      { name: "keywords", content: "IEC 61439, painéis elétricos industriais, automação industrial Brasil, CCM certificado, quadros elétricos saneamento" },
      { property: "og:title", content: postData.title },
      { property: "og:description", content: "Artigo técnico sobre normas de segurança em painéis elétricos." },
      { property: "og:image", content: postData.image },
    ],
  }),
});

function PostDetail() {
  return (
    <div className="min-h-screen bg-section-light text-section-ink font-['Montserrat',_sans-serif] antialiased">
      {/* Navigation is now global in __root.tsx */}

      {/* Main Content */}
      <main className="pt-32 pb-24">
        <article className="max-w-4xl mx-auto px-6">
          {/* Breadcrumb / Back */}
          <a href="/blog" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary mb-12 hover:-translate-x-1 transition-transform">
            <ArrowLeft className="h-4 w-4" /> Voltar ao Knowledge Center
          </a>

          {/* Post Header */}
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

          {/* Featured Image */}
          <div className="aspect-video w-full rounded-2xl overflow-hidden mb-16 shadow-xl shadow-primary/10 border border-section-border">
            <img src={postData.image} alt={postData.title} className="w-full h-full object-cover" />
          </div>

          {/* Article Body */}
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

          {/* CTA / Sidebar-like footer for the article */}
          <div className="mt-20 p-8 sm:p-12 bg-section-card border border-section-border rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="max-w-md">
              <h3 className="text-xl font-['Orbitron',_sans-serif] font-black uppercase text-section-ink mb-4">Precisa de painéis certificados?</h3>
              <p className="text-sm text-section-muted uppercase tracking-widest leading-relaxed">Nossa equipe de engenharia está pronta para garantir a conformidade técnica do seu projeto.</p>
            </div>
            <a href="/#contato" className="bg-primary text-white px-10 py-4 text-[10px] font-black uppercase tracking-widest hover:bg-primary-deep transition-all rounded-xl shadow-xl shadow-primary/20 whitespace-nowrap">
              Solicitar Orçamento Técnico
            </a>
          </div>

          {/* Social Share */}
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
