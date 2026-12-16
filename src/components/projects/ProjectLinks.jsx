import { BookOpen, ExternalLink, Github } from 'lucide-react'
import styles from './Projects.module.css'

// Cada tipo de link tem um ícone: demonstração, documentação ou código.
const icons = { demo: ExternalLink, docs: BookOpen, code: Github }

export default function ProjectLinks({ project, compact = false }) {
  // No card compacto mostramos só o primeiro link de cada tipo, para não poluir.
  const links = compact
    ? project.links.filter((link, i, all) => all.findIndex(other => other.type === link.type) === i)
    : project.links

  return (
    <ul className={styles.links} aria-label={'Links de ' + project.title}>
      {links.map(({ type, label, href }) => {
        const Icon = icons[type]
        return (
          <li key={href}>
            <a href={href} target="_blank" rel="noreferrer" className={type === 'demo' ? styles.primary : undefined}>
              <Icon aria-hidden="true" /> {label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
