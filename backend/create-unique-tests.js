import fs from 'fs';

// Base question templates with variations
const createUniqueQuestions = (count, examType) => {
  const questions = [];
  let id = 1;
  
  // Generate unique questions based on exam type
  const generators = {
    upsc: () => generateUPSCQuestions(count),
    ssc: () => generateSSCQuestions(count),
    banking: () => generateBankingQuestions(count),
    railway: () => generateRailwayQuestions(count),
    nda: () => generateNDAQuestions(count),
    cds: () => generateCDSQuestions(count),
    police: () => generatePoliceQuestions(count),
    gate: () => generateGATEQuestions(count),
    ctet: () => generateCTETQuestions(count)
  };
  
  const generator = generators[examType.toLowerCase()] || generators.ssc;
  return generator();
};

function generateUPSCQuestions(count) {
  const questions = [];
  const topics = {
    polity: 30,
    geography: 25,
    history: 20,
    economy: 15,
    environment: 10
  };
  
  let id = 1;
  
  // Polity questions
  for (let i = 0; i < topics.polity && id <= count; i++, id++) {
    questions.push({
      id,
      text: `Polity Question ${i + 1}: Which Article of Constitution deals with ${['Fundamental Rights', 'Directive Principles', 'Emergency Provisions', 'Amendment Procedure', 'Judicial Review'][i % 5]}?`,
      options: [`Article ${14 + i}`, `Article ${15 + i}`, `Article ${17 + i}`, `Article ${19 + i}`],
      correct: i % 4,
      subject: "Polity",
      marks: 2
    });
  }
  
  // Geography questions  
  for (let i = 0; i < topics.geography && id <= count; i++, id++) {
    questions.push({
      id,
      text: `Geography Question ${i + 1}: Which is the ${['longest', 'largest', 'highest', 'deepest', 'widest'][i % 5]} ${['river', 'lake', 'mountain', 'plateau', 'desert'][i % 5]} in India?`,
      options: [`Option A ${i}`, `Option B ${i}`, `Option C ${i}`, `Option D ${i}`],
      correct: i % 4,
      subject: "Geography",
      marks: 2
    });
  }
  
  // Continue for other subjects...
  while (id <= count) {
    questions.push({
      id,
      text: `General Question ${id}: Sample question about Indian ${['History', 'Economy', 'Culture', 'Science', 'Environment'][id % 5]}?`,
      options: [`Option A`, `Option B`, `Option C`, `Option D`],
      correct: id % 4,
      subject: "General Studies",
      marks: 2
    });
    id++;
  }
  
  return questions;
}

function generateSSCQuestions(count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    const subjects = ['Mathematics', 'English', 'General Knowledge', 'Reasoning'];
    questions.push({
      id: i + 1,
      text: `${subjects[i % 4]} Q${i + 1}: Sample question for SSC exam?`,
      options: [`Option A`, `Option B`, `Option C`, `Option D`],
      correct: i % 4,
      subject: subjects[i % 4],
      marks: 2
    });
  }
  return questions;
}

function generateBankingQuestions(count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    const subjects = ['Banking Awareness', 'Quantitative Aptitude', 'English', 'Reasoning'];
    questions.push({
      id: i + 1,
      text: `${subjects[i % 4]} Q${i + 1}: Banking exam question?`,
      options: [`Option A`, `Option B`, `Option C`, `Option D`],
      correct: i % 4,
      subject: subjects[i % 4],
      marks: 1
    });
  }
  return questions;
}

function generateRailwayQuestions(count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    const subjects = ['Mathematics', 'General Knowledge', 'Reasoning', 'General Science'];
    questions.push({
      id: i + 1,
      text: `${subjects[i % 4]} Q${i + 1}: Railway exam question?`,
      options: [`Option A`, `Option B`, `Option C`, `Option D`],
      correct: i % 4,
      subject: subjects[i % 4],
      marks: 1
    });
  }
  return questions;
}

function generateNDAQuestions(count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    const subjects = ['Mathematics', 'General Ability', 'Physics', 'Chemistry'];
    questions.push({
      id: i + 1,
      text: `${subjects[i % 4]} Q${i + 1}: NDA exam question?`,
      options: [`Option A`, `Option B`, `Option C`, `Option D`],
      correct: i % 4,
      subject: subjects[i % 4],
      marks: 2.5
    });
  }
  return questions;
}

function generateCDSQuestions(count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    const subjects = ['English', 'Mathematics', 'General Knowledge'];
    questions.push({
      id: i + 1,
      text: `${subjects[i % 3]} Q${i + 1}: CDS exam question?`,
      options: [`Option A`, `Option B`, `Option C`, `Option D`],
      correct: i % 4,
      subject: subjects[i % 3],
      marks: 1
    });
  }
  return questions;
}

function generatePoliceQuestions(count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    const subjects = ['General Knowledge', 'Reasoning', 'Mathematics', 'General Awareness'];
    questions.push({
      id: i + 1,
      text: `${subjects[i % 4]} Q${i + 1}: Police exam question?`,
      options: [`Option A`, `Option B`, `Option C`, `Option D`],
      correct: i % 4,
      subject: subjects[i % 4],
      marks: 2
    });
  }
  return questions;
}

function generateGATEQuestions(count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    const subjects = ['Technical', 'Mathematics', 'Aptitude'];
    questions.push({
      id: i + 1,
      text: `${subjects[i % 3]} Q${i + 1}: GATE exam question?`,
      options: [`Option A`, `Option B`, `Option C`, `Option D`],
      correct: i % 4,
      subject: subjects[i % 3],
      marks: 1
    });
  }
  return questions;
}

function generateCTETQuestions(count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    const subjects = ['Child Development', 'Pedagogy', 'Language', 'Mathematics'];
    questions.push({
      id: i + 1,
      text: `${subjects[i % 4]} Q${i + 1}: CTET exam question?`,
      options: [`Option A`, `Option B`, `Option C`, `Option D`],
      correct: i % 4,
      subject: subjects[i % 4],
      marks: 1
    });
  }
  return questions;
}

// Read existing tests
const tests = JSON.parse(fs.readFileSync('mocktests.json', 'utf8'));

// Regenerate with unique questions
tests.forEach(test => {
  console.log(`Generating ${test.totalQuestions} unique questions for ${test.name}`);
  test.questions = createUniqueQuestions(test.totalQuestions, test.examType);
});

fs.writeFileSync('mocktests.json', JSON.stringify(tests, null, 2));
console.log('All tests regenerated with unique questions!');
