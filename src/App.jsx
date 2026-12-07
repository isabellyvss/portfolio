import { useEffect, useRef, useState } from 'react';
import { useCountUp, usePageProgress, useReveal, useScrollProgress } from './hooks.js';

const EMAIL = 'swiecik01@gmail.com';

/* ------------------------------------------------------------------ */
/* Abertura                                                            */
/* ------------------------------------------------------------------ */
const WORDS = ['simples.', 'bonitos.', 'humanos.'];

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
          <a href="#sobre">Sobre</a>
          <a href="#processo">Processo</a>
          <a href="#contato">Contato</a>
        </div>
      </nav>

      <div className="hero__body wrap">
        <p className="pill hero__in" style={{ '--d': '0ms' }}>
          <span className="pill__dot" /> UX/UI Designer · aberta a oportunidades
        </p>
        <h1 className="hero__title">
          <span className="hero__line hero__in" style={{ '--d': '100ms' }}>Desenho sistemas</span>
          <span className="hero__line hero__in" style={{ '--d': '200ms' }}>complexos que</span>
          <span className="hero__line hero__in" style={{ '--d': '300ms' }}>
            parecem{' '}
            <span className="hero__word" key={i}>
              {WORDS[i]}
            </span>
          </span>
        </h1>
        <p className="hero__sub hero__in" style={{ '--d': '450ms' }}>
          Sou Isabelly. Venho de 3 anos em integrações B2B e EDI no setor automotivo, e uso esse olhar técnico para
          criar interfaces que pensam primeiro em quem vai usar.
        </p>
        <div className="hero__cta hero__in" style={{ '--d': '600ms' }}>
          <a className="btn btn--primary" href="#cases">
            Ver cases
          </a>
          <a className="btn btn--ghost" href="#contato">
            Falar comigo
          </a>
        </div>
      </div>

      <div className="hero__shapes" aria-hidden="true">
        <div className="shape shape--card">
          <i />
          <b />
          <span>
            <em />
            <em />
          </span>
          <strong />
        </div>
        <div className="shape shape--ring" />
        <div className="shape shape--dot" />
      </div>

      <a className="scroll-hint" href="#manifesto" aria-label="Rolar para baixo">
        <span />
      </a>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Manifesto: as palavras acendem conforme você rola                    */
/* ------------------------------------------------------------------ */
const MANIFESTO =
  'Passei anos do outro lado do sistema, ouvindo quem travava numa tela confusa. Hoje eu desenho para que ninguém precise ligar pro suporte.';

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
          <h2 id="cases-title">Cases selecionados</h2>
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
          <h2 id="story-title">De um bloco ilegível a uma mensagem que qualquer um entende.</h2>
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
          Sobre mim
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
          <h2 id="processo-title">Como eu trabalho</h2>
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
          Vamos criar algo que as pessoas <em>gostem</em> de usar?
        </h2>
        <p>Aberta a oportunidades em UX/UI e Product Design.</p>
        <div className="contact__actions">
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
export default function App() {
  const bar = usePageProgress();
  useReveal();
  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <a className="skip" href="#cases">
        Pular para os cases
      </a>
      <Hero />
      <main>
        <Manifesto />
        <Cases />
        <EdiStory />
        <About />
        <Process />
        <Contact />
      </main>
    </>
  );
}
