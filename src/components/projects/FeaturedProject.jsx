import { Images } from 'lucide-react'
import Badge from '../ui/Badge'
import TagList from '../ui/TagList'
import ProjectImage from './ProjectImage'
import ProjectLinks from './ProjectLinks'
import styles from './Projects.module.css'

// Projeto em destaque: imagem grande, números, as principais decisões e links.
// "index" alterna o lado da imagem para a leitura não ficar monótona.
export default function FeaturedProject({ project, index, onOpen }) {
  const [cover] = project.images
  return (
    <article className={styles.featured + (index % 2 ? ' ' + styles.reverse : '')}>
      <button className={styles.media} onClick={() => onOpen(project)} aria-haspopup="dialog"
        aria-label={'Ver imagens e detalhes de ' + project.title}>
        <ProjectImage image={cover} eager={index === 0} />
        <span className={styles.more}><Images aria-hidden="true" /> Ver detalhes{project.images.length > 1 ? ' e ' + project.images.length + ' imagens' : ''}</span>
      </button>

      <div className={styles.body}>
        <div className={styles.badges}>{project.badges.map(b => <Badge key={b}>{b}</Badge>)}</div>
        <h3>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>

        {project.metrics && (
          <dl className={styles.metrics}>
            {project.metrics.map(({ value, label }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        )}

        <ul className={styles.decisions}>
          {project.decisions.slice(0, 3).map(text => <li key={text}>{text}</li>)}
        </ul>
        <TagList items={project.tags} />
        {project.note && <p className={styles.note}>{project.note}</p>}
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}
