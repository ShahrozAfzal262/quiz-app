export default function Header({ onHome }) {
  return (
    <header className="header">
      <h1 className="logo" onClick={onHome}>🧠 QuizMaster</h1>
    </header>
  );
}
