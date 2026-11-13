import Pictures from './Pictures'
import styles from './Content.module.css'

export default function Content() {
  return (
    <div className={styles.container}>
      <div>Menu</div>
      <Pictures />
    </div>
  )
}