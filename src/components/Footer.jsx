import Logo from './Logo';
import { categories } from '../data/categoryInfo';

export default function Footer({ onQuizLink }) {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p>MCQs practice for job and entry tests, with timed quizzes and saved progress.</p>
        </div>
        <nav aria-label="MCQ categories">
          <h2>MCQ Categories</h2>
          <div className="footer-cats">
            {categories.map((c) => <a key={c.slug} href={`#/mcqs/${c.slug}`}>{c.name}</a>)}
          </div>
        </nav>
        <nav aria-label="Quick links">
          <h2>Quick Links</h2>
          <a href="#/">Home</a>
          <a href="#/quiz" onClick={onQuizLink}>Take Test</a>
          <a href="#/progress">My Progress</a>
          <a href="#/about">About</a>
        </nav>
      </div>
      <p className="footer-end">© {new Date().getFullYear()} QuizMaster</p>
    </footer>
  );
}
