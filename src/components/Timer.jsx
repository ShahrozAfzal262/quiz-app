import { useEffect, useState } from 'react';

// Counts down from `duration` and calls onTimeUp at 0.
// The parent remounts it (via `key`) for each new question; `paused` stops it.
export default function Timer({ duration, paused, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (paused) return;
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLeft, paused, onTimeUp]);

  return (
    <div className={`timer ${timeLeft <= 5 ? 'timer-danger' : ''}`}>
      ⏱ {timeLeft}s
    </div>
  );
}
