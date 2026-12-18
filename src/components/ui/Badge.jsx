import styles from './Badge.module.css'

// Selo curto, como "No ar" ou "Projeto final". "No ar" (ou "Live") ganha a cor de sucesso.
export default function Badge({ children }) {
  const text = typeof children === 'string' ? children.toLowerCase() : ''
  const live = text.includes('no ar') || text.includes('live')
  return <span className={styles.badge + (live ? ' ' + styles.live : '')}>{children}</span>
}
