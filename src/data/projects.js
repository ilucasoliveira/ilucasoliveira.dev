// Projetos exibidos no portfólio.
//
// Formato de cada projeto:
//   kind        'pessoal' (destaque) ou 'curso' (EBAC)
//   area        usada pelo filtro dos projetos do curso
//   summary     uma frase: o que o projeto faz
//   metrics     números que mostram o tamanho do trabalho (opcional)
//   decisions   decisões técnicas que eu defenderia numa entrevista
//   tags        tecnologias usadas
//   links       demonstração, documentação e código
//   images      capturas de tela ou ilustrações; caption diz qual é qual

const gh = 'https://github.com/ilucasoliveira/'

export const projects = [
  {
    id: 'beyondpy',
    kind: 'pessoal',
    area: 'Full stack',
    title: 'BeyondPy',
    badges: ['No ar', 'Feito sozinho'],
    summary:
      'Plataforma para aprender Python fazendo: aulas curtas, exercícios corrigidos no navegador e revisão espaçada, do primeiro print até SQL, FastAPI, Docker, Kafka e AWS.',
    metrics: [
      { value: '554', label: 'aulas' },
      { value: '1.134', label: 'exercícios corrigidos' },
      { value: '4.220', label: 'mutantes que os testes rejeitam' },
      { value: '16 mil+', label: 'testes automatizados' },
    ],
    decisions: [
      'O servidor nunca executa o código do aluno: Python (Pyodide) e PostgreSQL (PGlite) rodam no navegador em WebAssembly, e o servidor só guarda o resultado.',
      'Cada exercício prova os próprios testes: respostas erradas típicas, os mutantes, que o CI comprova que os testes rejeitam.',
      'O isolamento entre contas não depende de lembrar: um evento do SQLAlchemy adiciona o filtro de usuário a toda consulta.',
      'Acessível por padrão: linguagem literal, WCAG 2.2 AA, e a pessoa controla tema, tamanho da fonte e animações.',
    ],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'WebAssembly', 'Pyodide', 'PGlite'],
    links: [
      { type: 'demo', label: 'Acessar o site', href: 'https://beyondpy.com' },
      { type: 'code', label: 'Vitrine técnica', href: gh + 'beyondpy-showcase' },
    ],
    note: 'O código-fonte é privado. A vitrine técnica mostra arquitetura, decisões e trechos de código.',
    images: [
      { src: './images/projects/beyondpy.webp', alt: 'Página inicial do BeyondPy com a cobra mascote e as 13 matérias', caption: 'Captura de tela da página inicial' },
      { src: './images/projects/beyondpy-exercicio.webp', alt: 'Exercício de Python com os 7 testes aprovados', caption: 'Captura de tela de um exercício corrigido no navegador' },
      { src: './images/projects/beyondpy-arquitetura.webp', alt: 'Arquitetura: o navegador roda Pyodide e PGlite em Web Workers e envia só o resultado para a API em FastAPI, que grava no PostgreSQL', caption: 'Diagrama da arquitetura' },
    ],
  },
  {
    id: 'mysoundprint',
    kind: 'pessoal',
    area: 'Full stack',
    title: 'MySoundPrint',
    badges: ['No ar', 'Demonstração sem login'],
    summary:
      'Transforma o histórico do Spotify em estatísticas pessoais: artistas que entraram e saíram, décadas que você ouve e em que horas. API em FastAPI e interface em React.',
    decisions: [
      'Login OAuth2 com o Spotify feito à mão, sem biblioteca: o state fica no Redis e é consumido com GETDEL, então um callback repetido é recusado (proteção contra CSRF).',
      'O Spotify só devolve as 50 últimas músicas, então um job do GitHub Actions coleta o histórico de hora em hora, e ON CONFLICT DO NOTHING torna as repetições inofensivas.',
      'Os tokens do Spotify nunca chegam ao navegador: a API emite o próprio JWT de sessão.',
      'Interface em inglês e português, instalável como PWA, sem biblioteca de gráficos.',
    ],
    tags: ['FastAPI', 'PostgreSQL', 'Redis', 'OAuth2', 'React', 'TypeScript', 'Tailwind CSS', 'GitHub Actions'],
    links: [
      { type: 'demo', label: 'Ver a demonstração', href: 'https://mysoundprint.vercel.app/demo' },
      { type: 'docs', label: 'Documentação da API', href: 'https://mysoundprint-api-yoco.onrender.com/docs' },
      { type: 'code', label: 'Código da API', href: gh + 'mysoundprint-api' },
      { type: 'code', label: 'Código do front-end', href: gh + 'mysoundprint-web' },
    ],
    images: [
      { src: './images/projects/mysoundprint-arquitetura.webp', alt: 'Arquitetura do MySoundPrint: GitHub Actions e o React na Vercel chamam a API FastAPI no Render, que lê a API do Spotify e usa PostgreSQL e Redis', caption: 'Diagrama da arquitetura' },
    ],
  },
  {
    id: 'portfolio-tracker',
    kind: 'pessoal',
    area: 'Back-end',
    title: 'Portfolio Tracker',
    badges: ['API no ar'],
    summary:
      'API de carteira de investimentos: a pessoa registra compras e vendas, e a API calcula posição, preço médio e lucro ou prejuízo com cotações da B3.',
    decisions: [
      'Guarda transações, não posições: a posição é calculada a partir do histórico, então corrigir uma ordem digitada errada não exige recalcular nada à mão.',
      'NUMERIC para dinheiro, nunca FLOAT: 10.10 * 3 em ponto flutuante dá 30.299999999999997.',
      'Cotações em cache por ticker no Redis: um ativo de vários usuários é buscado uma vez só.',
      'Se o provedor de cotações cair, a carteira responde sem o preço atual em vez de devolver erro.',
    ],
    tags: ['FastAPI', 'SQLAlchemy async', 'PostgreSQL', 'Redis', 'JWT', 'Docker', 'pytest'],
    links: [
      { type: 'docs', label: 'Documentação no ar', href: 'https://portfolio-tracker-api-ojc3.onrender.com/docs' },
      { type: 'code', label: 'Código', href: gh + 'portfolio-tracker-api' },
    ],
    images: [
      { src: './images/projects/portfolio-tracker.svg', alt: 'Fluxo da API: transações no PostgreSQL geram a posição, que usa cotações da brapi guardadas em cache no Redis', caption: 'Ilustração do fluxo, feita a partir do código' },
    ],
  },
  {
    id: 'bookshelf',
    kind: 'pessoal',
    area: 'Full stack',
    title: 'My Own BookShelf',
    badges: ['No ar', 'Modo visitante'],
    summary:
      'Biblioteca pessoal full stack: cada conta tem sua estante, com status de leitura, notas em quartos de estrela, comentários, tema e idioma próprios.',
    decisions: [
      'Toda consulta é limitada à conta logada: o livro de outra pessoa responde 404.',
      'Status, nota e favorito são otimistas: aparecem na hora e se desfazem se a API recusar.',
      'Design system feito do zero, sem biblioteca de componentes, com testes de ponta a ponta e de acessibilidade (Playwright e axe-core).',
    ],
    tags: ['FastAPI', 'PostgreSQL', 'Supabase', 'JWT', 'React', 'Vite', 'PWA', 'Playwright'],
    links: [
      { type: 'demo', label: 'Abrir o app', href: 'https://my-own-bookshelf.vercel.app' },
      { type: 'code', label: 'Código da API', href: gh + 'personal-library-api' },
      { type: 'code', label: 'Código do front-end', href: gh + 'personal-library-frontend' },
    ],
    images: [
      { src: './images/projects/bookshelf.svg', alt: 'Arquitetura: front-end React na Vercel chama a API FastAPI, que usa PostgreSQL e o Storage do Supabase', caption: 'Ilustração da arquitetura, feita a partir do código' },
    ],
  },

  // Projetos do curso Full Stack Python da EBAC.
  {
    id: 'pokedex',
    kind: 'curso',
    area: 'Back-end',
    title: 'Pokédex API e Rota151',
    badges: ['Projeto final', 'No ar'],
    summary:
      'API inspirada na PokéAPI com CRUD, importação da PokéAPI, cache e autenticação, mais a Rota151, a interface web que consome a API.',
    decisions: [
      'Importa pokémons da PokéAPI juntando três endpoints numa ficha só, inclusive cadeias evolutivas com ramificações.',
      'Leituras em cache no Redis, invalidado a cada alteração; se o Redis cair, a API continua pelo banco.',
      '111 testes automatizados e deploy no Render feito pelo GitHub Actions, só depois dos testes passarem.',
    ],
    tags: ['FastAPI', 'PostgreSQL', 'Redis', 'JWT', 'Alembic', 'pytest'],
    links: [
      { type: 'demo', label: 'Abrir a Rota151', href: 'https://rota151-9ykf.onrender.com' },
      { type: 'docs', label: 'Documentação da API', href: 'https://pokedex-api-cb8d.onrender.com/docs' },
      { type: 'code', label: 'Código', href: gh + 'pokedex-api' },
    ],
    images: [
      { src: './images/projects/pokedex.svg', alt: 'Fluxo: a API importa da PokéAPI, grava no PostgreSQL, usa cache no Redis e alimenta a Rota151', caption: 'Ilustração do fluxo, feita a partir do código' },
    ],
  },
  {
    id: 'livros',
    kind: 'curso',
    area: 'Back-end',
    title: 'Gerenciador de Livros',
    badges: ['10 containers'],
    summary:
      'API de livros que cresceu a cada módulo do curso: cache, tarefas em segundo plano, eventos e logs centralizados, tudo no Docker Compose.',
    decisions: [
      'Cache-aside no Redis para as listagens, com invalidação na escrita.',
      'Tarefas demoradas vão para uma fila do Celery e não bloqueiam a resposta HTTP.',
      'Eventos de criação no Kafka e logs em JSON no ELK Stack, com healthcheck e ordem de inicialização no Compose.',
    ],
    tags: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Kafka', 'ELK', 'Docker Compose'],
    links: [{ type: 'code', label: 'Código', href: gh + 'gerenciador-de-livros-em-python' }],
    images: [
      { src: './images/projects/gerenciador-livros.svg', alt: 'Os dez containers: API, PostgreSQL, Redis, Celery, Kafka, ZooKeeper, Kafka UI, Logstash, Elasticsearch e Kibana', caption: 'Ilustração dos containers, feita a partir do docker-compose' },
    ],
  },
  {
    id: 'mesa',
    kind: 'curso',
    area: 'Front-end',
    title: 'Mesa de Casa',
    badges: ['Microfrontends'],
    summary:
      'Sistema de pedidos dividido em três aplicações React independentes, montadas numa tela só com Module Federation.',
    decisions: [
      'O container carrega o Cardápio e o Pedido em tempo de execução, com React.lazy e Suspense.',
      'As aplicações conversam por um CustomEvent com contrato definido, sem estado compartilhado.',
      'Preços guardados em centavos inteiros, para o total nunca sofrer arredondamento.',
    ],
    tags: ['React', 'Next.js', 'Module Federation', 'Webpack 5'],
    links: [{ type: 'code', label: 'Código', href: gh + 'pedidos-microfrontends' }],
    images: [
      { src: './images/projects/mesa-de-casa.svg', alt: 'O container na porta 3000 carrega o Cardápio (3001) e o Pedido (3002), que conversam por CustomEvent', caption: 'Ilustração da arquitetura, feita a partir do código' },
    ],
  },
  {
    id: 'bora',
    kind: 'curso',
    area: 'Front-end',
    title: 'Bora',
    summary: 'Portal de viagens com quatro destinos brasileiros, cada um com fotos e sugestões do que fazer.',
    decisions: [
      'O App Router monta a página de cada cidade pelo identificador da URL, a partir de uma única coleção de dados.',
      'Uma rota de erro orienta o visitante quando o destino não existe.',
    ],
    tags: ['Next.js', 'TypeScript', 'CSS Modules'],
    links: [{ type: 'code', label: 'Código', href: gh + 'portal-viagens' }],
    images: [
      { src: './images/projects/bora.svg', alt: 'Página inicial do Bora com a Baía de Guanabara e o Pão de Açúcar ao fundo', caption: 'Prévia da página inicial. Foto de Acediscovery, CC BY 4.0' },
    ],
  },
  {
    id: 'todo',
    kind: 'curso',
    area: 'Front-end',
    title: 'Todo React',
    summary: 'Lista de tarefas com filtros por status, contadores e uma barra de progresso do dia.',
    decisions: [
      'Tarefas e filtros centralizados na Context API; lista e contadores saem das mesmas tarefas e nunca divergem.',
      'Interações testadas com Vitest e Testing Library.',
    ],
    tags: ['React', 'Context API', 'Vitest'],
    links: [{ type: 'code', label: 'Código', href: gh + 'todo-react-avancado' }],
    images: [
      { src: './images/projects/todo.svg', alt: 'Painel escuro do Todo React com tarefas pendentes e concluídas', caption: 'Prévia da interface, feita a partir do código' },
    ],
  },
  {
    id: 'diario',
    kind: 'curso',
    area: 'Front-end',
    title: 'Diário de Bordo',
    summary: 'Diário instalável para registrar atividades por data e consultar as anotações mesmo sem internet.',
    decisions: [
      'O service worker guarda os arquivos essenciais em cache após a primeira visita.',
      'Medido no Lighthouse: o total transferido caiu de 13.221 para 11.006 bytes.',
    ],
    tags: ['JavaScript', 'PWA', 'Lighthouse'],
    links: [{ type: 'code', label: 'Código', href: gh + 'diario-de-bordo-pwa' }],
    images: [
      { src: './images/projects/diario.svg', alt: 'Diário de Bordo com formulário de nova entrada e lista de registros', caption: 'Prévia da interface, feita a partir do código' },
    ],
  },
]

export const featuredProjects = projects.filter(project => project.kind === 'pessoal')
export const courseProjects = projects.filter(project => project.kind === 'curso')
