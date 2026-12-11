// Tracks which MCQs the user has attempted, saved in the browser (localStorage).
// Stored shape: { [questionId]: { attempts, correctCount, last: 'correct' | 'wrong' } }
import { syncToFile } from './storage';

const KEY = 'quiz-progress';

export function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

function save(progress) {
  localStorage.setItem(KEY, JSON.stringify(progress));
  syncToFile();
}

// Record the result of every question in a finished quiz.
export function saveResults(questions, answers) {
  const progress = loadProgress();
  questions.forEach((q, i) => {
    const prev = progress[q.id] || { attempts: 0, correctCount: 0 };
    const ok = answers[i] === q.answer;
    progress[q.id] = {
      attempts: prev.attempts + 1,
      correctCount: prev.correctCount + (ok ? 1 : 0),
      last: ok ? 'correct' : 'wrong',
    };
  });
  save(progress);
}

// 'new' = never attempted, otherwise the result of the latest attempt.
export function getStatus(progress, id) {
  return progress[id]?.last || 'new';
}

export function getStats(progress, list) {
  const stats = { total: list.length, attempted: 0, correct: 0, wrong: 0, remaining: 0 };
  list.forEach((q) => {
    const status = getStatus(progress, q.id);
    if (status === 'new') stats.remaining++;
    else {
      stats.attempted++;
      stats[status]++;
    }
  });
  return stats;
}

export function resetCategory(list, category) {
  const progress = loadProgress();
  list.forEach((q) => delete progress[q.id]);
  save(progress);
  if (category) {
    const all = loadPositions();
    delete all[category];
    localStorage.setItem(POS_KEY, JSON.stringify(all));
    syncToFile();
  }
}

// ----- Sequential ("Next MCQs") position, per category -----
// Stored shape: { [category]: { position, rounds } }
// position = index of the next MCQ to ask, rounds = full rounds completed.
const POS_KEY = 'quiz-position';

function loadPositions() {
  try {
    return JSON.parse(localStorage.getItem(POS_KEY)) || {};
  } catch {
    return {};
  }
}

export function getPosition(category, total) {
  const entry = loadPositions()[category] || { position: 0, rounds: 0 };
  // If questions were removed from the file, start over safely
  const position = entry.position >= total ? 0 : entry.position;
  return { position, rounds: entry.rounds };
}

// Move forward after a finished quiz. Returns true if the whole category was just completed.
export function advancePosition(category, by, total) {
  const all = loadPositions();
  const { position, rounds } = getPosition(category, total);
  let next = position + by;
  let completed = false;
  if (next >= total) {
    next = 0;
    completed = true;
  }
  all[category] = { position: next, rounds: rounds + (completed ? 1 : 0) };
  localStorage.setItem(POS_KEY, JSON.stringify(all));
  syncToFile();
  return completed;
}
