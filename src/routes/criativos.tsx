import { createFileRoute } from "@tanstack/react-router";
import { Download, Users, Lightbulb, Star, Award, Loader2 } from "lucide-react";
import logoE4 from "@/assets/logo-e4.png";
import { toPng } from 'html-to-image';
import { useRef, useState } from "react";

export const Route = createFileRoute("/criativos")({
  component: Criativos,
  head: () => ({
    meta: [
      { title: "Criativos para Instagram | E4 Automação" },
      { name: "description", content: "Artes exclusivas para destaques do Instagram seguindo a identidade visual da E4 Automação." },
    ],
  }),
});

const criativosData = [
  { id: "quem-somos", title: "Quem Somos", icon: Users },
  { id: "solucoes", title: "Soluções", icon: Lightbulb },
  { id: "diferenciais", title: "Diferenciais", icon: Star },
  { id: "cases", title: "Cases", icon: Award },
];

function Criativos() {
  const [downloading, setDownloading] = useState<string | null>(null);
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const downloadCreative = async (id: string, title: string) => {
    const element = cardRefs.current[id];
    if (!element) return;

    try {
      setDownloading(id);
      
      // Pequeno delay para garantir que o DOM está estável
      await new Promise(resolve => setTimeout(resolve, 100));

      const dataUrl = await toPng(element, {
        quality: 1,
        pixelRatio: 3, // Alta resolução para Instagram
        backgroundColor: '#000000',
        style: {
          borderRadius: '0', // Remover bordas arredondadas no download para parecer preenchimento total
        }
      });

      const link = document.createElement('a');
      link.download = `E4-Criativo-${title.replace(/\s+/g, '-')}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Erro ao gerar imagem:', err);
      alert('Erro ao gerar o download. Tente novamente.');
    } finally {
      setDownloading(null);
    }
  };

  return (
    <div className="min-h-screen bg-black pt-12 pb-20 flex justify-center font-['Montserrat',_sans-serif]">
      <div className="w-full max-w-7xl px-6">
        <header className="mb-12 text-center">
          <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-4 block">Identidade Visual</span>
          <h1 className="text-2xl md:text-5xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-white mb-4">
            Destaques <span className="text-primary">Instagram</span>
          </h1>
          <p className="text-secondary text-sm md:text-base max-w-2xl mx-auto uppercase font-bold tracking-widest opacity-80">
            Artes verticais exclusivas para as redes sociais da E4 Automação.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {criativosData.map((item) => (
            <div key={item.id} className="flex flex-col items-center gap-6 group">
              {/* Preview do Criativo (9:16) */}
              <div 
                ref={(el) => { cardRefs.current[item.id] = el; }}
                className="relative w-full aspect-[9/16] bg-black border border-white/5 rounded-2xl overflow-hidden shadow-2xl flex flex-col items-center justify-center text-center">
                {/* Logo ampliada no topo */}
                <div className="absolute top-16 left-0 right-0 flex justify-center px-12">
                  <img src={logoE4} alt="E4 Automação" className="h-10 w-auto object-contain opacity-90" />
                </div>

                {/* Elementos Decorativos de Background (Grid sutil) */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" 
                  style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(28,111,146,0.3) 1px, transparent 0)', backgroundSize: '32px 32px' }} />

                {/* Ícone estilizado central — Design Refinado */}
                <div className="relative flex items-center justify-center mb-12">
                  {/* Camadas de brilho e círculos */}
                  <div className="absolute w-56 h-56 rounded-full bg-primary/5 blur-3xl" />
                  <div className="absolute w-48 h-48 rounded-full border border-primary/10" />
                  <div className="absolute w-40 h-40 rounded-full border-[0.5px] border-primary/30 rotate-45" />
                  
                  {/* Círculo principal com efeito de vidro */}
                  <div className="w-36 h-36 rounded-full bg-gradient-to-b from-primary/20 to-transparent border border-primary/40 flex items-center justify-center relative z-10 backdrop-blur-sm shadow-[inset_0_0_20px_rgba(28,111,146,0.2)]">
                    <item.icon className="w-16 h-16 text-primary drop-shadow-[0_0_8px_rgba(28,111,146,0.6)]" strokeWidth={1} />
                  </div>
                </div>

                {/* Palavra principal */}
                <div className="relative z-10">
                  <h2 className="text-base md:text-lg font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.3em] text-white">
                    {item.title}
                  </h2>
                  <div className="mt-4 h-[2px] w-16 bg-primary mx-auto" />
                </div>
                
                {/* Detalhe técnico sutil no rodapé */}
                <div className="absolute bottom-12 w-full flex flex-col items-center gap-3">
                  <div className="h-[1px] w-8 bg-primary/30" />
                  <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em]">E4 Automação</span>
                </div>
              </div>

              {/* Botão de Download */}
              <button
                onClick={() => downloadCreative(item.id, item.title)}
                disabled={downloading === item.id}
                className="w-full flex items-center justify-center gap-3 bg-white/5 hover:bg-primary text-white py-4 rounded-xl border border-white/10 hover:border-primary transition-all duration-300 font-black uppercase tracking-widest text-xs disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {downloading === item.id ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                {downloading === item.id ? 'Gerando...' : 'Baixar Criativo'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
