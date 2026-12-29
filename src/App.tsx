import { type FormEvent, useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bath,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Gem,
  Home,
  MapPin,
  Maximize2,
  Menu,
  MessageCircle,
  PanelTop,
  Phone,
  Ruler,
  Send,
  Sparkles,
  Store,
  UserRound,
  X,
} from 'lucide-react';
import logoSouza from './assets/logo-souza-vidros-clara.webp';
import portaPerfilPreto from './assets/servicos/porta-vidro-perfil-preto.webp';
import lojaEspelhos from './assets/servicos/loja-espelhos-iluminacao.webp';
import boxDourado from './assets/servicos/box-acabamento-dourado.webp';
import boxIluminado from './assets/servicos/box-detalhe-iluminado.webp';
import boxPerfilPreto from './assets/servicos/box-perfil-preto.webp';
import espelhoLedQuarto from './assets/servicos/espelho-led-quarto.webp';
import espelhoLedBanheiro from './assets/servicos/espelho-led-banheiro.webp';
import portaBranca from './assets/servicos/porta-vidro-branca.webp';

type Service = {
  category: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imagePosition: string;
  icon: typeof Bath;
};

type Project = {
  category: string;
  title: string;
  image: string;
};

type Faq = {
  question: string;
  answer: string;
};

type QuoteForm = {
  name: string;
  phone: string;
  location: string;
  service: string;
  place: string;
  description: string;
  deadline: string;
};

type QuoteErrors = Partial<Record<keyof QuoteForm, string>>;

const WHATSAPP_NUMBER = '5551989471962';
const instagramHref = 'https://www.instagram.com/souzaa_vidros/';

const initialQuoteForm: QuoteForm = {
  name: '',
  phone: '',
  location: '',
  service: '',
  place: '',
  description: '',
  deadline: '',
};

const createWhatsAppUrl = (message: string): string => {
  const encodedMessage = encodeURIComponent(message);
  return WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
    : `https://wa.me/?text=${encodedMessage}`;
};

const services: Service[] = [
  {
    category: 'Banheiros',
    eyebrow: '01 / Sob medida',
    title: 'Box para banheiro',
    description: 'Linhas limpas, ferragens bem escolhidas e um acabamento que valoriza o ambiente.',
    image: boxDourado,
    imagePosition: 'center 20%',
    icon: Bath,
  },
  {
    category: 'Decoração',
    eyebrow: '02 / Personalizado',
    title: 'Espelhos sob medida',
    description: 'Mais amplitude, luz e personalidade para espaços residenciais e comerciais.',
    image: espelhoLedQuarto,
    imagePosition: 'center 25%',
    icon: Sparkles,
  },
  {
    category: 'Interiores',
    eyebrow: '03 / Elegância',
    title: 'Portas e divisórias',
    description: 'Integração visual e privacidade na medida certa para cada projeto.',
    image: portaPerfilPreto,
    imagePosition: 'center 65%',
    icon: PanelTop,
  },
  {
    category: 'Comercial',
    eyebrow: '04 / Alto padrão',
    title: 'Soluções para lojas',
    description: 'Vidro e espelho aplicados para criar experiências marcantes no seu negócio.',
    image: lojaEspelhos,
    imagePosition: 'center 80%',
    icon: Store,
  },
];

const specialties = ['Espelhos LED', 'Espelhos padrão', 'Box padrão', 'Box até o teto', 'Janelas padrão', 'Vidros para janelas', 'Sacadas'];

const serviceGroups = [
  { label: 'Box', options: ['Box para banheiro', 'Box padrão', 'Box até o teto'] },
  { label: 'Espelhos', options: ['Espelhos sob medida', 'Espelhos LED', 'Espelhos padrão'] },
  { label: 'Janelas e sacadas', options: ['Janelas padrão', 'Vidros para janelas', 'Sacadas'] },
  { label: 'Portas e comércio', options: ['Portas e divisórias', 'Soluções para lojas'] },
  { label: 'Outros', options: ['Outro serviço'] },
];

const projects: Project[] = [
  { category: 'Banheiros', title: 'Box com detalhe iluminado', image: boxIluminado },
  { category: 'Portas', title: 'Porta de vidro com perfil branco', image: portaBranca },
  { category: 'Banheiros', title: 'Box com perfil preto', image: boxPerfilPreto },
];

const faqs: Faq[] = [
  {
    question: 'Como solicitar um orçamento?',
    answer: 'Preencha o formulário de orçamento com os detalhes do seu projeto. Ao enviar, o WhatsApp abrirá com uma mensagem organizada para você revisar e encaminhar à equipe.'
  },
  {
    question: 'A empresa trabalha com projetos sob medida?',
    answer: 'Sim. Cada projeto é analisado de acordo com o ambiente, as medidas e o resultado que você deseja alcançar.',
  },
  {
    question: 'Como funciona o atendimento?',
    answer: 'Você conversa com a equipe, apresenta sua necessidade e recebe orientações para definir a melhor solução em vidro para o seu espaço.',
  },
  {
    question: 'Quais serviços estão disponíveis?',
    answer: 'A Vidraçaria Souza trabalha com boxes, espelhos comuns e com LED, janelas, sacadas, portas, divisórias e soluções em vidro para ambientes residenciais e comerciais.',
  },
  {
    question: 'Como entrar em contato?',
    answer: 'O canal mais rápido é o WhatsApp. Também é possível acompanhar os projetos e novidades pelo Instagram da Vidraçaria Souza.',
  },
];

const reasons = [
  { icon: MessageCircle, title: 'Atendimento próximo', text: 'Você fala com quem entende do seu projeto e recebe atenção em cada detalhe.' },
  { icon: Ruler, title: 'Soluções sob medida', text: 'Cada ambiente pede uma escolha. O vidro certo transforma a experiência do espaço.' },
  { icon: Gem, title: 'Acabamento que valoriza', text: 'Materiais, encaixes e proporções pensados para um resultado elegante e duradouro.' },
];

function BrandMark() {
  return (
    <a className="brand-mark" href="#top" aria-label="Souza Vidros - início">
      <img src={logoSouza} alt="Souza Vidros, solução no seu projeto" width={720} height={269} />
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [quoteForm, setQuoteForm] = useState<QuoteForm>(initialQuoteForm);
  const [quoteErrors, setQuoteErrors] = useState<QuoteErrors>({});
  const [submitNotice, setSubmitNotice] = useState('');

  useEffect(() => {
    document.title = 'Vidraçaria Souza | Soluções em vidro sob medida';
    const revealElements = document.querySelectorAll<HTMLElement>('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const placeOptions = ['Residência', 'Apartamento', 'Comércio', 'Empresa', 'Outro'];
  const deadlineOptions = ['O quanto antes', 'Nos próximos 15 dias', 'Nos próximos 30 dias', 'Ainda estou pesquisando'];

  const openQuoteForm = (service?: string): void => {
    if (service) {
      setQuoteForm((current) => ({ ...current, service }));
      setQuoteErrors((current) => ({ ...current, service: undefined }));
    }
    document.getElementById('orcamento')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const updateQuoteField = (field: keyof QuoteForm, value: string): void => {
    setQuoteForm((current) => ({ ...current, [field]: value }));
    setQuoteErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitNotice('');
  };

  const handleQuoteSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const nextErrors: QuoteErrors = {};
    const name = quoteForm.name.trim();
    const phone = quoteForm.phone.trim();
    const location = quoteForm.location.trim();

    if (!name) nextErrors.name = 'Informe seu nome completo.';
    if (phone.replace(/\D/g, '').length < 8) nextErrors.phone = 'Informe um telefone válido.';
    if (!location) nextErrors.location = 'Informe cidade e bairro.';
    if (!quoteForm.service) nextErrors.service = 'Selecione um serviço.';

    setQuoteErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitNotice('Confira os campos destacados para continuar.');
      return;
    }

    const details = [
      quoteForm.place ? `Local: ${quoteForm.place}` : '',
      quoteForm.deadline ? `Prazo: ${quoteForm.deadline}` : '',
      quoteForm.description.trim() ? `Detalhes: ${quoteForm.description.trim()}` : '',
      `Telefone: ${phone}`,
    ].filter(Boolean);
    const message = `Olá! Sou ${name}, de ${location}. Gostaria de um orçamento de *${quoteForm.service}*.\n\n${details.join('\n')}`;

    setSubmitNotice('O WhatsApp será aberto com sua solicitação preenchida. Revise e toque em enviar por lá.');
    window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="top" className="site-shell">
      <header className={`site-header ${menuOpen ? 'menu-is-open' : ''}`}>
        <div className="container header-inner">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Navegação principal">
            <a href="#servicos">Serviços</a>
            <a href="#projetos">Projetos</a>
            <a href="#processo">Como funciona</a>
            <a href="#faq">Dúvidas</a>
          </nav>
          <a className="header-cta" href="#orcamento" onClick={() => openQuoteForm()}>
            <MessageCircle size={17} />
            <span>Pedir orçamento</span>
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen((isOpen) => !isOpen)}>
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        <div className="mobile-nav" aria-hidden={!menuOpen}>
          <a href="#servicos" onClick={closeMenu}>Serviços</a>
          <a href="#projetos" onClick={closeMenu}>Projetos</a>
          <a href="#processo" onClick={closeMenu}>Como funciona</a>
          <a href="#faq" onClick={closeMenu}>Dúvidas</a>
          <a className="mobile-nav-cta" href="#orcamento" onClick={() => openQuoteForm()}>Solicitar orçamento <ArrowRight size={16} /></a>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-backdrop" />
          <div className="container hero-grid">
            <div className="hero-content reveal">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Vidros que elevam espaços</div>
              <h1>Seu ambiente,<br /><em>em outra perspectiva.</em></h1>
              <p className="hero-description">Soluções em vidro sob medida para transformar sua casa, seu negócio e a forma como você vive cada espaço.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#orcamento" onClick={() => openQuoteForm()}>Solicitar orçamento <ArrowUpRightIcon /></a>
                <a className="button button-ghost" href="#projetos">Ver projetos <ArrowDownRight size={17} /></a>
              </div>
              <div className="hero-proof">
                <div className="proof-avatars"><span>V</span><span>S</span><span>+</span></div>
                <p>Projetos pensados para<br /><strong>fazer sentido para você.</strong></p>
              </div>
            </div>
            <div className="hero-visual reveal reveal-delay">
              <div className="hero-image-frame">
                <img src={espelhoLedBanheiro} alt="Espelho com iluminação LED instalado em banheiro com bancada de mármore" fetchPriority="high" decoding="async" />
                <div className="image-label"><span>Projeto Souza</span><strong>Detalhes que transformam.</strong></div>
              </div>
              <div className="hero-badge"><span>01</span><strong>Da ideia<br />à instalação</strong></div>
              <div className="hero-scroll"><span>Role para descobrir</span><span className="scroll-line" /></div>
            </div>
          </div>
          <div className="hero-bottom-line container"><span>Atendimento especializado</span><span className="dot" /><span>Soluções personalizadas</span><span className="dot" /><span>Acabamento de qualidade</span></div>
        </section>

        <section id="servicos" className="services-section section-pad">
          <div className="container">
            <div className="section-heading reveal"><div className="eyebrow"><span className="eyebrow-line" /> Nossas soluções</div><h2>O vidro certo muda<br /><em>toda a atmosfera.</em></h2><p>Descubra possibilidades para tornar seu ambiente mais leve, sofisticado e verdadeiramente seu.</p></div>
            <div className="services-grid">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <article className={`service-card reveal reveal-delay-${(index % 2) + 1}`} key={service.title}>
                    <div className="service-image"><img src={service.image} alt={service.title} style={{ objectPosition: service.imagePosition }} loading="lazy" decoding="async" /><span className="service-index">{service.eyebrow.split(' ')[0]}</span></div>
                    <div className="service-body"><div className="service-type"><Icon size={16} /> {service.category}</div><h3>{service.title}</h3><p>{service.description}</p><a className="button button-dark" href="#orcamento" onClick={() => openQuoteForm(service.title)}>Pedir orçamento <ArrowRight size={16} /></a></div>
                  </article>
                );
              })}
            </div>
            <div className="specialties reveal">
              <h3>Também fazemos</h3>
              <div className="specialties-list">
                {specialties.map((title) => (
                  <button type="button" key={title} onClick={() => openQuoteForm(title)} aria-label={`Solicitar orçamento de ${title}`}>{title} <ArrowRight size={15} /></button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="orcamento" className="quote-section section-pad">
          <div className="container quote-grid">
            <div className="quote-intro reveal">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Vamos começar pelo seu projeto</div>
              <h2>Solicite seu<br /><em>orçamento personalizado.</em></h2>
              <p>Conte um pouco sobre seu projeto. Nossa equipe receberá suas informações pelo WhatsApp para entender sua necessidade e dar continuidade ao atendimento.</p>
              <div className="quote-points"><span><ClipboardList size={17} /> Atendimento com contexto</span><span><Sparkles size={17} /> Solução pensada para você</span><span><MessageCircle size={17} /> Conversa pronta para continuar</span></div>
              <a className="quote-direct" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><MessageCircle size={24} /><span>Prefere falar direto?<strong>(51) 98947-1962</strong></span></a>
            </div>
            <div className="quote-card reveal reveal-delay-1">
              <form onSubmit={handleQuoteSubmit} noValidate>
                <div className="quote-form-heading"><span>Seu próximo passo</span><h3>Vamos entender o que você precisa.</h3></div>
                <div className="quote-fields quote-fields-two">
                  <div className={`quote-field ${quoteErrors.name ? 'has-error' : ''}`}>
                    <label htmlFor="quote-name"><UserRound size={16} /> Nome completo <span>*</span></label>
                    <input id="quote-name" type="text" value={quoteForm.name} onChange={(event) => updateQuoteField('name', event.target.value)} placeholder="Como podemos chamar você?" autoComplete="name" required aria-invalid={Boolean(quoteErrors.name)} />
                    {quoteErrors.name && <small className="field-error">{quoteErrors.name}</small>}
                  </div>
                  <div className={`quote-field ${quoteErrors.phone ? 'has-error' : ''}`}>
                    <label htmlFor="quote-phone"><Phone size={16} /> Telefone / WhatsApp <span>*</span></label>
                    <input id="quote-phone" type="tel" value={quoteForm.phone} onChange={(event) => updateQuoteField('phone', event.target.value)} placeholder="(00) 00000-0000" autoComplete="tel" required aria-invalid={Boolean(quoteErrors.phone)} />
                    {quoteErrors.phone && <small className="field-error">{quoteErrors.phone}</small>}
                  </div>
                </div>
                <div className={`quote-field ${quoteErrors.location ? 'has-error' : ''}`}>
                  <label htmlFor="quote-location"><MapPin size={16} /> Cidade e bairro <span>*</span></label>
                  <input id="quote-location" type="text" value={quoteForm.location} onChange={(event) => updateQuoteField('location', event.target.value)} placeholder="Ex.: Canoas, Centro" autoComplete="address-level2" required aria-invalid={Boolean(quoteErrors.location)} />
                  {quoteErrors.location && <small className="field-error">{quoteErrors.location}</small>}
                </div>
                <div className={`quote-field ${quoteErrors.service ? 'has-error' : ''}`}>
                  <label htmlFor="quote-service"><ClipboardList size={16} /> Qual serviço você procura? <span>*</span></label>
                  <select id="quote-service" value={quoteForm.service} onChange={(event) => updateQuoteField('service', event.target.value)} required aria-invalid={Boolean(quoteErrors.service)}>
                    <option value="">Selecione uma opção</option>
                    {serviceGroups.map((group) => <optgroup key={group.label} label={group.label}>{group.options.map((option) => <option key={option} value={option}>{option}</option>)}</optgroup>)}
                  </select>
                  {quoteErrors.service && <small className="field-error">{quoteErrors.service}</small>}
                </div>
                <div className="quote-field">
                  <label htmlFor="quote-place"><Home size={16} /> Onde será realizado o serviço?</label>
                  <select id="quote-place" value={quoteForm.place} onChange={(event) => updateQuoteField('place', event.target.value)}>
                    <option value="">Selecione uma opção</option>
                    {placeOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                </div>
                <div className="quote-field">
                  <label htmlFor="quote-description"><Sparkles size={16} /> Conte um pouco sobre seu projeto</label>
                  <textarea id="quote-description" value={quoteForm.description} onChange={(event) => updateQuoteField('description', event.target.value)} placeholder="Medidas aproximadas, detalhes do ambiente ou o resultado que você imagina." rows={4} />
                </div>
                <div className="quote-field">
                  <label htmlFor="quote-deadline"><CalendarDays size={16} /> Quando pretende realizar?</label>
                  <select id="quote-deadline" value={quoteForm.deadline} onChange={(event) => updateQuoteField('deadline', event.target.value)}>
                    <option value="">Selecione uma opção</option>
                    {deadlineOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                </div>
                <button className="button button-primary quote-submit" type="submit"><Send size={17} /> Enviar solicitação pelo WhatsApp</button>
                {submitNotice && <p className="quote-notice" role="status"><MessageCircle size={16} /> {submitNotice}</p>}
                <p className="quote-privacy">Seus dados serão utilizados para dar continuidade ao seu pedido de orçamento.</p>
              </form>
            </div>
          </div>
        </section>

        <section className="about-section section-pad">
          <div className="container about-grid">
            <div className="intro-copy reveal">
              <div className="eyebrow"><span className="eyebrow-line" /> Por que escolher a Souza</div>
              <h2>Mais que vidro.<br /><span>Uma nova forma de sentir o espaço.</span></h2>
              <p>A Vidraçaria Souza cria soluções que unem estética, funcionalidade e personalidade. Cada medida, cada acabamento e cada escolha são pensados para o seu ambiente.</p>
              <a className="button button-dark" href="#orcamento" onClick={() => openQuoteForm()}>Começar meu projeto <ArrowRight size={17} /></a>
            </div>
            <div className="reasons-list">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <div className={`reason-card reveal reveal-delay-${index + 1}`} key={reason.title}>
                    <div className="reason-icon"><Icon size={24} strokeWidth={1.6} /></div>
                    <h3>{reason.title}</h3>
                    <p>{reason.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="projetos" className="projects-section section-pad">
          <div className="container">
            <div className="section-heading split-heading reveal"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Portfólio real</div><h2>Projetos que transformam<br /><em>ambientes.</em></h2></div><p>Confira alguns trabalhos realizados pela Vidraçaria Souza e imagine o próximo capítulo do seu espaço.</p></div>
            <div className="projects-grid">
              {projects.map((project) => (
                <button className="project-card" key={project.title} type="button" onClick={() => setSelectedProject(project)} aria-label={`Ampliar projeto: ${project.title}`}>
                  <img src={project.image} alt={project.title} loading="lazy" decoding="async" /><span className="project-overlay"><span>{project.category}</span><strong>{project.title}</strong><Maximize2 size={18} /></span>
                </button>
              ))}
            </div>
            <div className="projects-footer reveal"><span>Imagens de projetos reais Souza</span><a href={instagramHref} target="_blank" rel="noreferrer">Ver mais no Instagram <ArrowUpRightIcon /></a></div>
          </div>
        </section>

        <section id="processo" className="process-section section-pad">
          <div className="container process-grid">
            <div className="process-intro reveal"><div className="eyebrow"><span className="eyebrow-line" /> Simples assim</div><h2>Do primeiro<br /><em>passo ao projeto.</em></h2><p>Um atendimento claro, próximo e pensado para deixar tudo mais fácil para você.</p><a className="text-link" href="#orcamento" onClick={() => openQuoteForm()}>Começar uma conversa <ArrowRight size={18} /></a></div>
            <div className="steps-list">
              {['Entre em contato.', 'Apresente sua necessidade.', 'Receba seu orçamento.', 'Dê início ao seu projeto.'].map((step, index) => <div className="step-item reveal" key={step}><span className="step-number">0{index + 1}</span><span className="step-line" /><h3>{step}</h3><Check size={20} /></div>)}
            </div>
          </div>
        </section>

        <section id="faq" className="faq-section section-pad">
          <div className="container faq-grid">
            <div className="faq-intro reveal"><div className="eyebrow"><span className="eyebrow-line" /> Ainda ficou alguma dúvida?</div><h2>Para começar,<br /><em>é só perguntar.</em></h2><p>Reunimos as principais dúvidas para você decidir com mais segurança.</p><a className="button button-dark" href="#orcamento" onClick={() => openQuoteForm()}>Falar com um especialista <ArrowRight size={17} /></a></div>
            <div className="faq-list reveal reveal-delay-1">{faqs.map((faq, index) => <div className={`faq-item ${openFaq === index ? 'open' : ''}`} key={faq.question}><button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span>{faq.question}</span><ChevronDown size={19} /></button><div className="faq-answer"><p>{faq.answer}</p></div></div>)}</div>
          </div>
        </section>

        <section className="final-cta-section">
          <div className="container final-cta-content reveal"><span className="final-cta-tag">Próximo passo</span><h2>Vamos tirar seu<br /><em>projeto do papel?</em></h2><p>Entre em contato com a Vidraçaria Souza e solicite seu orçamento.</p><a className="button button-primary" href="#orcamento" onClick={() => openQuoteForm()}>Falar com um especialista <ArrowUpRightIcon /></a></div>
          <div className="final-cta-grid" />
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-top"><div><BrandMark /><p className="footer-tagline">Transparência que transforma<br />a maneira de viver espaços.</p></div><div className="footer-links"><div><span>Explorar</span><a href="#servicos">Serviços</a><a href="#projetos">Projetos</a><a href="#processo">Como funciona</a></div><div><span>Conecte-se</span><a href="#orcamento" onClick={() => openQuoteForm()}>WhatsApp</a><a href={instagramHref} target="_blank" rel="noreferrer">Instagram</a><a href="#faq">Perguntas frequentes</a></div></div><div className="footer-contact"><span>Vamos conversar?</span><a href="#orcamento" onClick={() => openQuoteForm()}>Solicitar orçamento <ArrowUpRightIcon /></a><a className="footer-phone" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">(51) 98947-1962</a><p>Atendimento em toda a região.</p></div></div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Vidraçaria Souza. Todos os direitos reservados.</span><span>Feito para valorizar o seu espaço.</span></div>
      </footer>

      <a className="floating-whatsapp" href="#orcamento" onClick={() => openQuoteForm()} aria-label="Solicitar orçamento pelo WhatsApp"><MessageCircle size={24} /><span>Orçamento</span></a>

      {selectedProject && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selectedProject.title} onClick={() => setSelectedProject(null)}><button className="lightbox-close" type="button" aria-label="Fechar imagem" onClick={() => setSelectedProject(null)}><X size={24} /></button><div className="lightbox-content" onClick={(event) => event.stopPropagation()}><img src={selectedProject.image} alt={selectedProject.title} /><div><span>{selectedProject.category}</span><h3>{selectedProject.title}</h3></div></div><button className="lightbox-prev" type="button" aria-label="Projeto anterior" onClick={(event) => { event.stopPropagation(); setSelectedProject(projects[(projects.findIndex((project) => project.title === selectedProject.title) - 1 + projects.length) % projects.length]); }}><ChevronLeft size={22} /></button><button className="lightbox-next" type="button" aria-label="Próximo projeto" onClick={(event) => { event.stopPropagation(); setSelectedProject(projects[(projects.findIndex((project) => project.title === selectedProject.title) + 1) % projects.length]); }}><ChevronRight size={22} /></button></div>}
    </div>
  );
}

function ArrowUpRightIcon() {
  return <ArrowUpRight size={17} />;
}

export default App;
