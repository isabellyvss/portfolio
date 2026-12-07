# Isabelly Swiecik — Portfólio de UX/UI

Site de portfólio com narrativa de scroll: as seções ficam paradas na tela enquanto o conteúdo vai abrindo.

**[Ver o site no ar](https://SEU-LINK.vercel.app)** · [LinkedIn](https://www.linkedin.com/in/isabellyswiecik) · swiecik01@gmail.com

![Abertura do portfólio](./docs/abertura.png)

## O que acontece quando você rola

| Seção | Efeito |
|---|---|
| Abertura | O título entra linha por linha, a palavra final troca sozinha e as formas sobem em velocidades diferentes (parallax). |
| Manifesto | A frase fica parada e acende palavra por palavra. |
| Cases | A rolagem vertical vira horizontal: os três cases deslizam de lado. |
| EDI por dentro | A mensagem EDI abre um segmento por vez, com a explicação de cada um. |
| Sobre | Os números contam até o valor quando aparecem. |
| Processo | A linha do tempo se desenha e cada passo acende. |
| Contato | O card cresce na tela, com botão para copiar o e-mail. |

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

- **Textos e cases:** `src/App.jsx` (lista `CASES`, frase `MANIFESTO`, passos `STEPS`).
- **Cores e fontes:** começo do `src/styles.css` (variáveis em `:root`).
- **Velocidade dos efeitos:** a altura de cada seção no CSS (`.manifesto`, `.cases`, `.story`, `.process`). Quanto mais alta, mais devagar.
