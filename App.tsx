
import React, { useState, useEffect } from 'react';
import { ArrowRight, ShieldCheck, Star, Users, MessageCircle, Menu, X, ChevronDown } from 'lucide-react';
import Logo from './components/Logo.tsx';
import Assistant from './components/Assistant.tsx';
import { 
  SERVICES, 
  STATS,
  FAQS,
  CONTACT_PHONE_1, 
  CONTACT_PHONE_DISPLAY_1, 
  CONTACT_PHONE_2, 
  CONTACT_PHONE_DISPLAY_2, 
  BROKER_NAME,
  PROFILE_IMAGE_URL,
  PARTNERS_BANNER_URL
} from './constants.tsx';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openWhatsapp = (phone: string) => {
    window.open(`https://wa.me/${phone}?text=Olá, gostaria de uma cotação de seguro.`, '_blank');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-[#D4AF37] selection:text-black overflow-x-hidden">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-[100] transition-all duration-500 bg-black border-b border-[#D4AF37]/20 shadow-2xl ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Logo className={scrolled ? "h-10 md:h-12" : "h-12 md:h-16"} />
          
          <div className="hidden lg:flex items-center gap-10 text-[11px] font-bold text-zinc-400 uppercase tracking-[0.25em]">
            <a href="#servicos" className="hover:text-[#D4AF37] transition-colors">Serviços</a>
            <a href="#sobre" className="hover:text-[#D4AF37] transition-colors">O Corretor</a>
            <a href="#faq" className="hover:text-[#D4AF37] transition-colors">Dúvidas</a>
            <a href="#contato" className="hover:text-[#D4AF37] transition-colors">Contato</a>
          </div>

          <div className="flex items-center gap-4">
            {/* Botão 1 - Daniel (Texto Preto no Verde) */}
            <div className="hidden sm:flex flex-col items-center">
              <button 
                onClick={() => openWhatsapp(CONTACT_PHONE_1)}
                className="flex items-center gap-2 bg-[#25D366] text-black px-6 py-2.5 rounded-full text-[11px] font-black uppercase hover:bg-[#128C7E] transition-all shadow-[0_10px_30px_rgba(37,211,102,0.2)] active:scale-95"
              >
                <MessageCircle className="w-4 h-4 text-black" />
                <span>DANIEL</span>
              </button>
            </div>

            {/* Botão 2 - Valéria (Texto Preto no Verde) */}
            <div className="hidden sm:flex flex-col items-center">
              <button 
                onClick={() => openWhatsapp(CONTACT_PHONE_2)}
                className="flex items-center gap-2 bg-[#25D366] text-black px-6 py-2.5 rounded-full text-[11px] font-black uppercase hover:bg-[#128C7E] transition-all shadow-[0_10px_30px_rgba(37,211,102,0.2)] active:scale-95"
              >
                <MessageCircle className="w-4 h-4 text-black" />
                <span>VALÉRIA</span>
              </button>
            </div>
            
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-zinc-100 p-2">
              {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-black z-[90] flex flex-col items-center justify-center gap-8 transition-all duration-500 lg:hidden ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="text-4xl font-serif">Serviços</a>
        <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="text-4xl font-serif">O Corretor</a>
        <a href="#faq" onClick={() => setIsMenuOpen(false)} className="text-4xl font-serif">Dúvidas</a>
        <div className="flex flex-col gap-4 mt-4 w-full px-10">
          <button onClick={() => openWhatsapp(CONTACT_PHONE_1)} className="bg-[#25D366] text-black py-4 rounded-full font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2">
            <MessageCircle className="w-5 h-5" />
            <span>DANIEL</span>
          </button>
          <button onClick={() => openWhatsapp(CONTACT_PHONE_2)} className="bg-[#25D366] text-black py-4 rounded-full font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2">
            <MessageCircle className="w-5 h-5" />
            <span>VALÉRIA</span>
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-60 pb-32 overflow-hidden min-h-screen flex items-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(184,134,11,0.12)_0%,transparent_70%)] -z-10" />
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-[#D4AF37] text-[10px] font-black mb-12 tracking-[0.3em] uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>Consultoria Especializada {BROKER_NAME}</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-serif mb-10 leading-[1.0] tracking-tighter">
            Seu patrimônio em <br />
            <span className="gold-gradient italic">boas mãos.</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-2xl max-w-3xl mx-auto mb-16 leading-relaxed font-light">
            Soluções completas em Seguros e Consórcios. Atendimento personalizado para quem busca segurança com quem entende do assunto.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button 
              onClick={() => openWhatsapp(CONTACT_PHONE_1)}
              className="px-12 py-6 bg-[#D4AF37] text-black rounded-2xl font-black text-xl hover:bg-[#B8860B] transition-all flex items-center justify-center gap-4 group"
            >
              Cotação com {BROKER_NAME}
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-32 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-6xl md:text-7xl font-serif mb-6">Nossos Serviços</h2>
            <div className="w-16 h-1 bg-[#D4AF37] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <div 
                key={s.id} 
                className="group p-10 rounded-[2.5rem] bg-zinc-900/40 border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-500 flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center text-[#D4AF37] mb-8 group-hover:bg-[#D4AF37] group-hover:text-black transition-all">
                  {s.icon}
                </div>
                <h3 className="text-3xl font-serif mb-6">{s.title}</h3>
                <p className="text-zinc-500 text-sm mb-8 leading-relaxed font-light flex-grow">
                  {s.description}
                </p>
                <ul className="space-y-3 mb-12">
                  {s.benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-zinc-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      {b}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => openWhatsapp(CONTACT_PHONE_1)}
                  className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-[#D4AF37] group-hover:text-black transition-all font-bold text-xs tracking-widest uppercase"
                >
                  SOLICITAR COTAÇÃO
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-24 border-y border-white/5 bg-black">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 mb-12 text-center">Principais Seguradoras Parceiras</p>
          <div className="relative group inline-block">
            <img 
              src={PARTNERS_BANNER_URL} 
              alt="Seguradoras Parceiras" 
              className="w-full max-w-5xl h-auto grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-700"
            />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="sobre" className="py-40 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-6xl md:text-8xl font-serif mb-4 leading-none">{BROKER_NAME}</h2>
            <p className="text-[#D4AF37] italic text-2xl mb-16 font-light">Especialista em Proteção Patrimonial</p>
            
            <div className="space-y-10">
              <div className="flex gap-8 group">
                <div className="flex-shrink-0 w-16 h-16 bg-zinc-900 border border-white/5 rounded-2xl flex items-center justify-center text-[#D4AF37]">
                  <Star className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold mb-3">Atendimento Direto</h4>
                  <p className="text-zinc-500 font-light leading-relaxed">Sem robôs. Eu acompanho sua apólice pessoalmente, garantindo o melhor suporte técnico.</p>
                </div>
              </div>

              <div className="flex gap-8 group">
                <div className="flex-shrink-0 w-16 h-16 bg-zinc-900 border border-white/5 rounded-2xl flex items-center justify-center text-[#D4AF37]">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold mb-3">Segurança Total</h4>
                  <p className="text-zinc-500 font-light leading-relaxed">Parceria com as maiores seguradoras do mundo para garantir sua tranquilidade.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <img 
              src={PROFILE_IMAGE_URL} 
              alt={BROKER_NAME} 
              className="rounded-[5rem] border border-white/10 shadow-2xl w-full max-w-md aspect-square object-cover"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-black pt-40 pb-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 mb-32 grid grid-cols-1 lg:grid-cols-4 gap-24">
          <div className="lg:col-span-2">
            <Logo className="h-16 mb-12" />
            <p className="text-zinc-600 max-w-sm leading-relaxed font-light text-lg">
              Consultoria estratégica focada em proteção patrimonial e familiar. Atendimento personalizado em todo o Brasil.
            </p>
          </div>
          <div>
            <h4 className="font-black text-[10px] uppercase tracking-[0.5em] text-[#D4AF37] mb-12">Atendimento</h4>
            <ul className="space-y-8">
              <li className="flex items-center gap-5 cursor-pointer" onClick={() => openWhatsapp(CONTACT_PHONE_1)}>
                <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center text-[#D4AF37]">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[8px] font-black uppercase tracking-widest mb-1 text-[#D4AF37]">Daniel</span>
                  <span className="text-lg font-bold text-zinc-300">{CONTACT_PHONE_DISPLAY_1}</span>
                </div>
              </li>
              <li className="flex items-center gap-5 cursor-pointer" onClick={() => openWhatsapp(CONTACT_PHONE_2)}>
                <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center text-[#D4AF37]">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[8px] font-black uppercase tracking-widest mb-1 text-zinc-500">Valéria</span>
                  <span className="text-lg font-bold text-zinc-300">{CONTACT_PHONE_DISPLAY_2}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10 text-zinc-700 text-[9px] font-black uppercase tracking-[0.5em]">
          <p>&copy; {new Date().getFullYear()} {BROKER_NAME.toUpperCase()} SEGUROS - REGISTRO SUSEP ATIVO</p>
          <div className="flex gap-12">
            <span>SÃO PAULO - BRASIL</span>
            <span className="text-[#D4AF37]">Premium Experience</span>
          </div>
        </div>
      </footer>

      <Assistant />
    </div>
  );
};

export default App;
