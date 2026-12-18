// Idioma da página. Cada versão é um HTML próprio (index.html em português e
// en/index.html em inglês), então o idioma é lido uma vez, do <html lang>.
const html = document.documentElement

export const lang = html.lang.toLowerCase().startsWith('en') ? 'en' : 'pt'

// Caminho até a raiz do site: "./" na versão em português e "../" na em inglês.
// Serve para as imagens da pasta public funcionarem nas duas versões.
const root = html.dataset.root || './'
export const asset = path => root + path.replace(/^\.\//, '')

// Endereço da outra versão do site, usado pelo botão de idioma.
export const otherLang = lang === 'en'
  ? { code: 'pt-BR', label: 'PT', href: '../', name: 'Ler em português' }
  : { code: 'en', label: 'EN', href: './en/', name: 'Read in English' }

// Troca cada objeto { pt, en } pelo texto do idioma atual, em qualquer
// profundidade. Assim os dados ficam com as duas línguas lado a lado.
export function localize(value) {
  if (Array.isArray(value)) return value.map(localize)
  if (value && typeof value === 'object') {
    const keys = Object.keys(value)
    if (keys.length === 2 && 'pt' in value && 'en' in value) return value[lang]
    return Object.fromEntries(keys.map(key => [key, localize(value[key])]))
  }
  return value
}
