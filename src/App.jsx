import { useEffect, useRef, useState } from 'react';
import { useCountUp, usePageProgress, useReveal, useScrollProgress } from './hooks.js';

const EMAIL = 'swiecik01@gmail.com';
const WHATS = 'https://wa.me/5511958912670?text=' + encodeURIComponent('Oi, Isabelly! Vi seu portfólio e quero conversar.');
const WHATS_LABEL = '(11) 95891-2670';

/* ------------------------------------------------------------------ */
/* Abertura                                                            */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <header className="hero" id="topo">
      <nav className="nav wrap">
        <a href="#topo" className="logo">
          isabelly<span>.</span>
        </a>
        <div className="nav__links">
          <a href="#experiencia">Experiência</a>
          <a href="#cases">Projetos</a>
          <a href="#formacao">Formação</a>
          <a href="#contato" className="nav__cta">Contato</a>
        </div>
      </nav>

      <div className="hero__grid wrap">
        <div className="hero__body">
          <p className="pill hero__in" style={{ '--d': '0ms' }}>
            <span className="pill__dot" /> São Paulo · Português, inglês e espanhol
          </p>
          <h1 className="hero__title">
            <span className="hero__line hero__in" style={{ '--d': '100ms' }}>Isabelly</span>
            <span className="hero__line hero__in" style={{ '--d': '200ms' }}>Swiecik</span>
          </h1>
          <p className="hero__role hero__in" style={{ '--d': '300ms' }}>
            Implementação de Projetos <i>·</i> Integrações B2B e EDI <i>·</i> UX/UI
          </p>
          <p className="hero__sub hero__in" style={{ '--d': '450ms' }}>
            3 anos no setor automotivo entre suporte técnico, integrações EDI e implementação de projetos, com clientes no
            Brasil, nos EUA, no México e na China. Também desenho interfaces e desenvolvo front-end, sempre pensando em
            quem vai usar o sistema.
          </p>
          <div className="hero__cta hero__in" style={{ '--d': '600ms' }}>
            <a className="btn btn--primary" href="#experiencia">
              Ver experiência
            </a>
            <a className="btn btn--ghost" href={WHATS}>
              <WhatsIcon /> WhatsApp
            </a>
            <a className="btn btn--ghost" href="https://www.linkedin.com/in/isabellyswiecik">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero__photo hero__in" style={{ '--d': '300ms' }}>
          <div className="photo">
            <img src="/isabelly.jpg" alt="Foto de Isabelly Swiecik" width="492" height="800" />
          </div>
          <svg className="photo__ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="circulo" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text>
              <textPath href="#circulo">implementação ✦ edi ✦ ux/ui ✦ implementação ✦ edi ✦ ux/ui ✦</textPath>
            </text>
          </svg>
          <span className="sticker sticker--a">3 anos em B2B e EDI</span>
          <span className="sticker sticker--b">Inglês C1</span>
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
const SKILLS = ['Implementação de projetos', 'EDI · EDIFACT · X12 · RND', 'Suporte B2B', 'ERPs e SAP', 'Nagios', 'SQL', 'Java', 'APIs REST', 'Figma', 'UX/UI', 'React'];

function Marquee() {
  const row = [...SKILLS, ...SKILLS];
  return (
    <div className="marquee" aria-label="Habilidades: implementação de projetos, EDI (EDIFACT, X12, RND), suporte B2B, ERPs e SAP, Nagios, SQL, Java, APIs REST, Figma, UX/UI, React">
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
  'Comecei no suporte técnico, atendendo até 30 chamados por dia. Aprendi a entender o problema do cliente antes de resolver. Hoje levo isso para cada implementação, cada integração e cada tela que desenho.';

function Manifesto() {
  const words = MANIFESTO.split(' ');
  const [ref, p] = useScrollProgress(words.length * 2);
  const lit = Math.round(p * words.length * 1.15);
  return (
    <section className="manifesto" id="manifesto" ref={ref} aria-label="Resumo">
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
            Projetos em <em>destaque</em>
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
          <h2 id="story-title">Como o EDI Inspector deixa uma mensagem EDI legível.</h2>
          <p className="muted">
            Role para ver a ferramenta separar a mensagem em segmentos e explicar cada um. Um projeto que nasceu do meu
            dia a dia com EDI e junta integração e interface.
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
        <p className="eyebrow">Estudos e experimentos</p>
        <h2 id="lab-title">Projetos pessoais</h2>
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
const JOBS = [
  {
    role: 'Analista de Implementação de Projetos',
    org: 'Sintel S.A.',
    period: 'set/2026 – atual',
    items: [
      'Conduzo projetos de implementação de integrações B2B para clientes do setor automotivo.',
      'Entreguei a implementação de um cliente nos EUA; hoje atuo em um projeto para a China e já atendi o México.',
      'Escrevo especificações EDI e manuais de implementação para clientes e para o time.',
    ],
  },
  {
    role: 'Analista de Sistemas Júnior',
    org: 'Sintel S.A.',
    period: 'set/2024 – set/2026',
    items: [
      'Suporte técnico B2B com média de 20 a 30 chamados por dia, em português, inglês e espanhol.',
      'Monitoramento de integrações EDI e fluxos de dados B2B com Nagios.',
      'Reduzi o onboarding de novos parceiros de cerca de 1 mês para cerca de 2 semanas.',
    ],
  },
  {
    role: 'Analista de Sistemas Trainee',
    org: 'Sintel S.A.',
    period: 'ago/2023 – set/2024',
    items: ['Atendimento a parceiros, análise de mensagens EDI e apoio às integrações com ERPs.'],
  },
];

function Experience() {
  return (
    <section className="exp wrap" id="experiencia" aria-labelledby="exp-title">
      <div className="exp__head" data-reveal>
        <p className="eyebrow">Experiência</p>
        <h2 id="exp-title">Trajetória profissional</h2>
      </div>
      <ol className="exp__list">
        {JOBS.map((j) => (
          <li key={j.role} className="job" data-reveal>
            <div className="job__meta">
              <span className="job__period">{j.period}</span>
              <span className="job__org">{j.org}</span>
            </div>
            <div className="job__body">
              <h3>{j.role}</h3>
              <ul>
                {j.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <div className="exp__stats">
        <Stat value={3} suffix=" anos" label="em sistemas B2B, EDI e integrações" />
        <Stat value={30} prefix="até " label="chamados atendidos por dia no suporte" />
        <Stat value={50} prefix="~" suffix="%" label="menos tempo no onboarding de parceiros" />
        <Stat value={4} suffix=" países" label="Brasil, EUA, México e China" />
      </div>
    </section>
  );
}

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

const EDUCATION = [
  { title: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', org: 'Cruzeiro do Sul Virtual', period: '2026 – jun/2027 · em andamento' },
  { title: 'Carreira Desenvolvimento Front-End com React', org: 'Alura', period: 'desde nov/2026 · em andamento' },
  { title: 'Técnico em Logística', org: 'ETEC Lauro Gomes', period: '2021 – 2022' },
];

const CERTS = [
  { title: 'EF SET English Certificate — C1 Advanced', org: 'EF SET', year: '2026' },
  { title: 'Movetech — Magalu Cloud (100h), uma das 30 mulheres selecionadas no Brasil', org: 'Magalu Cloud', year: '2026' },
  { title: 'Java Development', org: 'FIAP', year: '2026' },
  { title: 'Python Development (80h)', org: 'FIAP', year: '2026' },
  { title: 'DevOps — série de 5 cursos', org: 'University of California, Davis', year: '2026' },
  { title: 'Trilha AWS Certified Cloud Practitioner', org: 'Alura', year: '2026' },
  { title: 'Padrões arquiteturais de software', org: 'Alura', year: '2026' },
];

const LANGS = [
  { name: 'Português', level: 'Nativo', pct: 100 },
  { name: 'Inglês', level: 'Avançado (C1)', pct: 88 },
  { name: 'Espanhol', level: 'Intermediário', pct: 60 },
];

function Education() {
  return (
    <section className="edu wrap" id="formacao" aria-labelledby="edu-title">
      <div className="exp__head" data-reveal>
        <p className="eyebrow">Formação</p>
        <h2 id="edu-title">Estudos, certificações e idiomas</h2>
      </div>
      <div className="edu__grid">
        <div className="edu__col" data-reveal>
          <h3>Formação</h3>
          <ul className="edu__list">
            {EDUCATION.map((e) => (
              <li key={e.title}>
                <strong>{e.title}</strong>
                <span>
                  {e.org} · {e.period}
                </span>
              </li>
            ))}
          </ul>
          <h3>Idiomas</h3>
          <ul className="langs">
            {LANGS.map((l) => (
              <li key={l.name}>
                <div>
                  <strong>{l.name}</strong>
                  <span>{l.level}</span>
                </div>
                <span className="langs__bar" aria-hidden="true">
                  <span style={{ '--w': `${l.pct}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="edu__col" data-reveal>
          <h3>Certificações</h3>
          <ul className="edu__list">
            {CERTS.map((c) => (
              <li key={c.title}>
                <strong>{c.title}</strong>
                <span>
                  {c.org} · {c.year}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Processo: a linha desenha e os passos acendem                        */
/* ------------------------------------------------------------------ */
const STEPS = [
  ['Entender', 'Converso com o cliente e com quem usa o sistema para entender o processo e onde ele trava.'],
  ['Especificar', 'Transformo a necessidade em especificação clara: mensagens EDI, fluxos, telas e o que cada parte precisa.'],
  ['Construir', 'Configuro integrações, testo com o parceiro e, quando o problema é de interface, desenho e prototipo a solução.'],
  ['Acompanhar', 'Fico junto no go-live e no hypercare, monitoro os fluxos e documento tudo para o time e para o cliente.'],
];

function Process() {
  const [ref, p] = useScrollProgress(100);
  const on = Math.min(STEPS.length, Math.floor(p * (STEPS.length + 0.6)));
  return (
    <section className="process" id="processo" ref={ref} aria-labelledby="processo-title">
      <div className="sticky process__sticky wrap">
        <div className="process__head">
          <h2 id="processo-title">Como eu trabalho</h2>
          <ul className="tools">
            {['EDI', 'ERPs', 'Nagios', 'SQL', 'APIs REST', 'Figma', 'React'].map((t) => (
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
          Vamos <em>conversar?</em>
        </h2>
        <p>Implementação de projetos, integrações B2B e EDI, suporte técnico ou UX/UI: me chama para conversar.</p>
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
        <Experience />
        <Cases />
        <EdiStory />
        <Lab />
        <Education />
        <Process />
        <Contact />
      </main>
      <FloatingWhats />
    </>
  );
}
