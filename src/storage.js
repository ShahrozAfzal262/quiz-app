// Keeps the browser's saved quiz data (localStorage) in step with quiz-data.json
// in the project folder (served by the dev server, see vite.config.js).
const KEYS = ['quiz-progress', 'quiz-position', 'quiz-highscores'];
const API = '/api/quiz-data';

// Called once before the app renders: the file is the main copy.
export async function loadSavedData() {
  try {
    const res = await fetch(API);
    if (!res.ok) return;
    const data = await res.json();
    const fileHasData = KEYS.some((k) => data[k] != null);
    if (fileHasData) {
      KEYS.forEach((k) => {
        if (data[k] != null) localStorage.setItem(k, JSON.stringify(data[k]));
      });
    } else {
      // First run with the file: copy whatever the browser already had into it.
      syncToFile();
    }
  } catch {
    // No dev server API (e.g. built version): the browser's copy is used.
  }
}

// Called after every change.
export function syncToFile() {
  const data = {};
  KEYS.forEach((k) => {
    try {
      const value = JSON.parse(localStorage.getItem(k));
      if (value != null) data[k] = value;
    } catch {
      // ignore broken value
    }
  });
  fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    keepalive: true,
  }).catch(() => {});
}
