import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, CardHeader, CardTitle } from '@/components/common/Card'
import Button from '@/components/common/Button'
import { useTexts } from '@/hooks/useTexts'
import { ArrowLeft, User, MessageCircle, Bot, ChevronRight, CheckCircle, Sparkles, Clock } from 'lucide-react'

const LessonPlayer = ({ lesson, onClose }) => {
  const [currentNode, setCurrentNode] = useState('start')
  const [conversationHistory, setConversationHistory] = useState([])
  const [isTyping, setIsTyping] = useState(false)
  const [isTypewriting, setIsTypewriting] = useState(false)
  const [typewriterText, setTypewriterText] = useState('')
  const [showOptions, setShowOptions] = useState(false)
  const chatEndRef = useRef(null)
  const typewriterRef = useRef(null)
  const { texts: chatTexts } = useTexts('chat', 'es')

  useEffect(() => {
    scrollToBottom()
  }, [conversationHistory, isTypewriting])

  useEffect(() => {
    if (!lesson || !lesson.nodes || !currentNode) return

    const node = lesson.nodes[currentNode]
    if (node && node.text) {
      setIsTypewriting(true)
      setShowOptions(false)
      setTypewriterText('') // Limpiar texto anterior

      setTimeout(() => {
        typeWriter(node.text, () => {
          setIsTypewriting(false)
          setShowOptions(true)
        })
      }, 100) // Pequeña pausa para evitar conflictos
    }
  }, [currentNode])

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const typeWriter = (text, callback, speed = 40) => {
    if (!text) return

    let i = 0
    let currentText = ''

    const type = () => {
      if (i < text.length) {
        const char = text.charAt(i)
        currentText += char
        setTypewriterText(currentText)
        i++

        let delay = speed
        if (char === '.' || char === ',' || char === '!' || char === '?') {
          delay = speed * 4
        } else if (char === ' ') {
          delay = speed * 0.3
        }

        setTimeout(type, delay)
      } else if (callback) {
        setTimeout(callback, 800)
      }
    }

    // Iniciar typewriter
    setTypewriterText('')
    type()
  }

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('es', {hour: '2-digit', minute: '2-digit'})
  }

  const calculateProgress = () => {
    if (!lesson) return 0

    const totalNodes = Object.keys(lesson.nodes).length
    const completedNodes = conversationHistory.filter(m => m.type === 'tutor').length

    // Si es el nodo final, devolver 100%
    if (isEndNode) return 100

    // Si hay conversación, incluir el nodo actual en el progreso
    const currentProgress = completedNodes + (isTypewriting || showOptions ? 1 : 0)

    return Math.min((currentProgress / totalNodes) * 100, 100)
  }

  if (!lesson || !lesson.nodes) {
    return null
  }

  const node = lesson.nodes[currentNode]

  const handleOptionClick = async (option) => {
    const node = lesson.nodes[currentNode]

    // Agregar mensaje del tutor actual al historial
    setConversationHistory(prev => [
      ...prev,
      {
        type: 'tutor',
        text: typewriterText || node.text,
        timestamp: getCurrentTime()
      }
    ])

    // Ocultar opciones y agregar respuesta del usuario
    setShowOptions(false)

    setTimeout(() => {
      setConversationHistory(prev => [
        ...prev,
        {
          type: 'user',
          text: option.text,
          timestamp: getCurrentTime()
        }
      ])

      // Avanzar al siguiente nodo si existe
      if (option.next) {
        setTimeout(() => {
          setCurrentNode(option.next)
        }, 1000)
      } else {
        // Fin de la lección
        setTimeout(() => {
          onClose()
        }, 2000)
      }
    }, 500)
  }

  const isEndNode = !node.options || node.options.length === 0

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden w-full max-w-4xl max-h-[90vh]"
      >
        {/* Header del tutor */}
        <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 p-4 text-white">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-white/20 flex items-center"
            >
              <ArrowLeft className="mr-2" size={16} />
              Salir
            </Button>

            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-xl mr-4">
                🤖
              </div>
              <div>
                <h3 className="text-xl font-bold">{lesson.name || 'Tutor IA'}</h3>
                <p className="text-slate-300 text-sm">Tutor Interactivo</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-green-400 flex items-center">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse"></span>
                En línea
              </span>
            </div>
          </div>
        </div>

        {/* Área de mensajes */}
        <div className="min-h-[400px] max-h-[500px] overflow-y-auto bg-gradient-to-b from-slate-50 to-white p-6">
          <div className="space-y-4">
            {/* Historial de mensajes */}
            <AnimatePresence>
              {conversationHistory.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start space-x-3 ${message.type === 'user' ? 'justify-end' : ''}`}
                >
                  {message.type === 'tutor' && (
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                      🤖
                    </div>
                  )}

                  <div className={`message-bubble ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl rounded-tr-sm'
                      : 'bg-white border border-slate-200 rounded-2xl rounded-tl-sm'
                  } p-4 max-w-4xl shadow-sm`}>
                    <div className={`message-header flex items-center mb-2 ${message.type === 'user' ? 'justify-end' : ''}`}>
                      <span className={`font-semibold text-sm ${message.type === 'user' ? 'text-blue-100' : 'text-slate-800'}`}>
                        {message.type === 'user' ? 'Tú' : lesson.name}
                      </span>
                      <span className={`ml-2 text-xs ${message.type === 'user' ? 'text-blue-100' : 'text-slate-500'}`}>
                        {message.type === 'user' ? '' : 'Tutor IA'}
                      </span>
                      <span className={`ml-2 text-xs ${message.type === 'user' ? 'text-blue-100' : 'text-slate-400'}`}>
                        {message.timestamp}
                      </span>
                    </div>
                    <div className={`message-content leading-relaxed ${message.type === 'user' ? 'text-white' : 'text-slate-700'}`}>
                      {message.text}
                    </div>
                  </div>

                  {message.type === 'user' && (
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-sm flex-shrink-0 text-white font-bold">
                      👤
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Mensaje actual del tutor con typewriter */}
            {(isTypewriting || (!isTypewriting && !showOptions)) && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start space-x-3"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                  🤖
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm p-4 max-w-4xl shadow-sm">
                  <div className="message-header flex items-center mb-2">
                    <span className="font-semibold text-slate-800 text-sm">{lesson.name}</span>
                    <span className="ml-2 text-xs text-slate-500">Tutor IA</span>
                    <span className="ml-2 text-xs text-slate-400">{getCurrentTime()}</span>
                  </div>
                  <div className="message-content text-slate-700 leading-relaxed">
                    {isTypewriting ? (
                      <div>
                        {typewriterText}
                        <span className="animate-pulse">|</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1 text-slate-400">
                        <span>Escribiendo</span>
                        <div className="flex space-x-1">
                          <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce"></div>
                          <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Área de opciones */}
        <div className="border-t border-slate-200 bg-slate-50 p-4">
          <div className="space-y-3">
            {showOptions && !isEndNode && (
              <AnimatePresence>
                {node.options?.map((option, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleOptionClick(option)}
                    className="option-button w-full text-left p-4 bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-xl hover:shadow-md hover:scale-[1.02] transition-all duration-300 text-slate-700 hover:text-slate-800"
                  >
                    <div className="flex items-center">
                      <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">
                        {index + 1}
                      </span>
                      <div className="flex-1">
                        <div className="font-medium">{option.text}</div>
                      </div>
                      <div className="ml-2 text-slate-400">
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            )}

            {isEndNode && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={onClose}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center"
              >
                <span className="mr-2">✅</span>
                ¡Lección Completada! - Continuar
              </motion.button>
            )}
          </div>

          {/* Progreso de la lección */}
          <div className="mt-4 p-3 bg-white rounded-xl border border-slate-200">
            <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
              <span>Progreso de la lección</span>
              <span>{Math.round(calculateProgress())}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${calculateProgress()}%` }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default LessonPlayer