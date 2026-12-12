import { useState } from 'react';
import McqItem from '../components/McqItem';
import { categories } from '../data/categoryInfo';

const PER_PAGE = 10;

// First, last and the pages around the current one; null marks a gap.
function pageNumbers(page, pages) {
  const list = [];
  for (let n = 1; n <= pages; n++) {
    if (n === 1 || n === pages || Math.abs(n - page) <= 1) list.push(n);
    else if (list[list.length - 1] !== null) list.push(null);
  }
  return list;
}

export default function CategoryPage({ category, page: wanted }) {
  const [showAnswers, setShowAnswers] = useState(false);
  const { name, slug, topics, questions } = category;
  const pages = Math.ceil(questions.length / PER_PAGE);
  const page = Math.min(Math.max(Math.trunc(Number(wanted)) || 1, 1), pages);
  const start = (page - 1) * PER_PAGE;
  const shown = questions.slice(start, start + PER_PAGE);
  const href = (n) => `#/mcqs/${slug}/${n}`;

  return (
    <div className="wrap section page-split">
      <div>
        <h1 className="page-title">{name} MCQs</h1>
        <p className="muted">{topics}</p>

        <div className="toolbar">
          <span>MCQs {start + 1} to {start + shown.length} of {questions.length}</span>
          <label className="switch">
            <input type="checkbox" checked={showAnswers} onChange={(e) => setShowAnswers(e.target.checked)} />
            Show answers
          </label>
          <a href={`#/quiz/${slug}`} className="btn btn-primary">Take test</a>
        </div>

        {shown.map((q, i) => (
          <McqItem key={q.id} question={q} number={start + i + 1} showAnswer={showAnswers} />
        ))}

        <nav className="pager" aria-label="Pages">
          {page > 1 && <a href={href(page - 1)}>← Previous</a>}
          {pageNumbers(page, pages).map((n, i) => (
            n === null
              ? <span key={`gap${i}`}>…</span>
              : <a key={n} href={href(n)} aria-label={`Page ${n}`} aria-current={n === page ? 'page' : undefined}>{n}</a>
          ))}
          {page < pages && <a href={href(page + 1)}>Next →</a>}
        </nav>
      </div>

      <aside className="sidebar">
        <h2>All categories</h2>
        {categories.map((c) => (
          <a key={c.slug} href={`#/mcqs/${c.slug}`} aria-current={c.slug === slug ? 'page' : undefined}>
            {c.name} <small>{c.questions.length}</small>
          </a>
        ))}
      </aside>
    </div>
  );
}
