export default function HighScores() {
  const scores = JSON.parse(localStorage.getItem('quiz-highscores') || '[]');
  if (scores.length === 0) return null;

  return (
    <div className="highscores">
      <h3>🏆 Top Scores</h3>
      <ol>
        {scores.map((s, i) => (
          <li key={i}>
            <span>{s.name} <small className="muted">({s.category})</small></span>
            <strong>{s.score}/{s.total} — {s.percent}%</strong>
          </li>
        ))}
      </ol>
    </div>
  );
}
