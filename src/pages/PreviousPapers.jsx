import { useState } from 'react'
import Navbar from '../components/Navbar'
import { getQuestionsForPaper } from '../data/paperQuestions'

export default function PreviousPapers({ user, onLogout }) {
  const [filter, setFilter] = useState({ exam: 'all', subject: 'all', year: 'all' })

  const papers = [
    // UPSC Papers - 100 Questions Each
    { id: 1, exam: 'UPSC', subject: 'History', year: 2023, title: 'UPSC Prelims History 2023', questions: 100 },
    { id: 2, exam: 'UPSC', subject: 'History', year: 2022, title: 'UPSC Prelims History 2022', questions: 100 },
    { id: 3, exam: 'UPSC', subject: 'Geography', year: 2023, title: 'UPSC Prelims Geography 2023', questions: 100 },
    { id: 4, exam: 'UPSC', subject: 'Geography', year: 2022, title: 'UPSC Prelims Geography 2022', questions: 100 },
    { id: 5, exam: 'UPSC', subject: 'Polity', year: 2023, title: 'UPSC Prelims Polity 2023', questions: 100 },
    { id: 6, exam: 'UPSC', subject: 'Polity', year: 2022, title: 'UPSC Prelims Polity 2022', questions: 100 },
    { id: 7, exam: 'UPSC', subject: 'Economics', year: 2023, title: 'UPSC Prelims Economics 2023', questions: 100 },
    { id: 8, exam: 'UPSC', subject: 'Science', year: 2023, title: 'UPSC Prelims Science & Technology 2023', questions: 100 },
    { id: 9, exam: 'UPSC', subject: 'Environment', year: 2023, title: 'UPSC Prelims Environment 2023', questions: 100 },
    { id: 10, exam: 'UPSC', subject: 'Current Affairs', year: 2023, title: 'UPSC Prelims Current Affairs 2023', questions: 100 },

    // SSC Papers - 100 Questions Each
    { id: 11, exam: 'SSC', subject: 'Math', year: 2023, title: 'SSC CGL Math 2023', questions: 100 },
    { id: 12, exam: 'SSC', subject: 'Math', year: 2022, title: 'SSC CGL Math 2022', questions: 100 },
    { id: 13, exam: 'SSC', subject: 'English', year: 2023, title: 'SSC CGL English 2023', questions: 100 },
    { id: 14, exam: 'SSC', subject: 'English', year: 2022, title: 'SSC CGL English 2022', questions: 100 },
    { id: 15, exam: 'SSC', subject: 'Reasoning', year: 2023, title: 'SSC CGL Reasoning 2023', questions: 100 },
    { id: 16, exam: 'SSC', subject: 'Reasoning', year: 2022, title: 'SSC CGL Reasoning 2022', questions: 100 },
    { id: 17, exam: 'SSC', subject: 'GK', year: 2023, title: 'SSC CGL General Knowledge 2023', questions: 100 },
    { id: 18, exam: 'SSC', subject: 'GK', year: 2022, title: 'SSC CGL General Knowledge 2022', questions: 100 },
    { id: 19, exam: 'SSC', subject: 'Computer', year: 2023, title: 'SSC CGL Computer Knowledge 2023', questions: 100 },

    // Banking Papers - 100 Questions Each
    { id: 20, exam: 'Banking', subject: 'Reasoning', year: 2023, title: 'IBPS PO Reasoning 2023', questions: 100 },
    { id: 21, exam: 'Banking', subject: 'Reasoning', year: 2022, title: 'IBPS PO Reasoning 2022', questions: 100 },
    { id: 22, exam: 'Banking', subject: 'Math', year: 2023, title: 'IBPS PO Quantitative Aptitude 2023', questions: 100 },
    { id: 23, exam: 'Banking', subject: 'Math', year: 2022, title: 'IBPS PO Quantitative Aptitude 2022', questions: 100 },
    { id: 24, exam: 'Banking', subject: 'English', year: 2023, title: 'IBPS PO English 2023', questions: 100 },
    { id: 25, exam: 'Banking', subject: 'English', year: 2022, title: 'IBPS PO English 2022', questions: 100 },
    { id: 26, exam: 'Banking', subject: 'Banking Awareness', year: 2023, title: 'IBPS PO Banking Awareness 2023', questions: 100 },
    { id: 27, exam: 'Banking', subject: 'Banking Awareness', year: 2022, title: 'IBPS PO Banking Awareness 2022', questions: 100 },
    { id: 28, exam: 'Banking', subject: 'Computer', year: 2023, title: 'IBPS PO Computer Knowledge 2023', questions: 100 },
    { id: 29, exam: 'Banking', subject: 'Current Affairs', year: 2023, title: 'IBPS PO Current Affairs 2023', questions: 100 },

    // Railway Papers - 100 Questions Each
    { id: 30, exam: 'Railway', subject: 'GK', year: 2023, title: 'Railway NTPC General Knowledge 2023', questions: 100 },
    { id: 31, exam: 'Railway', subject: 'GK', year: 2022, title: 'Railway NTPC General Knowledge 2022', questions: 100 },
    { id: 32, exam: 'Railway', subject: 'Math', year: 2023, title: 'Railway NTPC Mathematics 2023', questions: 100 },
    { id: 33, exam: 'Railway', subject: 'Math', year: 2022, title: 'Railway NTPC Mathematics 2022', questions: 100 },
    { id: 34, exam: 'Railway', subject: 'Reasoning', year: 2023, title: 'Railway NTPC Reasoning 2023', questions: 100 },
    { id: 35, exam: 'Railway', subject: 'Reasoning', year: 2022, title: 'Railway NTPC Reasoning 2022', questions: 100 },
    { id: 36, exam: 'Railway', subject: 'Science', year: 2023, title: 'Railway NTPC General Science 2023', questions: 100 },
    { id: 37, exam: 'Railway', subject: 'Current Affairs', year: 2023, title: 'Railway NTPC Current Affairs 2023', questions: 100 },

    // Police Papers - 100 Questions Each
    { id: 38, exam: 'Police', subject: 'Reasoning', year: 2023, title: 'Police Constable Reasoning 2023', questions: 100 },
    { id: 39, exam: 'Police', subject: 'GK', year: 2023, title: 'Police Constable General Knowledge 2023', questions: 100 },
    { id: 40, exam: 'Police', subject: 'Math', year: 2023, title: 'Police Constable Numerical Ability 2023', questions: 100 },
    { id: 41, exam: 'Police', subject: 'Hindi', year: 2023, title: 'Police Constable Hindi 2023', questions: 100 },

    // State PSC Papers - 100 Questions Each
    { id: 42, exam: 'State PSC', subject: 'History', year: 2023, title: 'State PSC History 2023', questions: 100 },
    { id: 43, exam: 'State PSC', subject: 'Geography', year: 2023, title: 'State PSC Geography 2023', questions: 100 },
    { id: 44, exam: 'State PSC', subject: 'Polity', year: 2023, title: 'State PSC Polity 2023', questions: 100 },
    { id: 45, exam: 'State PSC', subject: 'Economics', year: 2023, title: 'State PSC Economics 2023', questions: 100 },
    { id: 46, exam: 'State PSC', subject: 'Current Affairs', year: 2023, title: 'State PSC Current Affairs 2023', questions: 100 },
  ]

  const filtered = papers.filter(p => 
    (filter.exam === 'all' || p.exam === filter.exam) &&
    (filter.subject === 'all' || p.subject === filter.subject) &&
    (filter.year === 'all' || p.year.toString() === filter.year)
  )

  const handleDownload = (paper) => {
    // Get real questions for this paper
    const questions = getQuestionsForPaper(paper.subject, paper.exam, paper.questions)
    
    // Log the download activity
    const downloadLog = {
      materialId: paper.id,
      materialTitle: paper.title,
      studentEmail: user.email,
      studentName: user.name,
      downloadedAt: new Date().toISOString(),
      category: paper.exam
    }
    
    // Save download log to localStorage
    const existingLogs = JSON.parse(localStorage.getItem('downloadLogs') || '[]')
    existingLogs.push(downloadLog)
    localStorage.setItem('downloadLogs', JSON.stringify(existingLogs))
    
    // Generate beautifully formatted HTML for PDF
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${paper.title}</title>
    <style>
        @page {
            margin: 15mm;
            size: A4;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background: white;
            padding: 20px;
        }
        
        .print-instruction {
            background: linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%);
            border: 3px solid #D97706;
            padding: 20px;
            margin-bottom: 20px;
            border-radius: 10px;
            text-align: center;
            animation: pulse 2s infinite;
        }
        
        .print-instruction h2 {
            color: #78350F;
            font-size: 24px;
            margin-bottom: 10px;
        }
        
        .print-instruction p {
            color: #92400E;
            font-size: 16px;
            margin: 5px 0;
        }
        
        .print-instruction strong {
            color: #78350F;
            font-size: 18px;
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
        }
        
        .header {
            text-align: center;
            border: 3px solid #4F46E5;
            padding: 30px;
            margin-bottom: 30px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border-radius: 10px;
        }
        
        .header h1 {
            font-size: 28px;
            margin-bottom: 15px;
            text-transform: uppercase;
            letter-spacing: 2px;
        }
        
        .header-info {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
            margin-top: 20px;
            text-align: left;
            background: rgba(255,255,255,0.1);
            padding: 15px;
            border-radius: 8px;
        }
        
        .header-info div {
            padding: 5px;
        }
        
        .header-info strong {
            color: #FCD34D;
        }
        
        .section-title {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 15px 20px;
            margin: 30px 0 20px 0;
            border-radius: 8px;
            font-size: 20px;
            font-weight: bold;
        }
        
        .instructions {
            background: #FEF3C7;
            border-left: 4px solid #F59E0B;
            padding: 20px;
            margin-bottom: 30px;
            border-radius: 5px;
        }
        
        .instructions h3 {
            color: #92400E;
            margin-bottom: 10px;
        }
        
        .instructions ol {
            margin-left: 20px;
            color: #78350F;
        }
        
        .instructions li {
            margin: 8px 0;
        }
        
        .question-block {
            background: #F9FAFB;
            border: 2px solid #E5E7EB;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 25px;
            page-break-inside: avoid;
        }
        
        .question-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 2px solid #E5E7EB;
        }
        
        .question-number {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            font-weight: bold;
            font-size: 14px;
        }
        
        .question-marks {
            background: #10B981;
            color: white;
            padding: 6px 12px;
            border-radius: 15px;
            font-size: 12px;
            font-weight: bold;
        }
        
        .question-text {
            font-size: 16px;
            font-weight: 600;
            color: #1F2937;
            margin-bottom: 15px;
            line-height: 1.8;
        }
        
        .options {
            margin-left: 20px;
        }
        
        .option {
            padding: 12px;
            margin: 8px 0;
            background: white;
            border: 2px solid #E5E7EB;
            border-radius: 6px;
            transition: all 0.3s;
        }
        
        .option:hover {
            border-color: #667eea;
            background: #F3F4F6;
        }
        
        .answer-key {
            background: #D1FAE5;
            border: 2px solid #10B981;
            border-radius: 8px;
            padding: 20px;
            margin: 30px 0;
        }
        
        .answer-key h3 {
            color: #065F46;
            margin-bottom: 15px;
        }
        
        .answer-grid {
            display: grid;
            grid-template-columns: repeat(10, 1fr);
            gap: 10px;
        }
        
        .answer-item {
            background: white;
            border: 2px solid #10B981;
            padding: 8px;
            text-align: center;
            border-radius: 5px;
            font-weight: bold;
            color: #065F46;
        }
        
        .explanation-box {
            background: #EFF6FF;
            border-left: 4px solid #3B82F6;
            padding: 15px;
            margin-top: 15px;
            border-radius: 5px;
        }
        
        .explanation-box h4 {
            color: #1E40AF;
            margin-bottom: 10px;
            font-size: 14px;
        }
        
        .explanation-box p {
            color: #1E3A8A;
            font-size: 14px;
            line-height: 1.6;
        }
        
        .tips-box {
            background: #FEE2E2;
            border: 2px solid #EF4444;
            border-radius: 8px;
            padding: 20px;
            margin: 30px 0;
        }
        
        .tips-box h3 {
            color: #991B1B;
            margin-bottom: 15px;
        }
        
        .tips-box ul {
            margin-left: 20px;
            color: #7F1D1D;
        }
        
        .tips-box li {
            margin: 8px 0;
        }
        
        .footer {
            text-align: center;
            margin-top: 50px;
            padding: 20px;
            background: #F3F4F6;
            border-radius: 8px;
            color: #6B7280;
            font-size: 12px;
        }
        
        .footer strong {
            color: #4F46E5;
        }
        
        @media print {
            body {
                padding: 0;
            }
            
            .print-instruction {
                display: none;
            }
            
            .question-block {
                page-break-inside: avoid;
            }
            
            .section-title {
                page-break-after: avoid;
            }
        }
    </style>
</head>
<body>
    <div class="print-instruction">
        <h2>📄 How to Save as PDF</h2>
        <p><strong>Windows:</strong> Press Ctrl+P → Select "Save as PDF" → Click Save</p>
        <p><strong>Mac:</strong> Press Cmd+P → Select "Save as PDF" → Click Save</p>
        <p style="margin-top: 10px; font-size: 14px;">💡 This instruction box will not appear in the saved PDF</p>
    </div>
    
    <div class="header">
        <h1>${paper.title}</h1>
        <div class="header-info">
            <div><strong>Exam Type:</strong> ${paper.exam}</div>
            <div><strong>Subject:</strong> ${paper.subject}</div>
            <div><strong>Year:</strong> ${paper.year}</div>
            <div><strong>Total Questions:</strong> ${paper.questions}</div>
            <div><strong>Total Marks:</strong> ${paper.questions}</div>
            <div><strong>Time Duration:</strong> ${Math.ceil(paper.questions * 1.2)} minutes</div>
        </div>
    </div>

    <div class="instructions">
        <h3>📋 INSTRUCTIONS:</h3>
        <ol>
            <li>This paper contains ${paper.questions} multiple choice questions</li>
            <li>Each question carries 1 mark</li>
            <li>There is negative marking of 0.25 marks for wrong answers</li>
            <li>Use blue/black pen to mark your answers</li>
            <li>Rough work can be done in the space provided</li>
        </ol>
    </div>

    <div class="section-title">📝 SECTION A: MULTIPLE CHOICE QUESTIONS</div>

    ${questions.map((item, i) => `
    <div class="question-block">
        <div class="question-header">
            <span class="question-number">Question ${i + 1}</span>
            <span class="question-marks">1 Mark</span>
        </div>
        <div class="question-text">${item.q}</div>
        <div class="options">
            <div class="option"><strong>A)</strong> ${item.opts[0]}</div>
            <div class="option"><strong>B)</strong> ${item.opts[1]}</div>
            <div class="option"><strong>C)</strong> ${item.opts[2]}</div>
            <div class="option"><strong>D)</strong> ${item.opts[3]}</div>
        </div>
    </div>
    `).join('')}

    <div class="section-title">✅ ANSWER KEY</div>
    
    <div class="answer-key">
        <h3>Correct Answers:</h3>
        <div class="answer-grid">
            ${questions.map((item, i) => `
                <div class="answer-item">${i + 1}. ${item.ans}</div>
            `).join('')}
        </div>
    </div>

    <div class="section-title">💡 DETAILED EXPLANATIONS (First 30 Questions)</div>

    ${questions.slice(0, 30).map((item, i) => `
    <div class="question-block">
        <div class="question-header">
            <span class="question-number">Question ${i + 1}</span>
        </div>
        <div class="question-text">${item.q}</div>
        <div class="explanation-box">
            <h4>✓ Correct Answer: ${item.ans}) ${item.opts[item.ans.charCodeAt(0) - 65]}</h4>
            <p>${item.exp || `This is the correct answer based on established facts and concepts in ${paper.subject}. Understanding this concept is crucial for ${paper.exam} examination preparation.`}</p>
        </div>
    </div>
    `).join('')}

    <div class="tips-box">
        <h3>🎯 PREPARATION TIPS FOR ${paper.exam} - ${paper.subject}:</h3>
        <ul>
            <li>Practice regularly with previous year papers</li>
            <li>Focus on weak areas identified in mock tests</li>
            <li>Time management is crucial - practice with timer</li>
            <li>Revise important topics and formulas</li>
            <li>Stay updated with current affairs (if applicable)</li>
            <li>Solve at least 5 papers before the actual exam</li>
            <li>Analyze your mistakes and learn from them</li>
        </ul>
    </div>

    <div class="footer">
        <p><strong>Downloaded from:</strong> ExamPrep Portal</p>
        <p><strong>Website:</strong> http://localhost:3002</p>
        <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
        <p><strong>Paper ID:</strong> ${paper.id}</p>
        <p style="margin-top: 15px;">For more papers, mock tests, and detailed analytics, visit our platform!</p>
        <p style="margin-top: 10px; font-size: 10px;">© ${new Date().getFullYear()} ExamPrep Portal. All rights reserved.</p>
    </div>
</body>
</html>
    `

    // Create a new window with the HTML content
    const printWindow = window.open('', '_blank')
    if (printWindow) {
      printWindow.document.write(htmlContent)
      printWindow.document.close()
      
      // Wait for content to load, then trigger print dialog
      setTimeout(() => {
        printWindow.print()
      }, 1000)
    } else {
      alert('Please allow popups to download the PDF. You can also use Ctrl+P to print after the page opens.')
    }
    
    // Show success notification
    const notification = document.createElement('div')
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-pulse'
    notification.innerHTML = `
      <div class="flex items-center">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
        </svg>
        <span>Opening PDF: ${paper.title}</span>
      </div>
    `
    document.body.appendChild(notification)
    setTimeout(() => {
      notification.remove()
    }, 3000)
    
  // Function ends here - HTML PDF generation complete
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Previous Year Papers</h1>
          <p className="text-gray-600">Download and practice with authentic exam papers from all subjects</p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border-2 border-blue-200">
            <div className="text-3xl mb-2">📚</div>
            <p className="text-2xl font-bold text-blue-700">{papers.length}</p>
            <p className="text-sm text-blue-600">Total Papers</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl border-2 border-green-200">
            <div className="text-3xl mb-2">📖</div>
            <p className="text-2xl font-bold text-green-700">{new Set(papers.map(p => p.subject)).size}</p>
            <p className="text-sm text-green-600">Subjects</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl border-2 border-purple-200">
            <div className="text-3xl mb-2">🎯</div>
            <p className="text-2xl font-bold text-purple-700">{new Set(papers.map(p => p.exam)).size}</p>
            <p className="text-sm text-purple-600">Exam Types</p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl border-2 border-orange-200">
            <div className="text-3xl mb-2">📥</div>
            <p className="text-2xl font-bold text-orange-700">{filtered.length}</p>
            <p className="text-sm text-orange-600">Available Now</p>
          </div>
        </div>
        
        {/* Filters */}
        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Exam Type</label>
              <select
                value={filter.exam}
                onChange={(e) => setFilter({...filter, exam: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              >
                <option value="all">All Exams</option>
                <option value="UPSC">UPSC</option>
                <option value="SSC">SSC</option>
                <option value="Banking">Banking</option>
                <option value="Railway">Railway</option>
                <option value="Police">Police</option>
                <option value="State PSC">State PSC</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
              <select
                value={filter.subject}
                onChange={(e) => setFilter({...filter, subject: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              >
                <option value="all">All Subjects</option>
                <option value="History">History</option>
                <option value="Geography">Geography</option>
                <option value="Polity">Polity</option>
                <option value="Economics">Economics</option>
                <option value="Science">Science</option>
                <option value="Environment">Environment</option>
                <option value="Math">Mathematics</option>
                <option value="English">English</option>
                <option value="Reasoning">Reasoning</option>
                <option value="GK">General Knowledge</option>
                <option value="Current Affairs">Current Affairs</option>
                <option value="Banking Awareness">Banking Awareness</option>
                <option value="Computer">Computer Knowledge</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Year</label>
              <select
                value={filter.year}
                onChange={(e) => setFilter({...filter, year: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              >
                <option value="all">All Years</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
                <option value="2020">2020</option>
              </select>
            </div>
          </div>
        </div>

        {/* Papers Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">📄</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No papers found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(paper => (
              <div key={paper.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 overflow-hidden group">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                      paper.exam === 'UPSC' ? 'bg-red-100 text-red-700' :
                      paper.exam === 'SSC' ? 'bg-blue-100 text-blue-700' :
                      paper.exam === 'Banking' ? 'bg-green-100 text-green-700' :
                      paper.exam === 'Railway' ? 'bg-purple-100 text-purple-700' :
                      paper.exam === 'Police' ? 'bg-orange-100 text-orange-700' :
                      'bg-pink-100 text-pink-700'
                    }`}>
                      {paper.exam}
                    </span>
                    <span className="text-gray-500 font-semibold">{paper.year}</span>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                      {paper.title}
                    </h3>
                    <div className="space-y-1">
                      <div className="flex items-center text-gray-600 text-sm">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        Subject: {paper.subject}
                      </div>
                      <div className="flex items-center text-gray-600 text-sm">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        {paper.questions} Questions
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleDownload(paper)}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg transform transition-all hover:scale-105 active:scale-95 flex items-center justify-center group-hover:from-indigo-700 group-hover:to-purple-700"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download PDF
                  </button>
                </div>

                {/* Stats Footer */}
                <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      1.2k views
                    </span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      856 downloads
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Info Banner */}
        <div className="mt-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-xl p-6 text-white">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-bold mb-2">Download Tips</h3>
              <ul className="space-y-1 text-sm text-white/90">
                <li>• All papers include answer keys and solutions</li>
                <li>• Practice regularly to improve your performance</li>
                <li>• Time yourself while solving papers</li>
                <li>• Review explanations for wrong answers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
