import { useEffect, useState } from 'react'

const KEY = 'tema'

// Lê a preferência salva; sem ela, segue o tema do sistema operacional.
function initialTheme() {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'escuro' || saved === 'claro') return saved
  } catch { /* armazenamento bloqueado: segue para o padrão do sistema */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'
}

// Guarda o tema no <html data-theme> e no localStorage.
export function useTheme() {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem(KEY, theme) }
    catch { /* o tema ainda funciona nesta visita se o armazenamento estiver bloqueado */ }
  }, [theme])

  const toggle = () => setTheme(current => (current === 'escuro' ? 'claro' : 'escuro'))
  return { theme, toggle }
}
