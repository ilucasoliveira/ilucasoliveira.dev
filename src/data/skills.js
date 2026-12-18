import { localize } from '../i18n'

// Tecnologias agrupadas por área, na ordem em que um recrutador de back-end lê.
// Cada item aponta para o projeto onde dá para ver o uso (id de projects.js).
// Só entra aqui o que aparece em algum projeto publicado.
const s = (name, project) => ({ name, project })

export const skillGroups = localize([
  {
    title: 'Back-end', icon: 'server',
    items: [s('Python', 'beyondpy'), s('FastAPI', 'mysoundprint'), s('SQLAlchemy 2.0 (async)', 'portfolio-tracker'),
      s('Pydantic v2', 'bookshelf'), s('Alembic', 'pokedex'), s('Celery', 'livros'), s({ pt: 'JWT e OAuth2', en: 'JWT and OAuth2' }, 'mysoundprint')],
  },
  {
    title: { pt: 'Dados', en: 'Data' }, icon: 'database',
    items: [s('PostgreSQL', 'bookshelf'), s('Redis', 'mysoundprint'), s('Supabase', 'bookshelf'), s('Kafka', 'livros'), s('ELK Stack', 'livros')],
  },
  {
    title: { pt: 'Testes e qualidade', en: 'Testing and quality' }, icon: 'check',
    items: [s('pytest', 'pokedex'), s('Ruff', 'beyondpy'), s('Playwright', 'bookshelf'), s('axe-core', 'bookshelf'), s('Vitest', 'todo')],
  },
  {
    title: { pt: 'Entrega', en: 'Delivery' }, icon: 'rocket',
    items: [s('Docker', 'portfolio-tracker'), s('Docker Compose', 'livros'), s('GitHub Actions', 'mysoundprint'), s('Render', 'pokedex'), s('Vercel', 'bookshelf')],
  },
  {
    title: { pt: 'Front-end, quando o projeto pede', en: 'Front-end, when the project needs it' }, icon: 'layout',
    items: [s('React', 'bookshelf'), s('TypeScript', 'mysoundprint'), s('Vite', 'bookshelf'), s('Tailwind CSS', 'mysoundprint'),
      s('Next.js', 'mesa'), s('CSS Modules', 'bora'), s('PWA', 'bookshelf')],
  },
  {
    title: { pt: 'IA', en: 'AI' }, icon: 'sparkles',
    items: [s('Claude API', 'beyondpy')],
    note: { pt: 'Também uso o Claude Code no dia a dia de desenvolvimento.', en: 'I also use Claude Code in my daily development work.' },
  },
])

// Competências que vêm da experiência, não de uma biblioteca.
export const strengths = localize([
  {
    title: { pt: 'Dado consistente', en: 'Consistent data' },
    text: {
      pt: 'Quase 5 anos garantindo a qualidade de dados de grandes marcas. Isso aparece no código: transações em vez de saldos, NUMERIC para dinheiro, testes que provam o próprio teste.',
      en: 'Almost 5 years ensuring data quality for large brands. It shows in the code: transactions instead of balances, NUMERIC for money, tests that prove the test itself.',
    },
  },
  {
    title: { pt: 'Decisões documentadas', en: 'Documented decisions' },
    text: {
      pt: 'Cada repositório explica como rodar e por que foi feito assim, para que outra pessoa entenda sem precisar me perguntar.',
      en: 'Every repository explains how to run it and why it was built that way, so someone else can follow it without asking me.',
    },
  },
  {
    title: { pt: 'Acessibilidade', en: 'Accessibility' },
    text: {
      pt: 'Navegação por teclado, contraste e leitores de tela desde o início, verificados com axe-core e Lighthouse.',
      en: 'Keyboard navigation, contrast and screen readers from the start, checked with axe-core and Lighthouse.',
    },
  },
  {
    title: { pt: 'Trabalho remoto', en: 'Remote work' },
    text: {
      pt: 'Comunicação por escrito com cliente e times de Delivery e Customer Success, em um ambiente totalmente remoto.',
      en: 'Written communication with clients and Delivery and Customer Success teams, in a fully remote setting.',
    },
  },
])
