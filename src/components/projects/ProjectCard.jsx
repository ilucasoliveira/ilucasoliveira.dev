import { Plus } from 'lucide-react'
import TagList from '../ui/TagList'
import { ui } from '../../i18n/ui'
import ProjectImage from './ProjectImage'
import ProjectLinks from './ProjectLinks'
import styles from './Projects.module.css'

// Card compacto dos demais projetos. O título abre os detalhes.
export default function ProjectCard({ project, onOpen }) {
  return (
    <article id={'projeto-' + project.id} className={styles.card}>
      <ProjectImage image={project.images[0]} />
      <p className={styles.area}>{project.area}{project.badges ? ' · ' + project.badges.join(' · ') : ''}</p>
      <h4>
        <button onClick={() => onOpen(project)} aria-haspopup="dialog" aria-label={ui.detailsOf + project.title}>
          {project.title} <Plus aria-hidden="true" />
        </button>
      </h4>
      <p className={styles.summary}>{project.summary}</p>
      <TagList items={project.tags} label={ui.technologies} />
      <ProjectLinks project={project} compact />
    </article>
  )
}
