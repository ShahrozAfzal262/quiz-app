import Option from './Option';

export default function Question({ data, selected, showAnswer, onSelect }) {
  return (
    <div className="question">
      <h2 className="question-text" dir="auto">{data.question}</h2>
      {data.questionUrdu && (
        <p className="urdu urdu-question" dir="rtl" lang="ur">{data.questionUrdu}</p>
      )}
      <div className="options">
        {data.options.map((opt, i) => (
          <Option
            key={i}
            label={String.fromCharCode(65 + i)}
            text={opt}
            isSelected={selected === i}
            isCorrect={showAnswer && i === data.answer}
            isWrong={showAnswer && selected === i && i !== data.answer}
            disabled={showAnswer}
            onClick={() => onSelect(i)}
          />
        ))}
      </div>
    </div>
  );
}
