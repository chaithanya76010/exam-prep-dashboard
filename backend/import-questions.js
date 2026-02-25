import fs from 'fs';

function parseQuestionsFromTemplate(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const questions = [];
  
  // Split by --- separator
  const blocks = content.split('---').filter(b => b.trim());
  
  for (const block of blocks) {
    const lines = block.trim().split('\n').filter(l => l.trim());
    
    let question = {
      text: '',
      options: [],
      correct: 0,
      subject: 'General',
      marks: 1
    };
    
    for (const line of lines) {
      if (line.startsWith('Q:')) {
        question.text = line.substring(2).trim();
      } else if (line.startsWith('A:')) {
        question.options[0] = line.substring(2).trim();
      } else if (line.startsWith('B:')) {
        question.options[1] = line.substring(2).trim();
      } else if (line.startsWith('C:')) {
        question.options[2] = line.substring(2).trim();
      } else if (line.startsWith('D:')) {
        question.options[3] = line.substring(2).trim();
      } else if (line.startsWith('Correct:')) {
        question.correct = parseInt(line.substring(8).trim());
      } else if (line.startsWith('Subject:')) {
        question.subject = line.substring(8).trim();
      } else if (line.startsWith('Marks:')) {
        question.marks = parseFloat(line.substring(6).trim());
      }
    }
    
    // Only add if question has all required fields
    if (question.text && question.options.length === 4) {
      questions.push(question);
    }
  }
  
  return questions;
}

function addQuestionsToTest(testId, newQuestions) {
  const tests = JSON.parse(fs.readFileSync('mocktests.json', 'utf8'));
  
  const testIndex = tests.findIndex(t => t._id === testId);
  
  if (testIndex === -1) {
    console.log(`Test with ID ${testId} not found`);
    return;
  }
  
  // Clear existing questions and add new ones
  tests[testIndex].questions = [];
  
  newQuestions.forEach((q, index) => {
    tests[testIndex].questions.push({
      id: index + 1,
      ...q
    });
  });
  
  tests[testIndex].totalQuestions = tests[testIndex].questions.length;
  
  fs.writeFileSync('mocktests.json', JSON.stringify(tests, null, 2));
  console.log(`✓ Added ${newQuestions.length} questions to ${tests[testIndex].name}`);
  console.log(`✓ Total questions: ${tests[testIndex].questions.length}`);
}

// Usage
console.log('Parsing questions from template...');
const questions = parseQuestionsFromTemplate('questions-template.txt');
console.log(`Found ${questions.length} valid questions`);

if (questions.length > 0) {
  console.log('\nAdding questions to RRB NTPC test...');
  addQuestionsToTest('rrb_ntpc_2025', questions);
} else {
  console.log('\nNo valid questions found. Please check the template format.');
}
