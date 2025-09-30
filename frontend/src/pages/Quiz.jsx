import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { getSubjectById, getSubjectColors } from '@/data/subjects'
import { getRandomQuestions } from '@/data/questions'
import { Card, CardBody } from '@/components/common/Card'
import Button from '@/components/common/Button'
import { Clock, CheckCircle, XCircle, Trophy, BookOpen } from 'lucide-react'

const Quiz = () => {
  const { subjectId } = useParams()
  const navigate = useNavigate()
  const { addExamResult } = useAppStore()

  const [quizState, setQuizState] = useState({
    questions: [],
    currentIndex: 0,
    score: 0,
    failedTopics: [],
    timePerQuestion: 30,
    timeLeft: 30,
    isCompleted: false,
    selectedAnswer: null,
    showResult: false
  })

  const subject = getSubjectById(subjectId)
  const colors = getSubjectColors(subject?.color || 'blue')

  useEffect(() => {
    console.log('Quiz useEffect called with:', { subjectId, subject })

    if (!subject) {
      console.log('No subject found, redirecting to exams')
      navigate('/exams')
      return
    }

    const questions = getRandomQuestions(subjectId, 10)
    console.log('Questions loaded:', questions.length)

    if (questions.length === 0) {
      alert('No hay preguntas disponibles para este curso.')
      navigate('/exams')
      return
    }

    setQuizState(prev => ({
      ...prev,
      questions,
      timeLeft: prev.timePerQuestion
    }))
  }, [subjectId, subject, navigate])

  useEffect(() => {
    if (quizState.timeLeft > 0 && !quizState.showResult && !quizState.isCompleted) {
      const timer = setTimeout(() => {
        setQuizState(prev => ({ ...prev, timeLeft: prev.timeLeft - 1 }))
      }, 1000)
      return () => clearTimeout(timer)
    } else if (quizState.timeLeft === 0 && !quizState.showResult) {
      handleTimeout()
    }
  }, [quizState.timeLeft, quizState.showResult, quizState.isCompleted])

  const handleTimeout = () => {
    // Auto-select wrong answer on timeout
    handleAnswer(null, true)
  }

  const handleAnswer = (selectedIndex, isTimeout = false) => {
    const question = quizState.questions[quizState.currentIndex]
    const selectedAnswer = selectedIndex !== null ? question.a[selectedIndex] : null
    const isCorrect = selectedAnswer?.correct || false

    setQuizState(prev => ({
      ...prev,
      selectedAnswer: selectedIndex,
      showResult: true
    }))

    // Update score and failed topics
    let newScore = quizState.score
    let newFailedTopics = [...quizState.failedTopics]

    if (isCorrect && !isTimeout) {
      newScore++
    } else {
      // Add to failed topics if not already there
      if (!newFailedTopics.find(t => t.topicName === question.topicName)) {
        newFailedTopics.push({
          topicName: question.topicName,
          subject: subjectId
        })
      }
    }

    setTimeout(() => {
      const nextIndex = quizState.currentIndex + 1

      if (nextIndex >= quizState.questions.length) {
        // Quiz completed
        completeQuiz(newScore, newFailedTopics)
      } else {
        // Next question
        setQuizState(prev => ({
          ...prev,
          currentIndex: nextIndex,
          score: newScore,
          failedTopics: newFailedTopics,
          selectedAnswer: null,
          showResult: false,
          timeLeft: prev.timePerQuestion
        }))
      }
    }, 2000)
  }

  const completeQuiz = (finalScore, finalFailedTopics) => {
    const percentage = Math.round((finalScore / quizState.questions.length) * 100)
    const passed = percentage >= 70

    const examResult = {
      id: Date.now(),
      subject: subjectId,
      subjectName: subject.name,
      date: new Date().toISOString(),
      score: finalScore,
      totalQuestions: quizState.questions.length,
      percentage,
      passed,
      failedTopics: finalFailedTopics,
      status: passed ? 'aprobado' : 'reprobado'
    }

    addExamResult(examResult)

    setQuizState(prev => ({
      ...prev,
      score: finalScore,
      failedTopics: finalFailedTopics,
      isCompleted: true
    }))
  }

  const getAnswerButtonClass = (answerIndex) => {
    if (!quizState.showResult) {
      return "w-full text-left p-4 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors border-2 border-transparent"
    }

    const question = quizState.questions[quizState.currentIndex]
    const isSelected = answerIndex === quizState.selectedAnswer
    const isCorrect = question.a[answerIndex].correct

    if (isCorrect) {
      return "w-full text-left p-4 bg-green-100 border-2 border-green-400 rounded-xl text-green-800"
    } else if (isSelected && !isCorrect) {
      return "w-full text-left p-4 bg-red-100 border-2 border-red-400 rounded-xl text-red-800"
    } else {
      return "w-full text-left p-4 bg-slate-100 rounded-xl border-2 border-transparent opacity-60"
    }
  }

  const renderQuizResults = () => {
    const percentage = Math.round((quizState.score / quizState.questions.length) * 100)
    const passed = percentage >= 70

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6"
      >
        <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center text-4xl ${passed ? 'bg-green-100' : 'bg-orange-100'}`}>
          {passed ? '🎉' : '📚'}
        </div>

        <h2 className={`text-3xl font-bold ${passed ? 'text-green-600' : 'text-orange-600'}`}>
          {passed ? '¡Excelente trabajo!' : '¡Sigue practicando!'}
        </h2>

        <p className="text-xl text-slate-600">
          Obtuviste {quizState.score} de {quizState.questions.length} respuestas correctas
        </p>

        <div className={`text-5xl font-bold ${passed ? 'text-green-600' : 'text-orange-600'}`}>
          {percentage}%
        </div>

        {quizState.failedTopics.length > 0 && (
          <Card className="bg-blue-50 border-blue-200">
            <CardBody>
              <h3 className="font-semibold text-blue-800 mb-3 flex items-center">
                <BookOpen className="mr-2" size={20} />
                Temas recomendados para repasar:
              </h3>
              <ul className="text-blue-700 space-y-1 text-left">
                {quizState.failedTopics.map((topic, index) => (
                  <li key={index}>• {topic.topicName}</li>
                ))}
              </ul>
              <p className="text-blue-600 mt-3 text-sm">💡 Estos temas han sido agregados a tu plan de estudio</p>
            </CardBody>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            onClick={() => navigate('/topics')}
            className={`bg-gradient-to-r ${colors.from} ${colors.to} ${colors.hover}`}
          >
            <BookOpen className="mr-2" size={20} />
            Ver Mis Temas
          </Button>
          <Button
            onClick={() => navigate('/exams')}
            variant="secondary"
          >
            <Trophy className="mr-2" size={20} />
            Otro Examen
          </Button>
        </div>
      </motion.div>
    )
  }

  if (!subject || quizState.questions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Cargando examen...</p>
        </div>
      </div>
    )
  }

  if (quizState.isCompleted) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="max-w-2xl mx-auto">
          <CardBody className="p-8">
            {renderQuizResults()}
          </CardBody>
        </Card>
      </div>
    )
  }

  const currentQuestion = quizState.questions[quizState.currentIndex]
  const progress = ((quizState.currentIndex + 1) / quizState.questions.length) * 100

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardBody className="p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className={`w-12 h-12 bg-gradient-to-r ${colors.from} ${colors.to} rounded-xl flex items-center justify-center text-white text-xl mr-4`}>
                  {subject.icon}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-800">Examen de {subject.name}</h1>
                  <p className="text-slate-600">Pregunta {quizState.currentIndex + 1} de {quizState.questions.length}</p>
                </div>
              </div>

              <div className="text-right">
                <div className={`flex items-center text-lg font-semibold ${quizState.timeLeft <= 10 ? 'text-red-600' : 'text-slate-600'}`}>
                  <Clock className="mr-2" size={20} />
                  {quizState.timeLeft}s
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-200 rounded-full h-3">
              <motion.div
                className={`h-3 rounded-full bg-gradient-to-r ${colors.from} ${colors.to}`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Question */}
          <AnimatePresence mode="wait">
            <motion.div
              key={quizState.currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-xl font-semibold text-slate-800 mb-6 leading-relaxed">
                {currentQuestion.q}
              </h2>

              <div className="space-y-3 mb-6">
                {currentQuestion.a.map((answer, index) => (
                  <motion.button
                    key={index}
                    className={getAnswerButtonClass(index)}
                    onClick={() => !quizState.showResult && handleAnswer(index)}
                    disabled={quizState.showResult}
                    whileHover={!quizState.showResult ? { scale: 1.02 } : {}}
                    whileTap={!quizState.showResult ? { scale: 0.98 } : {}}
                  >
                    <div className="flex items-center justify-between">
                      <span>{answer.text}</span>
                      {quizState.showResult && (
                        <span>
                          {answer.correct ? (
                            <CheckCircle className="text-green-600" size={20} />
                          ) : index === quizState.selectedAnswer ? (
                            <XCircle className="text-red-600" size={20} />
                          ) : null}
                        </span>
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>

              <div className="text-center">
                <span className="text-sm text-slate-500">
                  Tema: {currentQuestion.topicName}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </CardBody>
      </Card>
    </div>
  )
}

export default Quiz