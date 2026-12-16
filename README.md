# Lucas de Oliveira | Portfólio

Portfólio em React feito no curso Full Stack Python da EBAC. Reúne quem eu sou, os projetos que mais representam o meu trabalho, as tecnologias que uso e um jeito rápido de falar comigo.

**Versão online:** https://ilucasoliveira.github.io/portfolio-full-stack-ebac/

## O que tem no site

1. **Sobre mim:** resumo profissional, foto, disponibilidade, experiência e formação.
2. **Projetos:** quatro projetos pessoais em destaque e seis projetos do curso, com filtro por área (back-end e front-end). Cada projeto abre uma janela com capturas de tela ou diagramas, decisões técnicas, tecnologias e links para a demo, a documentação da API e o código.
3. **Habilidades:** tecnologias agrupadas por área, todas usadas nos projetos acima.
4. **Contato:** e-mail, LinkedIn, GitHub, currículo em PDF e um formulário.

Também tem tema claro e escuro (a escolha fica salva no navegador), menu que acompanha a rolagem, menu próprio no celular e navegação completa por teclado.

## Projetos apresentados

### Pessoais

| Projeto | O que faz | Tecnologias | Links |
| --- | --- | --- | --- |
| BeyondPy | Plataforma para aprender Python fazendo, com exercícios corrigidos no próprio navegador e revisão espaçada. | Python, FastAPI, PostgreSQL, WebAssembly, Pyodide, PGlite | [Site](https://beyondpy.com) · [Vitrine do código](https://github.com/ilucasoliveira/beyondpy-showcase) |
| MySoundPrint | Transforma o histórico do Spotify em estatísticas pessoais. | FastAPI, PostgreSQL, Redis, OAuth2, React, TypeScript | [Demo](https://mysoundprint.vercel.app/demo) · [API](https://github.com/ilucasoliveira/mysoundprint-api) · [Web](https://github.com/ilucasoliveira/mysoundprint-web) |
| Portfolio Tracker | API de carteira de investimentos que calcula posição, preço médio e lucro com cotações da B3. | FastAPI, SQLAlchemy async, PostgreSQL, Redis, JWT, Docker | [Documentação](https://portfolio-tracker-api-ojc3.onrender.com/docs) · [Código](https://github.com/ilucasoliveira/portfolio-tracker-api) |
| My Own BookShelf | Biblioteca pessoal full stack, com estante própria para cada conta. | FastAPI, PostgreSQL, Supabase, React, PWA, Playwright | [Site](https://my-own-bookshelf.vercel.app) · [API](https://github.com/ilucasoliveira/personal-library-api) · [Front-end](https://github.com/ilucasoliveira/personal-library-frontend) |

### Do curso EBAC

| Projeto | O que faz | Tecnologias | Links |
| --- | --- | --- | --- |
| Pokédex API e Rota151 | API com CRUD, importação da PokéAPI, cache e autenticação, mais a interface que consome a API. | FastAPI, PostgreSQL, Redis, JWT, Alembic, pytest | [Rota151](https://rota151-9ykf.onrender.com) · [Código](https://github.com/ilucasoliveira/pokedex-api) |
| Gerenciador de Livros | API que ganhou cache, filas, eventos e logs centralizados a cada módulo. | FastAPI, PostgreSQL, Redis, Celery, Kafka, ELK, Docker Compose | [Código](https://github.com/ilucasoliveira/gerenciador-de-livros-em-python) |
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

Para gerar e conferir a versão de produção:

```sh
npm run build
npm run preview
```

O build vai para a pasta `dist/`, e o preview serve essa pasta em http://localhost:4173.

## Tecnologias do portfólio

- React 19 e Vite 7
- CSS Modules, um arquivo de estilo por componente
- Ícones Lucide e fontes Manrope e JetBrains Mono servidas pelo próprio site (Fontsource)
- Deploy automático no GitHub Pages com GitHub Actions

## Estrutura

```text
src/
  App.jsx                 monta as quatro seções, o cabeçalho e o rodapé
  global.css              fontes, cores dos temas claro e escuro, estilos base
  data/                   todo o conteúdo do site, separado da interface
    profile.js            dados pessoais, contatos, experiência e formação
    projects.js           projetos pessoais e do curso
    skills.js             habilidades por área
    sections.js           ids e títulos das seções (usados no menu)
  hooks/
    useTheme.js           tema claro ou escuro, salvo no navegador
    useCurrentSection.js  descobre qual seção está na tela para marcar o menu
  components/
    layout/               cabeçalho com menu e rodapé
    ui/                   peças reaproveitadas: Section, TagList, Badge
    about/                Sobre mim
    projects/             destaques, cards, filtros, janela de detalhes e galeria
    skills/               Habilidades
    contact/              canais de contato e formulário
public/images/            foto e imagens dos projetos
```

Para adicionar um projeto, basta incluir um objeto em `src/data/projects.js`. O card, o filtro e a janela de detalhes aparecem sozinhos.

## Formulário de contato

O site é estático, então o formulário não depende de servidor. Ele valida nome, e-mail e mensagem e, ao enviar, abre o aplicativo de e-mail de quem está visitando com a mensagem pronta para mim.

## Deploy no GitHub Pages

O arquivo `.github/workflows/deploy.yml` publica o site a cada push na branch `main`.

1. No repositório, abra **Settings > Pages**.
2. Em **Build and deployment > Source**, escolha **GitHub Actions**.
3. Faça o push. A aba **Actions** mostra o deploy, e o site fica em `https://ilucasoliveira.github.io/portfolio-full-stack-ebac/`.

O `vite.config.js` usa `base: './'`, então o site funciona em qualquer nome de repositório sem mudar nada.

## Créditos

- Foto do [Rio de Janeiro, Botafogo e Pão de Açúcar](https://commons.wikimedia.org/wiki/File:Rio-panorama-Botafogo-Sugarloaf.jpg) de Acediscovery, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), usada na prévia do projeto Bora.
- Diagramas de arquitetura e capturas de tela dos meus próprios repositórios. As imagens dos projetos de API marcadas como ilustração foram feitas a partir do código de cada projeto.
- Ícones [Lucide](https://lucide.dev) e fontes [Manrope](https://fontsource.org/fonts/manrope) e [JetBrains Mono](https://fontsource.org/fonts/jetbrains-mono) via Fontsource.
