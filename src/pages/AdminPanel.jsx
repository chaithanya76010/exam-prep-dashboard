import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { api } from '../api'

export default function AdminPanel({ user, onLogout }) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('upload')
  const [formData, setFormData] = useState({
    examName: '',
    subject: '',
    year: '',
    questions: ''
  })
  const [pdfFormData, setPdfFormData] = useState({
    title: '',
    category: '',
    description: '',
    fileUrl: '',
    fileName: '',
    fileSize: 0
  })
  const [mockTestForm, setMockTestForm] = useState({
    name: '',
    examType: '',
    duration: 3600,
    totalMarks: 100,
    totalQuestions: 100,
    questions: []
  })
  const [currentQuestion, setCurrentQuestion] = useState({
    text: '',
    options: ['', '', '', ''],
    correct: 0,
    subject: '',
    marks: 2,
    explanation: ''
  })
  const [selectedFile, setSelectedFile] = useState(null)
  const [uploadedMaterials, setUploadedMaterials] = useState([])
  const [downloadLogs, setDownloadLogs] = useState([])
  const [mockTests, setMockTests] = useState([])
  const [loading, setLoading] = useState(false)

  // Check if user is admin - only admin@exam.com can access
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/dashboard')
    }
    
    // Load uploaded materials and download logs from localStorage
    const materials = JSON.parse(localStorage.getItem('uploadedMaterials') || '[]')
    const logs = JSON.parse(localStorage.getItem('downloadLogs') || '[]')
    setUploadedMaterials(materials)
    setDownloadLogs(logs)
    
    // Fetch mock tests
    fetchMockTests()
  }, [user, navigate])

  const fetchMockTests = async () => {
    try {
      const tests = await api.getMockTests()
      setMockTests(tests)
    } catch (error) {
      console.error('Error fetching mock tests:', error)
    }
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Check if it's a PDF
      if (file.type !== 'application/pdf') {
        alert('Please select a PDF file only!')
        e.target.value = ''
        return
      }
      
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('File size must be less than 10MB!')
        e.target.value = ''
        return
      }
      
      setSelectedFile(file)
      setPdfFormData({
        ...pdfFormData,
        fileName: file.name,
        fileSize: file.size
      })
      
      // Convert file to base64 for storage
      const reader = new FileReader()
      reader.onload = (event) => {
        setPdfFormData(prev => ({
          ...prev,
          fileUrl: event.target.result
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Question paper uploaded successfully!')
    setFormData({ examName: '', subject: '', year: '', questions: '' })
  }

  const handlePdfUpload = (e) => {
    e.preventDefault()
    
    if (!selectedFile && !pdfFormData.fileUrl) {
      alert('Please select a PDF file or provide a URL!')
      return
    }
    
    const newMaterial = {
      id: Date.now(),
      ...pdfFormData,
      uploadedBy: user.email,
      uploadedAt: new Date().toISOString(),
      downloads: 0,
      fileType: selectedFile ? 'uploaded' : 'url'
    }
    
    const updatedMaterials = [...uploadedMaterials, newMaterial]
    setUploadedMaterials(updatedMaterials)
    localStorage.setItem('uploadedMaterials', JSON.stringify(updatedMaterials))
    
    alert('Study material uploaded successfully!')
    setPdfFormData({ title: '', category: '', description: '', fileUrl: '', fileName: '', fileSize: 0 })
    setSelectedFile(null)
    // Reset file input
    document.getElementById('pdfFileInput').value = ''
  }

  const handleDownloadMaterial = (material) => {
    if (material.fileType === 'uploaded' && material.fileUrl) {
      // Download the uploaded PDF file
      const link = document.createElement('a')
      link.href = material.fileUrl
      link.download = material.fileName || `${material.title}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } else if (material.fileUrl) {
      // Open URL in new tab
      window.open(material.fileUrl, '_blank')
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  const handleDeleteMaterial = (id) => {
    if (confirm('Are you sure you want to delete this material?')) {
      const updatedMaterials = uploadedMaterials.filter(m => m.id !== id)
      setUploadedMaterials(updatedMaterials)
      localStorage.setItem('uploadedMaterials', JSON.stringify(updatedMaterials))
    }
  }

  // Get students who downloaded each material
  const getStudentsByMaterial = (materialId) => {
    return downloadLogs.filter(log => log.materialId === materialId)
  }

  // Mock Test Functions
  const addQuestionToTest = () => {
    if (!currentQuestion.text.trim() || currentQuestion.options.some(opt => !opt.trim())) {
      alert('Please fill all question fields')
      return
    }
    
    const newQuestion = {
      id: mockTestForm.questions.length + 1,
      ...currentQuestion
    }
    
    setMockTestForm(prev => ({
      ...prev,
      questions: [...prev.questions, newQuestion]
    }))
    
    setCurrentQuestion({
      text: '',
      options: ['', '', '', ''],
      correct: 0,
      subject: '',
      marks: 2,
      explanation: ''
    })
  }

  const removeQuestion = (index) => {
    setMockTestForm(prev => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== index)
    }))
  }

  const handleCreateMockTest = async (e) => {
    e.preventDefault()
    if (!mockTestForm.name.trim() || !mockTestForm.examType.trim() || mockTestForm.questions.length === 0) {
      alert('Please fill all required fields and add at least one question')
      return
    }
    
    setLoading(true)
    try {
      await api.createMockTest(mockTestForm)
      alert('Mock test created successfully!')
      setMockTestForm({
        name: '',
        examType: '',
        duration: 3600,
        totalMarks: 100,
        totalQuestions: 100,
        questions: []
      })
      fetchMockTests()
    } catch (error) {
      console.error('Error creating mock test:', error)
      alert('Error creating mock test. Please try again.')
    }
    setLoading(false)
  }

  const handleDeleteMockTest = async (id) => {
    if (!confirm('Are you sure you want to delete this mock test?')) return
    
    try {
      await api.deleteMockTest(id)
      fetchMockTests()
      alert('Mock test deleted successfully!')
    } catch (error) {
      console.error('Error deleting mock test:', error)
      alert('Error deleting mock test. Please try again.')
    }
  }

  // Get all unique students
  const allStudents = {
    'student@exam.com': 'Student Demo',
    'rahul@example.com': 'Rahul Kumar',
    'priya@example.com': 'Priya Sharma',
    'amit@example.com': 'Amit Patel',
    'sneha@example.com': 'Sneha Reddy',
    'vikram@example.com': 'Vikram Singh',
    'anjali@example.com': 'Anjali Gupta',
    'rohan@example.com': 'Rohan Verma',
    'neha@example.com': 'Neha Joshi',
    'karan@example.com': 'Karan Mehta'
  }

  // If not admin, show nothing (will redirect)
  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h2>
          <p className="text-gray-600 mb-4">This page is only accessible to administrators.</p>
          <p className="text-sm text-gray-500">Redirecting to dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Admin Panel</h1>
          <p className="text-gray-600">Manage content, upload materials, and track student downloads</p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl shadow-lg p-2 mb-6">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('upload')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'upload'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              📝 Upload Questions
            </button>
            <button
              onClick={() => setActiveTab('materials')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'materials'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              📚 Upload Materials/PDFs
            </button>
            <button
              onClick={() => setActiveTab('mocktests')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'mocktests'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              📋 Create Mock Tests
            </button>
            <button
              onClick={() => setActiveTab('students')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'students'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              👥 View Students
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'stats'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              📊 Statistics
            </button>
          </div>
        </div>

        {/* Upload Questions Tab */}
        {activeTab === 'upload' && (
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="mr-3">📝</span>
              Upload Question Paper
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Exam Name</label>
                <input
                  type="text"
                  placeholder="e.g., UPSC Prelims 2024"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  value={formData.examName}
                  onChange={(e) => setFormData({...formData, examName: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  placeholder="e.g., History, Geography, Mathematics"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Year</label>
                <input
                  type="number"
                  placeholder="e.g., 2024"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  value={formData.year}
                  onChange={(e) => setFormData({...formData, year: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Questions (JSON format)</label>
                <textarea
                  placeholder='[{"q":"Question?","opts":["A","B","C","D"],"ans":"A"}]'
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl h-32 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all font-mono text-sm"
                  value={formData.questions}
                  onChange={(e) => setFormData({...formData, questions: e.target.value})}
                  required
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl hover:from-indigo-700 hover:to-purple-700 font-semibold shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Upload Question Paper
              </button>
            </form>
          </div>
        )}

        {/* Upload Materials/PDFs Tab */}
        {activeTab === 'materials' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-3">📚</span>
                Upload Study Materials & PDFs
              </h2>
              <form onSubmit={handlePdfUpload} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Material Title</label>
                  <input
                    type="text"
                    placeholder="e.g., UPSC History Notes 2024"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    value={pdfFormData.title}
                    onChange={(e) => setPdfFormData({...pdfFormData, title: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                  <select
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    value={pdfFormData.category}
                    onChange={(e) => setPdfFormData({...pdfFormData, category: e.target.value})}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="UPSC">UPSC</option>
                    <option value="SSC">SSC</option>
                    <option value="Banking">Banking</option>
                    <option value="Railway">Railway</option>
                    <option value="Police">Police</option>
                    <option value="State PSC">State PSC</option>
                    <option value="General">General Study Material</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                  <textarea
                    placeholder="Brief description of the material..."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl h-24 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    value={pdfFormData.description}
                    onChange={(e) => setPdfFormData({...pdfFormData, description: e.target.value})}
                    required
                  />
                </div>
                
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 bg-gray-50">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Upload PDF File</label>
                  <input
                    id="pdfFileInput"
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileSelect}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all bg-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                  />
                  {selectedFile && (
                    <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <div>
                            <p className="text-sm font-semibold text-green-700">{selectedFile.name}</p>
                            <p className="text-xs text-green-600">{formatFileSize(selectedFile.size)}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedFile(null)
                            setPdfFormData({...pdfFormData, fileUrl: '', fileName: '', fileSize: 0})
                            document.getElementById('pdfFileInput').value = ''
                          }}
                          className="text-red-600 hover:text-red-700 font-semibold text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )}
                  <p className="text-xs text-gray-500 mt-2">
                    📄 Accepted: PDF files only | Max size: 10MB
                  </p>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500 font-semibold">OR</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Paste File URL (Optional)</label>
                  <input
                    type="url"
                    placeholder="https://example.com/file.pdf"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    value={pdfFormData.fileUrl && !selectedFile ? pdfFormData.fileUrl : ''}
                    onChange={(e) => setPdfFormData({...pdfFormData, fileUrl: e.target.value})}
                    disabled={selectedFile !== null}
                  />
                  <p className="text-xs text-gray-500 mt-2">💡 Tip: Upload file above or paste a link from Google Drive, Dropbox, etc.</p>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl hover:from-green-700 hover:to-emerald-700 font-semibold shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Upload Material
                </button>
              </form>
            </div>

            {/* Uploaded Materials List */}
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Uploaded Materials ({uploadedMaterials.length})</h3>
              {uploadedMaterials.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📁</div>
                  <p className="text-gray-600">No materials uploaded yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {uploadedMaterials.map((material) => {
                    const studentDownloads = getStudentsByMaterial(material.id)
                    return (
                      <div key={material.id} className="p-4 border-2 border-gray-200 rounded-xl hover:border-indigo-300 transition-all">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-bold text-gray-800">{material.title}</h4>
                              {material.fileType === 'uploaded' && (
                                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-semibold">
                                  📎 Uploaded
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">{material.description}</p>
                            {material.fileName && (
                              <p className="text-xs text-gray-500 mt-1">
                                📄 {material.fileName} ({formatFileSize(material.fileSize)})
                              </p>
                            )}
                            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                              <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full font-semibold">{material.category}</span>
                              <span>📥 {studentDownloads.length} downloads</span>
                              <span>📅 {new Date(material.uploadedAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleDownloadMaterial(material)}
                              className="px-4 py-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 font-semibold transition-all"
                            >
                              Preview
                            </button>
                            <button
                              onClick={() => handleDeleteMaterial(material.id)}
                              className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 font-semibold transition-all"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                        {studentDownloads.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-gray-200">
                            <p className="text-xs font-semibold text-gray-700 mb-2">Downloaded by:</p>
                            <div className="flex flex-wrap gap-2">
                              {studentDownloads.map((log, idx) => (
                                <span key={idx} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                                  {log.studentName}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Create Mock Tests Tab */}
        {activeTab === 'mocktests' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-3">📋</span>
                Create New Mock Test
              </h2>
              
              <form onSubmit={handleCreateMockTest} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Test Name</label>
                    <input
                      type="text"
                      placeholder="e.g., UPSC Prelims Mock Test 1"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                      value={mockTestForm.name}
                      onChange={(e) => setMockTestForm({...mockTestForm, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Exam Type</label>
                    <select
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                      value={mockTestForm.examType}
                      onChange={(e) => setMockTestForm({...mockTestForm, examType: e.target.value})}
                      required
                    >
                      <option value="">Select Exam Type</option>
                      <option value="UPSC">UPSC</option>
                      <option value="SSC">SSC</option>
                      <option value="Banking">Banking</option>
                      <option value="Railway">Railway</option>
                      <option value="Police">Police</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Duration (minutes)</label>
                    <input
                      type="number"
                      min="1"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                      value={mockTestForm.duration / 60}
                      onChange={(e) => setMockTestForm({...mockTestForm, duration: e.target.value * 60})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Total Questions</label>
                    <input
                      type="number"
                      min="1"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                      value={mockTestForm.totalQuestions}
                      onChange={(e) => setMockTestForm({...mockTestForm, totalQuestions: parseInt(e.target.value)})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Total Marks</label>
                    <input
                      type="number"
                      min="1"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                      value={mockTestForm.totalMarks}
                      onChange={(e) => setMockTestForm({...mockTestForm, totalMarks: parseInt(e.target.value)})}
                      required
                    />
                  </div>
                </div>

                {/* Add Question Section */}
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 bg-gray-50">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Add Question</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Question Text</label>
                      <textarea
                        placeholder="Enter the question..."
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl h-20 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                        value={currentQuestion.text}
                        onChange={(e) => setCurrentQuestion({...currentQuestion, text: e.target.value})}
                        required
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                        <input
                          type="text"
                          placeholder="e.g., Polity, History, Geography"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                          value={currentQuestion.subject}
                          onChange={(e) => setCurrentQuestion({...currentQuestion, subject: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Marks</label>
                        <input
                          type="number"
                          min="1"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                          value={currentQuestion.marks}
                          onChange={(e) => setCurrentQuestion({...currentQuestion, marks: parseInt(e.target.value)})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Options</label>
                      {currentQuestion.options.map((option, index) => (
                        <div key={index} className="flex items-center space-x-2 mb-2">
                          <span className="font-semibold text-gray-600 w-6">{String.fromCharCode(65 + index)}.</span>
                          <input
                            type="text"
                            placeholder={`Option ${String.fromCharCode(65 + index)}`}
                            className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                            value={option}
                            onChange={(e) => {
                              const newOptions = [...currentQuestion.options]
                              newOptions[index] = e.target.value
                              setCurrentQuestion({...currentQuestion, options: newOptions})
                            }}
                            required
                          />
                          <input
                            type="radio"
                            name="correct"
                            checked={currentQuestion.correct === index}
                            onChange={() => setCurrentQuestion({...currentQuestion, correct: index})}
                            className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                          />
                        </div>
                      ))}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Explanation</label>
                      <textarea
                        placeholder="Explain the correct answer..."
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl h-20 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                        value={currentQuestion.explanation}
                        onChange={(e) => setCurrentQuestion({...currentQuestion, explanation: e.target.value})}
                        required
                      />
                    </div>
                    
                    <button
                      type="button"
                      onClick={addQuestionToTest}
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl hover:from-green-700 hover:to-emerald-700 font-semibold shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      Add Question
                    </button>
                  </div>
                </div>

                {/* Questions List */}
                {mockTestForm.questions.length > 0 && (
                  <div className="bg-white border-2 border-gray-200 rounded-xl p-4">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Questions Added ({mockTestForm.questions.length})</h3>
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {mockTestForm.questions.map((q, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex-1">
                            <p className="font-semibold text-gray-800 text-sm">{q.text.substring(0, 50)}...</p>
                            <p className="text-xs text-gray-600">Correct: {String.fromCharCode(65 + q.correct)} | {q.subject} | {q.marks} marks</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeQuestion(index)}
                            className="text-red-600 hover:text-red-700 font-semibold text-sm ml-2"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl hover:from-indigo-700 hover:to-purple-700 font-semibold shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                >
                  {loading ? 'Creating Mock Test...' : 'Create Mock Test'}
                </button>
              </form>
            </div>

            {/* Existing Mock Tests */}
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Existing Mock Tests ({mockTests.length})</h3>
              {mockTests.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📋</div>
                  <p className="text-gray-600">No mock tests created yet</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {mockTests.map((test) => (
                    <div key={test._id} className="p-4 border-2 border-gray-200 rounded-xl hover:border-indigo-300 transition-all">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-800">{test.name}</h4>
                          <p className="text-sm text-gray-600">{test.examType}</p>
                          <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                            <span>⏱️ {Math.floor(test.duration / 60)}min</span>
                            <span>📊 {test.totalQuestions}Q</span>
                            <span>⭐ {test.totalMarks}M</span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteMockTest(test._id)}
                          className="text-red-600 hover:text-red-700 font-semibold text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* View Students Tab */}
        {activeTab === 'students' && (
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="mr-3">👥</span>
              All Students & Download Activity
            </h2>
            <div className="space-y-4">
              {Object.entries(allStudents).map(([email, name]) => {
                const studentDownloads = downloadLogs.filter(log => log.studentEmail === email)
                return (
                  <div key={email} className="p-6 border-2 border-gray-200 rounded-xl hover:border-indigo-300 transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                          {name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-800">{name}</h3>
                          <p className="text-sm text-gray-600">{email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-indigo-600">{studentDownloads.length}</p>
                        <p className="text-xs text-gray-600">Downloads</p>
                      </div>
                    </div>
                    {studentDownloads.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <p className="text-xs font-semibold text-gray-700 mb-2">Downloaded Materials:</p>
                        <div className="space-y-1">
                          {studentDownloads.map((log, idx) => (
                            <div key={idx} className="text-xs text-gray-600 flex items-center justify-between">
                              <span>📄 {log.materialTitle}</span>
                              <span className="text-gray-400">{new Date(log.downloadedAt).toLocaleDateString()}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Statistics Tab */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border-2 border-blue-200">
                <div className="text-3xl mb-2">👥</div>
                <p className="text-2xl font-bold text-blue-700">{Object.keys(allStudents).length}</p>
                <p className="text-sm text-blue-600">Total Students</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl border-2 border-green-200">
                <div className="text-3xl mb-2">📚</div>
                <p className="text-2xl font-bold text-green-700">{uploadedMaterials.length}</p>
                <p className="text-sm text-green-600">Materials Uploaded</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl border-2 border-purple-200">
                <div className="text-3xl mb-2">📥</div>
                <p className="text-2xl font-bold text-purple-700">{downloadLogs.length}</p>
                <p className="text-sm text-purple-600">Total Downloads</p>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl border-2 border-orange-200">
                <div className="text-3xl mb-2">📊</div>
                <p className="text-2xl font-bold text-orange-700">
                  {downloadLogs.length > 0 ? (downloadLogs.length / Object.keys(allStudents).length).toFixed(1) : 0}
                </p>
                <p className="text-sm text-orange-600">Avg Downloads/Student</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Download Activity</h3>
              {downloadLogs.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📊</div>
                  <p className="text-gray-600">No download activity yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {downloadLogs.slice(-10).reverse().map((log, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                          {log.studentName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">{log.studentName}</p>
                          <p className="text-sm text-gray-600">downloaded {log.materialTitle}</p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">{new Date(log.downloadedAt).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
