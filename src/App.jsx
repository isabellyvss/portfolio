import { Fragment, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { useCountUp, usePageProgress, useReveal, useScrollProgress } from './hooks.js';

const EMAIL = 'swiecik01@gmail.com';
const WHATS = 'https://wa.me/5511958912670?text=' + encodeURIComponent('Oi, Isabelly! Vi seu portfólio e quero conversar.');
const WHATS_LABEL = '(11) 95891-2670';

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
            <a className="btn btn--ghost" href="/curriculo-isabelly-swiecik.pdf" download>
              <DownloadIcon /> Currículo
            </a>
            <a className="btn btn--ghost" href="/resume-isabelly-swiecik.pdf" download>
              <DownloadIcon /> Resume (EN)
            </a>
          </div>
        </div>

        <div className="hero__photo hero__in" style={{ '--d': '300ms' }}>
          <div className="blob blob--a" aria-hidden="true" />
          <div className="blob blob--b" aria-hidden="true" />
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

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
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

const TICKETS = [
  ['#1042', 'Parceiro sem receber DESADV'],
  ['#1043', 'Erro de layout no RND 004'],
  ['#1044', 'Novo fornecedor para configurar'],
  ['#1045', 'Fluxo parado no monitoramento'],
  ['#1046', 'Dúvida sobre etiqueta de embarque'],
];

function Manifesto() {
  const words = MANIFESTO.split(' ');
  const [ref, p] = useScrollProgress(words.length * 2);
  const lit = Math.round(p * words.length * 1.15);
  const solved = Math.min(TICKETS.length, Math.floor(p * (TICKETS.length + 1.2)));
  const count = Math.min(30, Math.round(p * 34));
  return (
    <section className="manifesto" id="manifesto" ref={ref} aria-label="Resumo">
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
            <span>Chamados de hoje</span>
            <strong>
              {count}
              <small>/30</small>
            </strong>
          </div>
          {TICKETS.map(([id, t], n) => (
            <div key={id} className={`ticket ${n < solved ? 'is-done' : ''}`} style={{ '--i': n }}>
              <span className="ticket__id">{id}</span>
              <span className="ticket__title">{t}</span>
              <span className="ticket__status">{n < solved ? 'Resolvido' : 'Aberto'}</span>
            </div>
          ))}
        </div>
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
    kind: 'Ferramenta B2B',
    title: 'EDI Inspector',
    text: 'Mensagens EDI chegam como um bloco de texto que só especialistas leem. A ferramenta separa, explica, valida e converte para JSON.',
    stack: 'React · EDIFACT · X12 · RND',
    live: 'https://edinspector.vercel.app',
    code: 'https://github.com/isabellyvss/edi-inspector',
    color: '#B9A7FF',
    steps: ['Cabeçalho identificado', 'Documento lido', 'Data traduzida', 'Mensagem validada'],
  },
  {
    id: 'muv',
    kind: 'App de viagem',
    title: 'Muv',
    text: 'Planejar viagem é abrir dezenas de abas. O Muv monta o roteiro com IA, mostra os lugares e leva direto para passagem e hotel.',
    stack: 'Java · Spring Boot · IA',
    code: 'https://github.com/isabellyvss/muv',
    color: '#8FD3C1',
    steps: ['Destino e dias', 'Roteiro gerado dia a dia', 'Viagem salva'],
  },
  {
    id: 'sessao',
    kind: 'Conceito de redesign',
    title: 'sessão.',
    text: 'No streaming, a gente gasta mais tempo escolhendo do que assistindo. Aqui você diz como quer se sentir e quanto tempo tem.',
    stack: 'React · Vite · UX/UI',
    live: 'https://sessao-alpha.vercel.app',
    code: 'https://github.com/isabellyvss/sessao',
    color: '#FFB86B',
    steps: ['Como quer se sentir', 'Quanto tempo tem', 'Uma sugestão, com o motivo'],
  },
];
const TOTAL_STEPS = PROJECTS.reduce((n, p) => n + p.steps.length, 0);

const SEGS = [
  { tag: 'UNH', raw: "UNH+1+DESADV:D:96A:UN'", name: 'Cabeçalho', desc: 'Tipo DESADV: o aviso de embarque que o fornecedor manda antes do caminhão sair.', color: '#B9A7FF' },
  { tag: 'BGM', raw: "BGM+351+000123+9'", name: 'Documento', desc: 'Número 000123, enviado como original.', color: '#8FD3C1' },
  { tag: 'DTM', raw: "DTM+137:20261207:102'", name: 'Data', desc: 'Emitido em 07/12/2026.', color: '#F3C98B' },
  { tag: 'UNT', raw: "UNT+4+1'", name: 'Fim', desc: '4 segmentos, batendo com o que veio.', color: '#FF9EC4' },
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
      <p className={`screen-ok ${k === 3 ? 'is-on' : ''}`}>✓ Mensagem válida · JSON gerado</p>
    </div>
  );
}

const DAYS = [
  ['Alfama e miradouros', 'Castelo de São Jorge de manhã, becos de Alfama à tarde.'],
  ['Belém', 'Torre, Mosteiro dos Jerónimos e os pastéis.'],
  ['Sintra', 'Trem cedo, Palácio da Pena e volta no fim da tarde.'],
];

function MuvScreen({ k }) {
  return (
    <div className="screen-muv">
      <div className="screen-muv__field">
        <span>Para onde?</span>
        <strong>Lisboa</strong>
        <span className="screen-muv__days">3 dias</span>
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
      <div className={`screen-muv__save ${k >= 2 ? 'is-saved' : ''}`}>{k >= 2 ? '✓ Viagem salva' : 'Salvar viagem'}</div>
    </div>
  );
}

function SessaoScreen({ k }) {
  return (
    <div className="screen-sessao">
      <strong className="screen-sessao__logo">
        sessão<i>.</i>
      </strong>
      <p>Como você quer se sentir hoje?</p>
      <div className="screen-sessao__chips">
        {['Rir', 'Chorar um pouco', 'Tensão', 'Desligar'].map((m, n) => (
          <em key={m} className={k >= 0 && n === 0 ? 'is-on' : ''}>
            {m}
          </em>
        ))}
      </div>
      <div className={`screen-sessao__time ${k >= 1 ? 'is-on' : ''}`}>
        <em className="is-on">30 min</em>
        <em>1 hora</em>
        <em>2h+</em>
      </div>
      <div className={`screen-sessao__pick ${k >= 2 ? 'is-on' : ''}`}>
        <span className="poster-mini">Pequenos Furtos</span>
        <div>
          <b>Pequenos Furtos</b>
          <small>Porque você quer rir e tem 30 min.</small>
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
          <p className="eyebrow">Projetos em destaque</p>
          <h2 id="projects-title" className="sr-only">
            Projetos em destaque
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
              {proj.live && <a href={proj.live}>Ver no ar →</a>}
              <a href={proj.code} className="muted">
                Código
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
    role: 'Analista de Suporte Júnior',
    org: 'Sintel S.A.',
    period: 'set/2024 – set/2026',
    items: [
      'Suporte técnico B2B com média de 20 a 30 chamados por dia, em português, inglês e espanhol.',
      'Monitoramento de integrações EDI e fluxos de dados B2B com Nagios.',
      'Reduzi o onboarding de novos parceiros de cerca de 1 mês para cerca de 2 semanas.',
    ],
  },
  {
    role: 'Analista de Suporte Trainee',
    org: 'Sintel S.A.',
    period: 'ago/2023 – set/2024',
    items: ['Atendimento a parceiros, análise de mensagens EDI e apoio às integrações com ERPs.'],
  },
];

function Experience() {
  const [ref] = useScrollProgress(100);
  return (
    <section className="exp wrap" id="experiencia" aria-labelledby="exp-title" ref={ref}>
      <div className="exp__head" data-reveal>
        <p className="eyebrow">Experiência</p>
        <h2 id="exp-title"><Words>Trajetória profissional</Words></h2>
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
        <h2 id="edu-title"><Words>Estudos, certificações e idiomas</Words></h2>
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
    <section className="contact" id="contato" aria-labelledby="contato-title">
      <div className="contact__marquee" aria-hidden="true">
        <div>
          {Array.from({ length: 6 }).map((_, n) => (
            <span key={n}>
              implementação <i>✦</i> edi <i>✦</i> ux/ui <i>✦</i>
            </span>
          ))}
        </div>
      </div>
      <div className="contact__card wrap" data-reveal>
        <p className="eyebrow">Contato</p>
        <h2 id="contato-title">
          Isabelly <em>Swiecik</em>
        </h2>
        <p>Para oportunidades em implementação de projetos, integrações B2B e EDI, suporte técnico ou UX/UI, estes são os melhores canais.</p>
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
          <a className="btn btn--ghost" href="/curriculo-isabelly-swiecik.pdf" download>
            <DownloadIcon /> Currículo (PT)
          </a>
          <a className="btn btn--ghost" href="/resume-isabelly-swiecik.pdf" download>
            <DownloadIcon /> Resume (EN)
          </a>
          <a className="btn btn--ghost" href="https://www.linkedin.com/in/isabellyswiecik">
            LinkedIn
          </a>
          <a className="btn btn--ghost" href="https://github.com/isabellyvss">
            GitHub
          </a>
        </div>
      </div>
      <footer className="footer wrap">© 2026 Isabelly Swiecik · Feito com carinho em São Paulo</footer>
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
  useSmoothScroll();
  useMagnetic();
  useHeroTilt();
  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <a className="skip" href="#cases">
        Pular para os cases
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
      <FloatingWhats />
    </>
  );
}
