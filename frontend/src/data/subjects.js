export const SUBJECTS = {
  matematicas: {
    id: 'matematicas',
    name: 'Matemáticas',
    icon: '🔢',
    color: 'blue',
    description: 'Fundamentos matemáticos desde aritmética básica hasta álgebra',
    topics: [
      'Aritmética Básica',
      'Raíces y Potencias',
      'Álgebra Elemental',
      'Ecuaciones Lineales',
      'Geometría Básica'
    ]
  },
  fisica: {
    id: 'fisica',
    name: 'Física',
    icon: '⚛️',
    color: 'purple',
    description: 'Conceptos fundamentales de física y mecánica',
    topics: [
      'Mecánica Clásica',
      'Cinemática',
      'Dinámica',
      'Trabajo y Energía',
      'Ondas y Sonido'
    ]
  },
  ingles: {
    id: 'ingles',
    name: 'Inglés',
    icon: '🇬🇧',
    color: 'green',
    description: 'Fundamentos del idioma inglés',
    topics: [
      'Gramática Básica',
      'Tiempos Verbales',
      'Vocabulario Esencial',
      'Conversación',
      'Lectura Comprensiva'
    ]
  },
  historia: {
    id: 'historia',
    name: 'Historia',
    icon: '📜',
    color: 'yellow',
    description: 'Historia del Perú y universal',
    topics: [
      'Historia del Perú',
      'Culturas Precolombinas',
      'Independencia',
      'República',
      'Historia Universal'
    ]
  },
  comunicacion: {
    id: 'comunicacion',
    name: 'Comunicación',
    icon: '💬',
    color: 'pink',
    description: 'Lenguaje y comunicación efectiva',
    topics: [
      'Comprensión Lectora',
      'Redacción',
      'Ortografía',
      'Literatura',
      'Expresión Oral'
    ]
  },
  civica: {
    id: 'civica',
    name: 'Educación Cívica',
    icon: '🏛️',
    color: 'indigo',
    description: 'Ciudadanía y valores democráticos',
    topics: [
      'Constitución Política',
      'Derechos Humanos',
      'Democracia',
      'Participación Ciudadana',
      'Instituciones del Estado'
    ]
  }
}

// Mapeo de colores para Tailwind CSS
export const COLOR_MAPPINGS = {
  blue: {
    from: 'from-blue-400',
    to: 'to-blue-600',
    hover: 'hover:from-blue-500 hover:to-blue-700',
    bg: 'bg-blue-500',
    text: 'text-blue-600'
  },
  purple: {
    from: 'from-purple-400',
    to: 'to-purple-600',
    hover: 'hover:from-purple-500 hover:to-purple-700',
    bg: 'bg-purple-500',
    text: 'text-purple-600'
  },
  green: {
    from: 'from-green-400',
    to: 'to-green-600',
    hover: 'hover:from-green-500 hover:to-green-700',
    bg: 'bg-green-500',
    text: 'text-green-600'
  },
  yellow: {
    from: 'from-yellow-400',
    to: 'to-yellow-600',
    hover: 'hover:from-yellow-500 hover:to-yellow-700',
    bg: 'bg-yellow-500',
    text: 'text-yellow-600'
  },
  pink: {
    from: 'from-pink-400',
    to: 'to-pink-600',
    hover: 'hover:from-pink-500 hover:to-pink-700',
    bg: 'bg-pink-500',
    text: 'text-pink-600'
  },
  indigo: {
    from: 'from-indigo-400',
    to: 'to-indigo-600',
    hover: 'hover:from-indigo-500 hover:to-indigo-700',
    bg: 'bg-indigo-500',
    text: 'text-indigo-600'
  }
}

export const getSubjectById = (id) => SUBJECTS[id] || null
export const getAllSubjects = () => Object.values(SUBJECTS)
export const getSubjectTopics = (id) => SUBJECTS[id]?.topics || []
export const getSubjectColors = (color) => COLOR_MAPPINGS[color] || COLOR_MAPPINGS.blue