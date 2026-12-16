import { useRef, useState } from 'react'
import { FileText, Menu, Moon, Sun, X } from 'lucide-react'
import { sections } from '../../data/sections'
import { contacts } from '../../data/profile'
import { useCurrentSection } from '../../hooks/useCurrentSection'
import { useTheme } from '../../hooks/useTheme'
import styles from './Header.module.css'

function ThemeSwitch() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'escuro'
  return (
    <button className={styles.round} onClick={toggle}
      aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'}>
      {dark ? <Sun /> : <Moon />}
    </button>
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
        <a href="#sobre" onClick={close} className={styles.logo} aria-label="Lucas de Oliveira, início">
          lucas<span>.</span>dev
        </a>
        <nav id="menu" aria-label="Principal" className={open ? styles.open : undefined}>
          {sections.map(({ id, label }) => (
            <a key={id} href={'#' + id} onClick={close}
              aria-current={current === id ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <div className={styles.tools}>
          <a className={styles.cv} href={contacts.cv} target="_blank" rel="noreferrer">
            <FileText aria-hidden="true" /> Currículo
          </a>
          <ThemeSwitch />
          <button className={styles.round + ' ' + styles.toggle} ref={toggleRef} aria-expanded={open}
            aria-controls="menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
