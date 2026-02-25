import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Sample data
const sampleMockTests = [
  {
    _id: '507f1f77bcf86cd799439011',
    name: 'UPSC Prelims Mock Test 1',
    examType: 'UPSC',
    duration: 7200, // 120 minutes
    totalMarks: 200,
    totalQuestions: 100,
    questions: [
      {
        id: 1,
        text: 'Which Article of the Indian Constitution deals with the abolition of untouchability?',
        options: ['Article 14', 'Article 15', 'Article 17', 'Article 19'],
        correct: 2,
        subject: 'Polity',
        marks: 2,
        explanation: 'Article 17 of the Indian Constitution abolishes untouchability and forbids its practice in any form.'
      },
      {
        id: 2,
        text: 'The Preamble was amended by which Constitutional Amendment?',
        options: ['42nd', '44th', '52nd', '61st'],
        correct: 0,
        subject: 'Polity',
        marks: 2,
        explanation: 'The 42nd Constitutional Amendment Act, 1976 amended the Preamble by adding Socialist, Secular, and Integrity.'
      },
      {
        id: 3,
        text: 'Which river is known as "Sorrow of Bihar"?',
        options: ['Ganga', 'Kosi', 'Gandak', 'Sone'],
        correct: 1,
        subject: 'Geography',
        marks: 2,
        explanation: 'The Kosi River is known as the "Sorrow of Bihar" because of its frequent devastating floods.'
      }
    ],
    createdBy: '507f1f77bcf86cd799439012',
    createdAt: new Date().toISOString()
  },
  {
    _id: '507f1f77bcf86cd799439013',
    name: 'SSC CGL Tier 1 Mock Test 1',
    examType: 'SSC',
    duration: 3600, // 60 minutes
    totalMarks: 200,
    totalQuestions: 100,
    questions: [
      {
        id: 1,
        text: 'If a number divided by 5 gives remainder 3, what is remainder when its square is divided by 5?',
        options: ['1', '2', '3', '4'],
        correct: 3,
        subject: 'Mathematics',
        marks: 2,
        explanation: 'When n = 5k + 3, then n² = 25k² + 30k + 9 = 5(5k² + 6k + 1) + 4. So remainder is 4.'
      },
      {
        id: 2,
        text: 'Synonym of "EPHEMERAL":',
        options: ['Permanent', 'Transient', 'Eternal', 'Lasting'],
        correct: 1,
        subject: 'English',
        marks: 2,
        explanation: 'EPHEMERAL means lasting for a very short time, temporary, or short-lived.'
      }
    ],
    createdBy: '507f1f77bcf86cd799439012',
    createdAt: new Date().toISOString()
  },
  {
    _id: '507f1f77bcf86cd799439014',
    name: 'IBPS PO Prelims Mock Test 1',
    examType: 'Banking',
    duration: 3600, // 60 minutes
    totalMarks: 100,
    totalQuestions: 100,
    questions: [
      {
        id: 1,
        text: 'What is the current Repo Rate?',
        options: ['4.0%', '4.5%', '5.0%', '5.5%'],
        correct: 0,
        subject: 'Banking',
        marks: 1,
        explanation: 'The Repo Rate is the rate at which RBI lends money to commercial banks. Current rate is 4.0%.'
      }
    ],
    createdBy: '507f1f77bcf86cd799439012',
    createdAt: new Date().toISOString()
  }
]

// Create mocktests.json file
const mockTestsFile = path.join(__dirname, 'mocktests.json')

try {
  fs.writeFileSync(mockTestsFile, JSON.stringify(sampleMockTests, null, 2))
  console.log('✅ Sample mock tests saved to mocktests.json')
  console.log('📊 Created', sampleMockTests.length, 'mock tests')
  console.log('🎯 Ready to use with the application!')
} catch (error) {
  console.error('❌ Error creating mocktests.json:', error)
  process.exit(1)
}