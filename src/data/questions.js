import basicIntelligence from './categories/basicIntelligence';
import generalKnowledge from './categories/generalKnowledge';
import pakistanAffairs from './categories/pakistanAffairs';
import islamiyat from './categories/islamiyat';
import everydayScience from './categories/everydayScience';
import computer from './categories/computer';
import english from './categories/english';
import urdu from './categories/urdu';

// Each category file stores questions as:
//   [question, correctAnswer, wrong1, wrong2, wrong3]
// Here they are converted to { question, options, answer } objects,
// where `answer` is the index of the correct option.
// `id` (question + correct answer) is used to remember which MCQs were attempted.
// Optional 6th/7th items: Urdu meaning of the question and of the answer.
function toQuestions(rows) {
  return rows.map(([question, a, b, c, d, questionUrdu, answerUrdu]) => ({
    id: `${question}||${a}`,
    question,
    options: [a, b, c, d],
    answer: 0,
    questionUrdu,
    answerUrdu,
  }));
}

const questionBank = {
  'Basic Intelligence': toQuestions(basicIntelligence),
  'General Knowledge': toQuestions(generalKnowledge),
  'Pakistan & Current Affairs': toQuestions(pakistanAffairs),
  'Islamiyat': toQuestions(islamiyat),
  'Everyday Science': toQuestions(everydayScience),
  'Computer': toQuestions(computer),
  'English Language': toQuestions(english),
  'Urdu Language': toQuestions(urdu),
};

export default questionBank;
