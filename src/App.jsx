import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import About from './components/about/About'
import Projects from './components/projects/Projects'
import Skills from './components/skills/Skills'
import Contact from './components/contact/Contact'
import styles from './App.module.css'

// App só monta a página: cada seção cuida do próprio conteúdo e estilo.
export default function App() {
  return (
    <>
      <a className={styles.skip} href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main className={styles.main} id="conteudo">
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
