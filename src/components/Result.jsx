import CategoryStats from './CategoryStats';

export default function Result({
  settings, questions, answers, categoryStats, roundCompleted, totalInCategory,
  onRestart, onReview, onHome,
}) {
  const { name, category, mode, count } = settings;
  const total = questions.length;
  const correct = answers.filter((a, i) => a === questions[i].answer).length;
  const skipped = answers.filter((a) => a === null).length;
  const wrong = total - correct - skipped;
  const percent = Math.round((correct / total) * 100);

  let message = 'Keep practicing! 💪';
  let grade = 'F';
  if (percent >= 90) { message = 'Excellent! 🏆'; grade = 'A+'; }
  else if (percent >= 75) { message = 'Great job! 🎉'; grade = 'A'; }
  else if (percent >= 60) { message = 'Good work! 👍'; grade = 'B'; }
  else if (percent >= 40) { message = 'Not bad! 🙂'; grade = 'C'; }

  let restartLabel = '🔁 Play Again';
  if (mode === 'next') restartLabel = roundCompleted ? '🔁 Start again from MCQ 1' : `▶ Next ${count} MCQs`;

  return (
    <div className="card result">
      <h2>{message}</h2>
      <p className="muted">{name}, here is your {category} quiz result</p>
      {settings.rangeLabel && <p className="muted">{settings.rangeLabel}</p>}

      <div className={`score-circle ${percent >= 40 ? 'pass' : 'fail'}`}>
        <span className="score-percent">{percent}%</span>
        <span className="score-grade">Grade {grade}</span>
      </div>

      <div className="stats">
        <div className="stat stat-correct"><strong>{correct}</strong><span>Correct</span></div>
        <div className="stat stat-wrong"><strong>{wrong}</strong><span>Wrong</span></div>
        <div className="stat stat-skipped"><strong>{skipped}</strong><span>Time up</span></div>
      </div>

      {roundCompleted && (
        <div className="round-done">
          🎉 You have completed all {totalInCategory} MCQs of {category}!
          The next quiz will start again from MCQ 1.
        </div>
      )}

      <h3 className="cat-title">{category} — overall progress</h3>
      <CategoryStats stats={categoryStats} />

      <div className="actions">
        <button className="btn btn-primary" onClick={onRestart}>{restartLabel}</button>
        <button className="btn btn-secondary" onClick={onReview}>📋 Review Answers</button>
        <button className="btn btn-outline" onClick={onHome}>🏠 Home</button>
      </div>
    </div>
  );
}
