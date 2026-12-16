import styles from './TagList.module.css'

// Lista de etiquetas (tecnologias). "size" troca só o tamanho.
export default function TagList({ items, label = 'Tecnologias', size = 'normal' }) {
  return (
    <ul className={styles.tags + ' ' + styles[size]} aria-label={label}>
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}
