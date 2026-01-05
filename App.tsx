
import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  Star, 
  ChevronDown, 
  MapPin, 
  CheckCircle2, 
  Phone, 
  Search,
  Droplets,
  ArrowRight,
  ShieldCheck,
  Award,
  Zap,
  ChevronLeft,
  FileText,
  Scale,
  Lock,
  Eye,
  ShieldAlert,
  Database,
  Cookie
} from 'lucide-react';
import { SERVICES, TESTIMONIALS, FAQS, HOW_IT_WORKS, BAIRROS_JUNDIAI } from './constants';
import Mascot from './components/Mascot';
import WhatsAppButton from './components/WhatsAppButton';
import ServiceCard from './components/ServiceCard';

type Page = 'home' | 'terms' | 'privacy' | string;

const REGIONS = [
  { id: 'parque-residencial', name: 'Parque Residencial', subtitle: 'Jundiaí - Atendimento VIP' },
  { id: 'varzea-paulista', name: 'Várzea Paulista', subtitle: 'Região - Plantão 24h' },
  { id: 'campo-limpo-paulista', name: 'Campo Limpo Paulista', subtitle: 'Região - Atendimento Rápido' },
  { id: 'louveira', name: 'Louveira', subtitle: 'Região - Especialistas' },
  { id: 'itupeva', name: 'Itupeva', subtitle: 'Região - Tecnologia Geofone' },
  { id: 'cabreuva', name: 'Cabreúva', subtitle: 'Região - Plantão 24h' },
  { id: 'jarinu', name: 'Jarinu', subtitle: 'Região - Detecção Precisa' },
  { id: 'itatiba', name: 'Itatiba', subtitle: 'Região - Especialista' },
  { id: 'caieiras', name: 'Caieiras', subtitle: 'Região - Atendimento 24h' },
  { id: 'mairipora', name: 'Mairiporã', subtitle: 'Região - Solução Rápida' },
  { id: 'itu', name: 'Itu', subtitle: 'Região - Geofone Digital' },
  { id: 'salto', name: 'Salto', subtitle: 'Região - Laudo Técnico' },
  { id: 'indaiatuba', name: 'Indaiatuba', subtitle: 'Região - Atendimento VIP' },
  { id: 'campinas', name: 'Campinas', subtitle: 'Região - Unidade Avançada' },
  { id: 'vinhedo', name: 'Vinhedo', subtitle: 'Região - Especialistas' },
  { id: 'sao-roque', name: 'São Roque', subtitle: 'Região - Plantão 24h' },
  { id: 'boituva', name: 'Boituva', subtitle: 'Região - Detecção Rápida' },
  { id: 'atibaia', name: 'Atibaia', subtitle: 'Região - Especialistas' },
  { id: 'braganca-paulista', name: 'Bragança Paulista', subtitle: 'Região - Atendimento 24h' },
  { id: 'holambra', name: 'Holambra', subtitle: 'Região - Qualidade Garantida' },
];

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isRegionDropdownOpen, setIsRegionDropdownOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsRegionDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollTo = (id: string) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
    setIsRegionDropdownOpen(false);
  };

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    setIsRegionDropdownOpen(false);
  };

  const renderNav = () => (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="container mx-auto px-4 h-24 flex items-center justify-between">
        <button onClick={() => navigateTo('home')} className="flex items-center gap-3 group">
          <Mascot size="sm" className="scale-75 origin-left group-hover:scale-90 transition-transform" />
          <div className="flex flex-col text-left">
            <span className="font-black text-2xl leading-none text-blue-900 uppercase">Caça Vazamentos</span>
            <span className="font-bold text-sm tracking-[0.3em] text-blue-500 uppercase">Jundiaí Especialista</span>
          </div>
        </button>

        <div className="hidden lg:flex items-center gap-6">
          <button onClick={() => navigateTo('home')} className={`font-bold transition-colors ${currentPage === 'home' ? 'text-blue-600 underline decoration-4 underline-offset-8' : 'text-gray-600 hover:text-blue-600'}`}>Home</button>
          <button onClick={() => scrollTo('servicos')} className="font-bold text-gray-600 hover:text-blue-600 transition-colors">Serviços</button>
          <button onClick={() => scrollTo('depoimentos')} className="font-bold text-gray-600 hover:text-blue-600 transition-colors">Depoimentos</button>
          <button onClick={() => scrollTo('faq')} className="font-bold text-gray-600 hover:text-blue-600 transition-colors">Dúvidas</button>
          
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsRegionDropdownOpen(!isRegionDropdownOpen)}
              className={`flex items-center gap-2 font-black px-5 py-2.5 rounded-2xl transition-all ${(!['home', 'terms', 'privacy'].includes(currentPage)) ? 'bg-blue-600 text-white shadow-lg' : 'text-blue-600 bg-blue-50 hover:bg-blue-100'}`}
            >
              Regiões <ChevronDown size={18} className={`transition-transform ${isRegionDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isRegionDropdownOpen && (
              <div className="absolute top-full right-0 mt-3 w-[600px] bg-white border-2 border-blue-50 rounded-[32px] shadow-2xl p-4 animate-in fade-in slide-in-from-top-4 duration-300 overflow-hidden">
                <div className="p-4 border-b border-slate-50 mb-2">
                  <p className="text-[12px] font-black text-blue-400 uppercase tracking-[0.2em]">Cidades e Bairros Atendidos</p>
                </div>
                <div className="grid grid-cols-2 gap-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {REGIONS.map(region => (
                    <button 
                      key={region.id}
                      onClick={() => navigateTo(region.id)}
                      className={`w-full text-left p-4 rounded-2xl group transition-all duration-300 ${currentPage === region.id ? 'bg-blue-600' : 'hover:bg-blue-50'}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="overflow-hidden">
                          <p className={`font-black text-base truncate transition-colors ${currentPage === region.id ? 'text-white' : 'text-blue-900 group-hover:text-blue-600'}`}>{region.name}</p>
                          <p className={`text-[10px] font-bold truncate transition-colors ${currentPage === region.id ? 'text-blue-100' : 'text-blue-400'}`}>{region.subtitle}</p>
                        </div>
                        <ArrowRight size={16} className={`${currentPage === region.id ? 'text-white' : 'text-blue-600 opacity-0 group-hover:opacity-100'}`} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <WhatsAppButton label="Orçamento Grátis" className="!px-6 !py-3 !text-base rounded-2xl" />
        </div>

        <button className="lg:hidden text-blue-900 p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={36} /> : <Menu size={36} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b absolute top-24 left-0 w-full p-8 flex flex-col gap-6 shadow-2xl animate-in slide-in-from-top duration-300 max-h-[85vh] overflow-y-auto">
          <button onClick={() => navigateTo('home')} className="text-xl font-black text-blue-900 text-left">Início</button>
          <button onClick={() => scrollTo('servicos')} className="text-xl font-black text-blue-900 text-left">Serviços</button>
          <button onClick={() => scrollTo('depoimentos')} className="text-xl font-black text-blue-900 text-left">Depoimentos</button>
          <button onClick={() => scrollTo('faq')} className="text-xl font-black text-blue-900 text-left">Dúvidas Frequentes</button>
          
          <div className="flex flex-col gap-3 p-6 bg-blue-50 rounded-[32px] border-2 border-blue-100">
            <p className="text-xs font-black text-blue-400 uppercase tracking-widest mb-2">Nossas Regiões</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {REGIONS.map(region => (
                <button 
                  key={region.id}
                  onClick={() => navigateTo(region.id)} 
                  className={`flex items-center justify-between p-4 rounded-2xl font-black text-sm transition-all ${currentPage === region.id ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-blue-900 shadow-sm'}`}
                >
                  {region.name}
                  <ArrowRight size={16} />
                </button>
              ))}
            </div>
          </div>

          <WhatsAppButton className="w-full text-xl py-6" />
        </div>
      )}
    </nav>
  );

  const renderFooter = () => (
    <footer className="bg-slate-900 text-white pt-32 pb-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-20 mb-20 border-b border-slate-800 pb-20">
          <div className="col-span-1 lg:col-span-2 space-y-10">
            <div className="flex items-center gap-4">
              <Mascot size="sm" className="bg-white rounded-3xl p-2 scale-90" />
              <span className="text-3xl font-black tracking-tight text-white uppercase">Caça Vazamentos Jundiaí</span>
            </div>
            <p className="text-slate-400 max-w-lg text-xl leading-relaxed">
              Referência regional em detecção eletrônica. Localizamos vazamentos invisíveis com precisão absoluta, laudo oficial para concessionárias e garantia total.
            </p>
          </div>

          <div className="space-y-10">
            <h4 className="text-2xl font-black text-white">Navegação</h4>
            <ul className="space-y-4">
              <li><button onClick={() => navigateTo('home')} className="text-slate-400 hover:text-white transition-colors text-lg font-bold">Início</button></li>
              <li><button onClick={() => scrollTo('servicos')} className="text-slate-400 hover:text-white transition-colors text-lg font-bold">Nossos Serviços</button></li>
              <li><button onClick={() => scrollTo('depoimentos')} className="text-slate-400 hover:text-white transition-colors text-lg font-bold">Depoimentos</button></li>
              <li><button onClick={() => scrollTo('faq')} className="text-slate-400 hover:text-white transition-colors text-lg font-bold text-left">Dúvidas Frequentes</button></li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="text-2xl font-black text-white">Atendimento 24h</h4>
            <ul className="space-y-8">
              <li className="flex items-start gap-4 text-white">
                <div className="p-3 bg-slate-800 rounded-xl text-blue-500"><MapPin size={24} /></div>
                <span className="text-slate-300 text-lg leading-tight font-medium">Jundiaí, Várzea, Itupeva, Louveira, Itatiba e mais 20 cidades da região. Atendimento ágil e garantido.</span>
              </li>
              <li className="flex items-center gap-4 text-white">
                <div className="p-3 bg-slate-800 rounded-xl text-green-500"><Zap size={24} /></div>
                <span className="text-slate-300 text-lg font-black uppercase">Solicite pelo WhatsApp</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500 text-sm font-bold">
          <p>&copy; {new Date().getFullYear()} Caça Vazamentos Jundiaí & Região - Detecção Eletrônica Não Destrutiva.</p>
          <div className="flex gap-10">
             <button onClick={() => navigateTo('terms')} className="hover:text-white transition-colors">Termos de Uso</button>
             <button onClick={() => navigateTo('privacy')} className="hover:text-white transition-colors">Privacidade</button>
          </div>
        </div>
      </div>
    </footer>
  );

  const renderHome = () => (
    <>
      <section className="relative pt-16 pb-32 md:py-40 overflow-hidden bg-gradient-to-b from-blue-50/50 to-white">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 items-center gap-16 relative z-10">
          <div className="space-y-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-2xl border-2 border-blue-100 shadow-xl animate-bounce">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="font-black text-blue-900 uppercase tracking-tighter">Plantão 24h em Jundiaí</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-blue-950 leading-[1] tracking-tight">
              Ache o Vazamento. <br />
              <span className="text-blue-600">Localização Exata</span> <br />
              <span className="bg-yellow-400 px-4 rounded-xl shadow-lg shadow-yellow-200">Sem Quebrar!</span>
            </h1>
            <p className="text-2xl text-gray-600 max-w-xl leading-relaxed font-medium">
              Especialistas em Jundiaí com Geofone Digital. Localizamos vazamentos em canos de água, esgoto e piscinas com precisão.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
              <WhatsAppButton label="Solicitar Técnico Agora" className="w-full sm:w-auto text-xl py-6 px-12 rounded-3xl" />
              <div className="flex flex-col items-center lg:items-start gap-1">
                <div className="flex text-yellow-400">
                  <Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" />
                </div>
                <span className="font-bold text-blue-900">Empresa Nº 1 da Região</span>
              </div>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute -inset-20 bg-blue-400/10 rounded-full blur-[100px] animate-pulse"></div>
            <Mascot size="lg" className="hover:scale-105 transition-transform duration-500 cursor-pointer" />
            <div className="absolute -top-10 -right-4 md:right-0 bg-white p-6 rounded-3xl shadow-2xl border-2 border-blue-50 flex items-center gap-4 animate-float">
               <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600"><ShieldCheck size={28} /></div>
               <div className="text-left"><p className="font-black text-blue-950">Garantia</p><p className="text-sm font-bold text-gray-500">Serviço Certificado</p></div>
            </div>
            <div className="absolute -bottom-10 -left-4 md:left-0 bg-white p-6 rounded-3xl shadow-2xl border-2 border-yellow-50 flex items-center gap-4 animate-float delay-700">
               <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center text-yellow-600"><Award size={28} /></div>
               <div className="text-left"><p className="font-black text-blue-950">Laudo Técnico</p><p className="text-sm font-bold text-gray-500">Aceito pela DAE</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-blue-900 text-white skew-y-1">
        <div className="-skew-y-1 container mx-auto px-4">
          <div className="text-center mb-20"><h2 className="text-yellow-400 font-black uppercase tracking-widest mb-4">Eficiência Máxima</h2><h3 className="text-4xl md:text-6xl font-black">Localizamos sem quebrar nada</h3></div>
          <div className="grid md:grid-cols-3 gap-12 text-white">
            {HOW_IT_WORKS.map((item, idx) => (
              <div key={idx} className="relative group p-10 bg-white/5 rounded-[40px] border border-white/10 hover:bg-white/10 transition-all">
                <div className="absolute -top-6 -left-6 w-16 h-16 bg-yellow-400 rounded-2xl text-blue-900 flex items-center justify-center font-black text-2xl shadow-xl">{item.step}</div>
                <div className="w-32 h-32 mx-auto mb-8 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h4 className="text-2xl font-black mb-4 text-center">{item.title}</h4>
                <p className="text-blue-100 text-center text-lg leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="servicos" className="py-32 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-blue-600 font-black uppercase tracking-widest mb-4 text-xl">Nossas Especialidades</h2>
              <h3 className="text-4xl md:text-6xl font-black text-blue-950 leading-tight">Soluções Hidráulicas Inteligentes</h3>
            </div>
            <WhatsAppButton label="Todos os Serviços" className="!bg-blue-100 !text-blue-900 border-2 border-blue-200 shadow-none" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {SERVICES.map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
        </div>
      </section>

      <section id="depoimentos" className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 space-y-6">
            <h2 className="text-blue-600 font-black uppercase tracking-widest">Feedback Regional</h2>
            <h3 className="text-4xl md:text-6xl font-black text-blue-950">Milhares de Clientes Satisfeitos</h3>
            <p className="text-xl text-gray-500 font-medium max-w-2xl mx-auto">Confira depoimentos reais de quem resolveu problemas de vazamento com nossa equipe.</p>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
             {TESTIMONIALS.map((t) => (
               <div key={t.id} className="break-inside-avoid bg-white p-10 rounded-[40px] shadow-xl border border-blue-50 flex flex-col hover:-translate-y-2 transition-transform duration-300">
                  <div className="flex gap-1 mb-6">{[...Array(t.rating)].map((_, i) => <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />)}</div>
                  <p className="text-gray-700 mb-8 text-xl font-medium italic">"{t.content}"</p>
                  <div className="flex items-center gap-5 mt-auto pt-8 border-t border-slate-50">
                    <img src={`https://i.pravatar.cc/150?u=${t.id}`} className="w-16 h-16 rounded-2xl border-2 border-blue-100" alt={t.name} />
                    <div><h4 className="font-black text-blue-950 text-lg">{t.name}</h4><p className="text-sm text-blue-500 font-black uppercase tracking-widest">{t.role}</p></div>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-32 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/3 space-y-8">
              <h3 className="text-4xl md:text-5xl font-black text-blue-950 leading-tight text-center lg:text-left">Dúvidas Frequentes</h3>
              <p className="text-xl text-gray-500 font-medium leading-relaxed text-center lg:text-left">Tem alguma pergunta? Nossa central de atendimento funciona 24h para te ajudar.</p>
              <WhatsAppButton label="Chamar no Suporte" className="w-full !py-6 rounded-[32px]" />
            </div>
            <div className="lg:w-2/3 space-y-6">
              {FAQS.map((faq, index) => (
                <div key={index} className="group bg-white border-2 border-transparent hover:border-blue-100 p-6 rounded-[32px] transition-all shadow-sm hover:shadow-xl">
                  <button className="w-full text-left flex items-center justify-between py-2" onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                    <span className="text-2xl font-black text-blue-950 group-hover:text-blue-600 transition-colors pr-6">{faq.question}</span>
                    <div className={`w-12 h-12 flex-shrink-0 rounded-full bg-blue-50 flex items-center justify-center transition-transform ${openFaq === index ? 'rotate-180 bg-blue-600 text-white' : 'text-blue-600'}`}><ChevronDown size={28} /></div>
                  </button>
                  {openFaq === index && <div className="pt-6 animate-in slide-in-from-top-4 duration-500 border-t border-slate-50 mt-4"><p className="text-gray-600 text-xl leading-relaxed font-medium">{faq.answer}</p></div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );

  const renderRegionalPage = (region: { id: string, name: string, subtitle: string }) => {
    const isVarsea = region.id === 'varzea-paulista';
    const heroGradient = isVarsea ? 'from-blue-950 to-slate-900' : 'from-blue-900 via-blue-950 to-slate-950';

    return (
      <div className="animate-in fade-in duration-700">
        <section className={`relative pt-16 pb-32 md:py-40 overflow-hidden bg-gradient-to-br ${heroGradient} text-white`}>
          <div className="absolute top-0 right-0 p-20 opacity-10 pointer-events-none"><Mascot size="lg" className="grayscale brightness-200 scale-150 rotate-12" /></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl space-y-10">
              <div className="inline-flex items-center gap-3 bg-blue-600/30 backdrop-blur-md px-6 py-3 rounded-2xl border border-blue-500/50 shadow-2xl">
                <MapPin className="text-yellow-400" />
                <span className="font-black text-white uppercase tracking-tighter">Unidade {region.name} - 24h</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-black leading-[1] tracking-tight text-white">
                Caça Vazamentos em <br />
                <span className="text-yellow-400">{region.name}</span>
              </h1>
              <p className="text-2xl text-blue-100 max-w-2xl leading-relaxed font-medium">
                Detecção eletrônica precisa em {region.name}. Atendimento imediato para residências, indústrias e condomínios com geofone digital.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <WhatsAppButton label={`Técnico em ${region.name} Agora`} className="w-full sm:w-auto text-xl py-6 px-12 rounded-[32px] !bg-green-500 shadow-2xl shadow-green-500/30" />
                <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm p-5 rounded-3xl border border-white/10">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-yellow-400"><Zap size={24} /></div>
                  <div>
                    <p className="text-xs font-black text-blue-300 uppercase tracking-widest">Plantão Regional</p>
                    <p className="font-black text-white text-xl">Peça pelo WhatsApp</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
              <div className="relative group">
                <div className="absolute -inset-10 bg-yellow-400/20 rounded-[80px] blur-3xl group-hover:bg-yellow-400/30 transition-all"></div>
                <Mascot size="lg" className="relative z-10" />
                <div className="absolute top-10 left-0 bg-white p-10 rounded-[48px] shadow-2xl border-2 border-blue-50 -rotate-12 z-20 animate-float">
                  <p className="text-blue-900 font-black text-3xl leading-none mb-2">CHEGADA</p>
                  <p className="text-sm font-black text-blue-400 uppercase tracking-widest">Rápida em {region.name}</p>
                </div>
              </div>
              <div className="space-y-10">
                <h3 className="text-4xl md:text-5xl font-black text-blue-950 leading-tight">Soluções Inteligentes para {region.name}</h3>
                <p className="text-xl text-gray-600 leading-relaxed font-medium">Nossa equipe regional utiliza Geofone Digital de alta sensibilidade para localizar vazamentos sem quebrar nada em sua propriedade em {region.name}.</p>
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    "Localização Exata de Furos",
                    "Vídeo Inspeção de Tubos",
                    "Termografia Digital de Parede",
                    "Laudo para Concessionárias",
                    "Detecção em Áreas de Incêndio",
                    "Garantia de Localização"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors">
                      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white flex-shrink-0"><CheckCircle2 size={18} /></div>
                      <span className="font-bold text-blue-950">{item}</span>
                    </div>
                  ))}
                </div>
                <WhatsAppButton label="Solicitar Orçamento Gratuito" className="w-full !py-8 rounded-[40px] text-xl" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 bg-blue-50/50">
          <div className="container mx-auto px-4 text-center mb-20 space-y-4">
            <h3 className="text-4xl md:text-6xl font-black text-blue-950">Tecnologia em {region.name}</h3>
            <p className="text-xl text-gray-600 font-medium max-w-2xl mx-auto">Equipamentos alemães para garantir que seu piso continue intacto.</p>
          </div>
          <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12">
            {SERVICES.slice(0, 3).map(service => (
              <div key={service.id} className="bg-white p-12 rounded-[56px] shadow-2xl shadow-blue-900/5 border-b-[16px] border-slate-100 hover:border-blue-600 transition-all hover:-translate-y-4 flex flex-col items-center text-center">
                 <div className="w-40 h-40 mb-10">{service.icon}</div>
                 <h4 className="text-3xl font-black text-blue-950 mb-6">{service.title}</h4>
                 <p className="text-gray-500 text-lg font-bold leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-24 relative overflow-hidden bg-yellow-400">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-white/20 rounded-full blur-[100px]"></div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="max-w-4xl mx-auto space-y-10">
              <h3 className="text-4xl md:text-7xl font-black text-blue-950 leading-[0.9]">Vazamento ou conta alta em {region.name}?</h3>
              <p className="text-2xl text-blue-900 font-black">Nossa equipe regional está pronta para te atender agora.</p>
              <div className="flex flex-col md:flex-row gap-6 justify-center pt-8">
                <WhatsAppButton label={`Solicitar Técnico em ${region.name}`} className="!bg-blue-900 !text-white !py-8 !px-16 rounded-[40px] text-2xl shadow-2xl hover:!bg-blue-950" />
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };

  const renderTerms = () => (
    <div className="animate-in fade-in duration-700 bg-white">
      <section className="py-24 bg-gradient-to-br from-blue-900 to-blue-950 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <button 
            onClick={() => navigateTo('home')}
            className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition-colors mb-8 font-bold"
          >
            <ChevronLeft size={20} /> Voltar para o Início
          </button>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 uppercase">Termos de Uso</h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto font-medium">Leia atentamente as condições de utilização dos nossos serviços de detecção eletrônica.</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-slate-50 rounded-[40px] p-8 md:p-16 border-2 border-slate-100 shadow-sm space-y-12">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 flex-shrink-0 shadow-lg shadow-blue-600/10">
                <FileText size={32} />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-black text-blue-950 uppercase tracking-tight">1. Aceitação dos Termos</h2>
                <p className="text-lg text-gray-600 leading-relaxed font-medium">Ao acessar e utilizar os serviços da <strong>Caça Vazamentos Jundiaí</strong>, você concorda em cumprir estes termos.</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 flex-shrink-0 shadow-lg shadow-blue-600/10">
                <Search size={32} />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-black text-blue-950 uppercase tracking-tight">2. Descrição do Serviço</h2>
                <p className="text-lg text-gray-600 leading-relaxed font-medium">Nossos serviços consistem na detecção eletrônica de vazamentos utilizando geofone digital, termografia e vídeo inspeção.</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 flex-shrink-0 shadow-lg shadow-blue-600/10">
                <ShieldCheck size={32} />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-black text-blue-950 uppercase tracking-tight">3. Responsabilidades e Garantia</h2>
                <p className="text-lg text-gray-600 leading-relaxed font-medium">Garantizamos a localização técnica do ponto de vazamento detectado no momento da visita.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const renderPrivacy = () => (
    <div className="animate-in fade-in duration-700 bg-white">
      <section className="py-24 bg-gradient-to-br from-blue-900 to-blue-950 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <button 
            onClick={() => navigateTo('home')}
            className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition-colors mb-8 font-bold"
          >
            <ChevronLeft size={20} /> Voltar para o Início
          </button>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 uppercase">Privacidade</h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto font-medium">Saiba como protegemos seus dados e garantimos sua segurança digital.</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-slate-50 rounded-[40px] p-8 md:p-16 border-2 border-slate-100 shadow-sm space-y-12">
            
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 flex-shrink-0 shadow-lg shadow-blue-600/10">
                <Database size={32} />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-black text-blue-950 uppercase tracking-tight">Coleta de Informações</h2>
                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                  Coletamos apenas as informações essenciais para o seu atendimento, como nome, endereço e telefone de contato, fornecidos voluntariamente por você através de nossos canais de WhatsApp e formulários.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 flex-shrink-0 shadow-lg shadow-blue-600/10">
                <Eye size={32} />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-black text-blue-950 uppercase tracking-tight">Uso dos Dados</h2>
                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                  Seus dados são utilizados exclusivamente para:
                </p>
                <ul className="space-y-2 text-lg text-gray-600 font-medium list-disc pl-5">
                  <li>Agendamento de visitas técnicas;</li>
                  <li>Envio de orçamentos e laudos;</li>
                  <li>Comunicação direta sobre o serviço solicitado;</li>
                  <li>Melhoria da nossa experiência de atendimento.</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 flex-shrink-0 shadow-lg shadow-blue-600/10">
                <ShieldAlert size={32} />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-black text-blue-950 uppercase tracking-tight">Segurança</h2>
                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                  Implementamos medidas técnicas de segurança para proteger seus dados contra acessos não autorizados. Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins de marketing.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 flex-shrink-0 shadow-lg shadow-blue-600/10">
                <Cookie size={32} />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-black text-blue-950 uppercase tracking-tight">Cookies e Navegação</h2>
                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                  Nosso site utiliza cookies básicos apenas para entender como os visitantes chegam até nós (via Google, redes sociais, etc.) e melhorar a navegação. Você pode desativar os cookies nas configurações do seu navegador.
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-200">
               <p className="text-sm font-black text-gray-400 uppercase tracking-widest text-center">Última atualização: Junho de 2024 | Conforme a LGPD.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4 text-center space-y-8">
           <h3 className="text-3xl font-black text-blue-900 uppercase">Respeitamos sua privacidade</h3>
           <WhatsAppButton label="Dúvidas sobre seus dados?" className="!bg-blue-900 !text-white rounded-3xl" />
        </div>
      </section>
    </div>
  );

  const activeRegion = REGIONS.find(r => r.id === currentPage);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden selection:bg-yellow-200">
      {renderNav()}
      
      {currentPage === 'home' && renderHome()}
      {currentPage === 'terms' && renderTerms()}
      {currentPage === 'privacy' && renderPrivacy()}
      {(!['home', 'terms', 'privacy'].includes(currentPage)) && (activeRegion ? renderRegionalPage(activeRegion) : renderHome())}

      <section className="py-32 bg-blue-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-5xl mx-auto bg-white p-12 md:p-32 rounded-[80px] shadow-2xl border-[16px] border-blue-900/20 space-y-12">
            <div className="w-36 h-36 bg-yellow-400 rounded-full mx-auto flex items-center justify-center animate-bounce shadow-2xl shadow-yellow-400/50">
               <ShieldCheck size={70} className="text-blue-950" />
            </div>
            <h3 className="text-4xl md:text-8xl font-black text-blue-950 leading-none tracking-tighter">Não deixe seu dinheiro escorrer pelo ralo!</h3>
            <p className="text-2xl text-blue-900 font-black opacity-80">Localizamos o vazamento hoje ou você não paga pela detecção.</p>
            <div className="flex flex-col md:flex-row gap-6 justify-center pt-10">
              <WhatsAppButton label="Falar com Especialista Agora" className="!bg-green-500 hover:!bg-green-600 text-3xl py-10 px-20 rounded-[40px] shadow-2xl shadow-green-500/40" />
            </div>
            <p className="text-gray-400 font-black uppercase tracking-[0.3em] text-[10px] pt-10 px-4">
              Jundiaí • Várzea Paulista • Campo Limpo • Louveira • Itupeva • Cabreúva • Jarinu • Itatiba • Caieiras • Mairiporã • Itu • Salto • Indaiatuba • Campinas • Vinhedo • São Roque • Boituva • Atibaia • Bragança • Holambra
            </p>
          </div>
        </div>
      </section>

      {renderFooter()}

      <WhatsAppButton variant="fixed" label="Emergência 24h" className="!rounded-3xl !py-5 !px-8 border-4 border-white shadow-2xl" />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }
        .animate-float { animation: float 5s ease-in-out infinite; }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #3b82f6;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default App;
