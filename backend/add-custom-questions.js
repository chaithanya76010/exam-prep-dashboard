import fs from 'fs';

// Function to add custom questions to a specific test
function addQuestionsToTest(testId, newQuestions) {
  const tests = JSON.parse(fs.readFileSync('mocktests.json', 'utf8'));
  
  const testIndex = tests.findIndex(t => t._id === testId);
  
  if (testIndex === -1) {
    console.log(`Test with ID ${testId} not found`);
    return;
  }
  
  // Get current max ID
  const currentMaxId = tests[testIndex].questions.length > 0 
    ? Math.max(...tests[testIndex].questions.map(q => q.id))
    : 0;
  
  // Add new questions with sequential IDs
  newQuestions.forEach((q, index) => {
    tests[testIndex].questions.push({
      id: currentMaxId + index + 1,
      ...q
    });
  });
  
  // Update total questions count
  tests[testIndex].totalQuestions = tests[testIndex].questions.length;
  
  fs.writeFileSync('mocktests.json', JSON.stringify(tests, null, 2));
  console.log(`Added ${newQuestions.length} questions to ${tests[testIndex].name}`);
  console.log(`Total questions now: ${tests[testIndex].questions.length}`);
}

// Example: Add sample questions to RRB NTPC
const sampleQuestions = [
  {
    text: "Which country will host the 2034 FIFA World Cup?",
    options: ["Saudi Arabia", "Brazil", "Russia", "Qatar"],
    correct: 0,
    subject: "Current Affairs",
    marks: 1
  },
  {
    text: "Infant mortality rate is the number of infants per thousand who die before reaching ___ year(s) of age.",
    options: ["three", "one", "two", "six"],
    correct: 1,
    subject: "General Knowledge",
    marks: 1
  },
  {
    text: "Which Article of the Indian Constitution automatically suspends the Fundamental Rights during emergencies?",
    options: ["359", "356", "352", "358"],
    correct: 3,
    subject: "Polity",
    marks: 1
  }
];

// Add questions to RRB NTPC test
addQuestionsToTest('rrb_ntpc_2025', sampleQuestions);

console.log('\nTo add more questions, edit this file and add them to the sampleQuestions array.');
console.log('Then run: node add-custom-questions.js');
