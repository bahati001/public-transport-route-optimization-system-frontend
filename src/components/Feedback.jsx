export default function Feedback({ message, error = false }) {
  if (!message) return null;
  return <div role="status" className={error ? "feedback error" : "feedback success"}>{message}</div>;
}
