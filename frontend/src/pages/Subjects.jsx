import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { getSubjectById, getSubjectColors } from '@/data/subjects'
import { getLessonByTopic } from '@/data/lessons'
import { Card, CardBody, CardHeader, CardTitle } from '@/components/common/Card'
import Button from '@/components/common/Button'
import ProgressBar from '@/components/common/ProgressBar'
import LessonPlayer from '@/components/LessonPlayer'
import { ArrowLeft, BookOpen, Play, CheckCircle, Clock, User } from 'lucide-react'

const Subjects = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedLesson, setSelectedLesson] = useState(null)

  const subject = getSubjectById(id)
  const colors = getSubjectColors(subject?.color || 'blue')

  if (!subject) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Materia no encontrada</h2>
        <Button onClick={() => navigate('/dashboard')}>
          Volver al Dashboard
        </Button>
      </div>
    )
  }

  // Obtener progreso simulado (podrías usar el store real aquí)
  const getTopicProgress = (topicName) => {
    // Simulación de progreso basado en si existe lección
    const hasLesson = !!getLessonByTopic(topicName)
    return hasLesson ? Math.floor(Math.random() * 100) : 0
  }

  const getLessonStatus = (topicName) => {
    const lesson = getLessonByTopic(topicName)
    if (!lesson) return 'no-lesson'

    const progress = getTopicProgress(topicName)
    if (progress >= 100) return 'completed'
    if (progress >= 50) return 'in-progress'
    return 'available'
  }

  const getStatusConfig = (status) => {
    switch (status) {
      case 'completed':
        return {
          icon: CheckCircle,
          color: 'text-green-600',
          bgColor: 'bg-green-100',
          buttonText: 'Repasar',
          buttonClass: 'bg-green-600 hover:bg-green-700'
        }
      case 'in-progress':
        return {
          icon: Clock,
          color: 'text-orange-600',
          bgColor: 'bg-orange-100',
          buttonText: 'Continuar',
          buttonClass: 'bg-orange-600 hover:bg-orange-700'
        }
      case 'available':
        return {
          icon: Play,
          color: 'text-blue-600',
          bgColor: 'bg-blue-100',
          buttonText: 'Comenzar',
          buttonClass: 'bg-blue-600 hover:bg-blue-700'
        }
      default:
        return {
          icon: BookOpen,
          color: 'text-slate-400',
          bgColor: 'bg-slate-100',
          buttonText: 'Próximamente',
          buttonClass: 'bg-slate-400 cursor-not-allowed'
        }
    }
  }

  const handleStartLesson = (topicName) => {
    const lesson = getLessonByTopic(topicName)
    if (lesson) {
      setSelectedLesson(lesson)
    }
  }

  const handleStartExam = () => {
    navigate(`/quiz/${id}`)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-gradient-to-r ${colors.from} ${colors.to} rounded-3xl p-8 text-white`}
      >
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => navigate('/dashboard')}
            className="text-white hover:bg-white/20 mb-4"
          >
            <ArrowLeft className="mr-2" size={20} />
            Volver
          </Button>

          <div className="text-center flex-1">
            <div className="w-20 h-20 mx-auto mb-4 bg-white/20 rounded-2xl flex items-center justify-center text-4xl">
              {subject.icon}
            </div>
            <h1 className="text-4xl font-bold mb-2">{subject.name}</h1>
            <p className="text-white/90 text-lg">{subject.description}</p>
          </div>

          <div className="w-32 text-right">
            <Button
              onClick={handleStartExam}
              className="bg-white text-blue-600 hover:bg-blue-50"
            >
              🎯 Examen
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Topics Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {subject.topics.map((topicName, index) => {
          const lesson = getLessonByTopic(topicName)
          const progress = getTopicProgress(topicName)
          const status = getLessonStatus(topicName)
          const statusConfig = getStatusConfig(status)
          const StatusIcon = statusConfig.icon

          return (
            <motion.div
              key={topicName}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            >
              <Card hover className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-12 h-12 ${statusConfig.bgColor} rounded-xl flex items-center justify-center`}>
                      <StatusIcon className={statusConfig.color} size={24} />
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusConfig.bgColor} ${statusConfig.color}`}>
                      {status === 'no-lesson' ? 'Próximamente' :
                       status === 'completed' ? 'Completado' :
                       status === 'in-progress' ? 'En progreso' : 'Disponible'}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{topicName}</CardTitle>
                </CardHeader>

                <CardBody>
                  {lesson && (
                    <div className="mb-4">
                      <div className="flex items-center text-sm text-slate-600 mb-2">
                        <User className="mr-2" size={16} />
                        <span>{lesson.name}</span>
                      </div>
                      <div className="flex items-center text-sm text-slate-600 mb-3">
                        <Clock className="mr-2" size={16} />
                        <span>{lesson.duration || '15 min'}</span>
                        <span className="ml-auto bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs">
                          {lesson.difficulty || 'Básico'}
                        </span>
                      </div>

                      {lesson.description && (
                        <p className="text-sm text-slate-600 mb-4">{lesson.description}</p>
                      )}
                    </div>
                  )}

                  {status !== 'no-lesson' && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-slate-600">Progreso</span>
                        <span className="font-semibold text-slate-800">{progress}%</span>
                      </div>
                      <ProgressBar
                        percentage={progress}
                        color={subject.color}
                        animated={true}
                      />
                    </div>
                  )}

                  <Button
                    onClick={() => status !== 'no-lesson' && handleStartLesson(topicName)}
                    className={`w-full ${statusConfig.buttonClass}`}
                    disabled={status === 'no-lesson'}
                  >
                    <Play className="mr-2" size={16} />
                    {statusConfig.buttonText}
                  </Button>
                </CardBody>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Stats Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BookOpen className="mr-3" size={24} />
            Estadísticas de Aprendizaje
          </CardTitle>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                {subject.topics.length}
              </div>
              <div className="text-slate-500">Temas Totales</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {subject.topics.filter(topic => getLessonStatus(topic) === 'completed').length}
              </div>
              <div className="text-slate-500">Completados</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">
                {subject.topics.filter(topic => getLessonByTopic(topic)).length}
              </div>
              <div className="text-slate-500">Lecciones Disponibles</div>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Lesson Player Modal */}
      {selectedLesson && (
        <LessonPlayer
          lesson={selectedLesson}
          onClose={() => setSelectedLesson(null)}
        />
      )}
    </div>
  )
}

export default Subjects