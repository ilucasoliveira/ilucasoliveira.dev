# Lucas de Oliveira | Portfólio

Portfólio em React feito no curso Full Stack Python da EBAC. Mostra quem eu sou como desenvolvedor back-end Python júnior, os projetos que mais representam o meu trabalho, a minha trajetória, as tecnologias que uso e um jeito rápido de falar comigo.

**Versão online:** https://ilucasoliveira.github.io/portfolio-full-stack-ebac/ (em inglês: [/en/](https://ilucasoliveira.github.io/portfolio-full-stack-ebac/en/))

**Site pessoal:** https://ilucasoliveira.dev

## O que tem no site

1. **Sobre mim:** cargo, resumo, disponibilidade e três provas clicáveis logo na primeira tela (site no ar, demonstração e testes com CI), mais os fatos rápidos que um recrutador procura.
2. **Projetos:** três projetos pessoais em destaque, mais três projetos de back-end e, num grupo fechado, quatro projetos de front-end do curso. Cada projeto abre uma janela com capturas de tela ou diagramas, decisões técnicas, tecnologias e links. Links de APIs hospedadas no Render avisam que a primeira abertura pode demorar.
3. **Trajetória:** experiência em qualidade de dados e formação.
4. **Habilidades:** tecnologias agrupadas por área. Cada uma é um link para o projeto onde dá para ver o uso.
5. **Contato:** e-mail (com botão de copiar), LinkedIn, GitHub, currículo em PDF e um formulário.

Também tem versão em inglês, tema claro e escuro (a escolha fica salva no navegador), menu que acompanha a rolagem, menu próprio no celular, navegação completa por teclado e imagem de pré-visualização para links compartilhados.

## Projetos apresentados

### Em destaque

| Projeto | O que faz | Tecnologias | Links |
| --- | --- | --- | --- |
| BeyondPy | Plataforma para aprender Python fazendo, com exercícios corrigidos no próprio navegador e revisão espaçada. | Python, FastAPI, PostgreSQL, WebAssembly, Pyodide, PGlite | [Site](https://beyondpy.com) · [Vitrine do código](https://github.com/ilucasoliveira/beyondpy-showcase) |
| MySoundPrint | Transforma o histórico do Spotify em estatísticas pessoais. | FastAPI, PostgreSQL, Redis, OAuth2, React, TypeScript | [Demo](https://mysoundprint.vercel.app/demo) · [API](https://github.com/ilucasoliveira/mysoundprint-api) · [Web](https://github.com/ilucasoliveira/mysoundprint-web) |
| My Own BookShelf | Biblioteca pessoal full stack, com estante própria para cada conta. | FastAPI, PostgreSQL, Supabase, React, PWA, Playwright | [Site](https://my-own-bookshelf.vercel.app) · [API](https://github.com/ilucasoliveira/personal-library-api) · [Front-end](https://github.com/ilucasoliveira/personal-library-frontend) |

### Mais projetos de back-end

| Projeto | O que faz | Tecnologias | Links |
| --- | --- | --- | --- |
| Pokédex API e Rota151 (projeto final EBAC) | API com CRUD, importação da PokéAPI, cache e autenticação, mais a interface que consome a API. | FastAPI, PostgreSQL, Redis, JWT, Alembic, pytest | [Rota151](https://rota151-9ykf.onrender.com) · [Código](https://github.com/ilucasoliveira/pokedex-api) |
| Portfolio Tracker (em evolução) | API de carteira de investimentos que calcula posição, preço médio e lucro com cotações da B3. | FastAPI, SQLAlchemy async, PostgreSQL, Redis, JWT, Docker | [Documentação](https://portfolio-tracker-api-ojc3.onrender.com/docs) · [Código](https://github.com/ilucasoliveira/portfolio-tracker-api) |
| Gerenciador de Livros (EBAC) | API que ganhou cache, filas, eventos e logs centralizados a cada módulo. | FastAPI, PostgreSQL, Redis, Celery, Kafka, ELK, Docker Compose | [Código](https://github.com/ilucasoliveira/gerenciador-de-livros-em-python) |

### Front-end do curso EBAC

| Projeto | O que faz | Tecnologias | Links |
| --- | --- | --- | --- |
| Mesa de Casa | Sistema de pedidos com três aplicações React montadas numa tela só. | React, Next.js, Module Federation, Webpack 5 | [Código](https://github.com/ilucasoliveira/pedidos-microfrontends) |
| Bora | Portal de viagens com quatro destinos brasileiros. | Next.js, TypeScript, CSS Modules | [Código](https://github.com/ilucasoliveira/portal-viagens) |
| Todo React | Lista de tarefas com filtros, contadores e barra de progresso. | React, Context API, Vitest | [Código](https://github.com/ilucasoliveira/todo-react-avancado) |
| Diário de Bordo | Diário instalável que funciona sem internet. | JavaScript, PWA, Lighthouse | [Código](https://github.com/ilucasoliveira/diario-de-bordo-pwa) |

## Rodar localmente

Precisa de Node.js 22.12 ou superior e npm.

```sh
git clone https://github.com/ilucasoliveira/portfolio-full-stack-ebac.git
cd portfolio-full-stack-ebac
npm ci
npm run dev
```

Abra o endereço que o Vite mostrar, normalmente http://localhost:5173. Não há variáveis de ambiente nem serviços externos para configurar.

Para conferir o código com o ESLint:

```sh
npm run lint
```

Para gerar e conferir a versão de produção:

```sh
npm run build
npm run preview
```

O build vai para a pasta `dist/`, e o preview serve essa pasta em http://localhost:4173 (a versão em inglês fica em http://localhost:4173/en/).

## Tecnologias do portfólio

- React 19 e Vite 7
- CSS Modules, um arquivo de estilo por componente
- Ícones Lucide e fontes Manrope e JetBrains Mono servidas pelo próprio site (Fontsource)
- ESLint, rodando no CI a cada pull request e antes de cada deploy
- Deploy automático no GitHub Pages com GitHub Actions

## Estrutura

```text
src/
  App.jsx                 monta as cinco seções, o cabeçalho e o rodapé
  i18n/                   idioma da página e textos fixos da interface (PT e EN)
  global.css              fontes, cores dos temas claro e escuro, estilos base
  data/                   todo o conteúdo do site, separado da interface
    profile.js            dados pessoais, contatos, provas, experiência e formação
    projects.js           projetos em destaque, de back-end e de front-end
    skills.js             habilidades por área, cada uma ligada a um projeto
    sections.js           ids e títulos das seções (usados no menu)
  hooks/
    useTheme.js           tema claro ou escuro, salvo no navegador
    useCurrentSection.js  descobre qual seção está na tela para marcar o menu
  components/
    layout/               cabeçalho com menu e rodapé
    ui/                   peças reaproveitadas: Section, TagList, Badge
    about/                Sobre mim e Trajetória
    projects/             destaques, cards, grupo fechado, janela de detalhes e galeria
    skills/               Habilidades
    contact/              canais de contato e formulário
en/index.html             página em inglês (mesmo código, outro <html lang>)
public/images/            foto e imagens dos projetos
public/og-image*.png      imagens de pré-visualização para links compartilhados
```

Para adicionar um projeto, basta incluir um objeto em `src/data/projects.js`, com os textos em `{ pt, en }`. O card e a janela de detalhes aparecem sozinhos.

## Versão em inglês

São duas páginas HTML (`index.html` e `en/index.html`) que carregam o mesmo React. O idioma vem do atributo `lang` da página, e os textos ficam lado a lado nos dados, como `{ pt: 'Projetos', en: 'Projects' }`. A função `localize` em `src/i18n/index.js` escolhe a língua certa. As duas páginas têm título, descrição, link canônico e `hreflang` próprios.

## Formulário de contato

O site é estático, então o formulário não depende de servidor. Ele valida nome, e-mail e mensagem e, ao enviar, abre o aplicativo de e-mail de quem está visitando com a mensagem pronta para mim.

## Deploy no GitHub Pages

O arquivo `.github/workflows/deploy.yml` roda o lint, gera o build e publica o site a cada push na branch `main`. O `.github/workflows/ci.yml` faz o mesmo lint e build em cada pull request, sem publicar.

1. No repositório, abra **Settings > Pages**.
2. Em **Build and deployment > Source**, escolha **GitHub Actions**.
3. Faça o push. A aba **Actions** mostra o deploy, e o site fica em `https://ilucasoliveira.github.io/portfolio-full-stack-ebac/`.

O `vite.config.js` usa `base: './'`, então o site funciona em qualquer nome de repositório sem mudar nada.

## Créditos

- Foto do [Rio de Janeiro, Botafogo e Pão de Açúcar](https://commons.wikimedia.org/wiki/File:Rio-panorama-Botafogo-Sugarloaf.jpg) de Acediscovery, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), usada na prévia do projeto Bora.
- Diagramas de arquitetura e capturas de tela dos meus próprios repositórios. As imagens dos projetos de API marcadas como ilustração foram feitas a partir do código de cada projeto.
- Ícones [Lucide](https://lucide.dev) e fontes [Manrope](https://fontsource.org/fonts/manrope) e [JetBrains Mono](https://fontsource.org/fonts/jetbrains-mono) via Fontsource.
