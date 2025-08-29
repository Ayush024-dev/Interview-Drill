'use client'

import { useState, useEffect } from 'react'
import { useUser } from '../contexts/UserContext'
import axios from 'axios'

export default function DrillsPage() {
  const { user } = useUser()
  const [drills, setDrills] = useState([])
  const [filteredDrills, setFilteredDrills] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [difficultyFilter, setDifficultyFilter] = useState('all')
  const [tagFilter, setTagFilter] = useState('all')
  const [drillOpts, setDrillOpts] = useState({
    topic: "",
    difficulty: "Easy",
    count: 5
  })
  const [techOpts, setTechOpts] = useState([]);

  useEffect(() => {
    fetchDrills();
    const topics = [
      "JavaScript", "TypeScript", "React", "Node.js", "Express.js",
      "Next.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap",
      "MongoDB", "SQL", "PostgreSQL", "Redis", "REST API",
      "GraphQL", "Authentication", "JWT", "OAuth", "Redux",
      "Data Structures", "Algorithms", "System Design", "OOP",
      "Functional Programming", "Testing", "Jest", "Cypress",
      "DevOps", "Docker", "Kubernetes",
      "Concurrency", "Multithreading", "Design Patterns", "CI/CD",
      "Load Balancing", "Caching Strategies", "Rate Limiting",
      "Message Queues", "Microservices", "API Gateway"
    ]
    setTechOpts(topics)
  }, [])

  useEffect(() => {
    filterDrills()
  }, [drills, searchTerm, difficultyFilter, tagFilter])

  const fetchDrills = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8080/api/drills')
      if (response.ok) {
        const data = await response.json()
        setDrills(data)
      } else {
        console.error('Failed to fetch drills')
      }
    } catch (error) {
      console.error('Error fetching drills:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateDrills = async () => {
    try {
      setLoading(true);
      const response = await axios.post("http://localhost:8080/api/drills/generate", drillOpts);
      
      if (response.data) {
        // Create a new drill object from the response
        const newDrill = {
          _id: response.data.drillId,
          title: `${drillOpts.topic} Interview questions`,
          difficulty: drillOpts.difficulty,
          tags: response.data.questions.tags,
          questions: response.data.questions.questions
        };
        
        // Add the new drill to the beginning of the drills array
        setDrills(prevDrills => [newDrill, ...prevDrills]);
        
        // Reset form
        setDrillOpts({
          topic: "",
          difficulty: "Easy",
          count: 5
        });
      }
    } catch (error) {
      console.error("Failed to generate drill: ", error);
    } finally {
      setLoading(false);
    }
  }

  const handleInputChange = (field, value) => {
    setDrillOpts(prev => ({
      ...prev,
      [field]: value
    }));
  }

  const filterDrills = () => {
    let filtered = drills

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(drill =>
        drill.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        drill.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Difficulty filter
    if (difficultyFilter !== 'all') {
      filtered = filtered.filter(drill => drill.difficulty === difficultyFilter)
    }

    // Tag filter
    if (tagFilter !== 'all') {
      filtered = filtered.filter(drill => drill.tags.includes(tagFilter))
    }

    setFilteredDrills(filtered)
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-lg">Loading drills...</div>
      </div>
    )
  }

  const allTags = [...new Set(drills.flatMap(drill => drill.tags))]
  const difficulties = ['easy', 'medium', 'hard']

  return (
    <div className="space-y-6">
      {/* Auth Notice for unauthenticated users */}
      {!user && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-blue-800">
              <strong>Sign in required:</strong> You can browse drills, but you need to sign in to attempt them and track your progress.
            </p>
          </div>
        </div>
      )}
      
      {/* Generate Drill Form */}
      {user && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Generate New Drill</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select
              value={drillOpts.topic}
              onChange={(e) => handleInputChange('topic', e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Topic</option>
              {techOpts.map(topic => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>
            
            <select
              value={drillOpts.difficulty}
              onChange={(e) => handleInputChange('difficulty', e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
              <option value="Mixed">Mixed</option>
            </select>
            
            <select
              value={drillOpts.count}
              onChange={(e) => handleInputChange('count', parseInt(e.target.value))}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {[5, 6, 7, 8, 9, 10].map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
            
            <button
              onClick={generateDrills}
              disabled={!drillOpts.topic || loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Generating...' : 'Generate Drill'}
            </button>
          </div>
        </div>
      )}
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Coding Drills</h1>
        <div className="flex flex-col sm:flex-row gap-2">
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Difficulties</option>
            {difficulties.map(difficulty => (
              <option key={difficulty} value={difficulty}>
                {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </option>
            ))}
          </select>
          <select
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Tags</option>
            {allTags.map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search drills by title or tags..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <svg className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {filteredDrills.length} of {drills.length} drills
      </div>

      {/* Drills Grid */}
      {filteredDrills.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No drills found matching your criteria.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDrills.map((drill) => (
            <div key={drill._id} className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-gray-900">{drill.title}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(drill.difficulty)}`}>
                  {drill.difficulty}
                </span>
              </div>
              
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {drill.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-sm text-gray-600 mb-4">
                {drill.questions.length} question{drill.questions.length !== 1 ? 's' : ''}
              </div>

              {user ? (
                <a
                  href={`/drills/${drill._id}`}
                  className="block w-full text-center bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Start Drill
                </a>
              ) : (
                <a
                  href="/api/auth/google"
                  className="block w-full text-center bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
                >
                  Sign in to Attempt
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}