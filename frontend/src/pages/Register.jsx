import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardBody, CardHeader, CardTitle } from '@/components/common/Card'
import Button from '@/components/common/Button'
import { Eye, EyeOff, Mail, Lock, User, Hash, GraduationCap } from 'lucide-react'

const Register = () => {
  const navigate = useNavigate()
  const { setCurrentUser, setLoading } = useAppStore()
  const [formData, setFormData] = useState({
    name: '',
    dni: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'El nombre debe tener al menos 2 caracteres'
    }

    if (!formData.dni.trim()) {
      newErrors.dni = 'El DNI es requerido'
    } else if (!/^\d{8}$/.test(formData.dni)) {
      newErrors.dni = 'El DNI debe tener 8 dígitos'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El email no es válido'
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida'
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres'
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirma tu contraseña'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Mock registration - in real app, this would be an API call
      const newUser = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        dni: formData.dni
      }

      setCurrentUser(newUser)
      navigate('/dashboard')
    } catch (error) {
      setErrors({ general: 'Error al crear la cuenta. Intenta nuevamente.' })
    } finally {
      setLoading(false)
    }
  }

  const formFields = [
    {
      name: 'name',
      label: 'Nombre Completo',
      type: 'text',
      icon: User,
      placeholder: 'Tu nombre completo'
    },
    {
      name: 'dni',
      label: 'DNI',
      type: 'text',
      icon: Hash,
      placeholder: '12345678'
    },
    {
      name: 'email',
      label: 'Correo Electrónico',
      type: 'email',
      icon: Mail,
      placeholder: 'tu@ejemplo.com'
    },
    {
      name: 'password',
      label: 'Contraseña',
      type: 'password',
      icon: Lock,
      placeholder: '••••••••',
      showToggle: true,
      show: showPassword,
      setShow: setShowPassword
    },
    {
      name: 'confirmPassword',
      label: 'Confirmar Contraseña',
      type: 'password',
      icon: Lock,
      placeholder: '••••••••',
      showToggle: true,
      show: showConfirmPassword,
      setShow: setShowConfirmPassword
    }
  ]

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center mb-8"
        >
          <motion.div
            className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ duration: 0.2 }}
          >
            <GraduationCap className="text-white" size={40} />
          </motion.div>
          <h1 className="text-4xl font-bold text-gradient mb-2">UCV Tutor</h1>
          <p className="text-slate-600">Crea tu cuenta de estudiante</p>
        </motion.div>

        {/* Registration Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Crear Cuenta</CardTitle>
          </CardHeader>
          <CardBody>
            <form onSubmit={handleSubmit} className="space-y-4">
              {formFields.map((field, index) => (
                <motion.div
                  key={field.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {field.label}
                  </label>
                  <div className="relative">
                    <field.icon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                    <input
                      type={field.showToggle ? (field.show ? 'text' : 'password') : field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      className={`w-full pl-10 ${field.showToggle ? 'pr-12' : 'pr-4'} py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                        errors[field.name] ? 'border-red-500' : 'border-slate-300'
                      }`}
                      placeholder={field.placeholder}
                    />
                    {field.showToggle && (
                      <button
                        type="button"
                        onClick={() => field.setShow(!field.show)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {field.show ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    )}
                  </div>
                  {errors[field.name] && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-sm mt-1"
                    >
                      {errors[field.name]}
                    </motion.p>
                  )}
                </motion.div>
              ))}

              {/* General Error */}
              {errors.general && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 border border-red-200 rounded-xl p-3"
                >
                  <p className="text-red-600 text-sm">{errors.general}</p>
                </motion.div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                size="lg"
              >
                Crear Cuenta
              </Button>
            </form>

            {/* Links */}
            <div className="mt-6 text-center">
              <p className="text-slate-600">
                ¿Ya tienes cuenta?{' '}
                <Link
                  to="/login"
                  className="text-blue-600 hover:text-blue-700 font-semibold"
                >
                  Inicia sesión aquí
                </Link>
              </p>
            </div>
          </CardBody>
        </Card>

        {/* Terms */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-center text-xs text-slate-500"
        >
          <p>
            Al crear una cuenta, aceptas nuestros{' '}
            <span className="text-blue-600 hover:text-blue-700 cursor-pointer">
              Términos de Servicio
            </span>{' '}
            y{' '}
            <span className="text-blue-600 hover:text-blue-700 cursor-pointer">
              Política de Privacidad
            </span>
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Register