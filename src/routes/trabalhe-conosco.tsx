import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { 
  Briefcase, 
  Upload, 
  Send, 
  CheckCircle2, 
  Loader2, 
  ArrowLeft,
  Mail,
  Phone,
  User,
  Linkedin,
  FileText
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";

export const Route = createFileRoute("/trabalhe-conosco")({
  component: TrabalheConosco,
});

const careerSchema = z.object({
  nome: z.string().trim().min(3, "Informe seu nome completo"),
  email: z.string().trim().email("E-mail inválido"),
  telefone: z.string().trim().min(10, "Informe um telefone válido"),
  funcao: z.string().trim().min(2, "Informe a função pretendida"),
  linkedin: z.string().trim().url("Informe um link do LinkedIn válido").optional().or(z.literal("")),
});

function TrabalheConosco() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    funcao: "",
    linkedin: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = careerSchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    if (!file) {
      toast.error("Por favor, anexe seu currículo");
      return;
    }

    setLoading(true);
    try {
      let resumeUrl = null;
      
      // 1. Upload Resume
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}-${Date.now()}.${fileExt}`;
      const filePath = `resumes/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('resumes')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('resumes')
        .getPublicUrl(filePath);
      
      resumeUrl = publicUrl;

      // 2. Insert into DB
      const { error: dbError } = await supabase.from("careers_submissions").insert({
        nome: form.nome,
        email: form.email,
        telefone: form.telefone,
        funcao: form.funcao,
        linkedin: form.linkedin || null,
        resume_url: resumeUrl,
      });

      if (dbError) throw dbError;

      setSubmitted(true);
      toast.success("Candidatura enviada com sucesso!");
    } catch (error: any) {
      console.error("Error submitting career form:", error);
      toast.error("Erro ao enviar candidatura. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-section-light flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-section-card border border-section-border p-10 rounded-2xl text-center shadow-[0_8px_30px_-18px_rgba(28,111,146,0.45)]">
          <div className="w-20 h-20 bg-primary/10 border border-primary/25 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-2xl font-['Orbitron',_sans-serif] font-black uppercase text-section-ink mb-4">Recebemos seu Currículo!</h2>
          <p className="text-section-muted text-sm leading-relaxed mb-8">
            Obrigado pelo interesse em fazer parte da equipe E4 Automação. 
            Nossa equipe de RH analisará seu perfil e entrará em contato se houver uma oportunidade compatível.
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest hover:translate-x-1 transition-transform"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar para o Início
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-section-light text-section-ink font-['Montserrat',_sans-serif]">
      {/* Hero Section */}
      <div className="relative h-[38vh] md:h-[46vh] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=2000" 
          alt="E4 Automação Team"
          className="w-full h-full object-cover brightness-[0.35]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-section-light via-black/55 to-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <span className="text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-4 [text-shadow:0_2px_8px_rgba(0,0,0,0.8)]">Carreira na E4</span>
          <h1 className="text-3xl md:text-6xl font-['Orbitron',_sans-serif] font-black uppercase tracking-[0.05em] text-white [text-shadow:0_4px_20px_rgba(0,0,0,0.9)]">Trabalhe <span className="text-primary">Conosco</span></h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl font-['Orbitron',_sans-serif] font-black uppercase text-section-ink mb-6 leading-tight">
                Faça parte da <span className="text-primary">Evolução Industrial</span>
              </h2>
              <p className="text-section-muted text-sm md:text-base leading-relaxed mb-8">
                Na E4 Automação, acreditamos que grandes projetos são feitos por pessoas apaixonadas por tecnologia e inovação. 
                Estamos em constante crescimento e sempre em busca de talentos que queiram transformar o cenário da automação industrial e saneamento no Brasil.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 bg-section-card border border-section-border rounded-2xl hover:border-primary/40 shadow-[0_4px_24px_-18px_rgba(28,111,146,0.45)] transition-colors">
                  <div className="w-10 h-10 bg-primary/10 border border-primary/25 rounded-lg flex items-center justify-center mb-4">
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-sm font-black uppercase text-section-ink mb-2">Ambiente Inovador</h3>
                  <p className="text-xs text-section-muted leading-relaxed">Projetos desafiadores com as tecnologias mais modernas do mercado global.</p>
                </div>
                <div className="p-6 bg-section-card border border-section-border rounded-2xl hover:border-primary/40 shadow-[0_4px_24px_-18px_rgba(28,111,146,0.45)] transition-colors">
                  <div className="w-10 h-10 bg-primary/10 border border-primary/25 rounded-lg flex items-center justify-center mb-4">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-sm font-black uppercase text-section-ink mb-2">Crescimento</h3>
                  <p className="text-xs text-section-muted leading-relaxed">Oportunidades reais de desenvolvimento profissional e aprendizado contínuo.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="relative">
            <div className="relative bg-section-card border border-section-border p-8 md:p-10 rounded-2xl shadow-[0_12px_40px_-22px_rgba(28,111,146,0.5)]">
              <h3 className="text-xl font-['Orbitron',_sans-serif] font-black uppercase text-section-ink mb-8">Envie seu <span className="text-primary">Currículo</span></h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5 group/input">
                    <label className="text-[10px] font-black uppercase tracking-widest text-section-muted group-focus-within/input:text-primary transition-colors ml-1">Nome Completo</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-section-muted/60" />
                      <input 
                        required
                        type="text" 
                        value={form.nome}
                        onChange={(e) => setForm({ ...form, nome: e.target.value })}
                        className="w-full bg-section-light border border-section-border p-3.5 pl-12 text-xs font-bold text-section-ink uppercase tracking-widest focus:border-primary focus:bg-white outline-none transition-all rounded-lg"
                        placeholder="EX: SEU NOME"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5 group/input">
                    <label className="text-[10px] font-black uppercase tracking-widest text-section-muted group-focus-within/input:text-primary transition-colors ml-1">E-mail</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-section-muted/60" />
                      <input 
                        required
                        type="email" 
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-section-light border border-section-border p-3.5 pl-12 text-xs font-bold text-section-ink tracking-widest focus:border-primary focus:bg-white outline-none transition-all rounded-lg"
                        placeholder="contato@exemplo.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5 group/input">
                    <label className="text-[10px] font-black uppercase tracking-widest text-section-muted group-focus-within/input:text-primary transition-colors ml-1">Telefone / WhatsApp</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-section-muted/60" />
                      <input 
                        required
                        type="tel" 
                        value={form.telefone}
                        onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                        className="w-full bg-section-light border border-section-border p-3.5 pl-12 text-xs font-bold text-section-ink uppercase tracking-widest focus:border-primary focus:bg-white outline-none transition-all rounded-lg"
                        placeholder="(00) 00000-0000"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5 group/input">
                    <label className="text-[10px] font-black uppercase tracking-widest text-section-muted group-focus-within/input:text-primary transition-colors ml-1">Função Pretendida</label>
                    <div className="relative">
                      <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-section-muted/60" />
                      <input 
                        required
                        type="text" 
                        value={form.funcao}
                        onChange={(e) => setForm({ ...form, funcao: e.target.value })}
                        className="w-full bg-section-light border border-section-border p-3.5 pl-12 text-xs font-bold text-section-ink uppercase tracking-widest focus:border-primary focus:bg-white outline-none transition-all rounded-lg"
                        placeholder="EX: ENGENHEIRO"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 group/input">
                  <label className="text-[10px] font-black uppercase tracking-widest text-section-muted group-focus-within/input:text-primary transition-colors ml-1">Link do LinkedIn (Opcional)</label>
                  <div className="relative">
                    <Linkedin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-section-muted/60" />
                    <input 
                      type="url" 
                      value={form.linkedin}
                      onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                      className="w-full bg-section-light border border-section-border p-3.5 pl-12 text-xs font-bold text-section-ink tracking-widest focus:border-primary focus:bg-white outline-none transition-all rounded-lg"
                      placeholder="https://linkedin.com/in/seu-perfil"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-section-muted ml-1">Anexar Currículo (PDF)</label>
                  <div 
                    className={`relative border-2 border-dashed rounded-lg p-8 transition-all flex flex-col items-center justify-center gap-3 cursor-pointer ${
                      file ? "border-primary/60 bg-primary/5" : "border-section-border hover:border-primary/40 bg-section-light"
                    }`}
                    onClick={() => document.getElementById("resume-upload")?.click()}
                  >
                    <input 
                      id="resume-upload"
                      type="file" 
                      accept=".pdf,.doc,.docx"
                      className="hidden" 
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                    />
                    {file ? (
                      <>
                        <FileText className="w-8 h-8 text-primary" />
                        <span className="text-xs font-bold text-section-ink uppercase tracking-widest">{file.name}</span>
                        <button 
                          type="button" 
                          onClick={(e) => { e.stopPropagation(); setFile(null); }}
                          className="text-[10px] text-red-400 hover:text-red-300 underline uppercase font-black"
                        >
                          Remover
                        </button>
                      </>
                    ) : (
                      <>
                        <Upload className="w-8 h-8 text-section-muted/60" />
                        <span className="text-xs font-bold text-section-muted uppercase tracking-widest">Clique para selecionar seu currículo</span>
                        <span className="text-[9px] text-section-muted/70 uppercase tracking-[0.2em]">PDF, DOC ou DOCX até 5MB</span>
                      </>
                    )}
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary-deep text-white py-4 rounded-lg text-xs font-black uppercase tracking-[0.2em] shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Enviar Candidatura
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
