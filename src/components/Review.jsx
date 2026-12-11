export default function Review({ questions, answers, onBack }) {
  return (
    <div className="card">
      <h2>Answer Review</h2>
      <div className="review-list">
        {questions.map((q, i) => {
          const userAnswer = answers[i];
          const isCorrect = userAnswer === q.answer;
          return (
            <div key={i} className={`review-item ${isCorrect ? 'ok' : 'bad'}`}>
              <p className="review-q" dir="auto">{i + 1}. {q.question}</p>
              <p>
                Your answer:{' '}
                <strong>{userAnswer === null ? 'No answer (time up)' : q.options[userAnswer]}</strong>{' '}
                {isCorrect ? '✅' : '❌'}
              </p>
              {!isCorrect && (
                <p>Correct answer: <strong>{q.options[q.answer]}</strong></p>
              )}
              {q.questionUrdu && <p className="urdu" dir="rtl" lang="ur">{q.questionUrdu}</p>}
              {q.answerUrdu && (
                <p className="urdu" dir="rtl" lang="ur"><strong>وضاحت: </strong>{q.answerUrdu}</p>
              )}
            </div>
          );
        })}
      </div>
      <button className="btn btn-primary" onClick={onBack}>← Back to Result</button>
    </div>
  );
}
