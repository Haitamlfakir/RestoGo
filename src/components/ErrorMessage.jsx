import "./Feedback.css";

export default function ErrorMessage({ error }) {
  return (
    <div className="feedback-error" role="alert">
      <span className="feedback-error-icon" aria-hidden="true">!</span>
      <p>{error}</p>
    </div>
  );
}
