import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
app.use(cors())
app.use(express.json())

// JSON-based storage for development
const users = [
  {
    _id: '507f1f77bcf86cd799439012',
    name: 'Admin',
    email: 'admin@exam.com',
    password: await bcrypt.hash('admin123', 10),
    role: 'admin'
  },
  {
    _id: '507f1f77bcf86cd799439013',
    name: 'Student Demo',
    email: 'student@exam.com',
    password: await bcrypt.hash('student123', 10),
    role: 'student'
  }
]

// Auth middleware
const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '')
  if (!token) return res.status(401).json({ error: 'No token provided' })
  
  try {
    const decoded = jwt.verify(token, 'secret_key')
    req.user = decoded
    next()
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' })
  }
}

// Routes
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    const existingUser = users.find(u => u.email === email)
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' })
    }
    const hashedPassword = await bcrypt.hash(password, 10)
    const newUser = {
      _id: Date.now().toString(),
      name,
      email,
      password: hashedPassword,
      role: 'student'
    }
    users.push(newUser)
    const token = jwt.sign({ id: newUser._id, role: newUser.role }, 'secret_key')
    res.json({ token, user: { name, email, role: newUser.role } })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = users.find(u => u.email === email)
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }
    const token = jwt.sign({ id: user._id, role: user.role }, 'secret_key')
    res.json({ token, user: { name: user.name, email, role: user.role } })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

app.get('/api/questions', auth, async (req, res) => {
  try {
    const questionsFile = path.join(__dirname, 'questions.json')
    if (!fs.existsSync(questionsFile)) {
      return res.json([])
    }
    const questions = JSON.parse(fs.readFileSync(questionsFile, 'utf8'))
    res.json(questions)
  } catch (error) {
    console.error('Error reading questions:', error)
    res.status(500).json({ error: 'Failed to load questions' })
  }
})

app.post('/api/questions', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
  try {
    const questionsFile = path.join(__dirname, 'questions.json')
    let questions = []
    if (fs.existsSync(questionsFile)) {
      questions = JSON.parse(fs.readFileSync(questionsFile, 'utf8'))
    }
    const newQuestion = {
      ...req.body,
      _id: Date.now().toString(),
      createdBy: req.user.id,
      createdAt: new Date().toISOString()
    }
    questions.push(newQuestion)
    fs.writeFileSync(questionsFile, JSON.stringify(questions, null, 2))
    res.json(newQuestion)
  } catch (error) {
    console.error('Error creating question:', error)
    res.status(500).json({ error: 'Failed to create question' })
  }
})

// Mock Test APIs
app.get('/api/mocktests', auth, async (req, res) => {
  try {
    const mockTestsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'mocktests.json'), 'utf8'))
    res.json(mockTestsData)
  } catch (error) {
    console.error('Error reading mock tests:', error)
    res.status(500).json({ error: 'Failed to load mock tests' })
  }
})

app.get('/api/mocktests/:id', auth, async (req, res) => {
  try {
    const mockTestsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'mocktests.json'), 'utf8'))
    const mockTest = mockTestsData.find(test => test._id === req.params.id)
    if (!mockTest) return res.status(404).json({ error: 'Mock test not found' })
    res.json(mockTest)
  } catch (error) {
    console.error('Error reading mock test:', error)
    res.status(500).json({ error: 'Failed to load mock test' })
  }
})

app.post('/api/mocktests', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
  try {
    const mockTestsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'mocktests.json'), 'utf8'))
    const newMockTest = {
      ...req.body,
      _id: Date.now().toString(),
      createdBy: req.user.id,
      createdAt: new Date().toISOString()
    }
    mockTestsData.push(newMockTest)
    fs.writeFileSync(path.join(__dirname, 'mocktests.json'), JSON.stringify(mockTestsData, null, 2))
    res.json(newMockTest)
  } catch (error) {
    console.error('Error creating mock test:', error)
    res.status(500).json({ error: 'Failed to create mock test' })
  }
})

app.put('/api/mocktests/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
  try {
    const mockTestsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'mocktests.json'), 'utf8'))
    const index = mockTestsData.findIndex(test => test._id === req.params.id)
    if (index === -1) return res.status(404).json({ error: 'Mock test not found' })
    mockTestsData[index] = { ...mockTestsData[index], ...req.body }
    fs.writeFileSync(path.join(__dirname, 'mocktests.json'), JSON.stringify(mockTestsData, null, 2))
    res.json(mockTestsData[index])
  } catch (error) {
    console.error('Error updating mock test:', error)
    res.status(500).json({ error: 'Failed to update mock test' })
  }
})

app.delete('/api/mocktests/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
  try {
    const mockTestsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'mocktests.json'), 'utf8'))
    const filteredData = mockTestsData.filter(test => test._id !== req.params.id)
    fs.writeFileSync(path.join(__dirname, 'mocktests.json'), JSON.stringify(filteredData, null, 2))
    res.json({ message: 'Mock test deleted' })
  } catch (error) {
    console.error('Error deleting mock test:', error)
    res.status(500).json({ error: 'Failed to delete mock test' })
  }
})

app.post('/api/results', auth, async (req, res) => {
  try {
    const resultsFile = path.join(__dirname, 'results.json')
    let results = []
    if (fs.existsSync(resultsFile)) {
      results = JSON.parse(fs.readFileSync(resultsFile, 'utf8'))
    }
    const newResult = {
      ...req.body,
      userId: req.user.id,
      _id: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    results.push(newResult)
    fs.writeFileSync(resultsFile, JSON.stringify(results, null, 2))
    res.json(newResult)
  } catch (error) {
    console.error('Error saving result:', error)
    res.status(500).json({ error: 'Failed to save result' })
  }
})

app.get('/api/results/:userId', auth, async (req, res) => {
  try {
    const resultsFile = path.join(__dirname, 'results.json')
    if (!fs.existsSync(resultsFile)) {
      return res.json([])
    }
    const results = JSON.parse(fs.readFileSync(resultsFile, 'utf8'))
    const userResults = results.filter(result => result.userId === req.params.userId)
    res.json(userResults)
  } catch (error) {
    console.error('Error reading results:', error)
    res.status(500).json({ error: 'Failed to load results' })
  }
})

app.listen(5000, () => console.log('Server running on port 5000'))
