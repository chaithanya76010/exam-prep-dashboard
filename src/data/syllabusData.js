// Syllabus/Topics structure for each exam group
export const syllabusData = {
  1: {
    name: 'UPSC IAS Prelims (GS Paper-I)',
    topics: [
      { 
        id: 'polity', 
        name: 'Polity & Constitution', 
        description: 'Articles, Amendments, Fundamental Rights',
        questionCount: 20,
        icon: '⚖️'
      },
      { 
        id: 'geography', 
        name: 'Geography', 
        description: 'Physical & Human Geography',
        questionCount: 20,
        icon: '🗺️'
      },
      { 
        id: 'history', 
        name: 'History', 
        description: 'Medieval & Modern India',
        questionCount: 20,
        icon: '📜'
      },
      { 
        id: 'economy', 
        name: 'Economy', 
        description: 'Economic Concepts & Policies',
        questionCount: 20,
        icon: '💰'
      },
      { 
        id: 'science', 
        name: 'Science & Tech', 
        description: 'General Science & Technology',
        questionCount: 20,
        icon: '🔬'
      }
    ]
  },
  2: {
    name: 'SSC CGL Tier-I',
    topics: [
      { 
        id: 'math', 
        name: 'Mathematics', 
        description: 'Arithmetic, Algebra, Geometry',
        questionCount: 25,
        icon: '🧮'
      },
      { 
        id: 'english', 
        name: 'English', 
        description: 'Grammar, Vocabulary, Reading',
        questionCount: 25,
        icon: '📚'
      },
      { 
        id: 'reasoning', 
        name: 'Reasoning', 
        description: 'Logic, Series, Analogies',
        questionCount: 25,
        icon: '🧠'
      },
      { 
        id: 'gk', 
        name: 'General Knowledge', 
        description: 'Current Affairs, History, Geography',
        questionCount: 25,
        icon: '🌍'
      }
    ]
  },
  3: {
    name: 'IBPS PO Prelims',
    topics: [
      { 
        id: 'reasoning', 
        name: 'Reasoning', 
        description: 'Puzzles, Series, Coding-Decoding',
        questionCount: 35,
        icon: '🧠'
      },
      { 
        id: 'quant', 
        name: 'Quantitative Aptitude', 
        description: 'Number System, Percentage, Time & Work',
        questionCount: 35,
        icon: '🧮'
      },
      { 
        id: 'english', 
        name: 'English', 
        description: 'Reading Comprehension, Grammar',
        questionCount: 30,
        icon: '📚'
      }
    ]
  },
  4: {
    name: 'RRB NTPC',
    topics: [
      { 
        id: 'math', 
        name: 'Mathematics', 
        description: 'Arithmetic, Percentage, Time & Distance',
        questionCount: 25,
        icon: '🧮'
      },
      { 
        id: 'reasoning', 
        name: 'Reasoning', 
        description: 'Series, Analogies, Classification',
        questionCount: 25,
        icon: '🧠'
      },
      { 
        id: 'gk', 
        name: 'General Knowledge', 
        description: 'Static GK, Current Affairs',
        questionCount: 25,
        icon: '🌍'
      },
      { 
        id: 'english', 
        name: 'English', 
        description: 'Grammar, Vocabulary, Comprehension',
        questionCount: 25,
        icon: '📚'
      }
    ]
  },
  5: {
    name: 'SSC CHSL Tier-I',
    topics: [
      { 
        id: 'math', 
        name: 'Mathematics', 
        description: 'Arithmetic & Algebra',
        questionCount: 25,
        icon: '🧮'
      },
      { 
        id: 'english', 
        name: 'English', 
        description: 'Grammar & Vocabulary',
        questionCount: 25,
        icon: '📚'
      },
      { 
        id: 'reasoning', 
        name: 'Reasoning', 
        description: 'Logical & Analytical',
        questionCount: 25,
        icon: '🧠'
      },
      { 
        id: 'gk', 
        name: 'General Knowledge', 
        description: 'Current Affairs & History',
        questionCount: 25,
        icon: '🌍'
      }
    ]
  },
  6: {
    name: 'RRB Group D',
    topics: [
      { 
        id: 'math', 
        name: 'Mathematics', 
        description: 'Basic Arithmetic & Number System',
        questionCount: 25,
        icon: '🧮'
      },
      { 
        id: 'reasoning', 
        name: 'Reasoning & General Intelligence', 
        description: 'Analogies, Classification, Series',
        questionCount: 25,
        icon: '🧠'
      },
      { 
        id: 'general', 
        name: 'General Science & Technology', 
        description: 'Physics, Chemistry, Biology, Technology',
        questionCount: 25,
        icon: '🔬'
      },
      { 
        id: 'gk', 
        name: 'General Knowledge', 
        description: 'History, Geography, Current Affairs',
        questionCount: 25,
        icon: '🌍'
      }
    ]
  }
}

// Helper function to get topic name
export const getTopicQuestions = (testId, topicId, allQuestions) => {
  return allQuestions.filter(q => q.topic === topicId || q.subject === topicId)
}

// Topic to subject mapping for filtering
export const topicSubjectMap = {
  'polity': ['Polity'],
  'geography': ['Geography'],
  'history': ['History'],
  'economy': ['Economy'],
  'science': ['Science'],
  'math': ['Mathematics'],
  'english': ['English'],
  'reasoning': ['Reasoning'],
  'gk': ['General Knowledge'],
  'quant': ['Quantitative Aptitude'],
  'general': ['General Science']
}
