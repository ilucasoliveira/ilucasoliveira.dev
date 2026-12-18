import { useRef, useState } from 'react'
import { FileText, Menu, Moon, Sun, X } from 'lucide-react'
import { sections } from '../../data/sections'
import { contacts } from '../../data/profile'
import { otherLang } from '../../i18n'
import { ui } from '../../i18n/ui'
import { useCurrentSection } from '../../hooks/useCurrentSection'
import { useTheme } from '../../hooks/useTheme'
import styles from './Header.module.css'

function ThemeSwitch() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'escuro'
  return (
    <button className={styles.round} onClick={toggle} aria-label={dark ? ui.themeLight : ui.themeDark}>
      {dark ? <Sun /> : <Moon />}
    </button>
  )
}

// Leva para a mesma página na outra língua (português ou inglês).
function LanguageSwitch() {
  return (
    <a className={styles.round + ' ' + styles.lang} href={otherLang.href}
      hrefLang={otherLang.code} lang={otherLang.code} aria-label={otherLang.name}>
      {otherLang.label}
    </a>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const current = useCurrentSection()
  const toggleRef = useRef(null)
  const close = () => setOpen(false)

  // Esc fecha o menu no celular e devolve o foco ao botão que o abriu.
  function handleKey(event) {
    if (open && event.key === 'Escape') {
      close()
      toggleRef.current.focus()
    }
  }

  return (
    <header className={styles.header} onKeyDown={handleKey}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close() }}>
      <div className={styles.row}>
        <a href="#sobre" onClick={close} className={styles.logo} aria-label={ui.home}>
          Lucas de Oliveira<span>.</span>
        </a>
        <nav id="menu" aria-label={ui.mainNav} className={open ? styles.open : undefined}>
          {sections.map(({ id, label }) => (
            <a key={id} href={'#' + id} onClick={close}
              aria-current={current === id ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <div className={styles.tools}>
          <a className={styles.cv} href={contacts.cv} target="_blank" rel="noreferrer">
            <FileText aria-hidden="true" /> {ui.cv}
          </a>
          <LanguageSwitch />
          <ThemeSwitch />
          <button className={styles.round + ' ' + styles.toggle} ref={toggleRef} aria-expanded={open}
            aria-controls="menu" aria-label={open ? ui.menuClose : ui.menuOpen}
            onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
