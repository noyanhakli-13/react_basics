import Card from '../Card'
import styles from './Pictures.module.css'

export default function Pictures() {
  return (
    <main className={styles.cardContainer}>
      <Card name="Hakan" Position="Stürmer" image="https://www.oefb.at/oefb2/images/1278650591628556536_1b38761830cdaa66c994-1,0-320x320.png" rating={4.5} />
      <Card name="Berke" Position="Mittelfeld" image="https://www.oefb.at/oefb2/images/1278650591628556536_702a90af128354194944-1,0-320x320.png" rating={4.0} />
      <Card name="Noyan" Position="Verteidiger" image="https://www.hchard.at/wp-content/uploads/2026/08/13_Hakli_Noyan-1920x1080.jpg" rating={4.2} />
      <Card name="Can" Position="Torwart" image="https://www.oefb.at/oefb2/images/1278650591628556536_a9b0fb8308092d950ffd-1,0-320x320.png" rating={4.8} />
    </main>
  )
}