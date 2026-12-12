import { useState } from 'react';
import { navigate } from '../router';

export default function SearchBox({ initial = '' }) {
  const [text, setText] = useState(initial);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) navigate(`/search/${encodeURIComponent(text.trim())}`);
  };

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <input
        type="search"
        dir="auto"
        value={text}
        placeholder="Search MCQs, e.g. capital"
        aria-label="Search MCQs"
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="btn btn-accent">Search</button>
    </form>
  );
}
