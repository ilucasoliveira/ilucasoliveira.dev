import { CircleCheck, Database, LayoutTemplate, Rocket, Server, Sparkles } from 'lucide-react'
import Section from '../ui/Section'
import TagList from '../ui/TagList'
import { skillGroups, strengths } from '../../data/skills'
import styles from './Skills.module.css'

// Os dados guardam só o nome do ícone; aqui ele vira o componente.
const icons = { server: Server, database: Database, layout: LayoutTemplate, check: CircleCheck, rocket: Rocket, sparkles: Sparkles }

export default function Skills() {
  return (
    <Section id="habilidades" title="Habilidades"
      intro="Tecnologias que uso nos projetos acima, todas com código público para conferir.">
      <div className={styles.groups}>
        {skillGroups.map(({ title, icon, items }) => {
          const Icon = icons[icon]
          return (
            <div key={title} className={styles.group}>
              <h3><Icon aria-hidden="true" /> {title}</h3>
              <TagList items={items} label={title} size="large" />
            </div>
          )
        })}
      </div>

      <h3 className={styles.subtitle}>Além do código</h3>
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
