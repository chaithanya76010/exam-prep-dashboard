const fs = require('fs');

try {
    // Read the mocktests.json file
    const data = fs.readFileSync('mocktests.json', 'utf8');
    const mocktests = JSON.parse(data);

    // Find the NTPC test
    const ntpcTest = mocktests.find(test => test._id === 'rrb_ntpc_2025');

    if (!ntpcTest) {
        console.log('NTPC test not found');
        process.exit(1);
    }

    console.log(`Current NTPC test has ${ntpcTest.questions.length} questions`);

    // Remove the first 100 questions (keep questions 101-304)
    const remainingQuestions = ntpcTest.questions.slice(100);

    // Reassign IDs starting from 1
    remainingQuestions.forEach((question, index) => {
        question.id = index + 1;
    });

    // Update the test metadata
    ntpcTest.questions = remainingQuestions;
    ntpcTest.totalQuestions = remainingQuestions.length;
    ntpcTest.totalMarks = remainingQuestions.length; // Assuming 1 mark per question

    console.log(`Updated NTPC test now has ${ntpcTest.questions.length} questions`);

    // Write back to file
    fs.writeFileSync('mocktests.json', JSON.stringify(mocktests, null, 2));

    console.log('Successfully updated NTPC mock test - removed first 100 questions');

} catch (error) {
    console.error('Error:', error);
}