import { localize } from '../i18n'

// As seções do portfólio, na ordem da página. O id é usado na âncora (#sobre)
// e no menu; fica igual nas duas línguas para os links não quebrarem.
export const sections = localize([
  { id: 'sobre', label: { pt: 'Sobre mim', en: 'About' } },
  { id: 'projetos', label: { pt: 'Projetos', en: 'Projects' } },
  { id: 'trajetoria', label: { pt: 'Trajetória', en: 'Background' } },
  { id: 'habilidades', label: { pt: 'Habilidades', en: 'Skills' } },
  { id: 'contato', label: { pt: 'Contato', en: 'Contact' } },
])
