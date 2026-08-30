export default function ProgressBar({ percent }) {
  return (
    <div className="progress-wrap">
      <div className="progress-bar" style={{ width: `${percent}%` }} />
    </div>
  );
}
