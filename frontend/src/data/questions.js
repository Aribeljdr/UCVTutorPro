// Preguntas de exámenes por materia
export const QUESTIONS_DATA = {
    matematicas: [
        { q: "¿Cuánto es 2 + 2?", topicName: "Aritmética Básica", a: [{ text: "3" }, { text: "4", correct: true }, { text: "5" }, { text: "6" }] },
        { q: "¿Cuál es el resultado de 15 - 8?", topicName: "Aritmética Básica", a: [{ text: "6" }, { text: "7", correct: true }, { text: "8" }, { text: "9" }] },
        { q: "¿Cuánto es 6 × 7?", topicName: "Aritmética Básica", a: [{ text: "40" }, { text: "41" }, { text: "42", correct: true }, { text: "43" }] },
        { q: "¿Cuál es la raíz cuadrada de 9?", topicName: "Raíces y Potencias", a: [{ text: "2" }, { text: "3", correct: true }, { text: "4" }, { text: "5" }] },
        { q: "¿Cuánto es 2³ (2 al cubo)?", topicName: "Raíces y Potencias", a: [{ text: "6" }, { text: "8", correct: true }, { text: "9" }, { text: "12" }] },
        { q: "¿Cuál es la raíz cuadrada de 16?", topicName: "Raíces y Potencias", a: [{ text: "3" }, { text: "4", correct: true }, { text: "5" }, { text: "6" }] },
        { q: "¿Cuánto es 5²?", topicName: "Raíces y Potencias", a: [{ text: "10" }, { text: "20" }, { text: "25", correct: true }, { text: "30" }] },
        { q: "¿Cuánto es 3 + 5 × 2?", topicName: "Álgebra Elemental", a: [{ text: "16" }, { text: "13", correct: true }, { text: "11" }, { text: "10" }] },
        { q: "Si x = 3, ¿cuánto es 2x + 4?", topicName: "Álgebra Elemental", a: [{ text: "8" }, { text: "9" }, { text: "10", correct: true }, { text: "11" }] },
        { q: "¿Cuántos grados tiene un triángulo?", topicName: "Geometría Básica", a: [{ text: "90°" }, { text: "180°", correct: true }, { text: "270°" }, { text: "360°" }] },
    ],
    fisica: [
        { q: "¿Qué ley de Newton dice 'a toda acción corresponde una reacción'?", topicName: "Mecánica Clásica", a: [{ text: "Primera Ley" }, { text: "Segunda Ley" }, { text: "Tercera Ley", correct: true }, { text: "Ley de Gravitación" }] },
        { q: "La primera ley de Newton también se conoce como:", topicName: "Mecánica Clásica", a: [{ text: "Ley de Inercia", correct: true }, { text: "Ley de Fuerza" }, { text: "Ley de Acción" }, { text: "Ley de Masa" }] },
        { q: "La fórmula F = ma corresponde a:", topicName: "Mecánica Clásica", a: [{ text: "Primera Ley" }, { text: "Segunda Ley", correct: true }, { text: "Tercera Ley" }, { text: "Ley de Gravitación" }] },
        { q: "¿Qué es la velocidad?", topicName: "Cinemática", a: [{ text: "Distancia total" }, { text: "Distancia por tiempo", correct: true }, { text: "Solo tiempo" }, { text: "Solo distancia" }] },
        { q: "La aceleración se mide en:", topicName: "Cinemática", a: [{ text: "m/s" }, { text: "m/s²", correct: true }, { text: "kg/m" }, { text: "m²/s" }] },
        { q: "¿Qué es la fuerza en física?", topicName: "Dinámica", a: [{ text: "Masa por aceleración", correct: true }, { text: "Solo masa" }, { text: "Solo aceleración" }, { text: "Velocidad por tiempo" }] },
        { q: "La energía se mide en:", topicName: "Trabajo y Energía", a: [{ text: "Newtons" }, { text: "Joules", correct: true }, { text: "Metros" }, { text: "Segundos" }] },
        { q: "¿Qué tipo de energía tiene un objeto en movimiento?", topicName: "Trabajo y Energía", a: [{ text: "Potencial" }, { text: "Cinética", correct: true }, { text: "Térmica" }, { text: "Nuclear" }] },
        { q: "El sonido se propaga mediante:", topicName: "Ondas y Sonido", a: [{ text: "Luz" }, { text: "Ondas", correct: true }, { text: "Electricidad" }, { text: "Magnetismo" }] },
        { q: "La velocidad del sonido en el aire es aproximadamente:", topicName: "Ondas y Sonido", a: [{ text: "300 m/s" }, { text: "340 m/s", correct: true }, { text: "400 m/s" }, { text: "500 m/s" }] },
    ],
    ingles: [
        { q: "Which word is a synonym for 'happy'?", topicName: "Vocabulario Esencial", a: [{ text: "Sad" }, { text: "Joyful", correct: true }, { text: "Angry" }, { text: "Tired" }] },
        { q: "What does 'beautiful' mean?", topicName: "Vocabulario Esencial", a: [{ text: "Ugly" }, { text: "Pretty", correct: true }, { text: "Small" }, { text: "Fast" }] },
        { q: "Choose the antonym of 'big':", topicName: "Vocabulario Esencial", a: [{ text: "Large" }, { text: "Huge" }, { text: "Small", correct: true }, { text: "Giant" }] },
        { q: "I ___ to school every day.", topicName: "Gramática Básica", a: [{ text: "goes" }, { text: "go", correct: true }, { text: "going" }, { text: "gone" }] },
        { q: "She ___ a teacher.", topicName: "Gramática Básica", a: [{ text: "am" }, { text: "is", correct: true }, { text: "are" }, { text: "be" }] },
        { q: "What is the past tense of 'go'?", topicName: "Tiempos Verbales", a: [{ text: "Gone" }, { text: "Went", correct: true }, { text: "Goed" }, { text: "Going" }] },
        { q: "What is the past tense of 'eat'?", topicName: "Tiempos Verbales", a: [{ text: "Eated" }, { text: "Ate", correct: true }, { text: "Eaten" }, { text: "Eating" }] },
        { q: "What is the past participle of 'write'?", topicName: "Tiempos Verbales", a: [{ text: "Wrote" }, { text: "Writed" }, { text: "Written", correct: true }, { text: "Writing" }] },
        { q: "How do you say 'hello' in English?", topicName: "Conversación", a: [{ text: "Goodbye" }, { text: "Hello", correct: true }, { text: "Thank you" }, { text: "Please" }] },
        { q: "What does 'How are you?' mean?", topicName: "Conversación", a: [{ text: "¿Cómo te llamas?" }, { text: "¿Cómo estás?", correct: true }, { text: "¿Dónde vives?" }, { text: "¿Qué haces?" }] },
    ],
    historia: [
        { q: "¿Quién fue el primer emperador romano?", topicName: "Historia del Perú", a: [{ text: "Julio César" }, { text: "Augusto", correct: true }, { text: "Nerón" }, { text: "Calígula" }] },
        { q: "¿En qué año fue fundada Roma según la tradición?", topicName: "Historia del Perú", a: [{ text: "753 a.C.", correct: true }, { text: "776 a.C." }, { text: "800 a.C." }, { text: "650 a.C." }] },
        { q: "¿Cuál fue la capital del Imperio Inca?", topicName: "Culturas Precolombinas", a: [{ text: "Lima" }, { text: "Cusco", correct: true }, { text: "Arequipa" }, { text: "Trujillo" }] },
        { q: "¿Cómo se llamaba el emperador inca cuando llegaron los españoles?", topicName: "Culturas Precolombinas", a: [{ text: "Manco Inca" }, { text: "Atahualpa", correct: true }, { text: "Huáscar" }, { text: "Pachacútec" }] },
        { q: "¿En qué año llegó Francisco Pizarro al Perú?", topicName: "Independencia", a: [{ text: "1532", correct: true }, { text: "1534" }, { text: "1530" }, { text: "1535" }] },
        { q: "¿Quién proclamó la independencia del Perú?", topicName: "Independencia", a: [{ text: "Simón Bolívar" }, { text: "José de San Martín", correct: true }, { text: "Túpac Amaru" }, { text: "Miguel Grau" }] },
        { q: "¿En qué año se proclamó la independencia del Perú?", topicName: "Independencia", a: [{ text: "1820" }, { text: "1821", correct: true }, { text: "1822" }, { text: "1824" }] },
        { q: "¿Quién fue el primer presidente del Perú?", topicName: "República", a: [{ text: "José de San Martín", correct: true }, { text: "Simón Bolívar" }, { text: "Ramón Castilla" }, { text: "Andrés de Santa Cruz" }] },
        { q: "La Guerra del Pacífico fue entre Perú y:", topicName: "República", a: [{ text: "Ecuador" }, { text: "Chile", correct: true }, { text: "Bolivia" }, { text: "Brasil" }] },
        { q: "¿En qué continente se encuentra Egipto?", topicName: "Historia Universal", a: [{ text: "Asia" }, { text: "África", correct: true }, { text: "Europa" }, { text: "América" }] },
    ],
    comunicacion: [
        { q: "Elige el sinónimo de 'rápido'", topicName: "Comprensión Lectora", a: [{ text: "Lento" }, { text: "Veloz", correct: true }, { text: "Quieto" }, { text: "Pesado" }] },
        { q: "¿Cuál es el antónimo de 'alto'?", topicName: "Comprensión Lectora", a: [{ text: "Grande" }, { text: "Bajo", correct: true }, { text: "Ancho" }, { text: "Fuerte" }] },
        { q: "Sinónimo de 'inteligente':", topicName: "Comprensión Lectora", a: [{ text: "Tonto" }, { text: "Listo", correct: true }, { text: "Lento" }, { text: "Débil" }] },
        { q: "¿Qué tipo de palabra es 'correr'?", topicName: "Redacción", a: [{ text: "Sustantivo" }, { text: "Adjetivo" }, { text: "Verbo", correct: true }, { text: "Adverbio" }] },
        { q: "¿Qué tipo de palabra es 'casa'?", topicName: "Redacción", a: [{ text: "Sustantivo", correct: true }, { text: "Adjetivo" }, { text: "Verbo" }, { text: "Adverbio" }] },
        { q: "¿Qué tipo de palabra es 'rápidamente'?", topicName: "Redacción", a: [{ text: "Sustantivo" }, { text: "Adjetivo" }, { text: "Verbo" }, { text: "Adverbio", correct: true }] },
        { q: "¿Cuál está correctamente escrito?", topicName: "Ortografía", a: [{ text: "Haber si viene" }, { text: "A ver si viene", correct: true }, { text: "Aver si viene" }, { text: "Ha ver si viene" }] },
        { q: "¿Cuál está correctamente escrito?", topicName: "Ortografía", a: [{ text: "Voy haya" }, { text: "Voy allá", correct: true }, { text: "Voy halla" }, { text: "Voy aya" }] },
        { q: "¿Quién escribió 'Cien años de soledad'?", topicName: "Literatura", a: [{ text: "Mario Vargas Llosa" }, { text: "Gabriel García Márquez", correct: true }, { text: "Pablo Neruda" }, { text: "Octavio Paz" }] },
        { q: "Un discurso público requiere principalmente:", topicName: "Expresión Oral", a: [{ text: "Lectura rápida" }, { text: "Claridad y proyección", correct: true }, { text: "Escribir mucho" }, { text: "Memorizar todo" }] },
    ],
    civica: [
        { q: "El poder del Estado peruano se divide en...", topicName: "Constitución Política", a: [{ text: "2 poderes" }, { text: "3 poderes", correct: true }, { text: "4 poderes" }, { text: "1 poder único" }] },
        { q: "¿Quién es el jefe del Poder Ejecutivo en Perú?", topicName: "Constitución Política", a: [{ text: "El Presidente", correct: true }, { text: "El Congresista" }, { text: "El Juez" }, { text: "El Alcalde" }] },
        { q: "¿Cuántos años dura el mandato presidencial en Perú?", topicName: "Constitución Política", a: [{ text: "4 años" }, { text: "5 años", correct: true }, { text: "6 años" }, { text: "3 años" }] },
        { q: "¿Cuál es un derecho fundamental de las personas?", topicName: "Derechos Humanos", a: [{ text: "Derecho a la vida", correct: true }, { text: "Derecho a robar" }, { text: "Derecho a lastimar" }, { text: "Derecho a mentir" }] },
        { q: "La libertad de expresión significa:", topicName: "Derechos Humanos", a: [{ text: "Decir groserías" }, { text: "Expresar ideas libremente", correct: true }, { text: "Gritar en público" }, { text: "Ofender a otros" }] },
        { q: "¿Qué es la democracia?", topicName: "Democracia", a: [{ text: "Gobierno de uno" }, { text: "Gobierno del pueblo", correct: true }, { text: "Gobierno militar" }, { text: "No hay gobierno" }] },
        { q: "¿A qué edad se puede votar en Perú?", topicName: "Participación Ciudadana", a: [{ text: "16 años" }, { text: "18 años", correct: true }, { text: "21 años" }, { text: "25 años" }] },
        { q: "¿Qué es el voto en democracia?", topicName: "Participación Ciudadana", a: [{ text: "Una obligación solo" }, { text: "Un derecho y deber", correct: true }, { text: "Un privilegio" }, { text: "No es importante" }] },
        { q: "¿Cuál es la capital del Perú?", topicName: "Instituciones del Estado", a: [{ text: "Cusco" }, { text: "Lima", correct: true }, { text: "Arequipa" }, { text: "Trujillo" }] },
        { q: "¿Qué institución administra justicia en Perú?", topicName: "Instituciones del Estado", a: [{ text: "El Congreso" }, { text: "El Poder Judicial", correct: true }, { text: "La Presidencia" }, { text: "La Policía" }] },
    ]
};

// Funciones para manejar las preguntas
export const getQuestionsBySubject = (subjectId) => {
    return QUESTIONS_DATA[subjectId] || [];
}

export const getQuestionsByTopic = (subjectId, topicName) => {
    const questions = QUESTIONS_DATA[subjectId] || [];
    return questions.filter(q => q.topicName === topicName);
}

export const getAllQuestions = () => {
    return QUESTIONS_DATA;
}

// Obtener preguntas aleatorias para examen (por defecto 10 preguntas)
export const getRandomQuestions = (subjectId, count = 10) => {
    const questions = getQuestionsBySubject(subjectId);
    if (questions.length <= count) {
        return questions;
    }

    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}