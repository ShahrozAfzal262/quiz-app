import { useState } from 'react';
import Question from './Question';

// In the data the correct option is always first. Mix the options, but keep the
// same order for a question every time, so it does not jump around while reading.
function mixOptions(q) {
  const score = (text) => {
    let h = 2166136261;
    for (const ch of q.id + text) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    return (h ^ (h >>> 13)) >>> 0;
  };
  const order = q.options
    .map((text, i) => ({ i, s: score(`${i}${text}`) }))
    .sort((a, b) => a.s - b.s);
  return {
    ...q,
    options: order.map((o) => q.options[o.i]),
    answer: order.findIndex((o) => o.i === q.answer),
  };
}

// One MCQ for reading and practice. Choosing an option shows the right answer.
// This is not a test, so it does not change the saved progress.
export default function McqItem({ question, number, tag, showAnswer = false }) {
  const [selected, setSelected] = useState(null);
  const [data] = useState(() => mixOptions(question));
  const revealed = showAnswer || selected !== null;

  return (
    <article className="mcq">
      {(number || tag) && (
        <p className="mcq-meta">
          {number && <span>MCQ {number}</span>}
          {tag && <a href={`#/mcqs/${tag.slug}`}>{tag.name}</a>}
        </p>
      )}
      <Question data={data} selected={selected} showAnswer={revealed} onSelect={setSelected} />
      {revealed && data.answerUrdu && (
        <p className="urdu urdu-answer" dir="rtl" lang="ur"><strong>وضاحت: </strong>{data.answerUrdu}</p>
      )}
    </article>
  );
}
