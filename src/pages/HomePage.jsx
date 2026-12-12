import SearchBox from '../components/SearchBox';
import McqItem from '../components/McqItem';
import HighScores from '../components/HighScores';
import { categories, totalMcqs } from '../data/categoryInfo';
import { loadProgress, getStats } from '../progress';

// The same question all day, a different one tomorrow.
function questionOfTheDay() {
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  const category = categories[day % categories.length];
  const round = Math.floor(day / categories.length);
  return { category, question: category.questions[round % category.questions.length] };
}

export default function HomePage({ onQuizLink }) {
  const progress = loadProgress();
  const daily = questionOfTheDay();

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <h1>Prepare for your test, one MCQ at a time</h1>
          <p>{totalMcqs} MCQs in {categories.length} subjects. Read them with answers, or take a timed test.</p>
          <SearchBox />
          <div className="hero-actions">
            <a href="#/quiz" className="btn btn-light" onClick={onQuizLink}>Take a test</a>
            <a href="#/progress" className="btn btn-ghost">See my progress</a>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="section-title">MCQ categories</h2>
        <div className="cat-grid">
          {categories.map((c) => {
            const stats = getStats(progress, c.questions);
            return (
              <a key={c.slug} href={`#/mcqs/${c.slug}`} className="cat-card">
                <span className="cat-mark" aria-hidden="true">{c.mark}</span>
                <h3>{c.name}</h3>
                <p>{c.topics}</p>
                <span className="progress-track">
                  <span className="progress-fill" style={{ width: `${(stats.attempted / stats.total) * 100}%` }} />
                </span>
                <small>{stats.attempted} of {stats.total} attempted</small>
              </a>
            );
          })}
        </div>
      </section>

      <section className="wrap section home-split">
        <div>
          <h2 className="section-title">Question of the day</h2>
          <McqItem question={daily.question} tag={daily.category} />
        </div>
        <HighScores />
      </section>
    </>
  );
}
