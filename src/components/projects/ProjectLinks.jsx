import { BookOpen, Clock, ExternalLink, Github } from 'lucide-react'
import { ui } from '../../i18n/ui'
import styles from './Projects.module.css'

// Cada tipo de link tem um ícone: demonstração, documentação ou código.
const icons = { demo: ExternalLink, docs: BookOpen, code: Github }

// O plano gratuito do Render desliga o servidor parado; a primeira visita o acorda.
const sleepsWhenIdle = href => new URL(href).hostname.endsWith('onrender.com')

export default function ProjectLinks({ project, compact = false }) {
  // No card compacto mostramos só o primeiro link de cada tipo, para não poluir.
  const links = compact
    ? project.links.filter((link, i, all) => all.findIndex(other => other.type === link.type) === i)
    : project.links
  const coldStart = links.some(link => sleepsWhenIdle(link.href))

  return (
    <>
      <ul className={styles.links} aria-label={ui.linksOf + project.title}>
        {links.map(({ type, label, href }) => {
          const Icon = icons[type]
          return (
            <li key={href}>
              {/* O nome do projeto no aria-label diferencia links com o mesmo texto, como "Código". */}
              <a href={href} target="_blank" rel="noreferrer" className={type === 'demo' ? styles.primary : undefined}
                aria-label={label + ': ' + project.title + ui.newTab}>
                <Icon aria-hidden="true" /> {label}
              </a>
            </li>
          )
        })}
      </ul>
      {coldStart && <p className={styles.coldStart}><Clock aria-hidden="true" /> {ui.coldStart}</p>}
    </>
  )
}
