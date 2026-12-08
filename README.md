# Isabelly Swiecik — Portfólio e currículo

Implementação de projetos, integrações B2B e EDI, e UX/UI. Site com narrativa de scroll: as seções ficam paradas na tela enquanto o conteúdo vai abrindo.

**[Ver o site no ar](https://isabellyswiecik.vercel.app)** · [LinkedIn](https://www.linkedin.com/in/isabellyswiecik) · swiecik01@gmail.com

![Abertura do portfólio](./docs/abertura.png)

## O que acontece quando você rola

| Seção | Efeito |
|---|---|
| Abertura | Nome, cargo e resumo entram linha por linha; a foto sobe girando com selos flutuando (parallax). |
| Faixa | Duas fileiras de habilidades passando sem parar, em sentidos opostos. |
| Resumo | A frase fica parada e acende palavra por palavra. |
| Experiência | Cargos na Sintel com conquistas e números que contam até o valor. |
| Projetos | Uma tela fica parada e cada projeto abre passo a passo: o EDI separa os segmentos, o Muv monta o roteiro dia a dia e o sessão. escolhe a sugestão. |
| Formação | Estudos, certificações e idiomas com barras que se preenchem. |
| Processo | A linha do tempo se desenha e cada passo acende. |
| Contato | O card cresce na tela, com e-mail, currículos, LinkedIn e GitHub. |

| EDI Inspector abrindo | sessão. abrindo |
|---|---|
| ![EDI Inspector](./docs/cases.png) | ![sessão.](./docs/edi.png) |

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

## Currículos

Quatro versões, todas no padrão ATS (uma coluna, títulos padrão, texto selecionável e sem imagens):

- `curriculo-isabelly-swiecik.pdf` e `resume-isabelly-swiecik.pdf`: foco em implementação, EDI e suporte (PT-BR em A4, EN-US em Letter). São os que o site oferece.
- `curriculo-ux-isabelly-swiecik.pdf` e `resume-ux-isabelly-swiecik.pdf`: foco em UX/UI e front-end, para vagas de design.

Eles seguem o padrão ATS: uma coluna, títulos padrão, texto selecionável e sem imagens. Para gerar de novo depois de editar `tools/build_cv.py`:

```bash
pip install reportlab
python tools/build_cv.py public
```

## Prévia do link

`public/og.png` é a imagem que aparece quando o link é compartilhado. O `index.html` aponta para o endereço completo da imagem, porque WhatsApp e LinkedIn só leem endereço completo. Se o domínio mudar, atualize `og:image` e `og:url`.

## Onde mexer

- **Textos:** `src/App.jsx` — experiência em `JOBS`, formação em `EDUCATION`, certificações em `CERTS`, idiomas em `LANGS`, cases em `CASES`, resumo em `MANIFESTO`.
- **Foto:** troque `public/isabelly.jpg`.
- **Cores e fontes:** começo do `src/styles.css` (variáveis em `:root`).
- **Velocidade dos efeitos:** a altura de cada seção no CSS (`.manifesto`, `.projects`, `.process`). Quanto mais alta, mais devagar.

## Idiomas

O site tem versão em português e em inglês. O endereço `/en` abre direto em inglês (bom para mandar a recrutadores de fora). Sem isso, o site usa a última escolha da pessoa ou o idioma do navegador. O botão EN/PT no menu troca de idioma. Os textos ficam no `src/App.jsx`, cada um com as duas versões em `tx('português', 'english')`.
