import fs from 'fs';
import { questionBank } from './question-bank.js';

const generateUniqueQuestions = (count, subjects, marksPerQ) => {
  const questions = [];
  const allQuestions = [];
  
  // Combine all question types
  subjects.forEach(subject => {
    if (questionBank[subject]) {
      allQuestions.push(...questionBank[subject].map(q => ({...q, subject: subject})));
    }
  });
  
  // Generate questions by cycling through available ones
  for (let i = 0; i < count; i++) {
    const baseQ = allQuestions[i % allQuestions.length];
    questions.push({
      id: i + 1,
      text: baseQ.text,
      options: baseQ.options,
      correct: baseQ.correct,
      subject: baseQ.subject || subjects[0],
      marks: marksPerQ
    });
  }
  
  return questions;
};

const tests = [
  {
    _id: "upsc_ias_2025",
    name: "UPSC IAS Prelims 2025",
    examType: "UPSC",
    duration: 7200,
    totalMarks: 2025,
    totalQuestions: 100,
    questions: generateUniqueQuestions(100, ['upsc', 'gk'], 2)
  }
];

// Add remaining tests
tests.forEach(test => {
  test.createdBy = "507f1f77bcf86cd799439012";
  test.createdAt = "2026-02-18T06:25:52.476Z";
});

fs.writeFileSync('mocktests.json', JSON.stringify(tests, null, 2));
console.log(`Generated ${tests.length} tests successfully!`);
