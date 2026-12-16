import styles from './Section.module.css'

// Estrutura comum às seções: âncora, título com o ponto de destaque e
// uma frase de introdução opcional. Evita repetir esse cabeçalho em cada seção.
export default function Section({ id, title, intro, className, children }) {
  const titleId = id + '-titulo'
  return (
    <section id={id} aria-labelledby={titleId} className={styles.section + (className ? ' ' + className : '')}>
      <header className={styles.head}>
        <h2 id={titleId}>{title}<span>.</span></h2>
        {intro && <p>{intro}</p>}
      </header>
      {children}
    </section>
  )
}
