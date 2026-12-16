import { Plus } from 'lucide-react'
import TagList from '../ui/TagList'
import ProjectImage from './ProjectImage'
import ProjectLinks from './ProjectLinks'
import styles from './Projects.module.css'

// Card compacto dos projetos do curso. O título abre os detalhes.
export default function ProjectCard({ project, onOpen }) {
  return (
    <article className={styles.card}>
      <ProjectImage image={project.images[0]} />
      <p className={styles.area}>{project.area}{project.badges ? ' · ' + project.badges.join(' · ') : ''}</p>
      <h4>
        <button onClick={() => onOpen(project)} aria-haspopup="dialog"
          aria-label={'Ver detalhes de ' + project.title}>
          {project.title} <Plus aria-hidden="true" />
        </button>
      </h4>
      <p className={styles.summary}>{project.summary}</p>
      <TagList items={project.tags} />
      <ProjectLinks project={project} compact />
    </article>
  )
}
