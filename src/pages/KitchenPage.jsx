import KitchenScreen from "../features/kitchen/KitchenScreen";
import styles from "./KitchenPage.module.css";

export default function KitchenPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Restaurant operations</p>
        <h1>Kitchen</h1>
        <p className={styles.description}>
          Keep track of orders being prepared. The queue refreshes
          automatically.
        </p>
      </header>
      <KitchenScreen />
    </main>
  );
}
