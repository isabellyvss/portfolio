# Isabelly Swiecik — estudos e projetos

Meu espaço de estudos e projetos pessoais de front-end e UX/UI. O site tem narrativa de scroll: algumas seções ficam paradas na tela enquanto o conteúdo vai abrindo.

**[Ver o site no ar](https://isabellyswiecik.vercel.app)** · [LinkedIn](https://www.linkedin.com/in/isabellyswiecik) · [GitHub](https://github.com/isabellyvss)

![Abertura do site](./docs/abertura.png)

## O que acontece quando você rola

| Seção | O que acontece |
|---|---|
| Abertura | Nome e resumo entram linha por linha; a foto sobe com selos flutuando. |
| Faixa | Duas fileiras com o que eu estudo, passando em sentidos opostos. |
| Sobre mim | A frase fica parada e acende palavra por palavra. |
| Projetos | Uma tela fica parada e cada projeto abre passo a passo: o Muv monta o roteiro dia a dia e o sessão. escolhe a sugestão. |
| Formação | Estudos, certificações e idiomas. |
| Links | E-mail, LinkedIn e GitHub. |

| Projetos abrindo | Formação |
|---|---|
| ![Projetos](./docs/projetos.png) | ![Formação](./docs/formacao.png) |

<img src="./docs/celular.png" alt="O site aberto no celular" width="280" />

## Projetos

- **Muv**: planejador de viagens com roteiro por IA. [Código](https://github.com/isabellyvss/muv)
- **sessão.**: conceito de streaming para quem passa mais tempo escolhendo do que assistindo. [No ar](https://sessao-alpha.vercel.app) · [Código](https://github.com/isabellyvss/sessao)

## Acessibilidade

- Respeita `prefers-reduced-motion`: com menos movimento, tudo aparece direto, sem animação.
- Link "Pular para os projetos" para quem navega pelo teclado.
- Contraste alto, títulos em ordem e botões reais.

## Tecnologias

React 18 · Vite · CSS puro · `IntersectionObserver` e `requestAnimationFrame` para os efeitos de scroll · Lenis para a rolagem suave.

## Rodar no seu computador

```bash
npm install
npm run dev
```

## Prévia do link

`public/og.png` é a imagem que aparece quando o link é compartilhado no LinkedIn ou no WhatsApp. Ela sai do molde `tools/og.html`. Para gerar de novo depois de mexer no molde:

```bash
npm install --no-save playwright
npx playwright install chromium
node tools/build_og.mjs
```

O `index.html` aponta para o endereço completo da imagem (com `?v=2` no fim), porque as redes só leem endereço completo e guardam a imagem antiga por um tempo. Se trocar a imagem, aumente esse número.

## Onde mexer

- **Textos:** `src/App.jsx`. Projetos em `PROJECTS`, formação em `EDUCATION`, certificações em `CERTS`, idiomas em `LANGS`, frase do "sobre mim" em `MANIFESTO`.
- **Foto:** troque `public/isabelly.jpg`.
- **Cores e fontes:** começo do `src/styles.css` (variáveis em `:root`).
- **Velocidade dos efeitos:** a altura de cada seção no CSS (`.manifesto`, `.projects`). Quanto mais alta, mais devagar.

## Idiomas

O site tem versão em português e em inglês. O endereço `/en` abre direto em inglês. Sem isso, o site usa a última escolha da pessoa ou o idioma do navegador. O botão EN/PT no menu troca de idioma. Os textos ficam no `src/App.jsx`, cada um com as duas versões em `tx('português', 'english')`.
