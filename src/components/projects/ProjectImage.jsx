import styles from './Projects.module.css'

// Imagem com proporção fixa, para os cards não "pularem" enquanto carregam.
export default function ProjectImage({ image, eager = false }) {
  return (
    <div className={styles.cover}>
      <img src={image.src} alt={image.alt} width="800" height="500"
        loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </div>
  )
}
