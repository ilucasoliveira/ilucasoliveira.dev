import { Briefcase, GraduationCap } from 'lucide-react'
import Section from '../ui/Section'
import { education, experience } from '../../data/profile'
import { sections } from '../../data/sections'
import { lang } from '../../i18n'
import { ui } from '../../i18n/ui'
import styles from './About.module.css'

const title = sections.find(section => section.id === 'trajetoria').label
const intro = lang === 'en'
  ? 'Almost 5 years in data quality before I started coding, and my degree in progress.'
  : 'Quase 5 anos em qualidade de dados antes de programar, e a formação em andamento.'

// Um bloco da trajetória (experiência ou formação). Reaproveitado pelas duas listas.
function Timeline({ title, icon: Icon, items }) {
  return (
    <div className={styles.timeline}>
      <h3><Icon aria-hidden="true" /> {title}</h3>
      <ol>
        {items.map(item => (
          <li key={item.title + item.place}>
            <p className={styles.period}>{item.period}</p>
            <h4>{item.title}</h4>
            <p className={styles.place}>{item.place}</p>
            {item.text && <p>{item.text}</p>}
            {item.tools && <p className={styles.tools}>{item.tools}</p>}
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function Background() {
  return (
    <Section id="trajetoria" title={title} intro={intro}>
      <div className={styles.path}>
        <Timeline title={ui.experience} icon={Briefcase} items={experience} />
        <Timeline title={ui.education} icon={GraduationCap} items={education} />
      </div>
    </Section>
  )
}
