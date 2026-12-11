export default function Option({ label, text, isSelected, isCorrect, isWrong, disabled, onClick }) {
  let className = 'option';
  if (isSelected) className += ' option-selected';
  if (isCorrect) className += ' option-correct';
  if (isWrong) className += ' option-wrong';

  return (
    <button className={className} onClick={onClick} disabled={disabled}>
      <span className="option-label">{label}</span>
      <span dir="auto">{text}</span>
    </button>
  );
}
