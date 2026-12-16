import { profile } from '../../data/profile'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© {new Date().getFullYear()} {profile.name}. Feito com React e CSS Modules.</span>
      <a href="#sobre">Voltar ao topo</a>
    </footer>
  )
}
