import styles from "./Feedback.module.css";

export default function ErrorMessage({ error }) {
  return (
    <div className={styles.error} role="alert">
      <span className={styles.errorIcon} aria-hidden="true">!</span>
      <p>{error}</p>
    </div>
  );
}
