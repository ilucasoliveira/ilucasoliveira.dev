import { useState } from 'react'
import Section from '../ui/Section'
import { courseProjects, featuredProjects } from '../../data/projects'
import FeaturedProject from './FeaturedProject'
import ProjectCard from './ProjectCard'
import ProjectDialog from './ProjectDialog'
import styles from './Projects.module.css'

// Filtros criados a partir dos próprios dados: uma área nova aparece sozinha.
const filters = ['Todos', ...new Set(courseProjects.map(project => project.area))]

export default function Projects() {
  const [filter, setFilter] = useState('Todos')
  const [selected, setSelected] = useState(null)
  const visible = courseProjects.filter(project => filter === 'Todos' || project.area === filter)

  return (
    <Section id="projetos" title="Projetos"
      intro="Primeiro, os projetos pessoais que mais mostram como eu trabalho, todos publicados e documentados. Depois, os projetos do curso Full Stack Python da EBAC.">
      <h3 className={styles.groupTitle}>Em destaque</h3>
      <div className={styles.featuredList}>
        {featuredProjects.map((project, index) => (
          <FeaturedProject key={project.id} project={project} index={index} onOpen={setSelected} />
        ))}
      </div>

      <div className={styles.courseHead}>
        <h3 className={styles.groupTitle}>Projetos do curso EBAC</h3>
        <div className={styles.filters} role="group" aria-label="Filtrar projetos do curso por área">
          {filters.map(label => (
            <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>
          ))}
        </div>
      </div>
      <div className={styles.grid} aria-live="polite">
        {visible.map(project => <ProjectCard key={project.id} project={project} onOpen={setSelected} />)}
      </div>

      {selected && <ProjectDialog key={selected.id} project={selected} onClose={() => setSelected(null)} />}
    </Section>
  )
}
