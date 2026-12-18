import { Images } from 'lucide-react'
import Badge from '../ui/Badge'
import TagList from '../ui/TagList'
import { ui } from '../../i18n/ui'
import ProjectImage from './ProjectImage'
import ProjectLinks from './ProjectLinks'
import styles from './Projects.module.css'

// Projeto em destaque: imagem grande, números, as principais decisões e links.
// "index" alterna o lado da imagem para a leitura não ficar monótona.
export default function FeaturedProject({ project, index, onOpen }) {
  const [cover] = project.images
  return (
    <article id={'projeto-' + project.id} className={styles.featured + (index % 2 ? ' ' + styles.reverse : '')}>
      <button className={styles.media} onClick={() => onOpen(project)} aria-haspopup="dialog"
        aria-label={ui.imagesAndDetailsOf + project.title}>
        <ProjectImage image={cover} eager={index === 0} />
        <span className={styles.more}><Images aria-hidden="true" /> {ui.seeDetails}{project.images.length > 1 ? ui.andImages(project.images.length) : ''}</span>
      </button>

      <div className={styles.body}>
        <div className={styles.badges}>{project.badges.map(b => <Badge key={b}>{b}</Badge>)}</div>
        <h4>{project.title}</h4>
        <p className={styles.summary}>{project.summary}</p>

        {project.metrics && (
          <>
            <dl className={styles.metrics}>
              {project.metrics.map(({ value, label }) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            {project.metricsDate && <p className={styles.metricsDate}>{project.metricsDate}</p>}
          </>
        )}

        <ul className={styles.decisions}>
          {project.decisions.slice(0, 3).map(text => <li key={text}>{text}</li>)}
        </ul>
        <TagList items={project.tags} label={ui.technologies} />
        {project.note && <p className={styles.note}>{project.note}</p>}
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}
