import { useLayoutEffect, useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import { asset } from '../../i18n'
import { ui } from '../../i18n/ui'
import Badge from '../ui/Badge'
import TagList from '../ui/TagList'
import ProjectImage from './ProjectImage'
import ProjectLinks from './ProjectLinks'
import styles from './Projects.module.css'

// Detalhes de um projeto em um <dialog> nativo: o navegador cuida do foco,
// do fundo inerte e do fechamento com Esc.
export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null)
  const [current, setCurrent] = useState(0)
  const image = project.images[current]

  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby="dialog-titulo"
      onCancel={onClose} onClick={event => { if (event.target === ref.current) onClose() }}>
      <div>
        <button className={styles.close} onClick={onClose} aria-label={ui.closeDetails}><X /></button>
        <figure className={styles.figure}>
          <ProjectImage image={image} eager />
          {/* Diagramas ficam pequenos no celular: o link abre a imagem inteira para dar zoom. */}
          <figcaption>
            <span>{image.caption}</span>
            <a href={asset(image.src)} target="_blank" rel="noreferrer">
              <Maximize2 aria-hidden="true" /> {ui.fullImage}
            </a>
          </figcaption>
        </figure>

        {project.images.length > 1 && (
          <div className={styles.thumbs} role="group" aria-label={ui.projectImages}>
            {project.images.map((item, index) => (
              <button key={item.src} onClick={() => setCurrent(index)}
                aria-pressed={index === current} aria-label={ui.show + item.caption}>
                <img src={asset(item.src)} alt="" width="120" height="75" />
              </button>
            ))}
          </div>
        )}

        <div className={styles.details}>
          {project.badges && <div className={styles.badges}>{project.badges.map(b => <Badge key={b}>{b}</Badge>)}</div>}
          <h2 id="dialog-titulo">{project.title}</h2>
          <p>{project.summary}</p>
          <h3>{ui.decisions}</h3>
          <ul className={styles.decisions}>
            {project.decisions.map(text => <li key={text}>{text}</li>)}
          </ul>
          <TagList items={project.tags} label={ui.technologies} />
          {project.note && <p className={styles.note}>{project.note}</p>}
          <ProjectLinks project={project} />
        </div>
      </div>
    </dialog>
  )
}
