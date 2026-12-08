import { Fragment, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { useCountUp, usePageProgress, useReveal, useScrollProgress } from './hooks.js';

const EMAIL = 'swiecik01@gmail.com';

/* Idioma: /en (ou ?lang=en) abre em inglês. Sem isso, usa a última escolha
   ou o idioma do navegador. Trocar recarrega a página no outro endereço. */
const LANG = (() => {
  if (typeof window === 'undefined') return 'pt';
  const { pathname, search } = window.location;
  if (pathname.replace(/\/+$/, '') === '/en' || /[?&]lang=en\b/.test(search)) return 'en';
  if (/[?&]lang=pt\b/.test(search)) return 'pt';
  if (pathname === '/' || pathname === '') {
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'en' || saved === 'pt') return saved;
    } catch {
      /* sem armazenamento */
    }
    return (navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
  }
  return 'pt';
})();
const EN = LANG === 'en';
const tx = (pt, en) => (EN ? en : pt);
if (typeof document !== 'undefined') document.documentElement.lang = EN ? 'en' : 'pt-BR';

function switchLang() {
  const next = EN ? 'pt' : 'en';
  try {
    localStorage.setItem('lang', next);
  } catch {
    /* sem armazenamento */
  }
  window.location.href = next === 'en' ? '/en' : '/?lang=pt';
}

const CV_PT = '/curriculo-isabelly-swiecik.pdf';
const CV_EN = '/resume-isabelly-swiecik.pdf';

// Título que sobe palavra por palavra quando aparece na tela.
function Words({ children }) {
  return String(children)
    .split(' ')
    .map((w, n, all) => (
      <Fragment key={n}>
        <span className="w">
          <span style={{ '--i': n }}>{w}</span>
        </span>
        {n < all.length - 1 ? ' ' : null}
      </Fragment>
    ));
}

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
          <a href="#experiencia">{tx('Experiência', 'Experience')}</a>
          <a href="#cases">{tx('Projetos', 'Projects')}</a>
          <a href="#formacao">{tx('Formação', 'Education')}</a>
          <button type="button" className="lang" onClick={switchLang} lang={EN ? 'pt-BR' : 'en'} aria-label={tx('Read in English', 'Ler em português')}>
            {tx('EN', 'PT')}
          </button>
          <a href="#contato" className="nav__cta">{tx('Contato', 'Contact')}</a>
        </div>
      </nav>

      <div className="hero__grid wrap">
        <div className="hero__body">
          <p className="pill hero__in" style={{ '--d': '0ms' }}>
            <span className="pill__dot" /> {tx('São Paulo · Português, inglês e espanhol', 'São Paulo, Brazil · Portuguese, English and Spanish')}
          </p>
          <h1 className="hero__title">
            <span className="hero__line letters" aria-label="Isabelly">
              {'Isabelly'.split('').map((c, n) => (
                <span key={n} style={{ '--i': n }} aria-hidden="true">
                  {c}
                </span>
              ))}
            </span>
            <span className="hero__line letters" aria-label="Swiecik">
              {'Swiecik'.split('').map((c, n) => (
                <span key={n} style={{ '--i': n + 8 }} aria-hidden="true">
                  {c}
                </span>
              ))}
            </span>
          </h1>
          <p className="hero__role hero__in" style={{ '--d': '300ms' }}>
            {tx('Implementação de Projetos', 'Project Implementation')} <i>·</i> {tx('Integrações B2B e EDI', 'B2B and EDI Integrations')} <i>·</i> UX/UI
          </p>
          <p className="hero__sub hero__in" style={{ '--d': '450ms' }}>
            {tx(
              'Mais de 3 anos no setor automotivo entre suporte técnico, integrações EDI e implementação de projetos, com clientes no Brasil, nos EUA, no México e na China. Também desenho interfaces e desenvolvo front-end, sempre pensando em quem vai usar o sistema.',
              'Over 3 years in the automotive industry across technical support, EDI integrations and project implementation, with clients in Brazil, the US, Mexico and China. I also design interfaces and build front-ends, always thinking about the people who will use the system.'
            )}
          </p>
          <div className="hero__cta hero__in" style={{ '--d': '600ms' }}>
            <a className="btn btn--primary" href="#experiencia">
              {tx('Ver experiência', 'See experience')}
            </a>
            <a className="btn btn--ghost" href={EN ? CV_EN : CV_PT} download>
              <DownloadIcon /> {tx('Currículo', 'Resume')}
            </a>
            <a className="btn btn--ghost" href={EN ? CV_PT : CV_EN} download>
              <DownloadIcon /> {tx('Resume (EN)', 'Currículo (PT)')}
            </a>
          </div>
        </div>

        <div className="hero__photo hero__in" style={{ '--d': '300ms' }}>
          <div className="blob blob--a" aria-hidden="true" />
          <div className="blob blob--b" aria-hidden="true" />
          <div className="photo">
            <img src="/isabelly.jpg" alt={tx('Foto de Isabelly Swiecik', 'Photo of Isabelly Swiecik')} width="492" height="800" />
          </div>
          <svg className="photo__ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="circulo" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text>
              <textPath href="#circulo">{tx('implementação ✦ edi ✦ ux/ui ✦ implementação ✦ edi ✦ ux/ui ✦', 'implementation ✦ edi ✦ ux/ui ✦ implementation ✦ edi ✦ ux/ui ✦')}</textPath>
            </text>
          </svg>
          <span className="sticker sticker--a">{tx('+3 anos em B2B e EDI', '3+ years in B2B and EDI')}</span>
          <span className="sticker sticker--b">{tx('Inglês C1', 'English C1')}</span>
        </div>
      </div>

      <a className="scroll-hint" href="#manifesto" aria-label={tx('Rolar para baixo', 'Scroll down')}>
        <span />
      </a>
    </header>
  );
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}


/* ------------------------------------------------------------------ */
/* Faixa infinita                                                       */
/* ------------------------------------------------------------------ */
const SKILLS = EN
  ? ['Project implementation', 'EDI · EDIFACT · X12 · RND', 'B2B support', 'ERPs and SAP', 'Nagios', 'SQL', 'Java', 'REST APIs', 'Figma', 'UX/UI', 'React']
  : ['Implementação de projetos', 'EDI · EDIFACT · X12 · RND', 'Suporte B2B', 'ERPs e SAP', 'Nagios', 'SQL', 'Java', 'APIs REST', 'Figma', 'UX/UI', 'React'];

function Marquee() {
  const row = [...SKILLS, ...SKILLS];
  return (
    <div className="marquee" aria-label={`${tx('Habilidades', 'Skills')}: ${SKILLS.join(', ')}`}>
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
const MANIFESTO = tx(
  'Comecei no suporte técnico, atendendo até 30 chamados por dia. Aprendi a entender o problema do cliente antes de resolver. Hoje levo isso para cada implementação, cada integração e cada tela que desenho.',
  "I started in technical support, handling up to 30 tickets a day. I learned to understand the client's problem before solving it. Today I bring that to every implementation, every integration and every screen I design."
);

const TICKETS = [
  ['#1042', tx('Parceiro sem receber DESADV', 'Partner not receiving DESADV')],
  ['#1043', tx('Erro de layout no RND 004', 'Layout error in RND 004')],
  ['#1044', tx('Novo fornecedor para configurar', 'New supplier to set up')],
  ['#1045', tx('Fluxo parado no monitoramento', 'Flow stuck in monitoring')],
  ['#1046', tx('Dúvida sobre etiqueta de embarque', 'Question about a shipping label')],
];

/* Aviso fixo nas seções que andam com a rolagem: mostra que tem mais e quanto falta */
function ScrollHint({ p, label }) {
  const done = p > 0.97;
  return (
    <div className={`scrollhint ${done ? 'is-done' : ''}`} aria-hidden="true">
      <span className="scrollhint__label">{label}</span>
      <i className="scrollhint__bar">
        <b />
      </i>
      <span className="scrollhint__arrow">↓</span>
    </div>
  );
}

function Manifesto() {
  const words = MANIFESTO.split(' ');
  const [ref, p] = useScrollProgress(words.length * 2);
  const lit = Math.round(p * words.length * 1.15);
  const solved = Math.min(TICKETS.length, Math.floor(p * (TICKETS.length + 1.2)));
  const count = Math.min(30, Math.round(p * 34));
  return (
    <section className="manifesto" id="manifesto" ref={ref} aria-label={tx('Resumo', 'Summary')}>
      <div className="sticky manifesto__sticky wrap">
        <p className="manifesto__text">
          {words.map((w, n) => (
            <span key={n} className={n < lit ? 'is-lit' : ''}>
              {w}{' '}
            </span>
          ))}
        </p>
        <div className="tickets" aria-hidden="true">
          <div className="tickets__head">
            <span>{tx('Chamados de hoje', "Today's tickets")}</span>
            <strong>
              {count}
              <small>/30</small>
            </strong>
          </div>
          {TICKETS.map(([id, t], n) => (
            <div key={id} className={`ticket ${n < solved ? 'is-done' : ''}`} style={{ '--i': n }}>
              <span className="ticket__id">{id}</span>
              <span className="ticket__title">{t}</span>
              <span className="ticket__status">{n < solved ? tx('Resolvido', 'Solved') : tx('Aberto', 'Open')}</span>
            </div>
          ))}
        </div>
        <ScrollHint p={p} label={tx('Role para continuar', 'Keep scrolling')} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Projetos: cada case abre passo a passo conforme você rola            */
/* ------------------------------------------------------------------ */
const PROJECTS = [
  {
    id: 'edi',
    kind: tx('Ferramenta B2B', 'B2B tool'),
    title: 'EDI Inspector',
    text: tx(
      'Mensagens EDI chegam como um bloco de texto que só especialistas leem. A ferramenta separa, explica, valida e converte para JSON.',
      'EDI messages arrive as a block of text only specialists can read. The tool splits it up, explains it, validates it and converts it to JSON.'
    ),
    stack: 'React · EDIFACT · X12 · RND',
    live: 'https://edinspector.vercel.app',
    code: 'https://github.com/isabellyvss/edi-inspector',
    color: '#B9A7FF',
    steps: EN
      ? ['Header identified', 'Document read', 'Date translated', 'Message validated']
      : ['Cabeçalho identificado', 'Documento lido', 'Data traduzida', 'Mensagem validada'],
  },
  {
    id: 'muv',
    kind: tx('App de viagem', 'Travel app'),
    title: 'Muv',
    text: tx(
      'Planejar viagem é abrir dezenas de abas. O Muv monta o roteiro com IA, mostra os lugares e leva direto para passagem e hotel.',
      'Planning a trip means opening dozens of tabs. Muv builds the itinerary with AI, shows the places and takes you straight to flights and hotels.'
    ),
    stack: tx('Java · Spring Boot · IA', 'Java · Spring Boot · AI'),
    code: 'https://github.com/isabellyvss/muv',
    color: '#8FD3C1',
    steps: EN ? ['Destination and days', 'Day-by-day itinerary', 'Trip saved'] : ['Destino e dias', 'Roteiro gerado dia a dia', 'Viagem salva'],
  },
  {
    id: 'sessao',
    kind: tx('Conceito de redesign', 'Redesign concept'),
    title: 'sessão.',
    text: tx(
      'No streaming, a gente gasta mais tempo escolhendo do que assistindo. Aqui você diz como quer se sentir e quanto tempo tem.',
      'On streaming apps we spend more time choosing than watching. Here you say how you want to feel and how much time you have.'
    ),
    stack: 'React · Vite · UX/UI',
    live: 'https://sessao-alpha.vercel.app',
    code: 'https://github.com/isabellyvss/sessao',
    color: '#FFB86B',
    steps: EN
      ? ['How you want to feel', 'How much time you have', 'One pick, with the reason']
      : ['Como quer se sentir', 'Quanto tempo tem', 'Uma sugestão, com o motivo'],
  },
];
const TOTAL_STEPS = PROJECTS.reduce((n, p) => n + p.steps.length, 0);

const SEGS = [
  { tag: 'UNH', raw: "UNH+1+DESADV:D:96A:UN'", name: tx('Cabeçalho', 'Header'), desc: tx('Tipo DESADV: o aviso de embarque que o fornecedor manda antes do caminhão sair.', 'DESADV type: the dispatch advice the supplier sends before the truck leaves.'), color: '#B9A7FF' },
  { tag: 'BGM', raw: "BGM+351+000123+9'", name: tx('Documento', 'Document'), desc: tx('Número 000123, enviado como original.', 'Number 000123, sent as an original.'), color: '#8FD3C1' },
  { tag: 'DTM', raw: "DTM+137:20261207:102'", name: tx('Data', 'Date'), desc: tx('Emitido em 07/12/2026.', 'Issued on Dec 7, 2026.'), color: '#F3C98B' },
  { tag: 'UNT', raw: "UNT+4+1'", name: tx('Fim', 'End'), desc: tx('4 segmentos, batendo com o que veio.', '4 segments, matching what arrived.'), color: '#FF9EC4' },
];

function EdiScreen({ k }) {
  return (
    <div className="screen-edi">
      <div className="screen-edi__raw">
        {SEGS.map((s, n) => (
          <span key={s.tag} className={n === k ? 'is-on' : n < k ? 'is-past' : ''} style={{ '--c': s.color }}>
            {s.raw}
          </span>
        ))}
      </div>
      {SEGS.map((s, n) => (
        <div key={s.tag} className={`seg ${n <= k ? 'is-open' : ''} ${n === k ? 'is-current' : ''}`} style={{ '--c': s.color }}>
          <div className="seg__head">
            <b>{s.tag}</b> {s.name}
          </div>
          <div className="seg__body">
            <p>{s.desc}</p>
          </div>
        </div>
      ))}
      <p className={`screen-ok ${k === 3 ? 'is-on' : ''}`}>{tx('✓ Mensagem válida · JSON gerado', '✓ Valid message · JSON generated')}</p>
    </div>
  );
}

const DAYS = EN
  ? [
      ['Alfama and viewpoints', 'São Jorge Castle in the morning, Alfama alleys in the afternoon.'],
      ['Belém', 'The tower, Jerónimos Monastery and the custard tarts.'],
      ['Sintra', 'Early train, Pena Palace and back by evening.'],
    ]
  : [
      ['Alfama e miradouros', 'Castelo de São Jorge de manhã, becos de Alfama à tarde.'],
      ['Belém', 'Torre, Mosteiro dos Jerónimos e os pastéis.'],
      ['Sintra', 'Trem cedo, Palácio da Pena e volta no fim da tarde.'],
    ];

function MuvScreen({ k }) {
  return (
    <div className="screen-muv">
      <div className="screen-muv__field">
        <span>{tx('Para onde?', 'Where to?')}</span>
        <strong>{tx('Lisboa', 'Lisbon')}</strong>
        <span className="screen-muv__days">{tx('3 dias', '3 days')}</span>
      </div>
      <div className={`screen-muv__list ${k >= 1 ? 'is-on' : ''}`}>
        {DAYS.map(([t, d], n) => (
          <div key={t} className="day" style={{ '--d': `${n * 120}ms` }}>
            <b>{n + 1}</b>
            <div>
              <strong>{t}</strong>
              <small>{d}</small>
            </div>
          </div>
        ))}
      </div>
      <div className={`screen-muv__save ${k >= 2 ? 'is-saved' : ''}`}>{k >= 2 ? tx('✓ Viagem salva', '✓ Trip saved') : tx('Salvar viagem', 'Save trip')}</div>
    </div>
  );
}

function SessaoScreen({ k }) {
  return (
    <div className="screen-sessao">
      <strong className="screen-sessao__logo">
        sessão<i>.</i>
      </strong>
      <p>{tx('Como você quer se sentir hoje?', 'How do you want to feel today?')}</p>
      <div className="screen-sessao__chips">
        {(EN ? ['Laugh', 'Cry a little', 'Tension', 'Switch off'] : ['Rir', 'Chorar um pouco', 'Tensão', 'Desligar']).map((m, n) => (
          <em key={m} className={k >= 0 && n === 0 ? 'is-on' : ''}>
            {m}
          </em>
        ))}
      </div>
      <div className={`screen-sessao__time ${k >= 1 ? 'is-on' : ''}`}>
        <em className="is-on">30 min</em>
        <em>{tx('1 hora', '1 hour')}</em>
        <em>2h+</em>
      </div>
      <div className={`screen-sessao__pick ${k >= 2 ? 'is-on' : ''}`}>
        <span className="poster-mini">{tx('Pequenos Furtos', 'Small Heists')}</span>
        <div>
          <b>{tx('Pequenos Furtos', 'Small Heists')}</b>
          <small>{tx('Porque você quer rir e tem 30 min.', 'Because you want to laugh and have 30 min.')}</small>
        </div>
      </div>
    </div>
  );
}

const SCREENS = { edi: EdiScreen, muv: MuvScreen, sessao: SessaoScreen };

function Projects() {
  const [ref, p] = useScrollProgress(TOTAL_STEPS * 6);
  const g = Math.min(TOTAL_STEPS - 1, Math.floor(p * TOTAL_STEPS));
  let left = g;
  let current = 0;
  while (left >= PROJECTS[current].steps.length) {
    left -= PROJECTS[current].steps.length;
    current += 1;
  }
  const proj = PROJECTS[current];

  return (
    <section className="projects" id="cases" ref={ref} aria-labelledby="projects-title">
      <div className="sticky projects__sticky wrap" style={{ '--c': proj.color }}>
        <div className="projects__side">
          <p className="eyebrow">{tx('Projetos em destaque', 'Featured projects')}</p>
          <h2 id="projects-title" className="sr-only">
            {tx('Projetos em destaque', 'Featured projects')}
          </h2>
          <ol className="projects__tabs">
            {PROJECTS.map((x, n) => (
              <li key={x.id} className={n === current ? 'is-on' : n < current ? 'is-past' : ''} style={{ '--c': x.color }}>
                <span>0{n + 1}</span> {x.title}
              </li>
            ))}
          </ol>
          <div className="projects__info" key={proj.id}>
            <p className="projects__kind">{proj.kind}</p>
            <h3>{proj.title}</h3>
            <p className="muted">{proj.text}</p>
            <ol className="projects__steps">
              {proj.steps.map((st, n) => (
                <li key={st} className={n <= left ? 'is-on' : ''}>
                  {st}
                </li>
              ))}
            </ol>
            <p className="projects__stack">{proj.stack}</p>
            <div className="links">
              {proj.live && <a href={proj.live}>{tx('Ver no ar →', 'See it live →')}</a>}
              <a href={proj.code} className="muted">
                {tx('Código', 'Code')}
              </a>
            </div>
          </div>
        </div>

        <div className="device-frame" aria-hidden="true">
          <div className="device-frame__bar">
            <i />
            <i />
            <i />
            <span>{proj.title}</span>
          </div>
          <div className="device-frame__screen" key={proj.id}>
            {(() => {
              const Screen = SCREENS[proj.id];
              return <Screen k={left} />;
            })()}
          </div>
        </div>
        <ScrollHint p={p} label={tx(`Projeto ${current + 1} de ${PROJECTS.length} · role para ver mais`, `Project ${current + 1} of ${PROJECTS.length} · scroll for more`)} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sobre                                                               */
/* ------------------------------------------------------------------ */
const JOBS = [
  {
    role: tx('Analista de Implementação de Projetos', 'Project Implementation Analyst'),
    org: 'Sintel S.A.',
    period: tx('set/2026 – atual', 'Sep 2026 – present'),
    items: EN
      ? [
          'Lead B2B integration implementation projects for automotive clients.',
          'Delivered an implementation for a US client; currently on a project for China, and have also worked with Mexico.',
          'Write EDI specifications and implementation manuals for clients and for the team.',
        ]
      : [
          'Conduzo projetos de implementação de integrações B2B para clientes do setor automotivo.',
          'Entreguei a implementação de um cliente nos EUA; hoje atuo em um projeto para a China e já atendi o México.',
          'Escrevo especificações EDI e manuais de implementação para clientes e para o time.',
        ],
  },
  {
    role: tx('Analista de Suporte Júnior', 'Junior Support Analyst'),
    org: 'Sintel S.A.',
    period: tx('set/2024 – set/2026', 'Sep 2024 – Sep 2026'),
    items: EN
      ? [
          'B2B technical support, averaging 20 to 30 tickets a day in Portuguese, English and Spanish.',
          'Monitored EDI integrations and B2B data flows with Nagios.',
          'Cut new partner onboarding from about 1 month to about 2 weeks.',
        ]
      : [
          'Suporte técnico B2B com média de 20 a 30 chamados por dia, em português, inglês e espanhol.',
          'Monitoramento de integrações EDI e fluxos de dados B2B com Nagios.',
          'Reduzi o onboarding de novos parceiros de cerca de 1 mês para cerca de 2 semanas.',
        ],
  },
  {
    role: tx('Analista de Suporte Trainee', 'Support Analyst Trainee'),
    org: 'Sintel S.A.',
    period: tx('mar/2024 – set/2024', 'Mar 2024 – Sep 2024'),
    items: [tx('Mapas de tradução de dados EDI e correções de falhas de transmissão em teste e produção.', 'EDI data translation maps and fixes for transmission failures in test and production.')],
  },
  {
    role: tx('Estagiária de Suporte (EDI)', 'Support Intern (EDI)'),
    org: 'Sintel S.A.',
    period: tx('ago/2023 – mar/2024', 'Aug 2023 – Mar 2024'),
    items: [tx('Atendimento a parceiros no help desk de Customer Success e primeiros passos com os padrões EDI do setor automotivo.', 'Partner support on the Customer Success help desk and a first grounding in automotive EDI standards.')],
  },
];

function Experience() {
  const [ref] = useScrollProgress(100);
  return (
    <section className="exp wrap" id="experiencia" aria-labelledby="exp-title" ref={ref}>
      <div className="exp__head" data-reveal>
        <p className="eyebrow">{tx('Experiência', 'Experience')}</p>
        <h2 id="exp-title"><Words>{tx('Trajetória profissional', 'Career path')}</Words></h2>
      </div>
      <ol className="exp__list">
        <span className="exp__line" aria-hidden="true" />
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
        <Stat value={3} prefix="+" suffix={tx(' anos', ' years')} label={tx('em sistemas B2B, EDI e integrações', 'in B2B systems, EDI and integrations')} />
        <Stat value={30} prefix={tx('até ', 'up to ')} label={tx('chamados atendidos por dia no suporte', 'support tickets handled per day')} />
        <Stat value={50} prefix="~" suffix="%" label={tx('menos tempo no onboarding de parceiros', 'less time onboarding partners')} />
        <Stat value={4} suffix={tx(' países', ' countries')} label={tx('Brasil, EUA, México e China', 'Brazil, US, Mexico and China')} />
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
  {
    title: tx('Tecnólogo em Análise e Desenvolvimento de Sistemas', 'Associate Degree in Systems Analysis and Development'),
    org: 'Cruzeiro do Sul Virtual',
    period: tx('2026 – jun/2027 · em andamento', '2026 – Jun 2027 · in progress'),
  },
  { title: tx('Carreira Desenvolvimento Front-End com React', 'Front-End Development with React career track'), org: 'Alura', period: tx('desde nov/2026 · em andamento', 'since Nov 2026 · in progress') },
  { title: tx('Técnico em Logística', 'Logistics Technician'), org: 'ETEC Lauro Gomes', period: '2021 – 2022' },
];

const CERTS = [
  { title: 'EF SET English Certificate — C1 Advanced', org: 'EF SET', year: '2026' },
  { title: tx('Movetech — Magalu Cloud (100h), uma das 30 mulheres selecionadas no Brasil', 'Movetech — Magalu Cloud (100h), one of 30 women selected in Brazil'), org: 'Magalu Cloud', year: '2026' },
  { title: 'Java Development', org: 'FIAP', year: '2026' },
  { title: 'Python Development (80h)', org: 'FIAP', year: '2026' },
  { title: tx('DevOps — série de 5 cursos', 'DevOps — 5-course series'), org: 'University of California, Davis', year: '2026' },
  { title: tx('Trilha AWS Certified Cloud Practitioner', 'AWS Certified Cloud Practitioner track'), org: 'Alura', year: '2026' },
  { title: tx('Padrões arquiteturais de software', 'Software architecture patterns'), org: 'Alura', year: '2026' },
];

const LANGS = [
  { name: tx('Português', 'Portuguese'), level: tx('Nativo', 'Native'), pct: 100 },
  { name: tx('Inglês', 'English'), level: tx('Avançado (C1)', 'Advanced (C1)'), pct: 88 },
  { name: tx('Espanhol', 'Spanish'), level: tx('Intermediário', 'Intermediate'), pct: 60 },
];

function Education() {
  return (
    <section className="edu wrap" id="formacao" aria-labelledby="edu-title">
      <div className="exp__head" data-reveal>
        <p className="eyebrow">{tx('Formação', 'Education')}</p>
        <h2 id="edu-title"><Words>{tx('Estudos, certificações e idiomas', 'Studies, certifications and languages')}</Words></h2>
      </div>
      <div className="edu__grid">
        <div className="edu__col" data-reveal>
          <h3>{tx('Formação', 'Education')}</h3>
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
          <h3>{tx('Idiomas', 'Languages')}</h3>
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
          <h3>{tx('Certificações', 'Certifications')}</h3>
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
const STEPS = EN
  ? [
      ['Understand', 'I talk to the client and to the people who use the system to understand the process and where it gets stuck.'],
      ['Specify', 'I turn the need into a clear spec: EDI messages, flows, screens and what each side needs.'],
      ['Build', 'I set up integrations, test with the partner and, when the problem is in the interface, design and prototype the fix.'],
      ['Follow through', 'I stay close through go-live and hypercare, monitor the flows and document everything for the team and the client.'],
    ]
  : [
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
          <h2 id="processo-title">{tx('Como eu trabalho', 'How I work')}</h2>
          <ul className="tools">
            {['EDI', 'ERPs', 'Nagios', 'SQL', tx('APIs REST', 'REST APIs'), 'Figma', 'React'].map((t) => (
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
        <ScrollHint p={p} label={tx('Role para ver as etapas', 'Scroll to see the steps')} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contato                                                             */
/* ------------------------------------------------------------------ */
function Contact() {
  return (
    <section className="contact" id="contato" aria-labelledby="contato-title">
      <div className="contact__marquee" aria-hidden="true">
        <div>
          {Array.from({ length: 6 }).map((_, n) => (
            <span key={n}>
              {tx('implementação', 'implementation')} <i>✦</i> edi <i>✦</i> ux/ui <i>✦</i>
            </span>
          ))}
        </div>
      </div>
      <div className="contact__card wrap" data-reveal>
        <p className="eyebrow">{tx('Contato', 'Contact')}</p>
        <h2 id="contato-title">
          Isabelly <em>Swiecik</em>
        </h2>
        <p>
          {tx(
            'Para oportunidades em implementação de projetos, integrações B2B e EDI, suporte técnico ou UX/UI, estes são os melhores canais.',
            'For opportunities in project implementation, B2B and EDI integrations, technical support or UX/UI, these are the best ways to reach me.'
          )}
        </p>
        <div className="contact__actions">
          <a className="btn btn--primary" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <a className="btn btn--ghost" href={EN ? CV_EN : CV_PT} download>
            <DownloadIcon /> {tx('Currículo (PT)', 'Resume (EN)')}
          </a>
          <a className="btn btn--ghost" href={EN ? CV_PT : CV_EN} download>
            <DownloadIcon /> {tx('Resume (EN)', 'Currículo (PT)')}
          </a>
          <a className="btn btn--ghost" href="https://www.linkedin.com/in/isabellyswiecik">
            LinkedIn
          </a>
          <a className="btn btn--ghost" href="https://github.com/isabellyvss">
            GitHub
          </a>
        </div>
      </div>
      <footer className="footer wrap">© 2026 Isabelly Swiecik · {tx('Feito com carinho em São Paulo', 'Made with care in São Paulo')}</footer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/* Abertura com contador + rolagem suave + botões magnéticos            */
/* ------------------------------------------------------------------ */
const calm = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Loader() {
  const seen = (() => {
    try {
      return sessionStorage.getItem('intro') === '1';
    } catch {
      return false;
    }
  })();
  const [n, setN] = useState(0);
  const [done, setDone] = useState(seen || calm());
  useEffect(() => {
    if (done) return undefined;
    const start = performance.now();
    let raf = 0;
    const tick = (t) => {
      const k = Math.min((t - start) / 1300, 1);
      setN(Math.round(100 * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setDone(true);
          try {
            sessionStorage.setItem('intro', '1');
          } catch {
            /* sem armazenamento */
          }
        }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [done]);
  if (done) return null;
  return (
    <div className={`loader ${n === 100 ? 'is-out' : ''}`} aria-hidden="true">
      <span className="loader__name">
        isabelly<i>.</i>
      </span>
      <span className="loader__num">{n}</span>
      <span className="loader__bar" style={{ transform: `scaleX(${n / 100})` }} />
    </div>
  );
}

function useSmoothScroll() {
  useEffect(() => {
    if (calm()) return undefined;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let raf = 0;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: 0 });
    };
    document.addEventListener('click', onClick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('click', onClick);
      lenis.destroy();
    };
  }, []);
}

function useMagnetic() {
  useEffect(() => {
    if (calm() || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const move = (e) => {
      const el = e.target.closest && e.target.closest('.btn, .nav__cta, .fab');
      document.querySelectorAll('.is-magnet').forEach((x) => {
        if (x !== el) {
          x.classList.remove('is-magnet');
          x.style.translate = '';
        }
      });
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
      el.classList.add('is-magnet');
      el.style.translate = `${x}px ${y}px`;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
}

function useHeroTilt() {
  useEffect(() => {
    if (calm() || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const move = (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      document.documentElement.style.setProperty('--mx', x.toFixed(3));
      document.documentElement.style.setProperty('--my', y.toFixed(3));
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
}

function CursorGlow() {
  const glow = useRef(null);
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    document.documentElement.classList.add('has-cursor');
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`;
      if (glow.current) glow.current.style.transform = `translate(${x}px, ${y}px)`;
      const hot = e.target.closest && e.target.closest('a, button');
      ring.current && ring.current.classList.toggle('is-hot', !!hot);
    };
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-cursor');
    };
  }, []);
  return (
    <>
      <div className="glow" ref={glow} aria-hidden="true" />
      <div className="cursor-ring" ref={ring} aria-hidden="true" />
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}


export default function App() {
  const bar = usePageProgress();
  useReveal();
  useSmoothScroll();
  useMagnetic();
  useHeroTilt();
  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <a className="skip" href="#cases">
        {tx('Pular para os projetos', 'Skip to projects')}
      </a>
      <Loader />
      <CursorGlow />
      <Hero />
      <main>
        <Marquee />
        <Manifesto />
        <Experience />
        <Projects />
        <Education />
        <Process />
        <Contact />
      </main>
    </>
  );
}
