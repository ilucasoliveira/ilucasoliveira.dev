import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import About from './components/about/About'
import Projects from './components/projects/Projects'
import Background from './components/about/Background'
import Skills from './components/skills/Skills'
import Contact from './components/contact/Contact'
import { ui } from './i18n/ui'
import styles from './App.module.css'

// App só monta a página: cada seção cuida do próprio conteúdo e estilo.
// Ordem pensada para quem recruta: quem sou e provas, projetos, trajetória,
// habilidades e contato.
export default function App() {
  return (
    <>
      <a className={styles.skip} href="#conteudo">{ui.skip}</a>
      <Header />
      <main className={styles.main} id="conteudo">
        <About />
        <Projects />
        <Background />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
