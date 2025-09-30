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

// Lesson data from React frontend
const lessons = [
  {
    topic: 'Aritmética Básica',
    subject_id: 'matematicas',
    tutor_name: 'Prof. Alan Turing',
    tutor_img: '/assets/math_tutor.png',
    title: 'Lección de Aritmética Básica',
    nodes: {
      start: {
        text: '¡Hola! Soy el profesor Turing y hoy repasaremos aritmética básica. ¿Sabes qué son las operaciones fundamentales?',
        options: [
          { text: 'Sí, son suma, resta, multiplicación y división', next: 'correct1' },
          { text: 'No estoy seguro', next: 'explain1' }
        ]
      },
      correct1: {
        text: '¡Excelente! Efectivamente son las 4 operaciones básicas. Ahora, ¿qué pasa cuando sumamos 2 + 2?',
        options: [
          { text: 'Es 4', next: 'final' },
          { text: 'No lo sé', next: 'explain2' }
        ]
      },
      explain1: {
        text: 'No te preocupes. Las operaciones básicas son: suma (+), resta (-), multiplicación (×) y división (÷). ¡Practiquemos!',
        options: [{ text: 'Entendido, continuemos', next: 'correct1' }]
      },
      explain2: {
        text: '2 + 2 = 4. La suma es juntar cantidades. ¡Ahora estás listo para el examen!',
        options: [{ text: '¡Perfecto!', next: 'final' }]
      },
      final: { text: '¡Excelente trabajo! Has repasado los conceptos básicos de aritmética. ¡Estás listo para el examen!' }
    }
  },
  {
    topic: 'Raíces y Potencias',
    subject_id: 'matematicas',
    tutor_name: 'Dr. Alan Turing',
    tutor_img: '/assets/math_tutor.png',
    title: 'Lección de Raíces y Potencias',
    nodes: {
      start: {
        text: '¡Hola! Soy el Dr. Turing. Hoy exploraremos el fascinante mundo de las potencias y raíces. Para empezar, ¿sabes qué significa 2³?',
        options: [
          { text: 'Sí, es 2 × 2 × 2 = 8', next: 'potencias_correct' },
          { text: 'Es 2 + 3 = 5', next: 'potencias_error' },
          { text: 'No estoy seguro', next: 'potencias_explain' }
        ]
      },
      potencias_correct: {
        text: '¡Perfecto! 2³ = 2 × 2 × 2 = 8. Ahora, ¿qué crees que es la raíz cuadrada de 16?',
        options: [
          { text: '4', next: 'raices_correct' },
          { text: '8', next: 'raices_error' },
          { text: 'No estoy seguro', next: 'raices_explain' }
        ]
      },
      potencias_error: {
        text: 'No exactamente. Las potencias no son sumas. 2³ significa 2 × 2 × 2 = 8. El exponente nos dice cuántas veces multiplicamos el número base.',
        options: [{ text: 'Entendido, continuemos', next: 'potencias_correct' }]
      },
      potencias_explain: {
        text: 'Te explico: 2³ se lee "2 elevado a la 3" o "2 al cubo". Significa multiplicar 2 × 2 × 2 = 8.',
        options: [{ text: 'Ah, ya entiendo', next: 'potencias_correct' }]
      },
      raices_correct: {
        text: '¡Excelente! √16 = 4 porque 4 × 4 = 16. Las raíces y potencias son operaciones inversas.',
        options: [{ text: 'Continuar', next: 'final' }]
      },
      raices_error: {
        text: 'No quite. La raíz cuadrada de 16 es 4, porque 4 × 4 = 16.',
        options: [{ text: 'Entendido', next: 'raices_correct' }]
      },
      raices_explain: {
        text: 'La raíz cuadrada (√) es la operación inversa de elevar al cuadrado. √16 = 4 porque 4² = 16.',
        options: [{ text: 'Ya veo', next: 'raices_correct' }]
      },
      final: {
        text: '¡Fantástico! Has dominado los conceptos básicos de potencias y raíces. ¡Estás preparado para el examen!'
      }
    }
  },
  {
    topic: 'Mecánica Clásica',
    subject_id: 'fisica',
    tutor_name: 'Prof. Marie Curie',
    tutor_img: '/assets/physics_tutor.png',
    title: 'Lección de Mecánica Clásica',
    nodes: {
      start: {
        text: '¡Hola! Soy la profesora Curie. Hoy estudiaremos mecánica clásica. ¿Sabes qué es la velocidad?',
        options: [
          { text: 'Sí, es la distancia recorrida en un tiempo', next: 'velocidad_correct' },
          { text: 'No estoy seguro', next: 'velocidad_explain' }
        ]
      },
      velocidad_correct: {
        text: '¡Correcto! La velocidad es distancia dividida por tiempo (v = d/t). Si un auto recorre 100 km en 2 horas, ¿cuál es su velocidad?',
        options: [
          { text: '50 km/h', next: 'calculo_correct' },
          { text: '200 km/h', next: 'calculo_error' },
          { text: 'No sé calcularlo', next: 'calculo_explain' }
        ]
      },
      velocidad_explain: {
        text: 'La velocidad mide qué tan rápido se mueve algo. Se calcula dividiendo la distancia por el tiempo: v = d/t.',
        options: [{ text: 'Entendido', next: 'velocidad_correct' }]
      },
      calculo_correct: {
        text: '¡Perfecto! 100 km ÷ 2 h = 50 km/h. ¡Has entendido el concepto!',
        options: [{ text: 'Continuar', next: 'final' }]
      },
      calculo_error: {
        text: 'No exactamente. Recuerda que velocidad = distancia ÷ tiempo. 100 km ÷ 2 h = 50 km/h.',
        options: [{ text: 'Ah, tienes razón', next: 'calculo_correct' }]
      },
      calculo_explain: {
        text: 'Es simple: divides 100 km entre 2 horas. 100 ÷ 2 = 50 km/h.',
        options: [{ text: 'Ya entiendo', next: 'calculo_correct' }]
      },
      final: {
        text: '¡Excelente trabajo! Has comprendido los fundamentos de la mecánica clásica. ¡Estás listo para el examen!'
      }
    }
  }
];

// Seed lessons
const seedLessons = async () => {
  try {
    console.log('🔐 Logging in...');
    const token = await login();
    console.log('✅ Login successful');

    for (const lesson of lessons) {
      try {
        console.log(`📖 Creating lesson: ${lesson.topic} (${lesson.subject_id})`);

        const response = await fetch(`${API_BASE}/lessons`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(lesson)
        });

        const result = await response.json();

        if (result.success) {
          console.log(`✅ ${lesson.topic} created successfully`);
        } else {
          console.log(`⚠️ ${lesson.topic}: ${result.error.message}`);
        }
      } catch (error) {
        console.error(`❌ Error creating ${lesson.topic}:`, error.message);
      }
    }

    console.log('🎉 Lessons seeding completed!');
  } catch (error) {
    console.error('❌ Error seeding lessons:', error.message);
  }
};

seedLessons();