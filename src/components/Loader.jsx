import "./Feedback.css";

export default function Loader() {
  return (
    <div className="feedback-loader" role="status" aria-live="polite">
      <span className="feedback-loader-spinner" aria-hidden="true" />
      <span>Loading…</span>
    </div>
  );
}
