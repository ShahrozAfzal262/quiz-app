import { useState } from 'react';
import HighScores from './HighScores';
import CategoryStats from './CategoryStats';
import { loadProgress, getStats, getPosition } from '../progress';

const MODES = [
  { value: 'next', label: '▶ Next MCQs', hint: 'Continue in order from where you stopped' },
  { value: 'wrong', label: '❌ Wrong only', hint: 'Practice MCQs you got wrong' },
  { value: 'all', label: '🔀 All random', hint: 'Any MCQs from this category' },
];

export default function StartScreen({ questionBank, initial, onStart, onViewProgress }) {
  const categories = Object.keys(questionBank);
  const [name, setName] = useState(initial?.name || '');
  const [category, setCategory] = useState(initial?.category || categories[0]);
  const [count, setCount] = useState(initial?.count || 10);
  const [timePerQuestion, setTimePerQuestion] = useState(initial?.timePerQuestion || 15);
  const [mode, setMode] = useState(initial?.mode || 'next');
  const [error, setError] = useState('');

  const [progress] = useState(loadProgress);
  const total = questionBank[category].length;
  const stats = getStats(progress, questionBank[category]);
  const { position, rounds } = getPosition(category, total);
  const nextEnd = Math.min(position + count, total);
  const availableFor = { next: total - position, wrong: stats.wrong, all: total };
  const available = availableFor[mode];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (available === 0) {
      setError('You have no wrong MCQs in this category.');
      return;
    }
    onStart({ name: name.trim(), category, count, timePerQuestion, mode });
  };

  return (
    <div className="card start-card">
      <div className="start-head">
        <h2>Welcome to the Quiz!</h2>
        <p className="muted">Fill in the details and start the quiz.</p>
      </div>

      <div className="start-layout">
        <form onSubmit={handleSubmit} className="form">
          <div className="form-row">
            <label>
              Your Name
              <input
                type="text"
                value={name}
                placeholder="Enter your name"
                onChange={(e) => { setName(e.target.value); setError(''); }}
              />
            </label>

            <label>
              Category
              <select value={category} onChange={(e) => { setCategory(e.target.value); setError(''); }}>
                {categories.map((c) => (
                  <option key={c} value={c}>{c} ({questionBank[c].length} MCQs)</option>
                ))}
              </select>
            </label>
          </div>

          <div className="field">
            <span className="field-label">Which MCQs?</span>
            <div className="modes">
              {MODES.map((m) => {
                const n = availableFor[m.value];
                return (
                  <button
                    type="button"
                    key={m.value}
                    className={`mode ${mode === m.value ? 'mode-active' : ''}`}
                    onClick={() => { setMode(m.value); setError(''); }}
                    title={m.hint}
                  >
                    {m.label}
                    <small>{m.value === 'next' ? `${n} left in this round` : `${n} available`}</small>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="form-row">
            <label>
              Number of Questions
              <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={30}>30</option>
              </select>
            </label>

            <label>
              Time per Question
              <select value={timePerQuestion} onChange={(e) => setTimePerQuestion(Number(e.target.value))}>
                <option value={10}>10 seconds</option>
                <option value={15}>15 seconds</option>
                <option value={30}>30 seconds</option>
              </select>
            </label>
          </div>

          {mode === 'next' && (
            <div className="next-info">
              ▶ Next quiz: <strong>MCQ {position + 1} to {nextEnd}</strong> of {total}
              {rounds > 0 && <> · Round {rounds + 1} (completed {rounds} time{rounds > 1 ? 's' : ''})</>}
              {nextEnd === total && <><br />This is the last part — after it, MCQs start again from 1.</>}
            </div>
          )}
          {mode !== 'next' && available > 0 && available < count && (
            <span className="muted">Only {available} MCQs available in this mode — the quiz will have {available} questions.</span>
          )}

          {error && <span className="error">{error}</span>}
          <button type="submit" className="btn btn-primary btn-start">Start Quiz 🚀</button>
        </form>

        <aside className="start-side">
          <h3 className="side-title">📚 {category}</h3>
          <CategoryStats stats={stats} />
          <button type="button" className="btn btn-outline" onClick={() => onViewProgress(category)}>
            📊 See attempted &amp; remaining MCQs
          </button>
          <HighScores />
        </aside>
      </div>
    </div>
  );
}
