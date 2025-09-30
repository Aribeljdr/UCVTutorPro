import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { getAllSubjects } from '@/data/subjects'
import { Card, CardBody, CardHeader, CardTitle } from '@/components/common/Card'
import Button from '@/components/common/Button'
import ProgressBar from '@/components/common/ProgressBar'
import { User, Mail, Calendar, Trophy, BookOpen, Target } from 'lucide-react'

const Profile = () => {
  const navigate = useNavigate()
  const { currentUser, userAssessment, getSubjectProgress } = useAppStore()
  const subjects = getAllSubjects().slice(0, 3) // Mostrar primeras 3 materias

  const calculateGradeClassification = () => {
    if (!userAssessment || !userAssessment.results) {
      return {
        hasEvaluation: false,
        message: '',
        icon: '',
        bgColor: '',
        textColor: '',
        percentage: 0
      }
    }

    const percentage = userAssessment.results.percentage
    let classification = {}

    if (percentage >= 95) {
      classification = {
        message: '¡Felicidades! Has superado el nivel de secundaria',
        icon: '🎓',
        bgColor: 'bg-gradient-to-r from-yellow-400 to-yellow-500',
        textColor: 'text-yellow-900',
        grade: 'Nivel Universitario'
      }
    } else if (percentage >= 85) {
      classification = {
        message: 'Estás cursando 5to año de secundaria',
        icon: '📚',
        bgColor: 'bg-gradient-to-r from-purple-500 to-purple-600',
        textColor: 'text-white',
        grade: '5to Secundaria'
      }
    } else if (percentage >= 75) {
      classification = {
        message: 'Estás cursando 4to año de secundaria',
        icon: '📖',
        bgColor: 'bg-gradient-to-r from-indigo-500 to-indigo-600',
        textColor: 'text-white',
        grade: '4to Secundaria'
      }
    } else if (percentage >= 65) {
      classification = {
        message: 'Estás cursando 3ro año de secundaria',
        icon: '📝',
        bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600',
        textColor: 'text-white',
        grade: '3ro Secundaria'
      }
    } else {
      classification = {
        message: 'Tienes potencial para mejorar mucho',
        icon: '🌟',
        bgColor: 'bg-gradient-to-r from-green-500 to-green-600',
        textColor: 'text-white',
        grade: 'En desarrollo'
      }
    }

    return {
      hasEvaluation: true,
      ...classification,
      percentage: percentage
    }
  }

  const gradeClassification = calculateGradeClassification()

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.div
          className="relative inline-block"
          whileHover={{ scale: 1.02 }}
        >
          <motion.div
            className="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-6xl shadow-2xl relative overflow-hidden"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full"></div>
            <span className="relative z-10 text-white">👨‍🎓</span>
          </motion.div>
          <motion.div
            className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✓
          </motion.div>
        </motion.div>

        <h1 className="text-4xl font-bold text-gradient mb-2">
          {currentUser?.name || 'Usuario'}
        </h1>
        <p className="text-lg text-slate-600">Estudiante de Tutor Pro</p>

        {/* Grade Classification */}
        {gradeClassification.hasEvaluation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 space-y-2"
          >
            <div className={`inline-flex items-center px-6 py-3 ${gradeClassification.bgColor} ${gradeClassification.textColor} rounded-2xl font-bold text-lg shadow-lg`}>
              <span className="text-2xl mr-3">{gradeClassification.icon}</span>
              {gradeClassification.message}
            </div>
            <div className="text-sm text-slate-600 mt-2">
              Basado en tu evaluación: {gradeClassification.percentage}% de respuestas correctas
            </div>
          </motion.div>
        )}

        {!gradeClassification.hasEvaluation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold"
          >
            <motion.span
              className="w-2 h-2 bg-green-400 rounded-full mr-2"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            Activo en la plataforma
          </motion.div>
        )}
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        {[
          { label: 'Temas Asignados', value: '0', icon: BookOpen, color: 'blue' },
          { label: 'Completados', value: '0', icon: Trophy, color: 'green' },
          { label: 'Progreso', value: '0%', icon: Target, color: 'indigo' },
          { label: 'Materias', value: subjects.length, icon: BookOpen, color: 'slate' }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className={`bg-gradient-to-r from-${stat.color}-500/10 to-${stat.color}-500/10 p-6 rounded-2xl border border-${stat.color}-200/30 text-center`}
          >
            <div className={`text-3xl font-bold text-${stat.color}-600`}>{stat.value}</div>
            <div className="text-sm text-slate-600 mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="mr-3" size={24} />
              Información Personal
            </CardTitle>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {[
                { icon: User, label: 'Nombre completo', value: currentUser?.name || 'Usuario', color: 'blue' },
                { icon: Mail, label: 'DNI', value: currentUser?.dni || 'No especificado', color: 'green' },
                { icon: Mail, label: 'Correo electrónico', value: currentUser?.email || 'usuario@ejemplo.com', color: 'indigo' },
                { icon: Calendar, label: 'Fecha de registro', value: new Date().toLocaleDateString('es'), color: 'slate' }
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors"
                >
                  <div className={`w-10 h-10 bg-${item.color}-100 rounded-xl flex items-center justify-center text-${item.color}-600 mr-4`}>
                    <item.icon size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">{item.label}</div>
                    <div className="font-semibold text-slate-800">{item.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Progress by Subjects */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BookOpen className="mr-3" size={24} />
              Progreso por Materias
            </CardTitle>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {subjects.map((subject, index) => {
                const progress = getSubjectProgress(subject.id)
                return (
                  <motion.div
                    key={subject.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">{subject.icon}</span>
                        <div>
                          <div className="font-semibold text-slate-800">{subject.name}</div>
                          <div className="text-sm text-slate-500">
                            {progress.completedTopics} de {progress.totalTopics} temas completados
                          </div>
                          <div className="text-xs text-slate-400 mt-1">{progress.status}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-slate-800">{progress.percentage}%</div>
                        <div className="text-xs text-slate-500">Completado</div>
                      </div>
                    </div>

                    <ProgressBar
                      percentage={progress.percentage}
                      color={subject.color}
                      size="md"
                      showPercentage={false}
                    />

                    {progress.percentage >= 70 ? (
                      <div className="mt-2 text-xs text-green-600 font-semibold">
                        ✅ ¡Bien hecho! Sigue así
                      </div>
                    ) : progress.percentage >= 25 ? (
                      <div className="mt-2 text-xs text-yellow-600 font-semibold">
                        📈 En progreso - Continúa estudiando
                      </div>
                    ) : (
                      <div className="mt-2 text-xs text-blue-600 font-semibold">
                        🚀 ¡Comienza tu aprendizaje!
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>

            {/* Action Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-6 text-center"
            >
              <Button
                onClick={() => navigate('/dashboard')}
                className="transform hover:scale-105"
              >
                <Target className="mr-2" size={20} />
                Comenzar Aprendizaje
              </Button>
            </motion.div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}

export default Profile