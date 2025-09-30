import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { getSubjectById } from '@/data/subjects'
import { Card, CardBody, CardHeader, CardTitle } from '@/components/common/Card'
import Button from '@/components/common/Button'
import ProgressBar from '@/components/common/ProgressBar'
import { BookOpen, Target, TrendingUp, RefreshCw } from 'lucide-react'

const Topics = () => {
  const navigate = useNavigate()
  const { getTopicsToReview, getTopicProgress, lastEvaluationCompleted } = useAppStore()
  const temasRepasar = getTopicsToReview()

  if (temasRepasar.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">📚 Temas por Repasar</CardTitle>
            <p className="text-slate-600 mt-2">Repasa los temas que necesitas fortalecer</p>
          </CardHeader>
          <CardBody>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <motion.div
                className="text-6xl mb-4"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🎉
              </motion.div>
              <h3 className="text-xl font-semibold text-slate-700 mb-2">¡Excelente!</h3>
              <p className="text-slate-600 mb-6">
                {lastEvaluationCompleted
                  ? 'No tienes temas pendientes por repasar. ¡Has demostrado buen dominio!'
                  : 'Completa una evaluación para identificar temas a repasar.'}
              </p>
              <Button
                onClick={() => navigate(lastEvaluationCompleted ? '/dashboard' : '/assessment')}
              >
                <span className="mr-2">{lastEvaluationCompleted ? '🎯' : '📊'}</span>
                {lastEvaluationCompleted ? 'Explorar Cursos' : 'Realizar Evaluación'}
              </Button>
            </motion.div>
          </CardBody>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl p-8 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">📚 Temas por Repasar</h1>
            <p className="text-orange-100 text-lg">
              Basado en tu última evaluación - {temasRepasar.length} tema{temasRepasar.length !== 1 ? 's' : ''} identificado{temasRepasar.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="text-6xl opacity-50 hidden md:block">🎯</div>
        </div>
      </motion.div>

      {/* Topics Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {temasRepasar.map((tema, index) => {
          const subject = getSubjectById(tema.subject)
          const progress = getTopicProgress(tema.subject, tema.question)

          return (
            <motion.div
              key={`${tema.subject}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <Card className="h-full topic-card">
                <div className={`bg-gradient-to-r from-${subject?.color || 'orange'}-400 to-${subject?.color || 'orange'}-600 p-6 text-white`}>
                  <div className="flex items-center justify-between">
                    <div className="text-4xl">{subject?.icon || '📚'}</div>
                    <div className="text-right">
                      <div className="text-xs opacity-80">Para repasar</div>
                      <div className="font-bold">{subject?.name || tema.subject}</div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-white/80">Progreso del tema</span>
                      <span className="text-xs text-white font-semibold">{progress.percentage}%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <motion.div
                        className="bg-white h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress.percentage}%` }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                      />
                    </div>
                  </div>
                </div>

                <CardBody>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{tema.question}</h3>

                  <div className="space-y-3 mb-4">
                    <p className="text-slate-600">
                      <span className="text-red-600 font-semibold">Respuesta incorrecta:</span> {tema.incorrectAnswer}
                    </p>
                    <p className="text-slate-600">
                      <span className="text-green-600 font-semibold">Respuesta correcta:</span> {tema.correctAnswer}
                    </p>
                  </div>

                  {/* Progress Indicator */}
                  <div className="mb-4 p-3 bg-slate-50 rounded-xl">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Estado del tema:</span>
                      <span className={`font-semibold ${progress.percentage >= 70 ? 'text-green-600' : progress.percentage >= 40 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {progress.status}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button
                      onClick={() => navigate(`/subjects/${tema.subject}`)}
                      className={`w-full bg-gradient-to-r from-${subject?.color || 'orange'}-500 to-${subject?.color || 'orange'}-600 hover:from-${subject?.color || 'orange'}-600 hover:to-${subject?.color || 'orange'}-700`}
                    >
                      <BookOpen className="mr-2" size={16} />
                      Estudiar {subject?.name || tema.subject}
                    </Button>

                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => navigate(`/quiz/${tema.subject}`)}
                      className="w-full"
                    >
                      <RefreshCw className="mr-2" size={14} />
                      Repetir Examen
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-blue-50 rounded-3xl p-8 border border-blue-200"
      >
        <h3 className="text-2xl font-bold text-blue-800 mb-4 flex items-center">
          <TrendingUp className="mr-3" size={24} />
          Progreso de Repaso
        </h3>
        <div className="grid md:grid-cols-3 gap-6 text-blue-700">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <motion.div
              className="text-3xl font-bold text-blue-600"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {temasRepasar.length}
            </motion.div>
            <div className="text-sm">Temas por repasar</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center"
          >
            <div className="text-3xl font-bold text-green-600">0</div>
            <div className="text-sm">Temas dominados</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center"
          >
            <div className="text-3xl font-bold text-orange-600">
              {new Set(temasRepasar.map(t => t.subject)).size}
            </div>
            <div className="text-sm">Materias involucradas</div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default Topics