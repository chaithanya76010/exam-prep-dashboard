import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'

export default function StudyMaterials({ user, onLogout }) {
  const [materials, setMaterials] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    // Load materials from localStorage
    const uploadedMaterials = JSON.parse(localStorage.getItem('uploadedMaterials') || '[]')
    setMaterials(uploadedMaterials)
  }, [])

  const handleDownload = (material) => {
    // Log the download
    const downloadLog = {
      materialId: material.id,
      materialTitle: material.title,
      studentEmail: user.email,
      studentName: user.name,
      downloadedAt: new Date().toISOString(),
      category: material.category
    }
    
    const existingLogs = JSON.parse(localStorage.getItem('downloadLogs') || '[]')
    existingLogs.push(downloadLog)
    localStorage.setItem('downloadLogs', JSON.stringify(existingLogs))

    // Download the file
    if (material.fileType === 'uploaded' && material.fileUrl) {
      const link = document.createElement('a')
      link.href = material.fileUrl
      link.download = material.fileName || `${material.title}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } else if (material.fileUrl) {
      window.open(material.fileUrl, '_blank')
    }

    // Show success notification
    const notification = document.createElement('div')
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-pulse'
    notification.innerHTML = `
      <div class="flex items-center">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
        </svg>
        <span>Downloaded: ${material.title}</span>
      </div>
    `
    document.body.appendChild(notification)
    setTimeout(() => {
      notification.remove()
    }, 3000)
  }

  const filteredMaterials = filter === 'all' 
    ? materials 
    : materials.filter(m => m.category === filter)

  const categories = ['all', ...new Set(materials.map(m => m.category))]

  const formatFileSize = (bytes) => {
    if (!bytes || bytes === 0) return 'N/A'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Study Materials</h1>
          <p className="text-gray-600">Download PDFs, notes, and study materials uploaded by admin</p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border-2 border-blue-200">
            <div className="text-3xl mb-2">📚</div>
            <p className="text-2xl font-bold text-blue-700">{materials.length}</p>
            <p className="text-sm text-blue-600">Total Materials</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl border-2 border-green-200">
            <div className="text-3xl mb-2">📄</div>
            <p className="text-2xl font-bold text-green-700">{materials.filter(m => m.fileType === 'uploaded').length}</p>
            <p className="text-sm text-green-600">PDF Files</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl border-2 border-purple-200">
            <div className="text-3xl mb-2">🔗</div>
            <p className="text-2xl font-bold text-purple-700">{materials.filter(m => m.fileType === 'url').length}</p>
            <p className="text-sm text-purple-600">External Links</p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl border-2 border-orange-200">
            <div className="text-3xl mb-2">🎯</div>
            <p className="text-2xl font-bold text-orange-700">{categories.length - 1}</p>
            <p className="text-sm text-orange-600">Categories</p>
          </div>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  filter === cat
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {cat === 'all' ? '📚 All Materials' : `📖 ${cat}`}
              </button>
            ))}
          </div>
        </div>

        {/* Materials Grid */}
        {filteredMaterials.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="text-6xl mb-4">📁</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No materials available</h3>
            <p className="text-gray-600">Check back later for new study materials</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMaterials.map(material => (
              <div key={material.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 overflow-hidden group">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                      material.category === 'UPSC' ? 'bg-red-100 text-red-700' :
                      material.category === 'SSC' ? 'bg-blue-100 text-blue-700' :
                      material.category === 'Banking' ? 'bg-green-100 text-green-700' :
                      material.category === 'Railway' ? 'bg-purple-100 text-purple-700' :
                      material.category === 'Police' ? 'bg-orange-100 text-orange-700' :
                      'bg-pink-100 text-pink-700'
                    }`}>
                      {material.category}
                    </span>
                    {material.fileType === 'uploaded' && (
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                        📎 PDF
                      </span>
                    )}
                  </div>

                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                      {material.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-3">{material.description}</p>
                  </div>

                  {material.fileName && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center text-xs text-gray-600">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span className="truncate">{material.fileName}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{formatFileSize(material.fileSize)}</p>
                    </div>
                  )}

                  <div className="text-xs text-gray-500 mb-4">
                    📅 Uploaded: {new Date(material.uploadedAt).toLocaleDateString()}
                  </div>

                  <button 
                    onClick={() => handleDownload(material)}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg transform transition-all hover:scale-105 active:scale-95 flex items-center justify-center group-hover:from-indigo-700 group-hover:to-purple-700"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download Material
                  </button>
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
              <h3 className="text-lg font-bold mb-2">Study Tips</h3>
              <ul className="space-y-1 text-sm text-white/90">
                <li>• Download materials and study offline</li>
                <li>• Make notes while reading PDFs</li>
                <li>• Practice regularly with mock tests</li>
                <li>• Review materials before exams</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
