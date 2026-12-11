import { useCallback, useState } from 'react';
import ProgressBar from './ProgressBar';
import Timer from './Timer';
import Question from './Question';

export default function Quiz({ questions, settings, onAnswer, onFinish }) {
  const [index, setIndex] = useState(0);
  // answers[i] = chosen option index, or null if time ran out
  const [answers, setAnswers] = useState([]);

  const current = questions[index];
  const isLast = index === questions.length - 1;
  const answered = answers.length > index;
  const selected = answered ? answers[index] : null;

  const lockAnswer = (choice) => {
    if (answered) return;
    setAnswers((prev) => [...prev, choice]);
    onAnswer(index, choice);
  };

  const handleTimeUp = useCallback(() => {
    if (answers.length > index) return;
    setAnswers((prev) => (prev.length > index ? prev : [...prev, null]));
    onAnswer(index, null);
  }, [index, answers.length, onAnswer]);

  const handleNext = () => {
    if (isLast) onFinish(answers);
    else setIndex((i) => i + 1);
  };

  const score = answers.filter((a, i) => a === questions[i].answer).length;

  return (
    <div className="card">
      <div className="quiz-top">
        <span className="badge">{settings.category}</span>
        <span className="score">Score: {score}</span>
        <Timer
          key={index}
          duration={settings.timePerQuestion}
          paused={answered}
          onTimeUp={handleTimeUp}
        />
      </div>

      {settings.rangeLabel && <p className="muted range-label">{settings.rangeLabel}</p>}
      <ProgressBar current={index + 1} total={questions.length} />

      <Question data={current} selected={selected} showAnswer={answered} onSelect={lockAnswer} />

      {answered && (
        <div className="feedback">
          {selected === null && <p className="error">⏰ Time is up!</p>}
          {selected !== null && selected === current.answer && <p className="success">✅ Correct!</p>}
          {selected !== null && selected !== current.answer && (
            <p className="error">❌ Wrong! Correct answer: {current.options[current.answer]}</p>
          )}
          {current.answerUrdu && (
            <p className="urdu urdu-answer" dir="rtl" lang="ur">
              <strong>وضاحت: </strong>{current.answerUrdu}
            </p>
          )}
          <button className="btn btn-primary" onClick={handleNext}>
            {isLast ? 'Finish Quiz' : 'Next Question →'}
          </button>
        </div>
      )}
    </div>
  );
}
