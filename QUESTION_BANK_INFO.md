# Question Bank Information

## Current Question Database

### Test 1: UPSC Prelims 2023
- **Questions**: 15
- **Duration**: 120 minutes
- **Subjects**: History, Polity, Geography
- **Topics**: Indian Constitution, Presidents, Geography, Freedom Movement

### Test 2: SSC CGL Tier 1
- **Questions**: 20
- **Duration**: 60 minutes
- **Subjects**: Mathematics, English, General Knowledge, Reasoning
- **Topics**: Percentages, Vocabulary, Current Affairs, Logical Reasoning

### Test 3: Banking PO
- **Questions**: 15
- **Duration**: 60 minutes
- **Subjects**: Banking, Mathematics, English, Reasoning
- **Topics**: Banking Terms, Interest Calculations, Grammar, Analogies

### Test 4: Railway NTPC
- **Questions**: 20
- **Duration**: 90 minutes
- **Subjects**: General Knowledge, Mathematics, English, Reasoning
- **Topics**: Railway History, Basic Math, Grammar, Pattern Recognition

## Features Added

✅ Real exam-like questions for each category
✅ Subject-wise categorization
✅ Different difficulty levels
✅ Proper time allocation per test
✅ Subject-wise performance analysis in results
✅ Comprehensive answer explanations
✅ Audio explanations for each question

## How to Add More Questions

Edit `src/data/questionBank.js` and add questions in this format:

```javascript
{
  id: 1,
  text: 'Your question here?',
  options: ['Option A', 'Option B', 'Option C', 'Option D'],
  correct: 0, // Index of correct answer (0-3)
  subject: 'Subject Name' // Optional
}
```

## Future Enhancements

- Add more questions (target: 100+ per test)
- Add difficulty levels
- Add detailed explanations
- Add reference links
- Add image-based questions
- Add previous year papers (2020-2024)
