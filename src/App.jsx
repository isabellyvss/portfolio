import { useEffect, useRef, useState } from 'react';
import { useCountUp, usePageProgress, useReveal, useScrollProgress } from './hooks.js';

const EMAIL = 'swiecik01@gmail.com';
const WHATS = 'https://wa.me/5511958912670?text=' + encodeURIComponent('Oi, Isabelly! Vi seu portfólio e quero conversar.');
const WHATS_LABEL = '(11) 95891-2670';

/* ------------------------------------------------------------------ */
/* Abertura                                                            */
/* ------------------------------------------------------------------ */
const WORDS = ['telas claras.', 'fluxos leves.', 'coisas lindas.'];

function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="hero" id="topo">
      <nav className="nav wrap">
        <a href="#topo" className="logo">
          isabelly<span>.</span>
        </a>
        <div className="nav__links">
          <a href="#cases">Cases</a>
          <a href="#lab">Lab</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato" className="nav__cta">Bora conversar</a>
        </div>
      </nav>

      <div className="hero__grid wrap">
        <div className="hero__body">
          <p className="pill hero__in" style={{ '--d': '0ms' }}>
            <span className="pill__dot" /> UX/UI Designer &amp; Front-end · São Paulo
          </p>
          <h1 className="hero__title">
            <span className="hero__line hero__in" style={{ '--d': '100ms' }}>Transformo sistemas</span>
            <span className="hero__line hero__in" style={{ '--d': '200ms' }}>que assustam em</span>
            <span className="hero__line hero__in" style={{ '--d': '300ms' }}>
              <span className="hero__word" key={i}>
                {WORDS[i]}
              </span>
            </span>
          </h1>
          <p className="hero__sub hero__in" style={{ '--d': '450ms' }}>
            Oi, eu sou a Isabelly. Passei 3 anos do lado de dentro de integrações B2B e EDI no setor automotivo. Agora uso
            tudo o que aprendi para desenhar interfaces que qualquer pessoa entende de primeira.
          </p>
          <div className="hero__cta hero__in" style={{ '--d': '600ms' }}>
            <a className="btn btn--primary" href="#cases">
              Ver meu trabalho
            </a>
            <a className="btn btn--ghost" href={WHATS}>
              <WhatsIcon /> Chamar no WhatsApp
            </a>
          </div>
        </div>

        <div className="hero__photo hero__in" style={{ '--d': '300ms' }}>
          <div className="photo">
            <img src="/isabelly.jpg" alt="Foto de Isabelly Swiecik" width="420" height="540" />
          </div>
          <svg className="photo__ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="circulo" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text>
              <textPath href="#circulo">disponível para novos projetos ✦ disponível para novos projetos ✦</textPath>
            </text>
          </svg>
          <span className="sticker sticker--a">+3 anos em B2B</span>
          <span className="sticker sticker--b">PT · EN · ES</span>
          <span className="sticker sticker--c">♥ UX</span>
        </div>
      </div>

      <a className="scroll-hint" href="#manifesto" aria-label="Rolar para baixo">
        <span />
      </a>
    </header>
  );
}

function WhatsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.6-.3z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Faixa infinita                                                       */
/* ------------------------------------------------------------------ */
const SKILLS = ['Figma', 'UX Research', 'Design Systems', 'Prototipação', 'React', 'Acessibilidade', 'Java', 'APIs REST', 'EDI', 'SQL'];

function Marquee() {
  const row = [...SKILLS, ...SKILLS];
  return (
    <div className="marquee" aria-label="Habilidades: Figma, UX Research, Design Systems, Prototipação, React, Acessibilidade, Java, APIs REST, EDI, SQL">
      <div className="marquee__row" aria-hidden="true">
        {row.map((t, n) => (
          <span key={n}>
            {t} <i>✦</i>
          </span>
        ))}
      </div>
      <div className="marquee__row marquee__row--rev" aria-hidden="true">
        {row.map((t, n) => (
          <span key={n}>
            {t} <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Manifesto: as palavras acendem conforme você rola                    */
/* ------------------------------------------------------------------ */
const MANIFESTO =
  'Já atendi 30 chamados num dia só. Cada um era alguém travado numa tela confusa. Hoje eu desenho para que esse telefone pare de tocar.';

function Manifesto() {
  const words = MANIFESTO.split(' ');
  const [ref, p] = useScrollProgress(words.length * 2);
  const lit = Math.round(p * words.length * 1.15);
  return (
    <section className="manifesto" id="manifesto" ref={ref} aria-label="Manifesto">
      <div className="sticky">
        <p className="manifesto__text wrap">
          {words.map((w, n) => (
            <span key={n} className={n < lit ? 'is-lit' : ''}>
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cases: rolagem vertical vira horizontal                              */
/* ------------------------------------------------------------------ */
const CASES = [
  {
    id: 'edi',
    tag: 'Case 01 · Ferramenta B2B',
    title: 'EDI Inspector',
    text:
      'Mensagens EDI são blocos de texto que só especialistas conseguem ler. A ferramenta separa cada segmento, explica o que ele significa, valida e converte para JSON.',
    chips: ['Pesquisa com usuários', 'UI de dados complexos', 'React'],
    live: 'https://edinspector.vercel.app',
    code: 'https://github.com/isabellyvss/edi-inspector',
    color: '#B9A7FF',
  },
  {
    id: 'muv',
    tag: 'Case 02 · App de consumo',
    title: 'Muv',
    text:
      'Planejar viagem é abrir dezenas de abas. O Muv gera um roteiro com IA, mostra fotos dos lugares, leva direto às buscas de passagem e hotel e salva a viagem para depois.',
    chips: ['Jornada do usuário', 'Design com IA', 'Spring Boot'],
    code: 'https://github.com/isabellyvss/muv',
    color: '#8FD3C1',
  },
  {
    id: 'sessao',
    tag: 'Case 03 · Conceito de redesign',
    title: 'sessão.',
    text:
      'No streaming, a gente passa mais tempo escolhendo do que assistindo. Você diz como quer se sentir e quanto tempo tem, e recebe uma sugestão só, com o motivo.',
    chips: ['Redução de escolhas', 'Microinterações', 'React'],
    live: 'https://sessao-alpha.vercel.app',
    code: 'https://github.com/isabellyvss/sessao',
    color: '#FFB86B',
  },
];

function CaseVisual({ id }) {
  if (id === 'edi')
    return (
      <div className="mock mock--edi" aria-hidden="true">
        <code>UNH+1+DESADV:D:96A:UN&apos;BGM+351+000123+9&apos;</code>
        <div>
          <b style={{ background: '#B9A7FF' }}>UNH</b> Cabeçalho · aviso de embarque
        </div>
        <div>
          <b style={{ background: '#8FD3C1' }}>BGM</b> Documento nº 000123
        </div>
        <div>
          <b style={{ background: '#F3C98B' }}>DTM</b> Data · 07/12/2026
        </div>
        <p>✓ Mensagem válida</p>
      </div>
    );
  if (id === 'muv')
    return (
      <div className="mock mock--muv" aria-hidden="true">
        <strong>Lisboa · 3 dias</strong>
        {['Alfama e miradouros', 'Belém e pastéis', 'Sintra'].map((d, n) => (
          <div key={d} className={n === 0 ? 'is-on' : ''}>
            <b>{n + 1}</b> Dia {n + 1} · {d}
          </div>
        ))}
        <span>Salvar viagem</span>
      </div>
    );
  return (
    <div className="mock mock--sessao" aria-hidden="true">
      <strong>
        sessão<i>.</i>
      </strong>
      <p>Como você quer se sentir hoje?</p>
      <div className="mock__chips">
        <em className="is-on">Rir</em>
        <em>Tensão</em>
        <em>Desligar</em>
      </div>
      <div className="mock__pick">
        <b>Pequenos Furtos</b>
        <small>Porque você quer rir e tem 30 min.</small>
      </div>
    </div>
  );
}

function Cases() {
  const [ref] = useScrollProgress(200);
  const track = useRef(null);

  useEffect(() => {
    const measure = () => {
      const el = track.current;
      if (!el || !ref.current) return;
      const shift = Math.max(el.scrollWidth - window.innerWidth, 0);
      ref.current.style.setProperty('--shift', `${shift}px`);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [ref]);

  return (
    <section className="cases" id="cases" ref={ref} aria-labelledby="cases-title">
      <div className="sticky cases__sticky">
        <div className="cases__head wrap">
          <h2 id="cases-title">
            Três problemas reais.<br />
            <em>Três telas que resolvem.</em>
          </h2>
          <p>Role para ver →</p>
        </div>
        <div className="cases__track" ref={track}>
          {CASES.map((c, n) => (
            <article key={c.id} className="case-card" style={{ '--c': c.color }}>
              <div className="case-card__text">
                <p className="eyebrow">{c.tag}</p>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <ul className="chips">
                  {c.chips.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <div className="links">
                  {c.live && <a href={c.live}>Ver no ar →</a>}
                  <a href={c.code} className="muted">
                    Código
                  </a>
                </div>
              </div>
              <CaseVisual id={c.id} />
              <span className="case-card__num" aria-hidden="true">
                0{n + 1}
              </span>
            </article>
          ))}
        </div>
        <div className="cases__bar wrap" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* EDI por dentro: cada segmento abre conforme você rola                */
/* ------------------------------------------------------------------ */
const SEGS = [
  { tag: 'UNH', raw: "UNH+1+DESADV:D:96A:UN'", name: 'Cabeçalho', desc: 'Abre a mensagem e diz o tipo: DESADV, o aviso de embarque que o fornecedor manda antes do caminhão sair.', color: '#B9A7FF' },
  { tag: 'BGM', raw: "BGM+351+000123+9'", name: 'Início do documento', desc: 'Identifica o documento: número 000123, enviado como original.', color: '#8FD3C1' },
  { tag: 'DTM', raw: "DTM+137:20261207:102'", name: 'Data', desc: 'Data de emissão no formato AAAAMMDD: 07/12/2026.', color: '#F3C98B' },
  { tag: 'UNT', raw: "UNT+4+1'", name: 'Fim da mensagem', desc: 'Fecha a mensagem e confere a contagem: 4 segmentos, batendo com o que veio.', color: '#FF9EC4' },
];

function EdiStory() {
  const [ref, p] = useScrollProgress(SEGS.length * 10);
  const active = Math.min(SEGS.length - 1, Math.floor(p * SEGS.length));
  return (
    <section className="story" ref={ref} aria-labelledby="story-title">
      <div className="sticky story__sticky wrap">
        <div className="story__text">
          <p className="eyebrow">Por dentro do EDI Inspector</p>
          <h2 id="story-title">Do código que ninguém lê à tela que todo mundo entende.</h2>
          <p className="muted">
            Role e veja a ferramenta abrir a mensagem, um segmento por vez. Esse é o tipo de complexidade que eu gosto
            de transformar em tela clara.
          </p>
          <ol className="story__steps" aria-label="Progresso">
            {SEGS.map((s, n) => (
              <li key={s.tag} className={n <= active ? 'is-done' : ''} style={{ '--c': s.color }} />
            ))}
          </ol>
        </div>
        <div className="story__panel" aria-live="polite">
          <div className="story__raw">
            {SEGS.map((s, n) => (
              <span key={s.tag} className={n === active ? 'is-on' : n < active ? 'is-past' : ''} style={{ '--c': s.color }}>
                {s.raw}
              </span>
            ))}
          </div>
          <div className="story__list">
            {SEGS.map((s, n) => (
              <div key={s.tag} className={`seg ${n <= active ? 'is-open' : ''} ${n === active ? 'is-current' : ''}`} style={{ '--c': s.color }}>
                <div className="seg__head">
                  <b>{s.tag}</b> {s.name}
                </div>
                <div className="seg__body">
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={`story__ok ${active === SEGS.length - 1 ? 'is-on' : ''}`}>✓ Mensagem válida · convertida para JSON</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Lab: outros projetos                                                 */
/* ------------------------------------------------------------------ */
const LAB = [
  {
    title: 'Living World',
    text: 'Mod de Minecraft em que os aldeões têm memória e personalidade. O Java cuida do mundo e uma IA escreve as falas.',
    tags: ['Java', 'Fabric', 'IA'],
    color: '#8FD3C1',
    icon: '⛏',
  },
  {
    title: 'Fala para Libras',
    text: 'MVP que escuta português falado e mostra os sinais em Libras, em sequência. Acessibilidade de ponta a ponta.',
    tags: ['Python', 'Whisper', 'spaCy'],
    color: '#FF9EC4',
    icon: '✋',
  },
  {
    title: 'invoice2edi',
    text: 'Experimento que converte faturas em mensagens EDI, o mundo onde eu comecei.',
    tags: ['Integração', 'EDI'],
    color: '#F3C98B',
    icon: '⇄',
    href: 'https://github.com/isabellyvss/invoice2edi',
  },
];

function Lab() {
  const tilt = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${-y * 8}deg`);
    el.style.setProperty('--ry', `${x * 10}deg`);
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  };
  const reset = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };
  return (
    <section className="lab wrap" id="lab" aria-labelledby="lab-title">
      <div className="lab__head" data-reveal>
        <p className="eyebrow">Lab</p>
        <h2 id="lab-title">Coisas que eu construo por pura curiosidade.</h2>
      </div>
      <div className="lab__grid">
        {LAB.map((p) => (
          <a
            key={p.title}
            className="lab-card"
            href={p.href || 'https://github.com/isabellyvss'}
            onMouseMove={tilt}
            onMouseLeave={reset}
            style={{ '--c': p.color }}
            data-reveal
          >
            <span className="lab-card__icon" aria-hidden="true">
              {p.icon}
            </span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <ul className="chips">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <span className="lab-card__go">Ver no GitHub →</span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sobre                                                               */
/* ------------------------------------------------------------------ */
function Stat({ value, suffix = '', label, prefix = '' }) {
  const [ref, n] = useCountUp(value);
  return (
    <div className="stat" ref={ref} data-reveal>
      <strong>
        {prefix}
        {n}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

function About() {
  return (
    <section className="about wrap" id="sobre" aria-labelledby="sobre-title">
      <div className="about__text">
        <h2 id="sobre-title" data-reveal>
          Do suporte ao design, <em>sempre do lado de quem usa.</em>
        </h2>
        <p data-reveal>
          Comecei no suporte técnico B2B, atendendo de 20 a 30 chamados por dia, e hoje sou analista de implementação
          de projetos, com clientes nos EUA, no México e na China. Foi aí que descobri o que mais gosto: entender a dor
          de quem usa o sistema e transformar isso numa tela clara.
        </p>
        <p data-reveal>
          Estou concluindo Análise e Desenvolvimento de Sistemas e estudando front-end com React. Falo português,
          inglês e espanhol.
        </p>
      </div>
      <div className="about__stats">
        <Stat value={3} suffix=" anos" label="em sistemas B2B, EDI e integrações" />
        <Stat value={50} suffix="%" label="menos tempo no onboarding de parceiros (de ~1 mês para ~2 semanas)" />
        <Stat value={3} suffix=" países" label="em projetos de implementação" />
        <Stat value={3} suffix=" idiomas" label="português, inglês e espanhol" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Processo: a linha desenha e os passos acendem                        */
/* ------------------------------------------------------------------ */
const STEPS = [
  ['Escutar', 'Converso com quem usa e entendo onde dói antes de abrir o Figma. No suporte, ouvi isso todos os dias.'],
  ['Simplificar', 'Organizo a informação para o usuário achar primeiro o que mais precisa, e deixo o resto para a hora certa.'],
  ['Desenhar', 'Telas bonitas, consistentes e acessíveis, prototipadas no Figma e testadas com gente de verdade.'],
  ['Construir', 'Como também programo, desenho o que dá para implementar e converso de igual para igual com o time de dev.'],
];

function Process() {
  const [ref, p] = useScrollProgress(100);
  const on = Math.min(STEPS.length, Math.floor(p * (STEPS.length + 0.6)));
  return (
    <section className="process" id="processo" ref={ref} aria-labelledby="processo-title">
      <div className="sticky process__sticky wrap">
        <div className="process__head">
          <h2 id="processo-title">Meu jeito de fazer</h2>
          <ul className="tools">
            {['Figma', 'Pesquisa com usuários', 'Prototipação', 'React', 'Java', 'APIs REST'].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <ol className="process__line">
          <span className="process__fill" aria-hidden="true" />
          {STEPS.map(([t, d], n) => (
            <li key={t} className={n < on ? 'is-on' : ''}>
              <span className="process__num">0{n + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contato                                                             */
/* ------------------------------------------------------------------ */
function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      /* sem permissão: o link de e-mail continua funcionando */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="contact wrap" id="contato" aria-labelledby="contato-title">
      <div className="contact__card" data-reveal>
        <h2 id="contato-title">
          Bora tirar uma ideia do papel <em>e fazer todo mundo querer usar?</em>
        </h2>
        <p>Aberta a oportunidades em UX/UI, Product Design e front-end. Respondo rapidinho.</p>
        <div className="contact__actions">
          <a className="btn btn--whats" href={WHATS}>
            <WhatsIcon /> {WHATS_LABEL}
          </a>
          <a className="btn btn--primary" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <button type="button" className="btn btn--ghost" onClick={copy} aria-live="polite">
            {copied ? 'Copiado!' : 'Copiar e-mail'}
          </button>
          <a className="btn btn--ghost" href="https://www.linkedin.com/in/isabellyswiecik">
            LinkedIn
          </a>
          <a className="btn btn--ghost" href="https://github.com/isabellyvss">
            GitHub
          </a>
        </div>
      </div>
      <footer className="footer">© 2026 Isabelly Swiecik · Feito com carinho em São Paulo</footer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const move = (e) => {
      if (ref.current) ref.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return <div className="glow" ref={ref} aria-hidden="true" />;
}

function FloatingWhats() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <a className={`fab ${show ? 'is-on' : ''}`} href={WHATS} aria-label="Conversar no WhatsApp" tabIndex={show ? 0 : -1}>
      <WhatsIcon />
    </a>
  );
}

export default function App() {
  const bar = usePageProgress();
  useReveal();
  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <a className="skip" href="#cases">
        Pular para os cases
      </a>
      <CursorGlow />
      <Hero />
      <main>
        <Marquee />
        <Manifesto />
        <Cases />
        <EdiStory />
        <Lab />
        <About />
        <Process />
        <Contact />
      </main>
      <FloatingWhats />
    </>
  );
}
