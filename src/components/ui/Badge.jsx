import styles from './Badge.module.css'

// Selo curto, como "No ar" ou "Projeto final". "No ar" ganha a cor de sucesso.
export default function Badge({ children }) {
  const live = typeof children === 'string' && children.toLowerCase().includes('no ar')
  return <span className={styles.badge + (live ? ' ' + styles.live : '')}>{children}</span>
}
