import DailyReport from "../features/reports/DailyReport";
import styles from "./ReportsPage.module.css";

export default function ReportsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Business overview</p>
        <h1>Daily report</h1>
        <p>Review completed orders and sales for a selected date.</p>
      </header>
      <DailyReport />
    </main>
  );
}
