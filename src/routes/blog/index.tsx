import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, Share2, Bookmark, ArrowRight, Search, Calendar, User, Linkedin } from "lucide-react";
import logoE4 from "@/assets/logo-e4.png";

const blogPosts = [
  {
    id: 1,
    title: "A Importância da Norma IEC 61439 nos Painéis Elétricos Modernos",
    excerpt: "Entenda como a conformidade com normas globais garante a segurança e longevidade da sua infraestrutura elétrica industrial.",
    category: "Engenharia",
    author: "Eng. André Santos",
    date: "25 Abr 2026",
    views: "1.2k",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
    slug: "importancia-norma-iec-61439"
  },
  {
    id: 2,
    title: "Telemetria no Saneamento: Monitoramento em Tempo Real para Eficiência Hídrica",
    excerpt: "Como as grandes companhias de saneamento estão utilizando a telemetria para reduzir perdas e otimizar a distribuição de água.",
    category: "Saneamento",
    author: "Equipe Técnica E4",
    date: "18 Abr 2026",
    views: "850",
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800",
    slug: "telemetria-saneamento-monitoramento-tempo-real"
  },
  {
    id: 3,
    title: "Inversores de Frequência vs Partida Direta: O Guia Definitivo para sua Indústria",
    excerpt: "Um guia técnico sobre as vantagens econômicas e operacionais de cada método de partida para motores de alta potência.",
    category: "Tecnologia",
    author: "Eng. André Santos",
    date: "10 Abr 2026",
    views: "2.4k",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    slug: "inversores-frequencia-vs-partida-direta"
  }
];

export const Route = createFileRoute("/blog/")({
  component: BlogPage,
});

function BlogPage() {
  return (
    <div className="min-h-screen bg-section-light text-section-ink font-['Montserrat',_sans-serif] antialiased">
      {/* Navigation is now global in __root.tsx */}

      {/* Hero Section */}
      <section className="pt-32 md:pt-40 pb-12 md:pb-20 bg-section-gray border-b border-section-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-20" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="max-w-3xl">
            <span className="text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Knowledge Center</span>
            <h1 className="text-4xl sm:text-6xl font-['Orbitron',_sans-serif] font-black uppercase text-section-ink tracking-[0.05em] mb-8 leading-tight">
              Insights de <span className="text-primary">Engenharia</span> & Tecnologia
            </h1>
            <div className="relative max-w-xl">
              <input type="text" placeholder="BUSCAR ARTIGOS TÉCNICOS..." className="w-full bg-section-card border border-section-border p-5 rounded-lg text-[10px] md:text-xs font-bold text-section-ink placeholder:text-section-muted uppercase tracking-widest focus:border-primary outline-none transition-all pr-14" />
              <Search className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-12 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogPosts.map((post: any) => (
              <article key={post.id} className="group flex flex-col bg-section-card border border-section-border rounded-2xl overflow-hidden hover:border-primary/40 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(28,111,146,0.2)] relative">
                <Link 
                  to={post.slug ? `/blog/${post.slug}` as any : "/blog"} 
                  className="absolute inset-0 z-[5]"
                  aria-label={`Ler artigo: ${post.title}`}
                />
                <div className="relative h-64 overflow-hidden block">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-6 left-6 z-10">
                    <span className="bg-primary text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col relative">
                  <div className="flex items-center gap-4 text-[10px] font-bold text-section-muted uppercase tracking-widest mb-4">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3 w-3 text-primary" />
                      {post.date}
                    </div>
                  </div>
                  <h3 className="text-lg font-['Orbitron',_sans-serif] font-bold uppercase text-section-ink tracking-wider mb-4 group-hover:text-primary transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-section-muted leading-relaxed font-medium uppercase tracking-wider mb-8 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto pt-6 border-t border-section-border flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-1.5 text-[10px] font-black text-section-muted uppercase tracking-widest">
                        <Eye className="h-4 w-4 text-primary" />
                        {post.views}
                      </div>
                      <button className="text-section-muted hover:text-primary transition-colors relative pointer-events-auto">
                        <Bookmark className="h-4 w-4" />
                      </button>
                      <button className="text-section-muted hover:text-primary transition-colors relative pointer-events-auto">
                        <Linkedin className="h-4 w-4" />
                      </button>
                      <button className="text-section-muted hover:text-primary transition-colors relative pointer-events-auto">
                        <Share2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="text-primary flex items-center gap-2 text-[10px] font-black uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                      Ler Mais <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer is now global in __root.tsx */}
    </div>
  );
}