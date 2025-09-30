import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { getAllSubjects, getSubjectColors } from '@/data/subjects'
import { Card, CardBody, CardHeader } from '@/components/common/Card'
import Button from '@/components/common/Button'
import ProgressBar from '@/components/common/ProgressBar'

const Dashboard = () => {
  const navigate = useNavigate()
  const { userAssessment, lastEvaluationCompleted } = useAppStore()
  const subjects = getAllSubjects()

  const renderEvaluationSection = () => {
    if (lastEvaluationCompleted && userAssessment) {
      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-6 text-white mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">✅ Evaluación Completada</h2>
              <p className="text-green-100 mb-4">
                Última evaluación: {new Date(lastEvaluationCompleted).toLocaleDateString('es-ES')}
              </p>
              <div className="flex gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-white text-green-600 hover:bg-green-50"
                  onClick={() => {
                    // Mostrar selector de materia para evaluación general
                    const subjects = getAllSubjects()
                    const randomSubject = subjects[Math.floor(Math.random() * subjects.length)]
                    navigate(`/quiz/${randomSubject.id}`)
                  }}
                >
                  🔄 Repetir Evaluación
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-green-600 text-white hover:bg-green-700"
                  onClick={() => navigate('/topics')}
                >
                  📚 Ver Temas a Repasar
                </Button>
              </div>
            </div>
            <div className="text-6xl opacity-50 hidden md:block">📊</div>
          </div>
        </motion.div>
      )
    }

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-3xl p-6 text-white mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">💡 Evaluación de Nivel General</h2>
            <p className="text-purple-100 mb-4">
              ¿Quieres conocer tu nivel académico? Realiza una evaluación opcional para recibir recomendaciones personalizadas.
            </p>
            <Button
              variant="ghost"
              className="bg-white text-purple-600 hover:bg-purple-50"
              onClick={() => {
                // Mostrar selector de materia para evaluación general
                const subjects = getAllSubjects()
                const randomSubject = subjects[Math.floor(Math.random() * subjects.length)]
                navigate(`/quiz/${randomSubject.id}`)
              }}
            >
              🎯 Realizar Evaluación
            </Button>
          </div>
          <div className="text-6xl opacity-50 hidden md:block">📊</div>
        </div>
      </motion.div>
    )
  }

  const handleSubjectClick = (subjectId) => {
    // Navegar a la página de temas de la materia
    navigate(`/subjects/${subjectId}`)
  }

  const handleSubjectAssessment = (subjectId) => {
    // Navegar directamente al examen de la materia
    navigate(`/quiz/${subjectId}`)
  }

  return (
    <div className="space-y-8">
      {renderEvaluationSection()}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {subjects.map((subject, index) => (
          <motion.div
            key={subject.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
          >
            <Card hover className="h-full">
              <CardBody>
                <div className="text-center">
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${getSubjectColors(subject.color).from} ${getSubjectColors(subject.color).to} rounded-2xl flex items-center justify-center text-3xl shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {subject.icon}
                  </motion.div>

                  <h3 className="text-xl font-bold text-slate-800 mb-2">
                    {subject.name}
                  </h3>

                  <p className="text-slate-600 mb-4">
                    {subject.description}
                  </p>

                  <div className="space-y-3">
                    <Button
                      onClick={() => handleSubjectClick(subject.id)}
                      className="w-full"
                    >
                      <span className="mr-2">📚</span>
                      Ver Temas
                    </Button>

                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleSubjectAssessment(subject.id)}
                      className="w-full"
                    >
                      <span className="mr-2">🎯</span>
                      Evaluación de Nivel
                    </Button>
                  </div>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default Dashboard