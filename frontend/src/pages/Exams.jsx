import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { getAllSubjects, getSubjectById, getSubjectColors } from '@/data/subjects'
import { Card, CardBody, CardHeader, CardTitle } from '@/components/common/Card'
import Button from '@/components/common/Button'
import { Clock, FileText, Trophy, CheckCircle, XCircle } from 'lucide-react'

const Exams = () => {
  const navigate = useNavigate()
  const { examHistory } = useAppStore()
  const subjects = getAllSubjects()

  const totalExams = examHistory.length
  const passedExams = examHistory.filter(exam => exam.passed).length
  const averageScore = totalExams > 0
    ? Math.round(examHistory.reduce((sum, exam) => sum + exam.percentage, 0) / totalExams)
    : 0

  const startExam = (subjectId) => {
    console.log('startExam called with subjectId:', subjectId)
    if (window.confirm('¿Estás listo para comenzar el examen? Una vez iniciado, se activará el cronómetro.')) {
      console.log('User confirmed, navigating to:', `/quiz/${subjectId}`)
      navigate(`/quiz/${subjectId}`)
    }
  }

  const renderExamCard = (exam) => {
    const subject = getSubjectById(exam.subject)
    const date = new Date(exam.date)
    const formattedDate = date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })

    return (
      <motion.div
        key={exam.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-slate-200 rounded-2xl p-4 hover:shadow-md transition-shadow"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`w-12 h-12 bg-gradient-to-r ${getSubjectColors(subject?.color || 'blue').from} ${getSubjectColors(subject?.color || 'blue').to} rounded-xl flex items-center justify-center text-white text-xl`}>
              {subject?.icon || '📚'}
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">{exam.subjectName}</h3>
              <p className="text-sm text-slate-500">{formattedDate}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2 mb-1">
              {exam.passed ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600" />
              )}
              <span className={`font-semibold ${exam.passed ? 'text-green-600' : 'text-red-600'}`}>
                {exam.passed ? 'Aprobado' : 'Reprobado'}
              </span>
            </div>
            <div className="text-2xl font-bold text-slate-800">{exam.percentage}%</div>
            <div className="text-xs text-slate-500">{exam.score}/{exam.totalQuestions} correctas</div>
          </div>
        </div>

        {exam.failedTopics && exam.failedTopics.length > 0 && (
          <div className="mt-3 pt-3 border-t border-slate-100">
            <p className="text-xs text-slate-600 mb-2">
              <span className="font-semibold">Temas a repasar:</span> {' '}
              {exam.failedTopics.slice(0, 3).map(topic => topic.topicName).join(', ')}
              {exam.failedTopics.length > 3 && ` y ${exam.failedTopics.length - 3} más`}
            </p>
            <Button
              size="sm"
              variant="ghost"
              className="text-xs bg-blue-100 text-blue-700 hover:bg-blue-200"
              onClick={() => navigate(`/subjects/${exam.subject}`)}
            >
              📚 Estudiar temas
            </Button>
          </div>
        )}
      </motion.div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-3xl p-8 text-white"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl mr-6">
              📝
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">Centro de Exámenes</h1>
              <p className="text-purple-100 text-lg">Evalúa tus conocimientos y revisa tu historial</p>
            </div>
          </div>
          <div className="text-right text-white/80">
            <div className="text-3xl font-bold">{totalExams}</div>
            <div className="text-sm">Exámenes realizados</div>
          </div>
        </div>
      </motion.div>

      {/* Exam History */}
      {examHistory.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <FileText className="mr-3" size={24} />
                Historial de Exámenes
              </CardTitle>
              <div className="flex gap-4 text-sm">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">{passedExams}</div>
                  <div className="text-slate-500">Aprobados</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-red-600">{totalExams - passedExams}</div>
                  <div className="text-slate-500">Reprobados</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">{averageScore}%</div>
                  <div className="text-slate-500">Promedio</div>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardBody>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {examHistory.map(renderExamCard)}
            </div>
          </CardBody>
        </Card>
      )}

      {/* New Exams Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Trophy className="mr-3" size={24} />
            Realizar Nuevo Examen
          </CardTitle>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject, index) => (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className={`bg-gradient-to-r ${getSubjectColors(subject.color).from} ${getSubjectColors(subject.color).to} p-4 text-white`}>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl">{subject.icon}</div>
                    <div className="text-right">
                      <div className="text-xs opacity-80">Examen de</div>
                      <div className="font-bold">{subject.name}</div>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{subject.name}</h3>
                  <p className="text-slate-600 mb-4 text-sm">Evaluación completa de conocimientos</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-xs text-slate-600">
                      <Clock className="mr-2" size={12} />
                      <span>Duración: 30 min</span>
                    </div>
                    <div className="flex items-center text-xs text-slate-600">
                      <FileText className="mr-2" size={12} />
                      <span>15 preguntas</span>
                    </div>
                  </div>

                  <Button
                    onClick={() => startExam(subject.id)}
                    className={`w-full bg-gradient-to-r ${getSubjectColors(subject.color).from} ${getSubjectColors(subject.color).to} ${getSubjectColors(subject.color).hover} text-sm`}
                  >
                    <span className="mr-2">🚀</span>
                    Comenzar Examen
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Information */}
      <Card className="bg-blue-50 border-blue-200">
        <CardBody>
          <h3 className="text-2xl font-bold text-blue-800 mb-4 flex items-center">
            <span className="mr-3">ℹ️</span>
            Información sobre los Exámenes
          </h3>
          <div className="grid md:grid-cols-2 gap-6 text-blue-700">
            <div>
              <h4 className="font-semibold mb-2">📋 Formato del Examen</h4>
              <ul className="space-y-1 text-sm">
                <li>• Preguntas de opción múltiple</li>
                <li>• Tiempo límite por pregunta</li>
                <li>• Progreso guardado automáticamente</li>
                <li>• Resultado inmediato</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">🎯 Calificación</h4>
              <ul className="space-y-1 text-sm">
                <li>• Mínimo 70% para aprobar</li>
                <li>• Certificado digital al aprobar</li>
                <li>• Recomendaciones personalizadas</li>
                <li>• Posibilidad de retomar</li>
              </ul>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}

export default Exams