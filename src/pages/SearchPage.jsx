import SearchBox from '../components/SearchBox';
import McqItem from '../components/McqItem';
import { categories } from '../data/categoryInfo';

const LIMIT = 30;

export default function SearchPage({ query }) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = words.length === 0 ? [] : categories.flatMap((c) => c.questions
    .filter((q) => {
      const text = `${q.question} ${q.options.join(' ')}`.toLowerCase();
      return words.every((w) => text.includes(w));
    })
    .map((q) => ({ q, category: c })));

  let summary = `${found.length} found for "${query}"`;
  if (found.length === 0) summary = `No MCQs found for "${query}". Try a shorter word or check the spelling.`;
  else if (found.length > LIMIT) summary += `, showing the first ${LIMIT}. Add a word to narrow it down.`;

  return (
    <div className="wrap section narrow">
      <h1 className="page-title">Search MCQs</h1>
      <SearchBox initial={query} />
      {query && <p className="muted search-count">{summary}</p>}
      {found.slice(0, LIMIT).map(({ q, category }) => <McqItem key={q.id} question={q} tag={category} />)}
    </div>
  );
}
