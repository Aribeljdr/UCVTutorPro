import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAppStore = create(
  persist(
    (set, get) => ({
      // User state
      currentUser: null,
      isAuthenticated: false,

      // Navigation state
      currentView: 'dashboard',
      sidebarCollapsed: false,

      // Exam history
      examHistory: [],

      // Assessment data
      userAssessment: null,
      lastEvaluationCompleted: null,

      // Loading states
      loading: false,

      // Actions
      setCurrentUser: (user) => set({
        currentUser: user,
        isAuthenticated: !!user
      }),

      logout: () => set({
        currentUser: null,
        isAuthenticated: false,
        userAssessment: null,
        examHistory: []
      }),

      setCurrentView: (view) => set({ currentView: view }),

      toggleSidebar: () => set((state) => ({
        sidebarCollapsed: !state.sidebarCollapsed
      })),

      // Exam history methods
      addExamResult: (examResult) => set((state) => ({
        examHistory: [examResult, ...state.examHistory]
      })),

      getExamHistory: () => get().examHistory,

      clearExamHistory: () => set({ examHistory: [] }),

      // Assessment methods
      setUserAssessment: (assessment) => set({
        userAssessment: assessment,
        lastEvaluationCompleted: new Date().toISOString()
      }),

      // Progress tracking
      getSubjectProgress: (subjectId) => {
        const { examHistory } = get()
        const subjectExams = examHistory.filter(exam => exam.subject === subjectId)

        if (subjectExams.length === 0) {
          return {
            percentage: 0,
            completedTopics: 0,
            totalTopics: 5,
            status: 'Sin comenzar'
          }
        }

        const passedExams = subjectExams.filter(exam => exam.passed).length
        const averageScore = subjectExams.reduce((sum, exam) => sum + exam.percentage, 0) / subjectExams.length

        let progressPercentage = 0
        let status = 'Sin progreso'

        if (passedExams >= 3) {
          progressPercentage = 100
          status = 'Completado'
        } else if (passedExams >= 2) {
          progressPercentage = 75
          status = 'Avanzado'
        } else if (passedExams >= 1) {
          progressPercentage = 50
          status = 'En progreso'
        } else if (averageScore >= 40) {
          progressPercentage = 25
          status = 'Iniciado'
        }

        return {
          percentage: Math.round(progressPercentage),
          completedTopics: passedExams,
          totalTopics: 5,
          status: status
        }
      },

      getTopicProgress: (subjectId, topicQuestion) => {
        const { examHistory } = get()
        const subjectExams = examHistory.filter(exam => exam.subject === subjectId)

        if (subjectExams.length === 0) {
          return {
            percentage: 0,
            status: 'Sin progreso',
            attemptsCount: 0,
            lastAttempt: null
          }
        }

        const totalExams = subjectExams.length
        const passedExams = subjectExams.filter(exam => exam.passed).length
        const averageScore = subjectExams.reduce((sum, exam) => sum + exam.percentage, 0) / totalExams

        let topicProgress = 0
        let status = 'Sin progreso'

        if (totalExams >= 3 && passedExams >= 2) {
          topicProgress = 100
          status = 'Dominado ✅'
        } else if (totalExams >= 2 && passedExams >= 1) {
          topicProgress = 70
          status = 'En progreso 📈'
        } else if (totalExams >= 1 && averageScore >= 50) {
          topicProgress = 50
          status = 'Progresando 📚'
        } else if (totalExams >= 1) {
          topicProgress = 25
          status = 'Necesita refuerzo 🔄'
        }

        return {
          percentage: Math.round(topicProgress),
          status: status,
          attemptsCount: totalExams,
          lastAttempt: subjectExams[0]?.date || null
        }
      },

      // Topics to review
      getTopicsToReview: () => {
        const { userAssessment } = get()
        if (!userAssessment || !userAssessment.answers) return []

        const temasRepasar = []
        const questions = getEvaluationQuestions()

        if (questions && userAssessment.answers) {
          questions.forEach((question, index) => {
            const userAnswer = userAssessment.answers[index]
            if (userAnswer !== undefined && userAnswer !== question.correctAnswer) {
              temasRepasar.push({
                subject: question.subject,
                question: question.question,
                incorrectAnswer: question.options[userAnswer]?.text || 'Sin respuesta',
                correctAnswer: question.options[question.correctAnswer]?.text || 'Desconocida'
              })
            }
          })
        }

        return temasRepasar
      },

      setLoading: (loading) => set({ loading })
    }),
    {
      name: 'ucv-tutor-storage',
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        examHistory: state.examHistory,
        userAssessment: state.userAssessment,
        lastEvaluationCompleted: state.lastEvaluationCompleted
      })
    }
  )
)

// Helper function for evaluation questions (migrated from original code)
const getEvaluationQuestions = () => [
  {
    subject: 'matematicas',
    question: '¿Cuánto es 2³ (2 elevado a la 3)?',
    options: [
      { text: '6', value: 1, level: 'basico' },
      { text: '8', value: 3, level: 'intermedio' },
      { text: '9', value: 2, level: 'basico' }
    ],
    correctAnswer: 1
  },
  {
    subject: 'matematicas',
    question: 'Si f(x) = 2x + 3, ¿cuál es f(5)?',
    options: [
      { text: '10', value: 1, level: 'basico' },
      { text: '13', value: 3, level: 'avanzado' },
      { text: '8', value: 1, level: 'basico' }
    ],
    correctAnswer: 1
  },
  {
    subject: 'fisica',
    question: '¿Cuál es la unidad de medida de la fuerza en el Sistema Internacional?',
    options: [
      { text: 'Joule', value: 2, level: 'intermedio' },
      { text: 'Newton', value: 3, level: 'intermedio' },
      { text: 'Watt', value: 1, level: 'basico' }
    ],
    correctAnswer: 1
  },
  {
    subject: 'ingles',
    question: 'What is the past tense of "go"?',
    options: [
      { text: 'Goed', value: 1, level: 'basico' },
      { text: 'Went', value: 3, level: 'intermedio' },
      { text: 'Gone', value: 2, level: 'intermedio' }
    ],
    correctAnswer: 1
  }
]