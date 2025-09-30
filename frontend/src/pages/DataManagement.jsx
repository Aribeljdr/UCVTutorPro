import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, CardHeader, CardTitle } from '@/components/common/Card'
import Button from '@/components/common/Button'
import { useSubjects } from '@/hooks/useSubjects'
import { useLessons } from '@/hooks/useLessons'
import apiService from '@/services/api'
import {
  Database,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Search,
  Filter,
  BookOpen,
  MessageSquare,
  RefreshCw,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Loader,
  GraduationCap,
  FileText,
  Hash,
  Tag,
  Palette,
  Clock,
  User
} from 'lucide-react'

const DataManagement = () => {
  const { subjects, loading: subjectsLoading, refreshSubjects } = useSubjects()
  const { lessons, loading: lessonsLoading, refreshLessons } = useLessons()

  const [activeTab, setActiveTab] = useState('dialogues')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authToken, setAuthToken] = useState(localStorage.getItem('authToken') || '')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Form state for chat dialogues
  const [dialogueFormData, setDialogueFormData] = useState({
    topic: '',
    type: 'greeting', // greeting, explanation, question, response, encouragement
    content: '',
    alternatives: [''],
    context: '',
    difficulty: 'Básico',
    followUp: ''
  })

  // Form state for conversation flows
  const [flowFormData, setFlowFormData] = useState({
    topic: '',
    name: '',
    description: '',
    steps: [
      {
        type: 'greeting',
        content: '',
        alternatives: [''],
        expectedResponse: ''
      }
    ]
  })

  const [credentials, setCredentials] = useState({
    email: 'admin@test.com',
    password: 'admin123'
  })

  useEffect(() => {
    if (authToken) {
      setIsAuthenticated(true)
    }
  }, [authToken])

  const authenticate = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await apiService.login(credentials.email, credentials.password)

      if (response.success) {
        const token = response.data.token
        setAuthToken(token)
        localStorage.setItem('authToken', token)
        setIsAuthenticated(true)
      }
    } catch (err) {
      setError('Error de autenticación: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  // Chat Content Management Functions
  const addAlternative = (formType = 'dialogue') => {
    if (formType === 'dialogue') {
      setDialogueFormData(prev => ({
        ...prev,
        alternatives: [...prev.alternatives, '']
      }))
    }
  }

  const removeAlternative = (index, formType = 'dialogue') => {
    if (formType === 'dialogue') {
      setDialogueFormData(prev => ({
        ...prev,
        alternatives: prev.alternatives.filter((_, i) => i !== index)
      }))
    }
  }

  const updateAlternative = (index, value, formType = 'dialogue') => {
    if (formType === 'dialogue') {
      setDialogueFormData(prev => {
        const newAlternatives = [...prev.alternatives]
        newAlternatives[index] = value
        return { ...prev, alternatives: newAlternatives }
      })
    }
  }

  const addFlowStep = () => {
    setFlowFormData(prev => ({
      ...prev,
      steps: [...prev.steps, {
        type: 'question',
        content: '',
        alternatives: [''],
        expectedResponse: ''
      }]
    }))
  }

  const removeFlowStep = (index) => {
    setFlowFormData(prev => ({
      ...prev,
      steps: prev.steps.filter((_, i) => i !== index)
    }))
  }

  const updateFlowStep = (index, field, value) => {
    setFlowFormData(prev => {
      const newSteps = [...prev.steps]
      newSteps[index] = { ...newSteps[index], [field]: value }
      return { ...prev, steps: newSteps }
    })
  }

  const dialogueTypes = [
    { value: 'greeting', label: 'Saludo/Introducción', icon: '👋' },
    { value: 'explanation', label: 'Explicación', icon: '📖' },
    { value: 'question', label: 'Pregunta', icon: '❓' },
    { value: 'response', label: 'Respuesta', icon: '💬' },
    { value: 'encouragement', label: 'Motivación', icon: '🎉' },
    { value: 'hint', label: 'Pista/Ayuda', icon: '💡' },
    { value: 'feedback', label: 'Retroalimentación', icon: '✅' },
    { value: 'correction', label: 'Corrección', icon: '🔄' }
  ]

  const difficultyOptions = ['Básico', 'Intermedio', 'Avanzado']

  const loadData = async () => {
    try {
      setLoading(true)
      setError(null)

      if (activeTab === 'subjects') {
        await refreshSubjects()
      } else {
        await refreshLessons()
      }
    } catch (err) {
      setError(`Error al cargar ${activeTab === 'subjects' ? 'materias' : 'lecciones'}: ` + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubjectSubmit = async (e) => {
    e.preventDefault()
    try {
      setIsSubmitting(true)
      setError(null)

      // Prepare data - filter empty topics
      const dataToSend = {
        ...subjectFormData,
        topics: subjectFormData.topics.filter(topic => topic.trim() !== '')
      }

      let response
      if (editingItem && activeTab === 'subjects') {
        response = await apiService.updateSubject(editingItem.id, dataToSend, authToken)
      } else {
        response = await apiService.createSubject(dataToSend, authToken)
      }

      if (response.success) {
        setMessage({ type: 'success', text: `Materia ${editingItem ? 'actualizada' : 'creada'} exitosamente` })
        resetForm()
        await refreshSubjects()
        setTimeout(() => setMessage({ type: '', text: '' }), 3000)
      }
    } catch (err) {
      setError(`Error al ${editingItem ? 'actualizar' : 'crear'} materia: ` + err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleLessonSubmit = async (e) => {
    e.preventDefault()
    try {
      setIsSubmitting(true)
      setError(null)

      let response
      if (editingItem && activeTab === 'lessons') {
        response = await apiService.updateLesson(editingItem.id, lessonFormData, authToken)
      } else {
        response = await apiService.createLesson(lessonFormData, authToken)
      }

      if (response.success) {
        setMessage({ type: 'success', text: `Lección ${editingItem ? 'actualizada' : 'creada'} exitosamente` })
        resetForm()
        await refreshLessons()
        setTimeout(() => setMessage({ type: '', text: '' }), 3000)
      }
    } catch (err) {
      setError(`Error al ${editingItem ? 'actualizar' : 'crear'} lección: ` + err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (item) => {
    setEditingItem(item)

    if (activeTab === 'subjects') {
      setSubjectFormData({
        name: item.name,
        icon: item.icon,
        color: item.color,
        description: item.description,
        topics: item.topics || ['']
      })
    } else {
      setLessonFormData({
        name: item.name,
        topic: item.topic,
        description: item.description || '',
        duration: item.duration || '',
        difficulty: item.difficulty || 'Básico',
        content: item.content || ''
      })
    }

    setShowForm(true)
  }

  const handleDelete = async (id) => {
    const itemType = activeTab === 'subjects' ? 'materia' : 'lección'
    if (!confirm(`¿Estás seguro de que quieres eliminar esta ${itemType}?`)) return

    try {
      setLoading(true)

      if (activeTab === 'subjects') {
        await apiService.deleteSubject(id, authToken)
        await refreshSubjects()
      } else {
        await apiService.deleteLesson(id, authToken)
        await refreshLessons()
      }

      setMessage({ type: 'success', text: `${itemType.charAt(0).toUpperCase() + itemType.slice(1)} eliminada exitosamente` })
      setTimeout(() => setMessage({ type: '', text: '' }), 3000)
    } catch (err) {
      setError(`Error al eliminar ${itemType}: ` + err.message)
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setSubjectFormData({
      name: '',
      icon: '',
      color: 'blue',
      description: '',
      topics: ['']
    })

    setLessonFormData({
      name: '',
      topic: '',
      description: '',
      duration: '',
      difficulty: 'Básico',
      content: ''
    })

    setEditingItem(null)
    setShowForm(false)
  }

  const filteredData = () => {
    const data = activeTab === 'subjects' ? subjects : lessons
    if (!data) return []

    return data.filter(item => {
      if (!searchTerm) return true

      const searchLower = searchTerm.toLowerCase()
      return (
        item.name?.toLowerCase().includes(searchLower) ||
        item.description?.toLowerCase().includes(searchLower) ||
        (activeTab === 'subjects' && item.topics?.some(topic => topic.toLowerCase().includes(searchLower))) ||
        (activeTab === 'lessons' && item.topic?.toLowerCase().includes(searchLower))
      )
    })
  }

  const getColorDisplay = (color) => {
    const colorOption = colorOptions.find(opt => opt.value === color)
    return colorOption || { value: color, label: color, color: 'bg-gray-500' }
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Básico': return 'text-green-600 bg-green-100'
      case 'Intermedio': return 'text-yellow-600 bg-yellow-100'
      case 'Avanzado': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  // Si no está autenticado, mostrar formulario de login
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Database className="text-white" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-slate-800">Gestión de Datos</h2>
              <p className="text-slate-600 mt-2">Autenticación requerida</p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); authenticate(); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={credentials.email}
                  onChange={(e) => setCredentials(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Contraseña
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={credentials.password}
                    onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white py-3"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <Loader className="animate-spin mr-2" size={20} />
                    Autenticando...
                  </div>
                ) : (
                  'Iniciar Sesión'
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent flex items-center">
                <Database className="mr-4 text-blue-600" size={32} />
                Gestión de Datos
              </h1>
              <p className="text-slate-600 mt-2">Panel de administración para contenido dinámico</p>
            </div>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white flex items-center"
            >
              <Plus className="mr-2" size={20} />
              {activeTab === 'dialogues' ? 'Nuevo Diálogo' : 'Nuevo Flujo'}
            </Button>
          </div>
        </motion.div>

        {/* Messages */}
        {message.text && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`${message.type === 'success' ? 'bg-green-50 border border-green-200' : 'bg-blue-50 border border-blue-200'} rounded-xl p-4 mb-6`}
          >
            <p className={`${message.type === 'success' ? 'text-green-700' : 'text-blue-700'}`}>{message.text}</p>
          </motion.div>
        )}

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="border-b border-slate-200">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('dialogues')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'dialogues'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              >
                <MessageSquare className="inline mr-2" size={16} />
                Diálogos del Tutor (0)
              </button>
              <button
                onClick={() => setActiveTab('flows')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'flows'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              >
                <BookOpen className="inline mr-2" size={16} />
                Flujos de Conversación (0)
              </button>
            </nav>
          </div>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6"
          >
            <p className="text-red-700">{error}</p>
          </motion.div>
        )}

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6"
        >
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
            <Search className="mr-2 text-blue-600" size={20} />
            Buscar {activeTab === 'dialogues' ? 'Diálogos' : 'Flujos de Conversación'}
          </h3>

          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={`Buscar en contenido, tópico, tipo${activeTab === 'dialogues' ? '...' : ', pasos...'}...`}
                  className="pl-10 w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <Button
              onClick={loadData}
              disabled={loading}
              className="bg-slate-600 hover:bg-slate-700 text-white"
            >
              {loading ? <Loader className="animate-spin" size={16} /> : <RefreshCw size={16} />}
            </Button>
          </div>
        </motion.div>

        {/* Form Modal */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-slate-800">
                      {editingItem ?
                        (activeTab === 'dialogues' ? 'Editar Diálogo del Tutor' : 'Editar Flujo de Conversación') :
                        (activeTab === 'dialogues' ? 'Nuevo Diálogo del Tutor' : 'Nuevo Flujo de Conversación')
                      }
                    </h3>
                    <button
                      onClick={resetForm}
                      className="text-slate-500 hover:text-slate-700"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  {activeTab === 'dialogues' ? (
                    <form onSubmit={handleDialogueSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            <BookOpen className="inline mr-1" size={16} />
                            Tópico *
                          </label>
                          <input
                            type="text"
                            value={dialogueFormData.topic}
                            onChange={(e) => setDialogueFormData(prev => ({ ...prev, topic: e.target.value }))}
                            placeholder="ej: Álgebra Básica"
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            <MessageSquare className="inline mr-1" size={16} />
                            Tipo de Diálogo *
                          </label>
                          <select
                            value={dialogueFormData.type}
                            onChange={(e) => setDialogueFormData(prev => ({ ...prev, type: e.target.value }))}
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            required
                          >
                            {dialogueTypes.map(type => (
                              <option key={type.value} value={type.value}>
                                {type.icon} {type.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          <Palette className="inline mr-1" size={16} />
                          Color *
                        </label>
                        <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
                          {colorOptions.map((color) => (
                            <button
                              key={color.value}
                              type="button"
                              onClick={() => setSubjectFormData(prev => ({ ...prev, color: color.value }))}
                              className={`p-3 rounded-xl border-2 ${
                                subjectFormData.color === color.value ? 'border-blue-500' : 'border-slate-200'
                              }`}
                              title={color.label}
                            >
                              <div className={`w-6 h-6 rounded-full ${color.color} mx-auto`}></div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Descripción *
                        </label>
                        <textarea
                          value={subjectFormData.description}
                          onChange={(e) => setSubjectFormData(prev => ({ ...prev, description: e.target.value }))}
                          placeholder="Descripción de la materia"
                          rows="3"
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          <BookOpen className="inline mr-1" size={16} />
                          Temas de la Materia *
                        </label>
                        {subjectFormData.topics.map((topic, index) => (
                          <div key={index} className="flex gap-2 mb-2">
                            <input
                              type="text"
                              value={topic}
                              onChange={(e) => updateTopic(index, e.target.value)}
                              placeholder={`Tema ${index + 1}`}
                              className="flex-1 px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              required
                            />
                            {subjectFormData.topics.length > 1 && (
                              <Button
                                type="button"
                                onClick={() => removeTopic(index)}
                                variant="outline"
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 size={16} />
                              </Button>
                            )}
                          </div>
                        ))}
                        <Button
                          type="button"
                          onClick={addTopic}
                          variant="outline"
                          className="w-full mt-2"
                        >
                          <Plus className="mr-2" size={16} />
                          Agregar Tema
                        </Button>
                      </div>

                      <div className="flex gap-3 pt-4">
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
                        >
                          {isSubmitting ? (
                            <div className="flex items-center justify-center">
                              <Loader className="animate-spin mr-2" size={16} />
                              {editingItem ? 'Actualizando...' : 'Creando...'}
                            </div>
                          ) : (
                            <div className="flex items-center justify-center">
                              <Save className="mr-2" size={16} />
                              {editingItem ? 'Actualizar' : 'Crear'}
                            </div>
                          )}
                        </Button>
                        <Button
                          type="button"
                          onClick={resetForm}
                          variant="outline"
                          className="flex-1"
                        >
                          Cancelar
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <form onSubmit={handleLessonSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            <Hash className="inline mr-1" size={16} />
                            Nombre *
                          </label>
                          <input
                            type="text"
                            value={lessonFormData.name}
                            onChange={(e) => setLessonFormData(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="ej: Introducción a Álgebra"
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            <BookOpen className="inline mr-1" size={16} />
                            Tópico *
                          </label>
                          <input
                            type="text"
                            value={lessonFormData.topic}
                            onChange={(e) => setLessonFormData(prev => ({ ...prev, topic: e.target.value }))}
                            placeholder="ej: Álgebra Básica"
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            <Clock className="inline mr-1" size={16} />
                            Duración
                          </label>
                          <input
                            type="text"
                            value={lessonFormData.duration}
                            onChange={(e) => setLessonFormData(prev => ({ ...prev, duration: e.target.value }))}
                            placeholder="ej: 15 min"
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            <User className="inline mr-1" size={16} />
                            Dificultad *
                          </label>
                          <select
                            value={lessonFormData.difficulty}
                            onChange={(e) => setLessonFormData(prev => ({ ...prev, difficulty: e.target.value }))}
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            required
                          >
                            {difficultyOptions.map(difficulty => (
                              <option key={difficulty} value={difficulty}>{difficulty}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Descripción
                        </label>
                        <textarea
                          value={lessonFormData.description}
                          onChange={(e) => setLessonFormData(prev => ({ ...prev, description: e.target.value }))}
                          placeholder="Descripción de la lección"
                          rows="3"
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          <FileText className="inline mr-1" size={16} />
                          Contenido de la Lección
                        </label>
                        <textarea
                          value={lessonFormData.content}
                          onChange={(e) => setLessonFormData(prev => ({ ...prev, content: e.target.value }))}
                          placeholder="Contenido educativo de la lección..."
                          rows="6"
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>

                      <div className="flex gap-3 pt-4">
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
                        >
                          {isSubmitting ? (
                            <div className="flex items-center justify-center">
                              <Loader className="animate-spin mr-2" size={16} />
                              {editingItem ? 'Actualizando...' : 'Creando...'}
                            </div>
                          ) : (
                            <div className="flex items-center justify-center">
                              <Save className="mr-2" size={16} />
                              {editingItem ? 'Actualizar' : 'Crear'}
                            </div>
                          )}
                        </Button>
                        <Button
                          type="button"
                          onClick={resetForm}
                          variant="outline"
                          className="flex-1"
                        >
                          Cancelar
                        </Button>
                      </div>
                    </form>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Data List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold text-slate-800">
                {activeTab === 'subjects' ? 'Materias' : 'Lecciones'} Registradas ({filteredData().length})
              </h3>
            </CardHeader>
            <CardBody>
              {(activeTab === 'subjects' ? subjectsLoading : lessonsLoading) || loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader className="animate-spin mr-2" size={24} />
                  <span className="text-slate-600">Cargando {activeTab === 'subjects' ? 'materias' : 'lecciones'}...</span>
                </div>
              ) : filteredData().length === 0 ? (
                <div className="text-center py-12">
                  {activeTab === 'subjects' ? <GraduationCap className="mx-auto text-slate-400 mb-4" size={48} /> : <BookOpen className="mx-auto text-slate-400 mb-4" size={48} />}
                  <p className="text-slate-600">No se encontraron {activeTab === 'subjects' ? 'materias' : 'lecciones'}</p>
                </div>
              ) : activeTab === 'subjects' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredData().map((subject, index) => (
                    <motion.div
                      key={subject.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center">
                          <div className={`w-12 h-12 ${getColorDisplay(subject.color).color} rounded-xl flex items-center justify-center text-white text-xl mr-3`}>
                            {subject.icon}
                          </div>
                          <div>
                            <h4 className="font-semibold text-slate-800">{subject.name}</h4>
                            <div className="flex items-center mt-1">
                              <div className={`w-3 h-3 ${getColorDisplay(subject.color).color} rounded-full mr-2`}></div>
                              <span className="text-xs text-slate-500">{getColorDisplay(subject.color).label}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <button
                            onClick={() => handleEdit(subject)}
                            className="text-blue-600 hover:text-blue-800 p-1 rounded"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(subject.id)}
                            className="text-red-600 hover:text-red-800 p-1 rounded"
                            title="Eliminar"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm text-slate-600 mb-3">{subject.description}</p>

                      <div>
                        <div className="flex items-center text-xs text-slate-500 mb-2">
                          <BookOpen className="mr-1" size={12} />
                          Temas ({subject.topics?.length || 0})
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {subject.topics?.slice(0, 3).map((topic, idx) => (
                            <span key={idx} className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs">
                              {topic}
                            </span>
                          ))}
                          {subject.topics?.length > 3 && (
                            <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs">
                              +{subject.topics.length - 3} más
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredData().map((lesson, index) => (
                    <motion.div
                      key={lesson.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-slate-800">{lesson.name}</h4>
                            <div className="flex gap-1">
                              <button
                                onClick={() => handleEdit(lesson)}
                                className="text-blue-600 hover:text-blue-800 p-1 rounded"
                                title="Editar"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => handleDelete(lesson.id)}
                                className="text-red-600 hover:text-red-800 p-1 rounded"
                                title="Eliminar"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                            <div className="flex items-center text-sm text-slate-600">
                              <BookOpen className="mr-2" size={16} />
                              <span className="font-medium">Tópico:</span>
                              <span className="ml-1">{lesson.topic}</span>
                            </div>

                            {lesson.duration && (
                              <div className="flex items-center text-sm text-slate-600">
                                <Clock className="mr-2" size={16} />
                                <span className="font-medium">Duración:</span>
                                <span className="ml-1">{lesson.duration}</span>
                              </div>
                            )}

                            <div className="flex items-center text-sm">
                              <User className="mr-2" size={16} />
                              <span className={`px-2 py-1 rounded-full text-xs ${getDifficultyColor(lesson.difficulty)}`}>
                                {lesson.difficulty}
                              </span>
                            </div>
                          </div>

                          {lesson.description && (
                            <p className="text-sm text-slate-600 mb-2">{lesson.description}</p>
                          )}

                          {lesson.content && (
                            <div className="bg-slate-50 rounded-lg p-3">
                              <div className="flex items-center text-xs text-slate-500 mb-2">
                                <FileText className="mr-1" size={12} />
                                Contenido
                              </div>
                              <p className="text-xs text-slate-600 line-clamp-3">
                                {lesson.content.substring(0, 200)}
                                {lesson.content.length > 200 && '...'}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default DataManagement