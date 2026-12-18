import { localize } from '../i18n'

// Projetos exibidos no portfólio.
//
// Formato de cada projeto:
//   group       'destaque' (os 4 primeiros), 'backend' (mais projetos de back-end)
//               ou 'frontend' (projetos de front-end do curso, num grupo fechado)
//   origin      'pessoal' ou 'curso' (EBAC)
//   summary     uma frase: o que o projeto faz
//   metrics     números que mostram o tamanho do trabalho (opcional)
//   decisions   decisões técnicas que eu defenderia numa entrevista
//   tags        tecnologias usadas
//   links       demonstração, documentação e código
//   images      capturas de tela ou ilustrações; caption diz qual é qual
//
// Textos com { pt, en } aparecem no idioma da página.

const gh = 'https://github.com/ilucasoliveira/'
const course = { pt: 'Curso EBAC', en: 'EBAC course' }

export const projects = localize([
  {
    id: 'beyondpy',
    group: 'destaque',
    origin: 'pessoal',
    area: 'Full stack',
    title: 'BeyondPy',
    badges: [{ pt: 'No ar', en: 'Live' }, { pt: 'Feito sozinho', en: 'Solo project' }],
    summary: {
      pt: 'Plataforma para aprender Python fazendo: aulas curtas, exercícios corrigidos no navegador e revisão espaçada, do primeiro print até SQL, FastAPI, Docker, Kafka e AWS.',
      en: 'A platform to learn Python by doing: short lessons, exercises graded in the browser and spaced review, from the first print to SQL, FastAPI, Docker, Kafka and AWS.',
    },
    metrics: [
      { value: '561', label: { pt: 'aulas', en: 'lessons' } },
      { value: { pt: '1.148', en: '1,148' }, label: { pt: 'exercícios corrigidos', en: 'graded exercises' } },
      { value: { pt: '4 mil+', en: '4,000+' }, label: { pt: 'mutantes que os testes rejeitam', en: 'mutants the tests reject' } },
      { value: { pt: '16 mil+', en: '16,000+' }, label: { pt: 'testes automatizados', en: 'automated tests' } },
    ],
    metricsDate: { pt: 'Números de dez/2026.', en: 'Numbers as of Dec 2026.' },
    decisions: [
      {
        pt: 'O servidor nunca executa o código do aluno: Python (Pyodide) e PostgreSQL (PGlite) rodam no navegador em WebAssembly, e o servidor só guarda o resultado.',
        en: 'The server never runs student code: Python (Pyodide) and PostgreSQL (PGlite) run in the browser on WebAssembly, and the server only stores the result.',
      },
      {
        pt: 'Cada exercício prova os próprios testes: respostas erradas típicas, os mutantes, que o CI comprova que os testes rejeitam.',
        en: 'Every exercise proves its own tests: typical wrong answers, the mutants, which CI confirms the tests reject.',
      },
      {
        pt: 'O isolamento entre contas não depende de lembrar: um evento do SQLAlchemy adiciona o filtro de usuário a toda consulta.',
        en: 'Account isolation does not depend on remembering: a SQLAlchemy event adds the user filter to every query.',
      },
      {
        pt: 'Acessível por padrão: linguagem literal, WCAG 2.2 AA, e a pessoa controla tema, tamanho da fonte e animações.',
        en: 'Accessible by default: literal language, WCAG 2.2 AA, and people control theme, font size and animations.',
      },
    ],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'WebAssembly', 'Pyodide', 'PGlite'],
    links: [
      { type: 'demo', label: { pt: 'Acessar o site', en: 'Visit the site' }, href: 'https://beyondpy.com' },
      { type: 'code', label: { pt: 'Vitrine técnica', en: 'Technical showcase' }, href: gh + 'beyondpy-showcase' },
    ],
    note: {
      pt: 'O código-fonte é privado. A vitrine técnica mostra arquitetura, decisões e trechos de código.',
      en: 'The source code is private. The technical showcase covers architecture, decisions and code excerpts.',
    },
    images: [
      { src: './images/projects/beyondpy.webp', alt: { pt: 'Página inicial do BeyondPy com a cobra mascote e as 13 matérias', en: 'BeyondPy home page with the snake mascot and the 13 subjects' }, caption: { pt: 'Captura de tela da página inicial', en: 'Screenshot of the home page' } },
      { src: './images/projects/beyondpy-exercicio.webp', alt: { pt: 'Exercício de Python com os 7 testes aprovados', en: 'Python exercise with all 7 tests passing' }, caption: { pt: 'Captura de tela de um exercício corrigido no navegador', en: 'Screenshot of an exercise graded in the browser' } },
      { src: './images/projects/beyondpy-arquitetura.webp', alt: { pt: 'Arquitetura: o navegador roda Pyodide e PGlite em Web Workers e envia só o resultado para a API em FastAPI, que grava no PostgreSQL', en: 'Architecture: the browser runs Pyodide and PGlite in Web Workers and sends only the result to the FastAPI API, which writes to PostgreSQL' }, caption: { pt: 'Diagrama da arquitetura', en: 'Architecture diagram' } },
    ],
  },
  {
    id: 'mysoundprint',
    group: 'destaque',
    origin: 'pessoal',
    area: 'Full stack',
    title: 'MySoundPrint',
    badges: [{ pt: 'No ar', en: 'Live' }, { pt: 'Demonstração sem login', en: 'Demo without login' }],
    summary: {
      pt: 'Transforma o histórico do Spotify em estatísticas pessoais: artistas que entraram e saíram, décadas que você ouve e em que horas. API em FastAPI e interface em React.',
      en: 'Turns your Spotify history into personal stats: artists that came and went, which decades you listen to and at what times. FastAPI API and React interface.',
    },
    decisions: [
      {
        pt: 'Login OAuth2 com o Spotify feito à mão, sem biblioteca: o state fica no Redis e é consumido com GETDEL, então um callback repetido é recusado (proteção contra CSRF).',
        en: 'Hand-written OAuth2 login with Spotify, no library: the state lives in Redis and is consumed with GETDEL, so a replayed callback is rejected (CSRF protection).',
      },
      {
        pt: 'O Spotify só devolve as 50 últimas músicas, então um job do GitHub Actions coleta o histórico de hora em hora, e ON CONFLICT DO NOTHING torna as repetições inofensivas.',
        en: 'Spotify only returns the last 50 tracks, so a GitHub Actions job collects the history every hour, and ON CONFLICT DO NOTHING makes repeats harmless.',
      },
      {
        pt: 'Os tokens do Spotify nunca chegam ao navegador: a API emite o próprio JWT de sessão.',
        en: 'Spotify tokens never reach the browser: the API issues its own session JWT.',
      },
      {
        pt: 'Interface em inglês e português, instalável como PWA, sem biblioteca de gráficos.',
        en: 'Interface in English and Portuguese, installable as a PWA, with no chart library.',
      },
    ],
    tags: ['FastAPI', 'PostgreSQL', 'Redis', 'OAuth2', 'React', 'TypeScript', 'Tailwind CSS', 'GitHub Actions'],
    links: [
      { type: 'demo', label: { pt: 'Ver a demonstração', en: 'Open the demo' }, href: 'https://mysoundprint.vercel.app/demo' },
      { type: 'docs', label: { pt: 'Documentação da API', en: 'API docs' }, href: 'https://mysoundprint-api-yoco.onrender.com/docs' },
      { type: 'code', label: { pt: 'Código da API', en: 'API code' }, href: gh + 'mysoundprint-api' },
      { type: 'code', label: { pt: 'Código do front-end', en: 'Front-end code' }, href: gh + 'mysoundprint-web' },
    ],
    images: [
      { src: './images/projects/mysoundprint-arquitetura.webp', alt: { pt: 'Arquitetura do MySoundPrint: GitHub Actions e o React na Vercel chamam a API FastAPI no Render, que lê a API do Spotify e usa PostgreSQL e Redis', en: 'MySoundPrint architecture: GitHub Actions and the React app on Vercel call the FastAPI API on Render, which reads the Spotify API and uses PostgreSQL and Redis' }, caption: { pt: 'Diagrama da arquitetura', en: 'Architecture diagram' } },
    ],
  },
  {
    id: 'traceverdict',
    group: 'destaque',
    origin: 'pessoal',
    area: 'Back-end',
    title: 'TraceVerdict',
    badges: [{ pt: 'Código aberto', en: 'Open source' }, { pt: 'Sem chave de API', en: 'No API key' }],
    summary: {
      pt: 'Teste de regressão para agentes de IA que usam ferramentas: julga cada execução pelo estado que ficou no banco de dados, não pelo que o agente diz que fez.',
      en: 'A regression harness for AI agents that use tools: it judges each run by the state left in the database, not by what the agent says it did.',
    },
    metrics: [
      { value: '40', label: { pt: 'cenários com falhas injetadas', en: 'scenarios with injected faults' } },
      { value: '5', label: { pt: 'invariantes verificados no banco', en: 'invariants checked in the database' } },
      { value: '500', label: { pt: 'testes automatizados', en: 'automated tests' } },
    ],
    metricsDate: { pt: 'Números de dez/2026.', en: 'Numbers as of Dec 2026.' },
    decisions: [
      {
        pt: 'O veredito vem do banco, não da resposta: um verificador lê a agenda por uma conexão só de leitura, confere 5 invariantes e não compartilha código com os agentes.',
        en: 'The verdict comes from the database, not the reply: a verifier reads the calendar through a read-only connection, checks 5 invariants and shares no code with the agents.',
      },
      {
        pt: 'A falha encolhe e viaja: reduce tira chamadas enquanto os mesmos invariantes continuam quebrados, e package gera um zip que quem revisa o PR consegue reproduzir.',
        en: 'A failure shrinks and travels: reduce drops calls while the same invariants still break, and package writes a zip that a pull request reviewer can replay.',
      },
      {
        pt: 'Roda local, sem chave de API: modelo no Ollama, servidor MCP por stdio, spans de OpenTelemetry e lotes no PostgreSQL com vários workers.',
        en: 'Runs locally with no API key: a model in Ollama, an MCP server over stdio, OpenTelemetry spans and PostgreSQL batches with several workers.',
      },
    ],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'SQLite', 'Docker', 'MCP', 'OpenTelemetry', 'GitHub Actions'],
    links: [
      { type: 'code', label: { pt: 'Ver o código', en: 'View the code' }, href: gh + 'trace-verdict' },
    ],
    images: [
      { src: './images/projects/traceverdict.svg', alt: { pt: 'Fluxo: o cenário alimenta o cliente, que chama a agenda simulada em SQLite; o verificador lê o estado da agenda e grava o veredito no trace, que pode ser repetido, reduzido e empacotado', en: 'Flow: the scenario feeds the client, which calls the simulated SQLite calendar; the verifier reads the calendar state and writes the verdict to the trace, which can be replayed, reduced and packaged' }, caption: { pt: 'Ilustração do fluxo, feita a partir do código', en: 'Flow illustration, drawn from the code' } },
    ],
  },
  {
    id: 'bookshelf',
    group: 'destaque',
    origin: 'pessoal',
    area: 'Full stack',
    title: 'My Own BookShelf',
    badges: [{ pt: 'No ar', en: 'Live' }, { pt: 'Modo visitante', en: 'Guest mode' }],
    summary: {
      pt: 'Biblioteca pessoal full stack: cada conta tem sua estante, com status de leitura, notas em quartos de estrela, comentários, tema e idioma próprios.',
      en: 'Full stack personal library: each account has its own shelf, with reading status, quarter-star ratings, comments, and its own theme and language.',
    },
    decisions: [
      {
        pt: 'Toda consulta é limitada à conta logada: o livro de outra pessoa responde 404.',
        en: 'Every query is scoped to the signed-in account: someone else\u2019s book returns 404.',
      },
      {
        pt: 'Status, nota e favorito são otimistas: aparecem na hora e se desfazem se a API recusar.',
        en: 'Status, rating and favorite are optimistic: they show at once and roll back if the API refuses.',
      },
      {
        pt: 'Design system feito do zero, sem biblioteca de componentes, com testes de ponta a ponta e de acessibilidade (Playwright e axe-core).',
        en: 'Design system built from scratch, with no component library, plus end-to-end and accessibility tests (Playwright and axe-core).',
      },
    ],
    tags: ['FastAPI', 'PostgreSQL', 'Supabase', 'JWT', 'React', 'Vite', 'PWA', 'Playwright'],
    links: [
      { type: 'demo', label: { pt: 'Abrir o app', en: 'Open the app' }, href: 'https://my-own-bookshelf.vercel.app' },
      { type: 'code', label: { pt: 'Código da API', en: 'API code' }, href: gh + 'personal-library-api' },
      { type: 'code', label: { pt: 'Código do front-end', en: 'Front-end code' }, href: gh + 'personal-library-frontend' },
    ],
    images: [
      { src: './images/projects/bookshelf.svg', alt: { pt: 'Arquitetura: front-end React na Vercel chama a API FastAPI, que usa PostgreSQL e o Storage do Supabase', en: 'Architecture: React front end on Vercel calls the FastAPI API, which uses PostgreSQL and Supabase Storage' }, caption: { pt: 'Ilustração da arquitetura, feita a partir do código', en: 'Architecture illustration, drawn from the code' } },
    ],
  },

  // Mais projetos de back-end: o projeto final do curso, uma API pessoal que
  // ainda está em evolução e a API que cresceu a cada módulo do curso.
  {
    id: 'pokedex',
    group: 'backend',
    origin: 'curso',
    area: 'Back-end',
    title: { pt: 'Pokédex API e Rota151', en: 'Pokédex API and Rota151' },
    badges: [course, { pt: 'Projeto final', en: 'Final project' }, { pt: 'No ar', en: 'Live' }],
    summary: {
      pt: 'API inspirada na PokéAPI com CRUD, importação da PokéAPI, cache e autenticação, mais a Rota151, a interface web que consome a API.',
      en: 'A PokéAPI-inspired API with CRUD, PokéAPI import, caching and authentication, plus Rota151, the web interface that consumes it.',
    },
    decisions: [
      {
        pt: 'Importa pokémons da PokéAPI juntando três endpoints numa ficha só, inclusive cadeias evolutivas com ramificações.',
        en: 'Imports Pokémon from the PokéAPI by merging three endpoints into one record, branching evolution chains included.',
      },
      {
        pt: 'Leituras em cache no Redis, invalidado a cada alteração; se o Redis cair, a API continua pelo banco.',
        en: 'Reads are cached in Redis and invalidated on every change; if Redis goes down, the API keeps serving from the database.',
      },
      {
        pt: 'Mais de 100 testes automatizados e deploy no Render feito pelo GitHub Actions, só depois dos testes passarem.',
        en: 'Over 100 automated tests and a Render deploy run by GitHub Actions, only after the tests pass.',
      },
    ],
    tags: ['FastAPI', 'PostgreSQL', 'Redis', 'JWT', 'Alembic', 'pytest'],
    links: [
      { type: 'demo', label: { pt: 'Abrir a Rota151', en: 'Open Rota151' }, href: 'https://rota151-9ykf.onrender.com' },
      { type: 'docs', label: { pt: 'Documentação da API', en: 'API docs' }, href: 'https://pokedex-api-cb8d.onrender.com/docs' },
      { type: 'code', label: { pt: 'Código', en: 'Code' }, href: gh + 'pokedex-api' },
    ],
    images: [
      { src: './images/projects/pokedex.svg', alt: { pt: 'Fluxo: a API importa da PokéAPI, grava no PostgreSQL, usa cache no Redis e alimenta a Rota151', en: 'Flow: the API imports from the PokéAPI, writes to PostgreSQL, caches in Redis and feeds Rota151' }, caption: { pt: 'Ilustração do fluxo, feita a partir do código', en: 'Flow illustration, drawn from the code' } },
    ],
  },
  {
    id: 'portfolio-tracker',
    group: 'backend',
    origin: 'pessoal',
    area: 'Back-end',
    title: 'Portfolio Tracker',
    badges: [{ pt: 'API no ar', en: 'API live' }, { pt: 'Em evolução', en: 'In progress' }],
    summary: {
      pt: 'API de carteira de investimentos: a pessoa registra compras e vendas, e a API calcula posição, preço médio e lucro ou prejuízo com cotações da B3.',
      en: 'Investment portfolio API: you record buys and sells, and the API computes position, average price and profit or loss with B3 (Brazilian stock exchange) quotes.',
    },
    decisions: [
      {
        pt: 'Guarda transações, não posições: a posição é calculada a partir do histórico, então corrigir uma ordem digitada errada não exige recalcular nada à mão.',
        en: 'Stores transactions, not positions: the position is computed from the history, so fixing a mistyped order needs no manual recalculation.',
      },
      {
        pt: 'NUMERIC para dinheiro, nunca FLOAT: 10.10 * 3 em ponto flutuante dá 30.299999999999997.',
        en: 'NUMERIC for money, never FLOAT: 10.10 * 3 in floating point gives 30.299999999999997.',
      },
      {
        pt: 'Cotações em cache por ticker no Redis: um ativo de vários usuários é buscado uma vez só.',
        en: 'Quotes are cached per ticker in Redis: an asset held by many users is fetched only once.',
      },
      {
        pt: 'Se o provedor de cotações cair, a carteira responde sem o preço atual em vez de devolver erro.',
        en: 'If the quote provider is down, the portfolio responds without the current price instead of an error.',
      },
    ],
    tags: ['FastAPI', 'SQLAlchemy async', 'PostgreSQL', 'Redis', 'JWT', 'Docker', 'pytest'],
    links: [
      { type: 'docs', label: { pt: 'Documentação no ar', en: 'Live API docs' }, href: 'https://portfolio-tracker-api-ojc3.onrender.com/docs' },
      { type: 'code', label: { pt: 'Código', en: 'Code' }, href: gh + 'portfolio-tracker-api' },
    ],
    images: [
      { src: './images/projects/portfolio-tracker.svg', alt: { pt: 'Fluxo da API: transações no PostgreSQL geram a posição, que usa cotações da brapi guardadas em cache no Redis', en: 'API flow: transactions in PostgreSQL produce the position, which uses brapi quotes cached in Redis' }, caption: { pt: 'Ilustração do fluxo, feita a partir do código', en: 'Flow illustration, drawn from the code' } },
    ],
  },
  {
    id: 'livros',
    group: 'backend',
    origin: 'curso',
    area: 'Back-end',
    title: { pt: 'Gerenciador de Livros', en: 'Book Manager' },
    badges: [course, { pt: '10 containers', en: '10 containers' }],
    summary: {
      pt: 'API de livros que cresceu a cada módulo do curso: cache, tarefas em segundo plano, eventos e logs centralizados, tudo no Docker Compose.',
      en: 'A books API that grew with each course module: caching, background tasks, events and centralized logs, all in Docker Compose.',
    },
    decisions: [
      {
        pt: 'Cache-aside no Redis para as listagens, com invalidação na escrita.',
        en: 'Cache-aside in Redis for listings, invalidated on write.',
      },
      {
        pt: 'Tarefas demoradas vão para uma fila do Celery e não bloqueiam a resposta HTTP.',
        en: 'Slow tasks go to a Celery queue and do not block the HTTP response.',
      },
      {
        pt: 'Eventos de criação no Kafka e logs em JSON no ELK Stack, com healthcheck e ordem de inicialização no Compose.',
        en: 'Creation events in Kafka and JSON logs in the ELK Stack, with healthchecks and startup order in Compose.',
      },
    ],
    tags: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Kafka', 'ELK', 'Docker Compose'],
    links: [{ type: 'code', label: { pt: 'Código', en: 'Code' }, href: gh + 'gerenciador-de-livros-em-python' }],
    images: [
      { src: './images/projects/gerenciador-livros.svg', alt: { pt: 'Os dez containers: API, PostgreSQL, Redis, Celery, Kafka, ZooKeeper, Kafka UI, Logstash, Elasticsearch e Kibana', en: 'The ten containers: API, PostgreSQL, Redis, Celery, Kafka, ZooKeeper, Kafka UI, Logstash, Elasticsearch and Kibana' }, caption: { pt: 'Ilustração dos containers, feita a partir do docker-compose', en: 'Container illustration, drawn from the docker-compose file' } },
    ],
  },

  // Projetos de front-end do curso Full Stack Python da EBAC.
  {
    id: 'mesa',
    group: 'frontend',
    origin: 'curso',
    area: 'Front-end',
    title: 'Mesa de Casa',
    badges: [{ pt: 'Microfrontends', en: 'Micro frontends' }],
    summary: {
      pt: 'Sistema de pedidos dividido em três aplicações React independentes, montadas numa tela só com Module Federation.',
      en: 'An ordering system split into three independent React apps, assembled on one screen with Module Federation.',
    },
    decisions: [
      {
        pt: 'O container carrega o Cardápio e o Pedido em tempo de execução, com React.lazy e Suspense.',
        en: 'The container loads the Menu and Order apps at runtime, with React.lazy and Suspense.',
      },
      {
        pt: 'As aplicações conversam por um CustomEvent com contrato definido, sem estado compartilhado.',
        en: 'The apps talk through a CustomEvent with a defined contract, with no shared state.',
      },
      {
        pt: 'Preços guardados em centavos inteiros, para o total nunca sofrer arredondamento.',
        en: 'Prices are stored as whole cents, so the total is never affected by rounding.',
      },
    ],
    tags: ['React', 'Next.js', 'Module Federation', 'Webpack 5'],
    links: [{ type: 'code', label: { pt: 'Código', en: 'Code' }, href: gh + 'pedidos-microfrontends' }],
    images: [
      { src: './images/projects/mesa-de-casa.svg', alt: { pt: 'O container na porta 3000 carrega o Cardápio (3001) e o Pedido (3002), que conversam por CustomEvent', en: 'The container on port 3000 loads the Menu (3001) and Order (3002) apps, which talk through a CustomEvent' }, caption: { pt: 'Ilustração da arquitetura, feita a partir do código', en: 'Architecture illustration, drawn from the code' } },
    ],
  },
  {
    id: 'bora',
    group: 'frontend',
    origin: 'curso',
    area: 'Front-end',
    title: 'Bora',
    summary: {
      pt: 'Portal de viagens com quatro destinos brasileiros, cada um com fotos e sugestões do que fazer.',
      en: 'A travel portal with four Brazilian destinations, each with photos and things to do.',
    },
    decisions: [
      {
        pt: 'O App Router monta a página de cada cidade pelo identificador da URL, a partir de uma única coleção de dados.',
        en: 'The App Router builds each city page from the URL identifier, using a single data collection.',
      },
      {
        pt: 'Uma rota de erro orienta o visitante quando o destino não existe.',
        en: 'An error route guides visitors when a destination does not exist.',
      },
    ],
    tags: ['Next.js', 'TypeScript', 'CSS Modules'],
    links: [{ type: 'code', label: { pt: 'Código', en: 'Code' }, href: gh + 'portal-viagens' }],
    images: [
      { src: './images/projects/bora.webp', alt: { pt: 'Página inicial do Bora com a Baía de Guanabara e o Pão de Açúcar ao fundo', en: 'Bora home page with Guanabara Bay and Sugarloaf Mountain in the background' }, caption: { pt: 'Prévia da página inicial. Foto de Acediscovery, CC BY 4.0', en: 'Home page preview. Photo by Acediscovery, CC BY 4.0' } },
    ],
  },
  {
    id: 'todo',
    group: 'frontend',
    origin: 'curso',
    area: 'Front-end',
    title: 'Todo React',
    summary: {
      pt: 'Lista de tarefas com filtros por status, contadores e uma barra de progresso do dia.',
      en: 'A to-do list with status filters, counters and a daily progress bar.',
    },
    decisions: [
      {
        pt: 'Tarefas e filtros centralizados na Context API; lista e contadores saem das mesmas tarefas e nunca divergem.',
        en: 'Tasks and filters live in the Context API; the list and counters come from the same tasks and never drift apart.',
      },
      {
        pt: 'Interações testadas com Vitest e Testing Library.',
        en: 'Interactions tested with Vitest and Testing Library.',
      },
    ],
    tags: ['React', 'Context API', 'Vitest'],
    links: [{ type: 'code', label: { pt: 'Código', en: 'Code' }, href: gh + 'todo-react-avancado' }],
    images: [
      { src: './images/projects/todo.svg', alt: { pt: 'Painel escuro do Todo React com tarefas pendentes e concluídas', en: 'Dark Todo React panel with pending and completed tasks' }, caption: { pt: 'Prévia da interface, feita a partir do código', en: 'Interface preview, drawn from the code' } },
    ],
  },
  {
    id: 'diario',
    group: 'frontend',
    origin: 'curso',
    area: 'Front-end',
    title: { pt: 'Diário de Bordo', en: 'Logbook' },
    summary: {
      pt: 'Diário instalável para registrar atividades por data e consultar as anotações mesmo sem internet.',
      en: 'An installable journal to log activities by date and read the notes even offline.',
    },
    decisions: [
      {
        pt: 'O service worker guarda os arquivos essenciais em cache após a primeira visita.',
        en: 'The service worker caches the essential files after the first visit.',
      },
      {
        pt: 'Medido no Lighthouse: o total transferido caiu de 13.221 para 11.006 bytes.',
        en: 'Measured in Lighthouse: total transfer dropped from 13,221 to 11,006 bytes.',
      },
    ],
    tags: ['JavaScript', 'PWA', 'Lighthouse'],
    links: [{ type: 'code', label: { pt: 'Código', en: 'Code' }, href: gh + 'diario-de-bordo-pwa' }],
    images: [
      { src: './images/projects/diario.svg', alt: { pt: 'Diário de Bordo com formulário de nova entrada e lista de registros', en: 'Logbook with a new-entry form and a list of records' }, caption: { pt: 'Prévia da interface, feita a partir do código', en: 'Interface preview, drawn from the code' } },
    ],
  },
])

export const featuredProjects = projects.filter(project => project.group === 'destaque')
export const backendProjects = projects.filter(project => project.group === 'backend')
export const frontendProjects = projects.filter(project => project.group === 'frontend')
export const projectById = Object.fromEntries(projects.map(project => [project.id, project]))
