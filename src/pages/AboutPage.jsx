import { categories, totalMcqs } from '../data/categoryInfo';

export default function AboutPage() {
  return (
    <div className="wrap section narrow">
      <div className="card prose">
        <h1 className="page-title">About QuizMaster</h1>
        <p>
          QuizMaster helps you prepare for job and entry tests with {totalMcqs} MCQs
          in {categories.length} subjects.
        </p>
        <h2>Read and practice</h2>
        <p>Open any category from the MCQs menu. Choose an option to see the right answer, or turn on “Show answers” to read them all.</p>
        <h2>Take a timed test</h2>
        <p>Choose a subject, the number of questions and the time for each one. “Next MCQs” continues from where you stopped, and “Wrong only” repeats the ones you missed.</p>
        <h2>Follow your progress</h2>
        <p>Every test answer is saved, so My Progress shows what you got right, what you got wrong and what is left. Reading on the category pages does not change it.</p>
      </div>
    </div>
  );
}
