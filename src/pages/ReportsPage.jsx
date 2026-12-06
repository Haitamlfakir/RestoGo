import DailyReport from "../features/reports/DailyReport";
import "./ReportsPage.css";

export default function ReportsPage() {
  return (
    <main className="reports-page">
      <header className="reports-page-header">
        <p className="reports-page-eyebrow">Business overview</p>
        <h1>Daily report</h1>
        <p>Review completed orders and sales for a selected date.</p>
      </header>
      <DailyReport />
    </main>
  );
}
