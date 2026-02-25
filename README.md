# Government Exam Preparation Platform

A comprehensive web application for government exam preparation (UPSC, SSC, Banking, Railway, Police, State PSC).

## Features
- Previous year papers with filters
- **Dynamic Mock Test System** - Create unlimited mock tests
- Timer with auto-submit functionality
- Auto result evaluation with detailed analysis
- Answer explanations
- User authentication (JWT)
- Admin panel for content management
- Performance analytics and leaderboards
- Responsive design

## Tech Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express + MongoDB
- Database: MongoDB with Mongoose
- Authentication: JWT

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone and Install Frontend Dependencies**
```bash
npm install
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Start MongoDB**
Make sure MongoDB is running on `mongodb://localhost:27017/examprep`

4. **Start Backend Server**
```bash
cd backend
npm start
# Server runs on http://localhost:5000
```

5. **Start Frontend Development Server**
```bash
npm run dev
# App runs on http://localhost:3001
```

## Database Structure

### MockTest Schema
```javascript
{
  name: String,
  examType: String, // UPSC, SSC, Banking, etc.
  duration: Number, // in seconds
  totalMarks: Number,
  totalQuestions: Number,
  questions: [{
    id: Number,
    text: String,
    options: [String], // 4 options
    correct: Number, // index 0-3
    subject: String,
    marks: Number,
    explanation: String
  }],
  createdBy: ObjectId,
  createdAt: Date
}
```

### Result Schema
```javascript
{
  userId: ObjectId,
  mockTestId: ObjectId,
  score: Number,
  total: Number,
  answers: Object, // {questionId: selectedOption}
  timeTaken: Number,
  createdAt: Date
}
```

## Admin Features

### Creating Mock Tests
1. Login as admin
2. Go to Admin Panel → Create Mock Tests
3. Fill test details (name, exam type, duration, marks)
4. Add questions one by one:
   - Question text
   - 4 options (A, B, C, D)
   - Select correct answer
   - Subject category
   - Marks per question
   - Explanation
5. Save the mock test

### Managing Mock Tests
- View all created mock tests
- Delete unwanted tests
- Filter by exam type

## Student Features

### Taking Mock Tests
1. Login as student
2. Go to Dashboard
3. Select any available mock test
4. Start test with timer
5. Answer questions
6. Auto-submit on time up or manual submit
7. View detailed results with:
   - Score and percentage
   - Correct/wrong answers
   - Time taken
   - Rank comparison

### Test Features
- Real-time timer
- Question navigation
- Answer saving
- Auto-submit on timeout
- Result analysis

## API Endpoints

### Mock Tests
- `GET /api/mocktests` - Get all mock tests
- `GET /api/mocktests/:id` - Get specific mock test
- `POST /api/mocktests` - Create new mock test (admin only)
- `PUT /api/mocktests/:id` - Update mock test (admin only)
- `DELETE /api/mocktests/:id` - Delete mock test (admin only)

### Results
- `POST /api/results` - Submit test result
- `GET /api/results/:userId` - Get user results

## Default Credentials
- **Admin**: admin@exam.com / admin123
- **Student**: student@exam.com / student123

## How to Add New Mock Tests

1. **Via Admin Panel (Recommended)**
   - Login as admin
   - Navigate to "Create Mock Tests" tab
   - Fill test information
   - Add questions with options and explanations
   - Save test

2. **Via API (Advanced)**
   ```javascript
   POST /api/mocktests
   {
     "name": "Test Name",
     "examType": "UPSC",
     "duration": 7200,
     "totalMarks": 200,
     "totalQuestions": 100,
     "questions": [...]
   }
   ```

3. **Database Direct (Not Recommended)**
   - Connect to MongoDB
   - Insert document into `mocktests` collection

## Sample JSON Data Structure

```json
{
  "name": "UPSC Prelims Mock Test 1",
  "examType": "UPSC",
  "duration": 7200,
  "totalMarks": 200,
  "totalQuestions": 100,
  "questions": [
    {
      "id": 1,
      "text": "Which Article deals with abolition of untouchability?",
      "options": ["Article 14", "Article 15", "Article 17", "Article 19"],
      "correct": 2,
      "subject": "Polity",
      "marks": 2,
      "explanation": "Article 17 abolishes untouchability..."
    }
  ]
}
```

## Deployment

### Environment Variables
Create `.env` file in backend directory:
```
MONGO_URI=mongodb://localhost:27017/examprep
JWT_SECRET=your_jwt_secret
PORT=5000
```

### Production Build
```bash
# Frontend
npm run build

# Backend
cd backend
npm start
```

## Contributing
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License
MIT License
