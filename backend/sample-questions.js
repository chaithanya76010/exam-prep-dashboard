// Sample questions generator
const generateQuestions = (count, subject, marks) => {
  const questions = [];
  const samples = {
    "Polity": [
      {"text": "Which Article of the Indian Constitution deals with the abolition of untouchability?", "options": ["Article 14", "Article 15", "Article 17", "Article 19"], "correct": 2},
      {"text": "The Preamble was amended by which Constitutional Amendment?", "options": ["42nd", "44th", "52nd", "61st"], "correct": 0},
      {"text": "Which Schedule deals with Anti-Defection Law?", "options": ["9th", "10th", "11th", "12th"], "correct": 1}
    ],
    "Mathematics": [
      {"text": "What is 15% of 200?", "options": ["20", "25", "30", "35"], "correct": 2},
      {"text": "The square root of 144 is?", "options": ["10", "11", "12", "13"], "correct": 2},
      {"text": "If 2x + 3 = 11, what is x?", "options": ["2", "3", "4", "5"], "correct": 2}
    ],
    "English": [
      {"text": "Synonym of 'EPHEMERAL':", "options": ["Permanent", "Transient", "Eternal", "Lasting"], "correct": 1},
      {"text": "Antonym of 'VERBOSE':", "options": ["Wordy", "Concise", "Lengthy", "Detailed"], "correct": 1},
      {"text": "Choose the correctly spelt word:", "options": ["Accomodation", "Accommodation", "Acommodation", "Acomodation"], "correct": 1}
    ],
    "General Knowledge": [
      {"text": "The first woman Prime Minister of India was?", "options": ["Indira Gandhi", "Pratibha Patil", "Sonia Gandhi", "Sarojini Naidu"], "correct": 0},
      {"text": "The Quit India Movement was launched in?", "options": ["1940", "1942", "1945", "1947"], "correct": 1},
      {"text": "The largest state in India by area is?", "options": ["Madhya Pradesh", "Maharashtra", "Rajasthan", "Uttar Pradesh"], "correct": 2}
    ]
  };
  
  const pool = samples[subject] || samples["General Knowledge"];
  for (let i = 0; i < count; i++) {
    const q = pool[i % pool.length];
    questions.push({
      id: i + 1,
      text: q.text,
      options: q.options,
      correct: q.correct,
      subject: subject,
      marks: marks
    });
  }
  return questions;
};

module.exports = { generateQuestions };
