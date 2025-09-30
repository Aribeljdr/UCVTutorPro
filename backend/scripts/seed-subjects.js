import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000/api';

// Login to get token
const login = async () => {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'admin@test.com',
      password: 'admin123'
    })
  });

  const data = await response.json();
  return data.data.token;
};

// Subject data from React frontend
const subjects = [
  {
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
  {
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
  {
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
  {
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
  {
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
];

// Seed subjects
const seedSubjects = async () => {
  try {
    console.log('🔐 Logging in...');
    const token = await login();
    console.log('✅ Login successful');

    for (const subject of subjects) {
      try {
        console.log(`📚 Creating subject: ${subject.name}`);

        const response = await fetch(`${API_BASE}/subjects`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(subject)
        });

        const result = await response.json();

        if (result.success) {
          console.log(`✅ ${subject.name} created successfully`);
        } else {
          console.log(`⚠️ ${subject.name}: ${result.error.message}`);
        }
      } catch (error) {
        console.error(`❌ Error creating ${subject.name}:`, error.message);
      }
    }

    console.log('🎉 Subjects seeding completed!');
  } catch (error) {
    console.error('❌ Error seeding subjects:', error.message);
  }
};

seedSubjects();