// Tecnologias agrupadas por área, na ordem em que um recrutador de back-end lê.
export const skillGroups = [
  { title: 'Back-end', icon: 'server', items: ['Python', 'FastAPI', 'SQLAlchemy 2.0 (async)', 'Pydantic v2', 'Alembic', 'Celery', 'JWT e OAuth2'] },
  { title: 'Dados', icon: 'database', items: ['PostgreSQL', 'Redis', 'Supabase', 'Kafka', 'ELK Stack'] },
  { title: 'Front-end', icon: 'layout', items: ['React', 'TypeScript', 'Next.js', 'Vite', 'Tailwind CSS', 'CSS Modules', 'PWA'] },
  { title: 'Testes e qualidade', icon: 'check', items: ['pytest', 'Vitest', 'Playwright', 'axe-core', 'mypy', 'Ruff'] },
  { title: 'Entrega', icon: 'rocket', items: ['Docker', 'Docker Compose', 'GitHub Actions', 'Render', 'Vercel'] },
  { title: 'IA', icon: 'sparkles', items: ['Claude API', 'Claude Code'] },
]

// Competências que vêm da experiência, não de uma biblioteca.
export const strengths = [
  { title: 'Dado consistente', text: 'Quase 5 anos garantindo a qualidade de dados de grandes marcas. Isso aparece no código: transações em vez de saldos, NUMERIC para dinheiro, testes que provam o próprio teste.' },
  { title: 'Decisões documentadas', text: 'Cada repositório explica como rodar e por que foi feito assim, para que outra pessoa entenda sem precisar me perguntar.' },
  { title: 'Acessibilidade', text: 'Navegação por teclado, contraste e leitores de tela desde o início, verificados com axe-core e Lighthouse.' },
  { title: 'Trabalho remoto', text: 'Comunicação por escrito com cliente e times de Delivery e Customer Success, em um ambiente totalmente remoto.' },
]
