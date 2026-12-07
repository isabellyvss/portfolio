# Isabelly Swiecik — Portfólio e currículo

Implementação de projetos, integrações B2B e EDI, e UX/UI. Site com narrativa de scroll: as seções ficam paradas na tela enquanto o conteúdo vai abrindo.

**[Ver o site no ar](https://SEU-LINK.vercel.app)** · [LinkedIn](https://www.linkedin.com/in/isabellyswiecik) · swiecik01@gmail.com · [WhatsApp](https://wa.me/5511958912670)

![Abertura do portfólio](./docs/abertura.png)

## O que acontece quando você rola

| Seção | Efeito |
|---|---|
| Abertura | Nome, cargo e resumo entram linha por linha; a foto sobe girando com selos flutuando (parallax). |
| Faixa | Duas fileiras de habilidades passando sem parar, em sentidos opostos. |
| Resumo | A frase fica parada e acende palavra por palavra. |
| Experiência | Cargos na Sintel com conquistas e números que contam até o valor. |
| Cases | A rolagem vertical vira horizontal: os três cases deslizam de lado. |
| EDI por dentro | A mensagem EDI abre um segmento por vez, com a explicação de cada um. |
| Formação | Estudos, certificações e idiomas com barras que se preenchem. |
| Processo | A linha do tempo se desenha e cada passo acende. |
| Projetos pessoais | Cards que inclinam e acendem seguindo o mouse. |
| Contato | O card cresce na tela, com WhatsApp, e-mail e botão de copiar. Um botão do WhatsApp flutua depois da abertura. |

| Cases | EDI por dentro |
|---|---|
| ![Cases na horizontal](./docs/cases.png) | ![Segmentos abrindo](./docs/edi.png) |

## Cases

- **EDI Inspector**: ferramenta que torna mensagens EDI legíveis. [No ar](https://edinspector.vercel.app) · [Código](https://github.com/isabellyvss/edi-inspector)
- **Muv**: planejador de viagens com roteiro por IA. [Código](https://github.com/isabellyvss/muv)
- **sessão.**: conceito de streaming que acaba com a indecisão. [No ar](https://sessao-alpha.vercel.app) · [Código](https://github.com/isabellyvss/sessao)

## Acessibilidade

- Respeita `prefers-reduced-motion`: com menos movimento, tudo aparece direto, sem animação.
- Link "Pular para os cases" para quem navega pelo teclado.
- Contraste alto, títulos em ordem e botões reais.

## Tecnologias

React 18 · Vite · CSS puro · `IntersectionObserver` e `requestAnimationFrame` para os efeitos de scroll (sem bibliotecas de animação).

## Rodar no seu computador

```bash
npm install
npm run dev
```

## Publicar na Vercel

1. Na Vercel, clique em **Add New → Project** e importe este repositório.
2. Clique em **Deploy** (a Vercel reconhece o Vite sozinha).
3. Troque o `SEU-LINK` lá em cima pelo endereço gerado.

## Onde mexer

- **Textos:** `src/App.jsx` — experiência em `JOBS`, formação em `EDUCATION`, certificações em `CERTS`, idiomas em `LANGS`, cases em `CASES`, projetos pessoais em `LAB`, resumo em `MANIFESTO`.
- **Foto:** troque `public/isabelly.jpg`.
- **Cores e fontes:** começo do `src/styles.css` (variáveis em `:root`).
- **Velocidade dos efeitos:** a altura de cada seção no CSS (`.manifesto`, `.cases`, `.story`, `.process`). Quanto mais alta, mais devagar.
