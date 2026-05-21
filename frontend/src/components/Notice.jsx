export default function Notice({ message }) {
  if (!message) return null;
  return <p className="notice">{message}</p>;
}
