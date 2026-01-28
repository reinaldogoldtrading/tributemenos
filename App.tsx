
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  TrendingDown, 
  ChevronRight, 
  ArrowRight,
  Lock,
  Building2,
  Users2,
  X,
  MessageCircle,
  History,
  BarChart3,
  Cpu,
  Menu,
  CheckCircle2,
  FileText,
  Scale,
  Zap,
  Gavel
} from 'lucide-react';

// --- Configuração de Contato ---
const WHATSAPP_NUMBER = "5511992595812"; 

const getWhatsAppLink = (product: string) => {
  const message = `Olá! Analisei os detalhes técnicos de ${product} no site da Tribute Menos e gostaria de um diagnóstico para minha empresa.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

// --- Estrutura de Conteúdo Técnico ---
const PRODUCTS = {
  FEDERAL: {
    id: 'federal',
    title: "Créditos Federais",
    subtitle: "PIS, COFINS, IRPJ e CSLL",
    highlight: "50% de Redução",
    heroCall: "Redução do Custo Tributário Federal em até 50% com total segurança jurídica e fiscal.",
    origin: "Ação Ordinária nº 0306XXX-XX.XXXX.X.XX.XXXX (C********* I********* B********* S/A) contra a União Federal. Trânsito em julgado definitivo em 08/04/1996 e último movimento em 22/01/2019, com valor reconhecido formalmente pela UNIÃO FEDERAL. Laudo pericial, fls 3156/3177.",
    law: "Fundamentação: Art. 170 da Lei nº 5.172-CTN | LEI FEDERAL Nº 14.873/2024 | MEDIDA PROVISÓRIA Nº 1.227/2024 | IN RFB 1717/2017 e 2055/2021",
    icon: <Building2 className="w-8 h-8" />,
    colorTheme: {
      primary: "emerald",
      bg: "bg-emerald-500",
      text: "text-emerald-500",
      border: "border-emerald-500/20",
      lightBg: "bg-emerald-500/10",
    },
    procedures: [
      "3.1.-Cessão do Crédito por Instrumento Público (Art. 286 Lei 10406/2002).",
      "3.2.-Inclusão da Cessionária no Polo Ativo da Ação.",
      "3.3.-Habilitação no CNPJ na RFB (Receita Federal do Brasil).",
      "3.4.-PERD/COMP indicando os débitos a serem compensados.",
      "3.5.-Lançamentos contábeis e Obrigações Acessórias (DCTF/Web, EFD....)"
    ],
    technicalSpecs: [
      { label: "Economia Real", value: "Até 50%" },
      { label: "Volume Mínimo", value: "R$ 100k / mês" },
      { label: "Rito", value: "Administrativo" }
    ]
  },
  INSS: {
    id: 'inss',
    title: "INSS Patronal",
    subtitle: "Patronal, Retido e Outras Entidades",
    highlight: "20% de Ganho Real",
    heroCall: "Extinção de Contribuições Previdenciárias vincendas incidentes sobre a folha de pagamento.",
    origin: "Retenção do INSS (11% sobre a NF de Serviços, acima do valor compensado). Art. 31 da Lei nº 8.212 /1991 e Lei 9.711/1998. Ativo Financeiro para pagamento de INSS Patronal, Retido e Outras Entidades.",
    law: "Art. 31 Lei 8.212/91 | Lei 9.711/98 | Portarias CODAC / e-CAC",
    icon: <Users2 className="w-8 h-8" />,
    colorTheme: {
      primary: "blue",
      bg: "bg-blue-500",
      text: "text-blue-500",
      border: "border-blue-500/20",
      lightBg: "bg-blue-500/10",
    },
    procedures: [
      "1- Contrato Particular de Cessão de Ativo Financeiro entre Cedente, Intermediadora e Cessionária.",
      "2- Valor mínimo R$ 50.000,00/mês. Liberação para três meses, renovando-se trimestralmente.",
      "3- Transferência sistêmica para o CNPJ da Cessionária via Declaração de Ressarcimento na CODAC.",
      "4- Necessária procuração eletrônica ao cedente via portal e-CAC (prazo mín. 15 dias).",
      "5- Custo de 80% do valor, exigível somente após a extinção das obrigações na RFB."
    ],
    technicalSpecs: [
      { label: "Custo Operação", value: "80% do Ativo" },
      { label: "Mínimo Mensal", value: "R$ 50.000,00" },
      { label: "Liberação", value: "Trimestral" }
    ]
  }
};

const DetailModal: React.FC<{ product: any; onClose: () => void }> = ({ product, onClose }) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
    <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-2xl" onClick={onClose}></div>
    <div className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto glass border border-white/10 rounded-[2.5rem] shadow-2xl animate-in fade-in zoom-in duration-300">
      <button onClick={onClose} className="absolute top-8 right-8 p-3 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition-all z-10">
        <X size={28} />
      </button>

      <div className="p-6 md:p-12 lg:p-16">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-black uppercase tracking-widest mb-8">
              Documentação Técnica e Fundamentação
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">{product.title}</h2>
            <p className="text-lg text-slate-400 mb-8 font-medium italic">{product.subtitle}</p>

            <div className="space-y-8">
              <div className="p-5 bg-slate-900/80 rounded-2xl border border-white/5 font-mono">
                <p className="text-[10px] text-slate-500 uppercase font-black mb-2 tracking-widest">FUNDAMENTAÇÃO JURÍDICA E FISCAL</p>
                <p className={`${product.colorTheme.text} text-xs font-bold leading-relaxed tracking-tight`}>{product.law}</p>
              </div>

              <div>
                <h4 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                  <Gavel className="text-slate-500" size={20} /> Origem do Ativo Financeiro
                </h4>
                <div className="text-slate-300 leading-relaxed font-medium bg-white/[0.02] p-6 rounded-2xl border border-white/5 border-l-4 border-l-emerald-500/50">
                  {product.origin}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {product.technicalSpecs.map((spec: any, i: number) => (
                  <div key={i} className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
                    <p className="text-[9px] uppercase font-black text-slate-500 mb-1">{spec.label}</p>
                    <p className="text-xs font-black text-white">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className={`p-8 rounded-[2.5rem] border ${product.colorTheme.border} bg-gradient-to-b from-white/[0.03] to-transparent h-full flex flex-col shadow-xl`}>
              <h4 className="text-white font-black text-xl mb-8 flex items-center gap-3">
                <Zap className={product.colorTheme.text} size={24} /> Procedimentos
              </h4>
              <div className="space-y-6 flex-grow">
                {product.procedures.map((step: string, i: number) => (
                  <div key={i} className="flex gap-4 items-start relative">
                    <div className={`min-w-[28px] h-[28px] rounded-full border ${product.colorTheme.border} flex items-center justify-center text-[10px] font-black ${product.colorTheme.text} bg-slate-950 shadow-md`}>
                      {i + 1}
                    </div>
                    <p className="text-xs text-slate-400 font-bold leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 space-y-4">
                <a href={getWhatsAppLink(product.title)} target="_blank" rel="noopener noreferrer"
                  className={`w-full py-5 rounded-2xl font-black text-lg ${product.colorTheme.bg} text-slate-950 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 shadow-xl`}
                >
                  Consultar Viabilidade <ArrowRight size={22} />
                </a>
                <div className="flex items-center justify-center gap-2 text-[9px] text-slate-500 font-black uppercase tracking-widest text-center">
                  <Lock size={12} /> Custo condicionado à extinção tributária na RFB
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [activeProduct, setActiveProduct] = useState<any>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500/30 antialiased">
      
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-4 glass border-b border-white/5' : 'py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
            <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:rotate-6 transition-all">
              <TrendingDown className="text-slate-950" size={24} />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase">TRIBUTE<span className="text-emerald-500">MENOS</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {['Soluções', 'Segurança', 'Diagnóstico'].map((item) => (
              <a key={item} href="#solucoes" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-colors">{item}</a>
            ))}
            <a href={getWhatsAppLink("Geral")} target="_blank" className="px-6 py-3 bg-emerald-500 text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg">
              Falar com Especialista
            </a>
          </div>
          
          <button className="md:hidden text-slate-300" onClick={() => setActiveProduct(null)}><Menu size={24} /></button>
        </div>
      </nav>

      {/* Floating Action Button */}
      <a href={getWhatsAppLink("Emergencial")} target="_blank" className="fixed bottom-8 right-8 z-[60] bg-emerald-500 text-slate-950 p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group animate-float">
        <MessageCircle size={32} strokeWidth={2.5} />
      </a>

      {activeProduct && <DetailModal product={activeProduct} onClose={() => setActiveProduct(null)} />}

      <main>
        {/* Hero Section */}
        <section className="relative pt-48 pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-emerald-500/10 blur-[120px] rounded-full opacity-30 pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-10">
              <Scale size={14} className="text-emerald-500" /> Inteligência para Lucro Real e Presumido
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black text-white leading-tight mb-10 tracking-tighter max-w-5xl mx-auto">
              Engenharia Fiscal: <span className="text-emerald-500 italic">Tribute Menos</span>
            </h1>
            
            <p className="text-lg md:text-2xl text-slate-500 mb-24 max-w-4xl mx-auto font-medium leading-relaxed italic">
              "Reduzimos o custo tributário da sua empresa em até 50% com total segurança jurídica e conformidade digital via portal e-CAC."
            </p>

            <div id="solucoes" className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {Object.values(PRODUCTS).map((p) => (
                <button key={p.id} onClick={() => setActiveProduct(p)} className="group relative p-10 glass border border-white/10 rounded-[3rem] hover:border-emerald-500/40 transition-all text-left overflow-hidden shadow-2xl hover:-translate-y-2 duration-500">
                  <div className="flex items-center justify-between mb-8">
                    <div className={`p-4 ${p.colorTheme.lightBg} rounded-xl ${p.colorTheme.text} border ${p.colorTheme.border}`}>
                      {p.icon}
                    </div>
                    <div className={`px-4 py-1.5 rounded-full border ${p.colorTheme.border} ${p.colorTheme.text} text-[10px] font-black uppercase tracking-widest bg-slate-900 shadow-md`}>
                      {p.highlight}
                    </div>
                  </div>

                  <h3 className="text-3xl font-black text-white mb-4 tracking-tight">{p.title}</h3>
                  <p className="text-slate-500 text-base font-medium leading-relaxed mb-8">{p.heroCall}</p>
                  
                  <div className={`flex items-center gap-3 ${p.colorTheme.text} font-black uppercase text-[10px] tracking-[0.15em] group-hover:translate-x-2 transition-transform`}>
                    Dossiê Técnico <ChevronRight size={16} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Security Section */}
        <section className="py-32 bg-slate-900/30 border-y border-white/5 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 mb-10 border border-emerald-500/20 shadow-lg">
                  <ShieldCheck size={32} />
                </div>
                <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tighter">Compliance Digital e <span className="text-emerald-500">Transparência</span></h2>
                <p className="text-xl text-slate-500 font-medium leading-relaxed mb-12">
                  Operações realizadas sistemicamente nos canais oficiais da Receita Federal (e-CAC, CODAC, DCTFWEB). A quitação é verificada diretamente pelo contribuinte.
                </p>
                <div className="grid sm:grid-cols-2 gap-8">
                  {[
                    { icon: <History size={24}/>, title: "Trânsito em Julgado", desc: "Ativos imutáveis e auditados pelo Judiciário Federal." },
                    { icon: <Cpu size={24}/>, title: "Ressarcimento CODAC", desc: "Transferência sistêmica via declaração oficial." }
                  ].map((item, i) => (
                    <div key={i} className="space-y-4">
                      <div className="text-emerald-500">{item.icon}</div>
                      <h4 className="font-black text-sm uppercase tracking-widest text-white">{item.title}</h4>
                      <p className="text-xs text-slate-500 font-bold leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="glass border border-white/10 rounded-[3rem] p-10 shadow-2xl relative z-10">
                  <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-10 text-center">Protocolo de Implementação</h4>
                  <ul className="space-y-8">
                    {[
                      "Diagnóstico do passivo e cálculo de viabilidade",
                      "Escritura Pública de Cessão de Direitos",
                      "Habilitação e protocolização no e-CAC/CODAC",
                      "Emissão de relatório de quitação final pela RFB"
                    ].map((t, i) => (
                      <li key={i} className="flex items-center gap-6 group">
                        <div className="min-w-[40px] h-[40px] rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 font-black text-xs">
                          {i + 1}
                        </div>
                        <span className="text-slate-300 font-black text-base uppercase tracking-tight">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-emerald-500/5 blur-[80px] rounded-full"></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-24 border-t border-white/5 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex flex-col items-center mb-16">
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mb-6 shadow-xl">
              <TrendingDown size={28} className="text-slate-950" />
            </div>
            <span className="text-3xl font-black tracking-tighter uppercase mb-2">TRIBUTE MENOS</span>
            <p className="text-slate-600 font-black uppercase tracking-[0.3em] text-[9px]">Tax Intelligence & Compliance</p>
          </div>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-16">
            <a href={getWhatsAppLink("Contato Rodapé")} target="_blank" className="text-emerald-500 font-black text-2xl hover:scale-105 transition-all">
              +55 (11) 99259-5812
            </a>
            <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-slate-800"></span>
            <span className="text-slate-500 font-bold italic text-base">Consultoria Técnica e Jurídica Especializada</span>
          </div>

          <p className="text-[10px] text-slate-800 font-black uppercase tracking-[0.4em]">
            © 2024 TRIBUTE MENOS INTELLIGENCE • ALL RIGHTS RESERVED
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
