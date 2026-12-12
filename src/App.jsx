import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StartScreen from './components/StartScreen';
import Quiz from './components/Quiz';
import Result from './components/Result';
import Review from './components/Review';
import ProgressScreen from './components/ProgressScreen';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import SearchPage from './pages/SearchPage';
import AboutPage from './pages/AboutPage';
import questionBank from './data/questions';
import { findCategory, slugOf } from './data/categoryInfo';
import { useRoute, navigate } from './router';
import {
  loadProgress, getStatus, getStats, saveResults, getPosition, advancePosition,
} from './progress';
import { syncToFile } from './storage';

// Shuffle helper (Fisher–Yates)
function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function App() {
  const route = useRoute();
  const [page, param, pageNumber] = route;
  // screens inside the quiz page: start | quiz | result | review
  const [screen, setScreen] = useState('start');
  const [settings, setSettings] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [roundCompleted, setRoundCompleted] = useState(false);

  // Leaving the quiz page ends the quiz (answers given so far are already saved).
  useEffect(() => setScreen('start'), [route]);

  const category = findCategory(param);
  let title = 'MCQs practice and tests';
  if (page === 'mcqs' && category) title = `${category.name} MCQs`;
  else if (page === 'quiz') title = 'Take a test';
  else if (page === 'progress') title = 'My progress';
  else if (page === 'search') title = 'Search';
  else if (page === 'about') title = 'About';
  useEffect(() => { document.title = `${title} | QuizMaster`; }, [title]);

  const startQuiz = (config) => {
    const list = questionBank[config.category];
    let pool;
    let rangeLabel = '';

    if (config.mode === 'next') {
      // Sequential: continue from where the last quiz of this category stopped.
      // At the end of the category the quiz is shorter; after that it starts from MCQ 1 again.
      const { position } = getPosition(config.category, list.length);
      pool = list.slice(position, position + config.count);
      rangeLabel = `MCQs ${position + 1}–${position + pool.length} of ${list.length}`;
    } else {
      // wrong = MCQs answered wrong last time, all = any MCQ (random)
      const progress = loadProgress();
      pool = shuffle(
        list.filter((q) => config.mode === 'all' || getStatus(progress, q.id) === 'wrong')
      ).slice(0, config.count);
    }

    setSettings({ ...config, rangeLabel });
    if (pool.length === 0) {
      setScreen('start');
      return;
    }

    // Shuffle each question's options and track where the correct answer ends up.
    const picked = pool.map((q) => {
      const order = shuffle(q.options.map((_, i) => i));
      return {
        id: q.id,
        question: q.question,
        options: order.map((i) => q.options[i]),
        answer: order.indexOf(q.answer),
        questionUrdu: q.questionUrdu,
        answerUrdu: q.answerUrdu,
      };
    });
    setQuestions(picked);
    setAnswers([]);
    setRoundCompleted(false);
    setScreen('quiz');
  };

  // Saved right after each answer, so closing the app mid-quiz loses nothing:
  // the next "Next MCQs" quiz continues from the first unanswered MCQ.
  const saveAnswer = (index, choice) => {
    saveResults([questions[index]], [choice]);
    if (settings.mode === 'next') {
      const total = questionBank[settings.category].length;
      if (advancePosition(settings.category, 1, total)) setRoundCompleted(true);
    }
  };

  const finishQuiz = (userAnswers) => {
    setAnswers(userAnswers);
    const score = userAnswers.filter((a, i) => a === questions[i].answer).length;
    saveHighScore(settings, score, questions.length);
    setScreen('result');
  };

  const restart = () => startQuiz(settings);
  // Needed when a "Take Test" link is clicked while already on the quiz page.
  const goToStart = () => setScreen('start');

  const renderQuiz = () => {
    if (screen === 'quiz') {
      return <Quiz questions={questions} settings={settings} onAnswer={saveAnswer} onFinish={finishQuiz} />;
    }
    if (screen === 'result') {
      return (
        <Result
          settings={settings}
          questions={questions}
          answers={answers}
          categoryStats={getStats(loadProgress(), questionBank[settings.category])}
          roundCompleted={roundCompleted}
          totalInCategory={questionBank[settings.category].length}
          onRestart={restart}
          onReview={() => setScreen('review')}
          onHome={() => navigate('/')}
        />
      );
    }
    if (screen === 'review') {
      return <Review questions={questions} answers={answers} onBack={() => setScreen('result')} />;
    }
    return (
      <StartScreen
        key={param}
        questionBank={questionBank}
        initial={{ ...settings, ...(category && { category: category.name }) }}
        onStart={startQuiz}
        onViewProgress={(name) => navigate(`/progress/${slugOf(name)}`)}
      />
    );
  };

  const renderPage = () => {
    if (page === 'mcqs' && category) {
      return <CategoryPage key={category.slug} category={category} page={pageNumber} />;
    }
    if (page === 'search') return <SearchPage key={param} query={param || ''} />;
    if (page === 'about') return <AboutPage />;
    if (page === 'quiz') return <div className="container">{renderQuiz()}</div>;
    if (page === 'progress') {
      return (
        <div className="container">
          <ProgressScreen
            key={param}
            questionBank={questionBank}
            initialCategory={category?.name}
            onBack={() => navigate(param ? `/quiz/${param}` : '/')}
          />
        </div>
      );
    }
    return <HomePage onQuizLink={goToStart} />;
  };

  return (
    <div className="app">
      <Navbar route={route} onQuizLink={goToStart} />
      <main>{renderPage()}</main>
      <Footer onQuizLink={goToStart} />
    </div>
  );
}

function saveHighScore(settings, score, total) {
  const list = JSON.parse(localStorage.getItem('quiz-highscores') || '[]');
  list.push({
    name: settings.name,
    category: settings.category,
    score,
    total,
    percent: Math.round((score / total) * 100),
    date: new Date().toLocaleDateString(),
  });
  list.sort((a, b) => b.percent - a.percent);
  localStorage.setItem('quiz-highscores', JSON.stringify(list.slice(0, 5)));
  syncToFile();
}
