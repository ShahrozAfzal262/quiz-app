export default function ProgressBar({ current, total }) {
  const percent = (current / total) * 100;
  return (
    <div className="progress">
      <div className="progress-info">
        <span>Question {current} of {total}</span>
        <span>{Math.round(percent)}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
