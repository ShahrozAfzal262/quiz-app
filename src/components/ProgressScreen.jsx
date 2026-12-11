import { useState } from 'react';
import CategoryStats from './CategoryStats';
import { loadProgress, getStats, getStatus, resetCategory } from '../progress';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'new', label: '🆕 Not attempted' },
  { value: 'correct', label: '✅ Correct' },
  { value: 'wrong', label: '❌ Wrong' },
];

const STATUS_LABEL = { new: 'Not attempted', correct: 'Correct', wrong: 'Wrong' };

export default function ProgressScreen({ questionBank, initialCategory, onBack }) {
  const categories = Object.keys(questionBank);
  const [category, setCategory] = useState(initialCategory || categories[0]);
  const [filter, setFilter] = useState('all');
  const [progress, setProgress] = useState(loadProgress);

  const list = questionBank[category];
  const stats = getStats(progress, list);
  const shown = list.filter((q) => filter === 'all' || getStatus(progress, q.id) === filter);

  const handleReset = () => {
    if (window.confirm(`Reset all progress for "${category}"? All its MCQs will become "Not attempted".`)) {
      resetCategory(list, category);
      setProgress(loadProgress());
    }
  };

  return (
    <div className="card">
      <div className="progress-head">
        <h2>📊 My Progress</h2>
        <button className="btn btn-outline" onClick={onBack}>← Back</button>
      </div>

      <div className="form">
        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => {
              const s = getStats(progress, questionBank[c]);
              return <option key={c} value={c}>{c} — {s.attempted}/{s.total} attempted</option>;
            })}
          </select>
        </label>
        <CategoryStats stats={stats} />
      </div>

      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={`mode ${filter === f.value ? 'mode-active' : ''}`}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <p className="muted">Showing {shown.length} MCQs</p>

      <div className="review-list">
        {shown.map((q) => {
          const status = getStatus(progress, q.id);
          const record = progress[q.id];
          return (
            <div key={q.id} className={`review-item status-${status}`}>
              <p className="review-q" dir="auto">{q.question}</p>
              {status === 'new' ? (
                <p className="muted">Not attempted yet</p>
              ) : (
                <>
                  <p dir="auto">Answer: <strong>{q.options[q.answer]}</strong></p>
                  {q.answerUrdu && (
                    <p className="urdu" dir="rtl" lang="ur"><strong>وضاحت: </strong>{q.answerUrdu}</p>
                  )}
                  <p className="muted">
                    Last result: {STATUS_LABEL[status]} · Attempted {record.attempts} time(s), correct {record.correctCount}
                  </p>
                </>
              )}
            </div>
          );
        })}
      </div>

      {stats.attempted > 0 && (
        <button className="btn btn-danger" onClick={handleReset}>🔄 Reset progress for this category</button>
      )}
    </div>
  );
}
