// Lecciones de tutoría interactiva
export const LESSONS_DATA = {
    // Lecciones para Matemáticas
    "Aritmética Básica": {
        subject: 'matematicas',
        name: "Prof. Alan Turing",
    img: "/assets/math_tutor.png",
    title: "Lección de Aritmética Básica",
    nodes: {
      start: {
        text: "¡Hola! Soy el profesor Turing y hoy repasaremos aritmética básica. ¿Sabes qué son las operaciones fundamentales?",
        options: [
          { text: "Sí, son suma, resta, multiplicación y división", next: "correct1" },
          { text: "No estoy seguro", next: "explain1" }
        ]
      },
      correct1: {
        text: "¡Excelente! Efectivamente son las 4 operaciones básicas. Ahora, ¿qué pasa cuando sumamos 2 + 2?",
        options: [
          { text: "Es 4", next: "final" },
          { text: "No lo sé", next: "explain2" }
        ]
      },
      explain1: {
        text: "No te preocupes. Las operaciones básicas son: suma (+), resta (-), multiplicación (×) y división (÷). ¡Practiquemos!",
        options: [{ text: "Entendido, continuemos", next: "correct1" }]
      },
      explain2: {
        text: "2 + 2 = 4. La suma es juntar cantidades. ¡Ahora estás listo para el examen!",
        options: [{ text: "¡Perfecto!", next: "final" }]
      },
      final: { text: "¡Excelente trabajo! Has repasado los conceptos básicos de aritmética. ¡Estás listo para el examen!" }
    }
  },

  "Raíces y Potencias": {
    subject: 'matematicas',
    name: "Dr. Alan Turing",
    img: "/assets/math_tutor.png",
    title: "Lección de Raíces y Potencias",
    nodes: {
      start: {
        text: "¡Hola! Soy el Dr. Turing. Hoy exploraremos el fascinante mundo de las potencias y raíces. Para empezar, ¿sabes qué significa 2³?",
        options: [
          { text: "Sí, es 2 × 2 × 2 = 8", next: "potencias_correct" },
          { text: "Es 2 + 3 = 5", next: "potencias_error" },
          { text: "No estoy seguro", next: "potencias_explain" }
        ]
      },
      potencias_correct: {
        text: "¡Perfecto! 2³ = 2 × 2 × 2 = 8. Las potencias nos permiten expresar multiplicaciones repetidas de manera compacta. Ahora, ¿sabes qué es la raíz cuadrada de 16?",
        options: [
          { text: "Es 4, porque 4² = 16", next: "raices_correct" },
          { text: "Es 8", next: "raices_error" },
          { text: "No estoy seguro", next: "raices_explain" }
        ]
      },
      potencias_error: {
        text: "No exactamente. 2³ no es suma, sino multiplicación. 2³ significa 2 × 2 × 2 = 8. El exponente indica cuántas veces multiplicas el número por sí mismo.",
        options: [{ text: "Entiendo, continuemos", next: "potencias_correct" }]
      },
      potencias_explain: {
        text: "Te explico: 2³ se lee 'dos elevado a la tercera potencia' y significa 2 × 2 × 2 = 8. El número 3 es el exponente y nos dice cuántas veces multiplicamos el 2 por sí mismo.",
        options: [{ text: "¡Ahora lo entiendo!", next: "potencias_correct" }]
      },
      raices_correct: {
        text: "¡Excelente! La raíz cuadrada de 16 es 4. Las raíces son la operación inversa de las potencias. Has dominado ambos conceptos. ¡Estás listo para el examen!",
        options: [{ text: "¡Genial, vamos al examen!", next: "final" }]
      },
      raices_error: {
        text: "No es correcto. La raíz cuadrada de 16 es 4, porque 4 × 4 = 16. La raíz cuadrada nos pregunta: ¿qué número multiplicado por sí mismo da 16?",
        options: [{ text: "¡Ahora entiendo!", next: "raices_correct" }]
      },
      raices_explain: {
        text: "La raíz cuadrada de un número es el valor que, multiplicado por sí mismo, da ese número. Por ejemplo, √16 = 4 porque 4 × 4 = 16.",
        options: [{ text: "¡Perfecto!", next: "raices_correct" }]
      },
      final: { text: "¡Excelente trabajo! Ahora dominas potencias y raíces. ¡Estás preparado para resolver problemas más complejos!" }
    }
  },

  // Lecciones para Física
  "Mecánica Clásica": {
    subject: 'fisica',
    name: "Dr. Isaac Newton",
    img: "/assets/physics_tutor.png",
    title: "Fundamentos de Mecánica Clásica",
    nodes: {
      start: {
        text: "¡Saludos! Soy Dr. Newton. Hoy exploraremos los fundamentos de la mecánica clásica. ¿Conoces mis tres leyes del movimiento?",
        options: [
          { text: "Sí, son inercia, fuerza y acción-reacción", next: "laws_correct" },
          { text: "Solo conozco algunas", next: "laws_partial" },
          { text: "No las conozco", next: "laws_explain" }
        ]
      },
      laws_correct: {
        text: "¡Excelente! Efectivamente. La primera ley es la inercia, la segunda relaciona fuerza con aceleración (F=ma), y la tercera dice que toda acción tiene una reacción igual y opuesta.",
        options: [{ text: "Continuemos con ejemplos", next: "examples" }]
      },
      laws_partial: {
        text: "Permíteme completar tu conocimiento. Mis tres leyes son: 1) Inercia (un objeto en reposo permanece en reposo), 2) F=ma (fuerza igual masa por aceleración), 3) Acción y reacción.",
        options: [{ text: "¡Ahora lo entiendo!", next: "examples" }]
      },
      laws_explain: {
        text: "Te las explico: 1) Un objeto en reposo permanece en reposo a menos que actúe una fuerza. 2) La fuerza es igual a masa por aceleración. 3) Toda acción tiene una reacción igual y opuesta.",
        options: [{ text: "Interesante, dame ejemplos", next: "examples" }]
      },
      examples: {
        text: "Veamos ejemplos: cuando frenas tu bicicleta, tu cuerpo sigue moviéndose por inercia. Cuando caminas, empujas el suelo hacia atrás y este te empuja hacia adelante. ¿Entiendes?",
        options: [
          { text: "Sí, la física está en todas partes", next: "final" },
          { text: "Dame más ejemplos", next: "more_examples" }
        ]
      },
      more_examples: {
        text: "¡Por supuesto! Cuando un cohete expulsa gases hacia abajo, estos lo empujan hacia arriba. Cuando golpeas una pelota, sientes la fuerza de reacción en tu mano.",
        options: [{ text: "¡Fascinante!", next: "final" }]
      },
      final: { text: "¡Excelente! Has comprendido los fundamentos de la mecánica clásica. ¡Estás listo para resolver problemas de física!" }
    }
  },

  // Lecciones para Inglés
  "Gramática Básica": {
    subject: 'ingles',
    name: "Ms. Elizabeth",
    img: "/assets/english_tutor.png",
    title: "English Grammar Fundamentals",
    nodes: {
      start: {
        text: "Hello! I'm Ms. Elizabeth. Today we'll learn basic English grammar. Do you know the difference between 'a' and 'an'?",
        options: [
          { text: "Yes, 'a' before consonants, 'an' before vowels", next: "articles_correct" },
          { text: "I'm not sure", next: "articles_explain" }
        ]
      },
      articles_correct: {
        text: "Perfect! 'A' is used before consonant sounds (a cat, a house) and 'an' before vowel sounds (an apple, an hour). Now, what's the past tense of 'go'?",
        options: [
          { text: "Went", next: "verbs_correct" },
          { text: "Goed", next: "verbs_error" },
          { text: "Gone", next: "verbs_partial" }
        ]
      },
      articles_explain: {
        text: "No problem! We use 'a' before words that start with consonant sounds (a book, a car) and 'an' before vowel sounds (an elephant, an hour - note the silent 'h').",
        options: [{ text: "I understand now!", next: "articles_correct" }]
      },
      verbs_correct: {
        text: "Excellent! 'Went' is the past tense of 'go'. English irregular verbs can be tricky. 'Gone' is the past participle (have gone). You're doing great!",
        options: [{ text: "Thank you! I'm learning", next: "final" }]
      },
      verbs_error: {
        text: "Not quite. 'Go' is an irregular verb, so its past tense is 'went', not 'goed'. Regular verbs add '-ed', but irregular verbs have special forms.",
        options: [{ text: "I see, went it is!", next: "verbs_correct" }]
      },
      verbs_partial: {
        text: "'Gone' is the past participle (used with 'have': I have gone), but the simple past tense of 'go' is 'went' (I went yesterday).",
        options: [{ text: "Got it! Went for past tense", next: "verbs_correct" }]
      },
      final: { text: "Wonderful! You've learned important grammar basics. Keep practicing and your English will improve greatly!" }
    }
  }
}

// Agregar más lecciones para completar todas las materias
LESSONS_DATA["Álgebra Elemental"] = {
  subject: 'matematicas',
  name: "Prof. Alan Turing",
  img: "/assets/math_tutor.png",
  title: "Álgebra Elemental",
  description: "Introducción a variables y ecuaciones básicas",
  difficulty: "Intermedio",
  duration: "18 min",
  nodes: {
    start: {
      text: "¡Hola! Hoy aprenderemos álgebra básica. En álgebra usamos letras para representar números. Si x = 5, ¿cuánto es x + 3?",
      options: [
        { text: "8", next: "correct1" },
        { text: "No lo sé", next: "explain1" }
      ]
    },
    correct1: {
      text: "¡Correcto! x + 3 = 5 + 3 = 8. Las variables son como cajas que contienen números.",
      options: [{ text: "Entendido", next: "final" }]
    },
    explain1: {
      text: "Si x = 5, entonces sustituimos x por 5: x + 3 = 5 + 3 = 8. ¡Así de simple!",
      options: [{ text: "¡Ahora entiendo!", next: "correct1" }]
    },
    final: { text: "¡Perfecto! Has aprendido lo básico del álgebra. ¡Sigue practicando!" }
  }
};

LESSONS_DATA["Comprensión Lectora"] = {
  subject: 'comunicacion',
  name: "Prof. García",
  img: "/assets/spanish_tutor.png",
  title: "Comprensión Lectora",
  description: "Mejora tu capacidad de entender textos",
  difficulty: "Básico",
  duration: "20 min",
  nodes: {
    start: {
      text: "¡Hola! Soy el profesor García. Vamos a trabajar en comprensión lectora. ¿Qué significa 'leer entre líneas'?",
      options: [
        { text: "Entender el mensaje implícito", next: "correct1" },
        { text: "Leer muy rápido", next: "error1" },
        { text: "No estoy seguro", next: "explain1" }
      ]
    },
    correct1: {
      text: "¡Excelente! 'Leer entre líneas' significa entender lo que no se dice directamente, el mensaje implícito.",
      options: [{ text: "¡Entendido!", next: "final" }]
    },
    error1: {
      text: "No exactamente. 'Leer entre líneas' significa entender el mensaje que está implícito, no expresado directamente.",
      options: [{ text: "Ah, ya veo", next: "correct1" }]
    },
    explain1: {
      text: "'Leer entre líneas' es una expresión que significa captar el significado oculto o implícito de un texto.",
      options: [{ text: "¡Muy útil!", next: "correct1" }]
    },
    final: { text: "¡Perfecto! La comprensión lectora es clave para el éxito académico." }
  }
};

LESSONS_DATA["Historia del Perú"] = {
  subject: 'historia',
  name: "Prof. Historiador",
  img: "/assets/history_tutor.png",
  title: "Historia del Perú",
  description: "Conoce los momentos clave de la historia peruana",
  difficulty: "Intermedio",
  duration: "25 min",
  nodes: {
    start: {
      text: "¡Hola! Soy tu profesor de historia. ¿Sabes cuál fue la capital del Imperio Inca?",
      options: [
        { text: "Cusco", next: "correct1" },
        { text: "Lima", next: "error1" },
        { text: "No estoy seguro", next: "explain1" }
      ]
    },
    correct1: {
      text: "¡Correcto! Cusco fue la capital del gran Imperio Inca, conocida como el 'Ombligo del Mundo'.",
      options: [{ text: "¡Fascinante!", next: "final" }]
    },
    error1: {
      text: "Lima fue fundada después por los españoles. La capital del Imperio Inca fue Cusco.",
      options: [{ text: "Entiendo", next: "correct1" }]
    },
    explain1: {
      text: "El Imperio Inca tuvo su capital en Cusco, una ciudad que aún conserva vestigios de esa gran civilización.",
      options: [{ text: "¡Increíble!", next: "correct1" }]
    },
    final: { text: "¡Excelente! La historia del Perú es rica y fascinante." }
  }
};

LESSONS_DATA["Constitución Política"] = {
  subject: 'civica',
  name: "Prof. Constitucionalista",
  img: "/assets/civics_tutor.png",
  title: "Constitución Política del Perú",
  description: "Comprende los fundamentos de nuestra carta magna",
  difficulty: "Intermedio",
  duration: "22 min",
  nodes: {
    start: {
      text: "¡Hola! Estudiaremos la Constitución. ¿Sabes en cuántos poderes se divide el Estado peruano?",
      options: [
        { text: "3 poderes", next: "correct1" },
        { text: "2 poderes", next: "error1" },
        { text: "No lo recuerdo", next: "explain1" }
      ]
    },
    correct1: {
      text: "¡Perfecto! Son el Poder Ejecutivo, Legislativo y Judicial. Esta división garantiza el equilibrio democrático.",
      options: [{ text: "¡Muy importante!", next: "final" }]
    },
    error1: {
      text: "En realidad son 3: Ejecutivo (Presidente), Legislativo (Congreso) y Judicial (Cortes).",
      options: [{ text: "Ahora lo entiendo", next: "correct1" }]
    },
    explain1: {
      text: "El Estado se divide en 3 poderes: Ejecutivo, Legislativo y Judicial para evitar la concentración de poder.",
      options: [{ text: "¡Excelente sistema!", next: "correct1" }]
    },
    final: { text: "¡Genial! Conocer la Constitución te hace un ciudadano más informado." }
  }
};

// Funciones para manejar las lecciones
export const getLessonByTopic = (topicName) => LESSONS_DATA[topicName] || null;

export const getAllLessons = () => LESSONS_DATA;

export const getLessonsBySubject = (subjectId) => {
  return Object.keys(LESSONS_DATA)
    .filter(key => LESSONS_DATA[key].subject === subjectId)
    .reduce((result, key) => {
      result[key] = LESSONS_DATA[key];
      return result;
    }, {});
};

export const getAvailableLessonsForSubject = (subjectId) => {
  const lessons = getLessonsBySubject(subjectId);
  return Object.keys(lessons).map(topicName => ({
    topicName,
    ...lessons[topicName]
  }));
};

export const getTopicsWithLessons = (subjectId) => {
  // Esta función necesita ser llamada desde el componente que ya tiene acceso a subjects
  // Por simplicidad, la implementamos en el componente directamente
  return [];
};