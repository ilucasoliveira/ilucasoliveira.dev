// Dados pessoais e profissionais. Ficam separados dos componentes para que
// atualizar o portfólio (um link, uma data, um texto) não exija mexer no JSX.

export const contacts = {
  email: 'lucasoliveirapimentel.dev@gmail.com',
  github: 'https://github.com/ilucasoliveira',
  linkedin: 'https://www.linkedin.com/in/ilucasoliveira/',
  // Currículo publicado no site pessoal.
  cv: 'https://ilucasoliveira.dev/cv-lucas-de-oliveira-en.pdf',
}

export const profile = {
  name: 'Lucas de Oliveira',
  role: 'Desenvolvedor full stack com foco em back-end Python',
  availability: 'Disponível para vagas júnior e estágio, remoto',
  location: 'Barbacena, MG',
  photo: './images/lucas.webp',
  summary:
    'Desenvolvo APIs com FastAPI, PostgreSQL e Redis e interfaces em React. Antes de programar, passei quase 5 anos em qualidade de dados, onde dado consistente era o trabalho todo. Hoje construo os sistemas que mantêm esse dado consistente.',
}

// Fatos que um recrutador procura nos primeiros segundos.
export const quickFacts = [
  { label: 'Experiência', value: 'Quase 5 anos em trabalho remoto' },
  { label: 'Formação', value: 'Ciência da Computação, previsão dez/2027' },
  { label: 'Inglês', value: 'Avançado' },
  { label: 'Modelo', value: 'Remoto, a partir de Barbacena, MG' },
]

export const experience = [
  {
    title: 'Assistente de Data Quality',
    place: 'Neogrid · remoto',
    period: 'nov/2022 a jun/2026',
    text: 'Cerca de 1.000 SKUs por dia nos catálogos de Nestlé, Ambev e PepsiCo, primeiro em Operações e Manutenção e depois no time de Setup. Quando cerca de 200 SKUs da Nestlé ficaram sem monitoramento por engano, coordenei cliente, Delivery e Customer Success até a correção, no mesmo dia.',
  },
  {
    title: 'Assistente de Data Quality',
    place: 'Lett Digital · freelance remoto',
    period: 'out/2021 a nov/2022',
    text: 'Validação de dados de e-commerce para grandes indústrias. Fui efetivado na Neogrid após a aquisição da Lett.',
  },
]

export const education = [
  { title: 'Bacharelado em Ciência da Computação', place: 'UNA', period: 'previsão dez/2027' },
  { title: 'Full Stack Python', place: 'EBAC', period: 'mai/2026 a dez/2026' },
]
