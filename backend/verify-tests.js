import fs from 'fs';

const data = JSON.parse(fs.readFileSync('./mocktests.json', 'utf8'));

console.log('\n📊 MOCK TESTS SUMMARY\n');
console.log('Total Mock Tests:', data.length);
console.log('\n');

data.forEach(t => {
  console.log(`✅ ${t.name}`);
  console.log(`   Questions: ${t.totalQuestions} | Marks: ${t.totalMarks} | Duration: ${Math.floor(t.duration/60)} min`);
  console.log(`   Exam Type: ${t.examType}`);
  console.log('');
});
