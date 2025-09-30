import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, CardHeader, CardTitle } from '@/components/common/Card'
import Button from '@/components/common/Button'
import { useSubjects } from '@/hooks/useSubjects'
import apiService from '@/services/api'
import {
  Database,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Search,
  MessageSquare,
  RefreshCw,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Loader,
  BookOpen,
  FileText,
  Tag,
  Clock,
  User,
  Lightbulb,
  Zap,
  Heart
} from 'lucide-react'

const ChatDataManagement = () => {
  const { subjects } = useSubjects()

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
  const [dialogues, setDialogues] = useState([])
  const [flows, setFlows] = useState([])

  // Form state for chat dialogues
  const [dialogueFormData, setDialogueFormData] = useState({
    topic: '',
    type: 'greeting',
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

  const dialogueTypes = [
    { value: 'greeting', label: 'Saludo/Introducción', icon: '👋', color: 'bg-green-100 text-green-800' },
    { value: 'explanation', label: 'Explicación', icon: '📖', color: 'bg-blue-100 text-blue-800' },
    { value: 'question', label: 'Pregunta', icon: '❓', color: 'bg-purple-100 text-purple-800' },
    { value: 'response', label: 'Respuesta', icon: '💬', color: 'bg-indigo-100 text-indigo-800' },
    { value: 'encouragement', label: 'Motivación', icon: '🎉', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'hint', label: 'Pista/Ayuda', icon: '💡', color: 'bg-orange-100 text-orange-800' },
    { value: 'feedback', label: 'Retroalimentación', icon: '✅', color: 'bg-green-100 text-green-800' },
    { value: 'correction', label: 'Corrección', icon: '🔄', color: 'bg-red-100 text-red-800' }
  ]

  const difficultyOptions = ['Básico', 'Intermedio', 'Avanzado']

  const handleDialogueSubmit = async (e) => {
    e.preventDefault()
    try {
      setIsSubmitting(true)
      setError(null)

      // Prepare data - filter empty alternatives
      const dataToSend = {
        ...dialogueFormData,
        alternatives: dialogueFormData.alternatives.filter(alt => alt.trim() !== '')
      }

      // TODO: Connect with backend API for dialogues
      console.log('Creando diálogo:', dataToSend)

      setMessage({ type: 'success', text: `Diálogo ${editingItem ? 'actualizado' : 'creado'} exitosamente` })
      resetForm()
      setTimeout(() => setMessage({ type: '', text: '' }), 3000)
    } catch (err) {
      setError(`Error al ${editingItem ? 'actualizar' : 'crear'} diálogo: ` + err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setDialogueFormData({
      topic: '',
      type: 'greeting',
      content: '',
      alternatives: [''],
      context: '',
      difficulty: 'Básico',
      followUp: ''
    })

    setFlowFormData({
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

    setEditingItem(null)
    setShowForm(false)
  }

  const getTypeConfig = (type) => {
    return dialogueTypes.find(dt => dt.value === type) || dialogueTypes[0]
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
                <MessageSquare className="text-white" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-slate-800">Gestión de Chat Tutor</h2>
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
                <MessageSquare className="mr-4 text-blue-600" size={32} />
                Gestión de Chat Tutor
              </h1>
              <p className="text-slate-600 mt-2">Administra diálogos y flujos conversacionales del tutor</p>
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
                Diálogos del Tutor ({dialogues.length})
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
                Flujos de Conversación ({flows.length})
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
              onClick={() => setLoading(true)}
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
                className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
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
                    <form onSubmit={handleDialogueSubmit} className="space-y-6">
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
                          <User className="inline mr-1" size={16} />
                          Dificultad y Contexto
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <select
                            value={dialogueFormData.difficulty}
                            onChange={(e) => setDialogueFormData(prev => ({ ...prev, difficulty: e.target.value }))}
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          >
                            {difficultyOptions.map(difficulty => (
                              <option key={difficulty} value={difficulty}>{difficulty}</option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={dialogueFormData.context}
                            onChange={(e) => setDialogueFormData(prev => ({ ...prev, context: e.target.value }))}
                            placeholder="Contexto (ej: después de error, inicio de tema)"
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          <FileText className="inline mr-1" size={16} />
                          Contenido Principal *
                        </label>
                        <textarea
                          value={dialogueFormData.content}
                          onChange={(e) => setDialogueFormData(prev => ({ ...prev, content: e.target.value }))}
                          placeholder="Mensaje principal que dirá el tutor"
                          rows="4"
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          <MessageSquare className="inline mr-1" size={16} />
                          Alternativas de Mensaje
                        </label>
                        <p className="text-xs text-slate-500 mb-3">Diferentes formas de expresar el mismo mensaje para variar la conversación</p>
                        {dialogueFormData.alternatives.map((alternative, index) => (
                          <div key={index} className="flex gap-2 mb-2">
                            <textarea
                              value={alternative}
                              onChange={(e) => updateAlternative(index, e.target.value)}
                              placeholder={`Alternativa ${index + 1}`}
                              rows="2"
                              className="flex-1 px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                            {dialogueFormData.alternatives.length > 1 && (
                              <Button
                                type="button"
                                onClick={() => removeAlternative(index)}
                                variant="outline"
                                className="text-red-600 hover:text-red-700 self-start"
                              >
                                <Trash2 size={16} />
                              </Button>
                            )}
                          </div>
                        ))}
                        <Button
                          type="button"
                          onClick={() => addAlternative('dialogue')}
                          variant="outline"
                          className="w-full mt-2"
                        >
                          <Plus className="mr-2" size={16} />
                          Agregar Alternativa
                        </Button>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          <Tag className="inline mr-1" size={16} />
                          Seguimiento (Opcional)
                        </label>
                        <textarea
                          value={dialogueFormData.followUp}
                          onChange={(e) => setDialogueFormData(prev => ({ ...prev, followUp: e.target.value }))}
                          placeholder="Mensaje de seguimiento o qué esperar después de esta interacción"
                          rows="2"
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
                              {editingItem ? 'Actualizar Diálogo' : 'Crear Diálogo'}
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
                    <div className="text-center py-12">
                      <BookOpen className="mx-auto text-slate-400 mb-4" size={48} />
                      <p className="text-slate-600">Formulario de flujos de conversación en desarrollo...</p>
                    </div>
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
                {activeTab === 'dialogues' ? 'Diálogos' : 'Flujos'} del Chat Tutor ({activeTab === 'dialogues' ? dialogues.length : flows.length})
              </h3>
            </CardHeader>
            <CardBody>
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader className="animate-spin mr-2" size={24} />
                  <span className="text-slate-600">Cargando {activeTab === 'dialogues' ? 'diálogos' : 'flujos'}...</span>
                </div>
              ) : (activeTab === 'dialogues' ? dialogues : flows).length === 0 ? (
                <div className="text-center py-12">
                  {activeTab === 'dialogues' ? <MessageSquare className="mx-auto text-slate-400 mb-4" size={48} /> : <BookOpen className="mx-auto text-slate-400 mb-4" size={48} />}
                  <p className="text-slate-600">No se encontraron {activeTab === 'dialogues' ? 'diálogos' : 'flujos'}</p>
                  <p className="text-slate-500 text-sm mt-2">Comienza creando contenido para que el tutor pueda interactuar con los estudiantes</p>
                </div>
              ) : (
                <div className="text-center py-12">
                  <MessageSquare className="mx-auto text-slate-400 mb-4" size={48} />
                  <p className="text-slate-600">Contenido del chat tutor listo para administrar</p>
                  <p className="text-slate-500 text-sm mt-2">Los diálogos y flujos aparecerán aquí una vez que conectemos con el backend</p>
                </div>
              )}
            </CardBody>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default ChatDataManagement