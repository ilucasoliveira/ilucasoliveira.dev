import { profile } from '../../data/profile'
import { ui } from '../../i18n/ui'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© {new Date().getFullYear()} {profile.name}. {ui.madeWith}</span>
      <a href="#sobre">{ui.backToTop}</a>
    </footer>
  )
}
