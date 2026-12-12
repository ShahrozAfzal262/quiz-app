import questionBank from './questions';

// Website details for each category in questions.js:
// slug = used in the page link, mark = text on the card, topics = short description.
const INFO = {
  'Basic Intelligence': { slug: 'basic-intelligence', mark: 'IQ', topics: 'Series, analogies, coding, directions and reasoning' },
  'General Knowledge': { slug: 'general-knowledge', mark: 'GK', topics: 'Geography, capitals, currencies, history and sports' },
  'Pakistan & Current Affairs': { slug: 'pakistan-affairs', mark: 'PK', topics: 'History, constitution, geography and current affairs' },
  'Islamiyat': { slug: 'islamiyat', mark: 'ISL', topics: 'Holy Quran, Seerat, Khulafa-e-Rashideen and Hadith' },
  'Everyday Science': { slug: 'everyday-science', mark: 'H₂O', topics: 'Chemistry, human body, physics, instruments and space' },
  'Computer': { slug: 'computer', mark: '>_', topics: 'Word, Excel, PowerPoint, shortcuts, internet and security' },
  'English Language': { slug: 'english', mark: 'Aa', topics: 'Synonyms, antonyms, grammar, spelling and idioms' },
  'Urdu Language': { slug: 'urdu', mark: 'اردو', topics: 'Writers and books, grammar, word meanings and idioms' },
};

const slugify = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// A category added to questions.js still gets a page, even without an entry above.
export const categories = Object.keys(questionBank).map((name) => ({
  name,
  slug: slugify(name),
  mark: name.slice(0, 2),
  topics: '',
  ...INFO[name],
  questions: questionBank[name],
}));

export const totalMcqs = categories.reduce((sum, c) => sum + c.questions.length, 0);

export const findCategory = (slug) => categories.find((c) => c.slug === slug);
export const slugOf = (name) => categories.find((c) => c.name === name)?.slug;
