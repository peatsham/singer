import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Singer</h1>

      <div className={styles.hero}>
        <img src="/images/drift.jpg" alt="Live performance" />
      </div>

      <div className={styles.row}>
        <img src="/images/shadepete.jpg" alt="Studio session" />
        <img src="/images/wowsax.jpg" alt="Sound healing" />
      </div>
    </main>
  );
}
