// Shows how many MCQs of a category are attempted / correct / wrong / remaining.
export default function CategoryStats({ stats }) {
  const done = stats.total ? Math.round((stats.attempted / stats.total) * 100) : 0;
  return (
    <div className="cat-stats">
      <div className="progress-info">
        <span>Attempted {stats.attempted} of {stats.total}</span>
        <span>{done}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${done}%` }} />
      </div>
      <div className="cat-stats-row">
        <span className="pill pill-correct">✅ Correct: {stats.correct}</span>
        <span className="pill pill-wrong">❌ Wrong: {stats.wrong}</span>
        <span className="pill pill-new">🆕 Remaining: {stats.remaining}</span>
      </div>
    </div>
  );
}
