/**
 * LessonManager - Módulo para gestionar lecciones y datos del tutor
 */
class LessonManager {
    constructor() {
        this.lessons = {};
        this.tutorProfiles = {};
        this.subjects = {};
        this.initialized = false;

        this.init();
    }

    async init() {
        try {
            // Cargar datos desde archivos
            await this.loadLessons();
            await this.loadTutorProfiles();
            await this.loadSubjects();
            this.initialized = true;
        } catch (error) {
            console.error('Error initializing LessonManager:', error);
        }
    }

    /**
     * Cargar lecciones desde el archivo de datos
     */
    async loadLessons() {
        // Si LESSONS_DATA está disponible globalmente
        if (typeof LESSONS_DATA !== 'undefined') {
            this.lessons = LESSONS_DATA;
            return;
        }

        // Fallback: datos por defecto
        this.lessons = {
            "Raíces y Potencias": {
                subject: 'matematicas',
                name: "Dr. Alan Turing",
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
                        text: "¡Perfecto! 2³ = 2 × 2 × 2 = 8. La potencia nos dice cuántas veces multiplicamos la base por sí misma. ¿Entiendes el concepto?",
                        options: [
                            { text: "Sí, lo entiendo perfectamente", next: "final" },
                            { text: "Dame más ejemplos", next: "ejemplos" }
                        ]
                    },
                    potencias_error: {
                        text: "No exactamente. 2³ no es una suma, sino una multiplicación repetida. El exponente 3 nos dice que multipliquemos 2 por sí mismo 3 veces: 2 × 2 × 2 = 8.",
                        options: [
                            { text: "Ah, entiendo. ¿Puedes explicar más?", next: "potencias_explain" },
                            { text: "¡Ya veo! 2³ = 8", next: "potencias_correct" }
                        ]
                    },
                    potencias_explain: {
                        text: "Una potencia como aⁿ significa multiplicar 'a' por sí mismo 'n' veces. Por ejemplo: 2³ = 2 × 2 × 2 = 8, y 4² = 4 × 4 = 16. ¿Lo entiendes ahora?",
                        options: [
                            { text: "¡Sí! Ahora está claro", next: "potencias_correct" },
                            { text: "Dame otro ejemplo", next: "ejemplos" }
                        ]
                    },
                    ejemplos: {
                        text: "¡Por supuesto! Veamos 5² = 5 × 5 = 25, y 3³ = 3 × 3 × 3 = 27. La base se multiplica por sí misma tantas veces como indica el exponente.",
                        options: [{ text: "¡Excelente explicación!", next: "final" }]
                    },
                    final: {
                        text: "¡Excelente trabajo! Has dominado las potencias. Recuerda: aⁿ significa multiplicar 'a' por sí mismo 'n' veces. ¡Estás listo para el examen! 🎓✨"
                    }
                }
            }
        };
    }

    /**
     * Cargar perfiles de tutores
     */
    async loadTutorProfiles() {
        this.tutorProfiles = {
            matematicas: {
                name: "Dr. Alan Turing",
                avatar: "🔢",
                title: "Experto en Matemáticas",
                quote: "Las matemáticas son el idioma del universo.",
                approach: "Metódico y estructurado",
                specialties: ["Álgebra", "Geometría", "Cálculo"],
                personality: "Paciente y detallado"
            },
            fisica: {
                name: "Prof. Isaac Newton",
                avatar: "🍎",
                title: "Leyes del Movimiento",
                quote: "Si he visto más lejos es porque estoy parado sobre los hombros de gigantes.",
                approach: "Experimental y matemática",
                specialties: ["Mecánica", "Gravitación", "Óptica"],
                personality: "Analítico y metódico"
            },
            ingles: {
                name: "Prof. Shakespeare",
                avatar: "📚",
                title: "Maestro del Inglés",
                quote: "To be or not to be, that is the question.",
                approach: "Comunicativo e interactivo",
                specialties: ["Gramática", "Vocabulario", "Pronunciación"],
                personality: "Expresivo y creativo"
            }
        };
    }

    /**
     * Cargar materias
     */
    async loadSubjects() {
        this.subjects = {
            matematicas: {
                id: 'matematicas',
                name: 'Matemáticas',
                icon: '🔢',
                color: 'blue',
                topics: ['Aritmética Básica', 'Raíces y Potencias', 'Álgebra', 'Geometría', 'Trigonometría']
            },
            fisica: {
                id: 'fisica',
                name: 'Física',
                icon: '⚛️',
                color: 'green',
                topics: ['Leyes de Newton', 'Cinemática', 'Energía', 'Ondas', 'Termodinámica']
            },
            ingles: {
                id: 'ingles',
                name: 'Inglés',
                icon: '🇺🇸',
                color: 'indigo',
                topics: ['Vocabulary', 'Grammar', 'Reading', 'Listening', 'Speaking']
            },
            comunicacion: {
                id: 'comunicacion',
                name: 'Comunicación',
                icon: '📢',
                color: 'purple',
                topics: ['Comprensión Lectora', 'Redacción', 'Literatura', 'Ortografía', 'Argumentación']
            },
            historia: {
                id: 'historia',
                name: 'Historia',
                icon: '🏛️',
                color: 'yellow',
                topics: ['Historia del Perú', 'Historia Universal', 'Culturas Precolombinas', 'Independencia', 'República']
            },
            civica: {
                id: 'civica',
                name: 'Cívica del Perú',
                icon: '🇵🇪',
                color: 'red',
                topics: ['Constitución', 'Derechos Humanos', 'Democracia', 'Instituciones', 'Ciudadanía']
            }
        };
    }

    /**
     * Obtener lección por nombre de tema
     */
    getLessonByTopic(topicName) {
        return this.lessons[topicName] || null;
    }

    /**
     * Obtener tutor por materia
     */
    getTutorBySubject(subjectId) {
        return this.tutorProfiles[subjectId] || null;
    }

    /**
     * Obtener materia por ID
     */
    getSubjectById(subjectId) {
        return this.subjects[subjectId] || null;
    }

    /**
     * Obtener todas las lecciones de una materia
     */
    getLessonsBySubject(subjectId) {
        return Object.keys(this.lessons)
            .filter(key => this.lessons[key].subject === subjectId)
            .reduce((result, key) => {
                result[key] = this.lessons[key];
                return result;
            }, {});
    }

    /**
     * Verificar si el manager está inicializado
     */
    isReady() {
        return this.initialized;
    }

    /**
     * Obtener progreso de una lección basado en el historial
     */
    calculateProgress(messageHistory) {
        if (!messageHistory || messageHistory.length === 0) return 0;

        const tutorMessages = messageHistory.filter(m => m.type === 'tutor').length;
        const userMessages = messageHistory.filter(m => m.type === 'user').length;

        // Calcular progreso basado en interacciones
        const totalInteractions = tutorMessages + userMessages;
        const estimatedMaxInteractions = 10; // Estimación

        return Math.min((totalInteractions / estimatedMaxInteractions) * 100, 100);
    }

    /**
     * Generar reporte de progreso
     */
    generateProgressReport(lessonHistory) {
        const report = {
            totalLessons: Object.keys(this.lessons).length,
            completedLessons: lessonHistory.length,
            averageScore: 0,
            subjects: {},
            recommendations: []
        };

        // Analizar por materias
        Object.keys(this.subjects).forEach(subjectId => {
            const subjectLessons = this.getLessonsBySubject(subjectId);
            const completedSubjectLessons = lessonHistory.filter(l =>
                subjectLessons[l.lessonName]
            );

            report.subjects[subjectId] = {
                total: Object.keys(subjectLessons).length,
                completed: completedSubjectLessons.length,
                progress: (completedSubjectLessons.length / Object.keys(subjectLessons).length) * 100
            };
        });

        // Generar recomendaciones
        if (report.completedLessons === 0) {
            report.recommendations.push("¡Comienza tu primer lección!");
        } else if (report.completedLessons < 3) {
            report.recommendations.push("Continúa practicando para mejorar tu comprensión");
        } else {
            report.recommendations.push("¡Excelente progreso! Considera tomar el examen");
        }

        return report;
    }
}

// Crear instancia global
window.lessonManager = new LessonManager();

// Exportar para módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LessonManager;
}