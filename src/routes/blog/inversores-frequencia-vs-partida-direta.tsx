import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Calendar, User, Clock, Share2, Facebook, Twitter, Linkedin as LinkedinIcon, Mail } from "lucide-react";
import logoE4 from "@/assets/logo-e4.png";

const postData = {
  title: "Inversores de Frequência vs Partida Direta: O Guia Definitivo para sua Indústria",
  date: "10 de Abril de 2026",
  author: "Eng. André Santos",
  readTime: "12 min de leitura",
  category: "Tecnologia & Eficiência",
  image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200",
  content: [
    {
      type: "paragraph",
      text: "A escolha do método de partida para motores elétricos de indução é uma decisão crítica na engenharia industrial. Essa escolha impacta não apenas a longevidade dos ativos, mas também a eficiência energética e o custo operacional (OPEX) de toda a planta industrial."
    },
    {
      type: "heading",
      text: "O que é a Partida Direta (DOL)?"
    },
    {
      type: "paragraph",
      text: "A partida direta é o método mais simples, onde o motor é conectado diretamente à rede elétrica. Embora seja de baixo custo inicial (CAPEX), ela provoca um pico de corrente que pode chegar a 7 ou 8 vezes a corrente nominal, gerando estresse mecânico severo e quedas de tensão na rede."
    },
    {
      type: "heading",
      text: "A Revolução dos Inversores de Frequência (VFD)"
    },
    {
      type: "paragraph",
      text: "Diferente da partida direta, os Inversores de Frequência permitem um controle total sobre a rampa de aceleração e desaceleração do motor. Eles ajustam a frequência e a tensão fornecidas, permitindo que o motor opere em velocidades variáveis conforme a demanda do processo."
    },
    {
      type: "paragraph",
      text: "Na E4 Automação, integramos inversores de alta potência (como os de 400CV utilizados nos cases COMPESA e COPASA) para garantir partidas suaves e precisas. As principais vantagens incluem:"
    },
    {
      type: "list",
      items: [
        "Economia de energia elétrica superior a 30% em processos com carga variável.",
        "Eliminação de picos de corrente na partida (Soft-start real).",
        "Redução drástica do desgaste mecânico em rolamentos e acoplamentos.",
        "Controle preciso de vazão ou pressão sem a necessidade de válvulas mecânicas.",
        "Proteção avançada integrada contra sobrecarga, falta de fase e curto-circuito."
      ]
    },
    {
      type: "heading",
      text: "Comparativo Técnico: Quando usar cada um?"
    },
    {
      type: "paragraph",
      text: "A partida direta ainda tem seu espaço em motores de baixa potência (até 5-7.5 CV) onde o processo não exige controle de velocidade e o impacto na rede é desprezível. No entanto, para qualquer aplicação acima dessa faixa, especialmente em bombas e ventiladores, o Inversor de Frequência se paga rapidamente através da economia na conta de luz e redução de manutenção."
    },
    {
      type: "paragraph",
      text: "Nossos painéis certificados IEC 61439 são projetados para acomodar esses dispositivos com a ventilação e proteção contra harmônicas necessárias, garantindo que o inversor opere em sua temperatura ideal por muitos anos."
    }
  ]
};

export const Route = createFileRoute("/blog/inversores-frequencia-vs-partida-direta")({
  component: PostDetail,
  head: () => ({
    meta: [
      { title: `${postData.title} | E4 Automação` },
      { name: "description", content: "Compare as vantagens técnicas e econômicas entre inversores de frequência e partida direta para motores industriais de alta potência." },
      { name: "keywords", content: "inversores de frequência, partida direta motores, economia de energia industrial, VFD vs DOL, automação de motores elétricos" },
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
              <h3 className="text-xl font-['Orbitron',_sans-serif] font-black uppercase text-section-ink mb-4">Eficiência energética em sua planta</h3>
              <p className="text-sm text-section-muted uppercase tracking-widest leading-relaxed">Modernize seus sistemas de partida com a E4 Automação.</p>
            </div>
            <a href="/#contato" className="bg-primary text-white px-10 py-4 text-[10px] font-black uppercase tracking-widest hover:bg-primary-deep transition-all rounded-xl shadow-xl shadow-primary/20 whitespace-nowrap">
              Falar com Engenharia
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
