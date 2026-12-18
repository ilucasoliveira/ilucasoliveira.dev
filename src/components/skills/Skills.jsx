import { CircleCheck, Database, LayoutTemplate, Rocket, Server, Sparkles } from 'lucide-react'
import Section from '../ui/Section'
import { skillGroups, strengths } from '../../data/skills'
import { projectById } from '../../data/projects'
import { sections } from '../../data/sections'
import { lang } from '../../i18n'
import { ui } from '../../i18n/ui'
import styles from './Skills.module.css'

// Os dados guardam só o nome do ícone; aqui ele vira o componente.
const icons = { server: Server, database: Database, layout: LayoutTemplate, check: CircleCheck, rocket: Rocket, sparkles: Sparkles }

const title = sections.find(section => section.id === 'habilidades').label
const intro = lang === 'en'
  ? 'Each one linked to a project where you can see it in use.'
  : 'Cada uma ligada a um projeto onde dá para ver o uso.'

export default function Skills() {
  return (
    <Section id="habilidades" title={title} intro={intro}>
      <div className={styles.groups}>
        {skillGroups.map(({ title, icon, items, note }) => {
          const Icon = icons[icon]
          return (
            <div key={title} className={styles.group}>
              <h3><Icon aria-hidden="true" /> {title}</h3>
              <ul className={styles.skills} aria-label={title}>
                {items.map(({ name, project }) => (
                  <li key={name}>
                    <a href={'#projeto-' + project} title={projectById[project].title}
                      aria-label={ui.seeProjectOf(name) + ', ' + projectById[project].title}>{name}</a>
                  </li>
                ))}
              </ul>
              {note && <p className={styles.note}>{note}</p>}
            </div>
          )
        })}
      </div>

      <h3 className={styles.subtitle}>{ui.beyondCode}</h3>
      <div className={styles.strengths}>
        {strengths.map(({ title, text }) => (
          <div key={title}>
            <h4>{title}</h4>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
