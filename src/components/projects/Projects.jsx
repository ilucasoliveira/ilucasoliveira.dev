import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Section from '../ui/Section'
import { backendProjects, featuredProjects, frontendProjects } from '../../data/projects'
import { sections } from '../../data/sections'
import { lang } from '../../i18n'
import { ui } from '../../i18n/ui'
import FeaturedProject from './FeaturedProject'
import ProjectCard from './ProjectCard'
import ProjectDialog from './ProjectDialog'
import styles from './Projects.module.css'

const title = sections.find(section => section.id === 'projetos').label
const intro = lang === 'en'
  ? 'First, four personal projects, all documented and three of them live. Then more back-end work, including my final project for the EBAC Full Stack Python course.'
  : 'Primeiro, quatro projetos pessoais, todos documentados e três deles no ar. Depois, mais projetos de back-end, incluindo o projeto final do curso Full Stack Python da EBAC.'

const frontendIds = frontendProjects.map(project => 'projeto-' + project.id)
const currentHash = () => decodeURIComponent(window.location.hash.slice(1))

export default function Projects() {
  const [selected, setSelected] = useState(null)
  // Abre já na carga se o endereço aponta para um projeto do grupo fechado.
  const [showFrontend, setShowFrontend] = useState(() => frontendIds.includes(currentHash()))

  // Um link de habilidade pode apontar para um projeto do grupo fechado.
  // Nesse caso o grupo abre e a página rola até o projeto.
  useEffect(() => {
    const scrollTo = id => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    if (frontendIds.includes(currentHash())) scrollTo(currentHash())

    function openFromHash() {
      const id = currentHash()
      if (!frontendIds.includes(id)) return
      setShowFrontend(true)
      scrollTo(id)
    }
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [])

  return (
    <Section id="projetos" title={title} intro={intro}>
      <h3 className={styles.groupTitle}>{ui.featured}</h3>
      <div className={styles.featuredList}>
        {featuredProjects.map((project, index) => (
          <FeaturedProject key={project.id} project={project} index={index} onOpen={setSelected} />
        ))}
      </div>

      <h3 className={styles.groupTitle}>{ui.moreBackend}</h3>
      <div className={styles.grid}>
        {backendProjects.map(project => <ProjectCard key={project.id} project={project} onOpen={setSelected} />)}
      </div>

      {/* Projetos de front-end do curso: fechados por padrão, para o foco ficar no back-end. */}
      <div className={styles.courseHead}>
        <h3 className={styles.groupTitle}>{ui.frontendCourse}</h3>
        <button className={styles.expand} aria-expanded={showFrontend} aria-controls="projetos-frontend"
          onClick={() => setShowFrontend(!showFrontend)}>
          {showFrontend ? ui.hideCourse : ui.showCourse(frontendProjects.length)}
          <ChevronDown aria-hidden="true" />
        </button>
      </div>
      <div id="projetos-frontend" className={styles.grid} hidden={!showFrontend}>
        {frontendProjects.map(project => <ProjectCard key={project.id} project={project} onOpen={setSelected} />)}
      </div>

      {selected && <ProjectDialog key={selected.id} project={selected} onClose={() => setSelected(null)} />}
    </Section>
  )
}
