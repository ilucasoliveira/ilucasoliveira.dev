import { localize } from '../i18n'

// Dados pessoais e profissionais. Ficam separados dos componentes para que
// atualizar o portfólio (um link, uma data, um texto) não exija mexer no JSX.
// Textos com { pt, en } aparecem no idioma da página.

export const contacts = localize({
  email: 'lucasoliveirapimentel.dev@gmail.com',
  github: 'https://github.com/ilucasoliveira',
  linkedin: 'https://www.linkedin.com/in/ilucasoliveira/',
  // Currículo publicado no site pessoal, no idioma da página.
  cv: {
    pt: 'https://ilucasoliveira.dev/cv-lucas-de-oliveira-pt.pdf',
    en: 'https://ilucasoliveira.dev/cv-lucas-de-oliveira-en.pdf',
  },
})

export const profile = localize({
  name: 'Lucas de Oliveira',
  role: { pt: 'Desenvolvedor back-end Python júnior', en: 'Junior Python back-end developer' },
  availability: {
    pt: 'Disponível para vagas júnior de back-end, remoto. Também considero estágio.',
    en: 'Open to remote junior back-end roles.',
  },
  location: 'Barbacena, MG',
  photo: './images/lucas.webp',
  summary: {
    pt: 'Construo APIs em Python com FastAPI, PostgreSQL e Redis, com testes e deploy automatizado. Passei quase 5 anos garantindo que dados chegassem certos. Agora construo as APIs que recebem esses dados.',
    en: 'I build Python APIs with FastAPI, PostgreSQL and Redis, with tests and automated deploys. I spent almost 5 years making sure data arrived right. Now I build the APIs that receive that data.',
  },
})

// Três provas clicáveis logo abaixo dos botões do topo: o que um recrutador
// consegue conferir em um clique, sem rolar a página.
export const proofs = localize([
  {
    label: { pt: 'Site no ar', en: 'Live site' },
    text: { pt: 'BeyondPy: 561 aulas e mais de 16 mil testes', en: 'BeyondPy: 561 lessons and 16,000+ tests' },
    href: 'https://beyondpy.com',
  },
  {
    label: { pt: 'Demonstração', en: 'Live demo' },
    text: { pt: 'MySoundPrint: login OAuth2 com o Spotify', en: 'MySoundPrint: OAuth2 login with Spotify' },
    href: 'https://mysoundprint.vercel.app/demo',
  },
  {
    label: { pt: 'Testes e CI', en: 'Tests and CI' },
    text: { pt: 'Pokédex API: deploy só depois dos testes', en: 'Pokédex API: deploys only after tests pass' },
    href: 'https://github.com/ilucasoliveira/pokedex-api',
  },
])

// Fatos que um recrutador procura nos primeiros segundos.
export const quickFacts = localize([
  { label: { pt: 'Experiência', en: 'Experience' }, value: { pt: 'Quase 5 anos remoto, em qualidade de dados', en: 'Almost 5 years remote, in data quality' } },
  { label: { pt: 'Foco', en: 'Focus' }, value: { pt: 'APIs em Python', en: 'Python APIs' } },
  { label: { pt: 'Formação', en: 'Education' }, value: { pt: 'Ciência da Computação (UNA), previsão dez/2027', en: 'BSc Computer Science (UNA), expected Dec 2027' } },
  { label: { pt: 'Inglês', en: 'English' }, value: { pt: 'Avançado', en: 'Advanced' } },
])

export const experience = localize([
  {
    title: { pt: 'Assistente de Data Quality', en: 'Data Quality Assistant' },
    place: { pt: 'Neogrid · remoto', en: 'Neogrid · remote' },
    period: { pt: 'nov/2022 a jun/2026', en: 'Nov 2022 to Jun 2026' },
    text: {
      pt: 'Validava cerca de 1.000 cadastros de produto (SKUs) por dia nos catálogos de Nestlé, Ambev e PepsiCo, primeiro em Operações e Manutenção e depois no time de Setup, onde documentava regras de negócio e conduzia a reunião diária do time de 6 pessoas. Quando cerca de 200 SKUs da Nestlé ficaram sem monitoramento por engano, coordenei cliente, Delivery e Customer Success até a correção, no mesmo dia. Foi onde aprendi a desconfiar de dado de entrada, e isso hoje aparece na validação das minhas APIs.',
      en: 'Validated around 1,000 product records (SKUs) a day in the catalogs of Nestlé, Ambev and PepsiCo, first in Operations and Maintenance and then on the Setup team, where I documented business rules and ran the daily meeting of a 6-person team. When around 200 Nestlé SKUs were left unmonitored by mistake, I coordinated the client, Delivery and Customer Success until it was fixed, the same day. That is where I learned to distrust incoming data, and it shows today in how my APIs validate input.',
    },
    tools: 'ClickUp · Notion · Trello · Excel',
  },
  {
    title: { pt: 'Assistente de Data Quality', en: 'Data Quality Assistant' },
    place: { pt: 'Lett Digital · freelance remoto', en: 'Lett Digital · remote freelance' },
    period: { pt: 'out/2021 a nov/2022', en: 'Oct 2021 to Nov 2022' },
    text: {
      pt: 'Validação de dados de e-commerce para grandes indústrias. Fui efetivado na Neogrid após a aquisição da Lett.',
      en: 'E-commerce data validation for large manufacturers. Hired full time by Neogrid after it acquired Lett.',
    },
  },
])

export const education = localize([
  { title: { pt: 'Bacharelado em Ciência da Computação', en: 'BSc in Computer Science' }, place: 'UNA', period: { pt: 'previsão dez/2027', en: 'expected Dec 2027' } },
  { title: 'Full Stack Python', place: 'EBAC', period: { pt: 'mai/2026 a dez/2026', en: 'May 2026 to Dec 2026' } },
])
