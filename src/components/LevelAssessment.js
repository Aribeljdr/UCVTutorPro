/**
 * LevelAssessment - Componente para evaluación inicial de nivel
 * Determina el nivel académico del usuario antes de comenzar tutorías
 */
class LevelAssessment {
    constructor(options = {}) {
        this.container = options.container || document.getElementById('assessment-container');
        this.onComplete = options.onComplete || (() => {});
        this.subjectFilter = options.subjectFilter || null; // Para filtrar por una materia específica
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.questions = [];
        this.subjects = ['matematicas', 'fisica', 'ingles', 'comunicacion', 'historia', 'civica'];

        this.init();
    }

    init() {
        if (!this.container) {
            console.error('LevelAssessment: Container not found');
            return;
        }
        this.generateQuestions();
        this.render();
    }

    /**
     * Función para mezclar un array (Fisher-Yates shuffle)
     */
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    /**
     * Randomizar opciones de una pregunta y actualizar el índice correcto
     */
    randomizeQuestionOptions(question) {
        const originalCorrectAnswer = question.correctAnswer;
        const originalOptions = [...question.options];

        // Crear array de índices para mapear las posiciones
        const indices = originalOptions.map((_, index) => index);
        const shuffledIndices = this.shuffleArray(indices);

        // Reorganizar opciones según los índices mezclados
        const shuffledOptions = shuffledIndices.map(originalIndex => originalOptions[originalIndex]);

        // Encontrar el nuevo índice de la respuesta correcta
        const newCorrectAnswer = shuffledIndices.indexOf(originalCorrectAnswer);

        return {
            ...question,
            options: shuffledOptions,
            correctAnswer: newCorrectAnswer
        };
    }

    /**
     * Generar preguntas de evaluación para todas las materias
     */
    generateQuestions() {
        this.questions = [
            // Matemáticas
            {
                subject: 'matematicas',
                question: '¿Cuánto es 2³ (2 elevado a la 3)?',
                options: [
                    { text: '6', value: 1, level: 'basico' },
                    { text: '8', value: 3, level: 'intermedio' },
                    { text: '9', value: 2, level: 'basico' }
                ],
                correctAnswer: 1
            },
            {
                subject: 'matematicas',
                question: 'Si f(x) = 2x + 3, ¿cuál es f(5)?',
                options: [
                    { text: '10', value: 1, level: 'basico' },
                    { text: '13', value: 3, level: 'avanzado' },
                    { text: '8', value: 1, level: 'basico' }
                ],
                correctAnswer: 1
            },
            {
                subject: 'matematicas',
                question: '¿Cuál es la raíz cuadrada de 64?',
                options: [
                    { text: '6', value: 1, level: 'basico' },
                    { text: '8', value: 3, level: 'intermedio' },
                    { text: '32', value: 1, level: 'basico' }
                ],
                correctAnswer: 1
            },
            {
                subject: 'matematicas',
                question: 'Resuelve: 3x + 5 = 20',
                options: [
                    { text: 'x = 5', value: 3, level: 'intermedio' },
                    { text: 'x = 15', value: 1, level: 'basico' },
                    { text: 'x = 25', value: 1, level: 'basico' }
                ],
                correctAnswer: 0
            },

            // Física
            {
                subject: 'fisica',
                question: '¿Cuál es la unidad de medida de la fuerza en el Sistema Internacional?',
                options: [
                    { text: 'Joule', value: 2, level: 'intermedio' },
                    { text: 'Newton', value: 3, level: 'intermedio' },
                    { text: 'Watt', value: 1, level: 'basico' }
                ],
                correctAnswer: 1
            },
            {
                subject: 'fisica',
                question: 'Según la Primera Ley de Newton, un objeto en reposo:',
                options: [
                    { text: 'Siempre se acelera', value: 1, level: 'basico' },
                    { text: 'Permanece en reposo a menos que actúe una fuerza', value: 3, level: 'avanzado' },
                    { text: 'Se mueve automáticamente', value: 1, level: 'basico' }
                ],
                correctAnswer: 1
            },
            {
                subject: 'fisica',
                question: '¿Cuál es la velocidad de la luz en el vacío?',
                options: [
                    { text: '300,000 km/s', value: 3, level: 'intermedio' },
                    { text: '150,000 km/s', value: 1, level: 'basico' },
                    { text: '500,000 km/s', value: 1, level: 'basico' }
                ],
                correctAnswer: 0
            },
            {
                subject: 'fisica',
                question: 'La energía cinética depende de:',
                options: [
                    { text: 'Solo la masa', value: 1, level: 'basico' },
                    { text: 'La masa y la velocidad', value: 3, level: 'avanzado' },
                    { text: 'Solo la velocidad', value: 2, level: 'intermedio' }
                ],
                correctAnswer: 1
            },

            // Inglés
            {
                subject: 'ingles',
                question: 'What is the past tense of "go"?',
                options: [
                    { text: 'Goed', value: 1, level: 'basico' },
                    { text: 'Went', value: 3, level: 'intermedio' },
                    { text: 'Gone', value: 2, level: 'intermedio' }
                ],
                correctAnswer: 1
            },
            {
                subject: 'ingles',
                question: 'Choose the correct sentence:',
                options: [
                    { text: 'She have three books', value: 1, level: 'basico' },
                    { text: 'She has three books', value: 3, level: 'intermedio' },
                    { text: 'She having three books', value: 1, level: 'basico' }
                ],
                correctAnswer: 1
            },

            // Comunicación
            {
                subject: 'comunicacion',
                question: '¿Cuál es la función principal de un texto argumentativo?',
                options: [
                    { text: 'Narrar una historia', value: 1, level: 'basico' },
                    { text: 'Persuadir al lector', value: 3, level: 'avanzado' },
                    { text: 'Describir objetos', value: 1, level: 'basico' }
                ],
                correctAnswer: 1
            },

            // Historia
            {
                subject: 'historia',
                question: '¿En qué año se proclamó la independencia del Perú?',
                options: [
                    { text: '1810', value: 1, level: 'basico' },
                    { text: '1821', value: 3, level: 'intermedio' },
                    { text: '1824', value: 2, level: 'intermedio' }
                ],
                correctAnswer: 1
            },

            // Cívica
            {
                subject: 'civica',
                question: '¿Cuántos años dura el mandato presidencial en el Perú?',
                options: [
                    { text: '4 años', value: 2, level: 'intermedio' },
                    { text: '5 años', value: 3, level: 'intermedio' },
                    { text: '6 años', value: 1, level: 'basico' }
                ],
                correctAnswer: 1
            }
        ];

        // Filtrar por materia si se especifica
        if (this.subjectFilter) {
            this.questions = this.questions.filter(q => q.subject === this.subjectFilter);
        }

        // Randomizar las opciones de todas las preguntas
        this.questions = this.questions.map(question => this.randomizeQuestionOptions(question));

        console.log('Preguntas generadas con opciones randomizadas:', this.questions.length);

        // Mezclar preguntas
        this.questions = this.shuffleArray(this.questions);
    }

    /**
     * Renderizar la interfaz de evaluación
     */
    render() {
        this.container.innerHTML = `
            <div class="assessment-wrapper max-w-4xl mx-auto">
                <!-- Header de evaluación -->
                <div class="assessment-header text-center mb-8 animate-fade-in">
                    <div class="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl shadow-2xl">
                        🎯
                    </div>
                    <h1 class="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-3">
                        ${this.subjectFilter ? `Evaluación de ${window.lessonManager?.subjects[this.subjectFilter]?.name || 'Materia'}` : 'Evaluación de Nivel'}
                    </h1>
                    <p class="text-slate-600 text-lg mb-4">
                        ${this.subjectFilter ?
                            `Responde estas preguntas para determinar tu nivel en ${window.lessonManager?.subjects[this.subjectFilter]?.name || 'esta materia'}` :
                            'Responde estas preguntas para determinar tu nivel académico'
                        }
                    </p>
                    <div class="progress-info bg-white/80 backdrop-blur rounded-2xl p-4 inline-block">
                        <div class="flex items-center space-x-4 text-sm text-slate-600">
                            <span>Pregunta <span id="current-question">1</span> de <span id="total-questions">${this.questions.length}</span></span>
                            <div class="w-32 bg-slate-200 rounded-full h-2">
                                <div id="progress-bar" class="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 rounded-full transition-all duration-300" style="width: ${(1/this.questions.length)*100}%"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Área de pregunta -->
                <div class="question-area bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 mb-6 animate-scale-in">
                    <div id="question-content">
                        ${this.renderQuestion()}
                    </div>
                </div>

                <!-- Controles -->
                <div class="controls-area flex justify-between items-center animate-fade-in" style="animation-delay: 0.3s">
                    <!-- Sin navegación hacia atrás en evaluaciones -->
                    <div></div>

                    <div class="text-center">
                        <p class="text-sm text-slate-500 mb-2">Tiempo restante: <span id="timer" class="font-bold">15:00</span></p>
                        <div class="flex space-x-2">
                            ${this.questions.map((_, index) => `
                                <div class="w-3 h-3 rounded-full ${index < this.currentQuestionIndex ? 'bg-green-500' : index === this.currentQuestionIndex ? 'bg-purple-500' : 'bg-slate-300'}"></div>
                            `).join('')}
                        </div>
                    </div>

                    <button id="next-btn"
                            class="btn-primary flex items-center">
                        <span class="mr-2">Siguiente</span>
                        →
                    </button>
                </div>
            </div>
        `;

        this.setupEventListeners();
        this.setupQuestionEventListeners();
        this.startTimer();
        this.updateProgress();
    }

    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        // Event delegation para las opciones
        this.container.addEventListener('click', (e) => {
            if (e.target.closest('.option-button')) {
                const optionIndex = parseInt(e.target.closest('.option-button').getAttribute('data-option-index'));
                this.selectAnswer(optionIndex);
            }
        });

        // Navegación hacia atrás deshabilitada en evaluaciones

        // Botón siguiente
        const nextBtn = this.container.querySelector('#next-btn');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextQuestion());
        }
    }

    /**
     * Renderizar pregunta actual
     */
    renderQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        const subjectData = window.lessonManager?.subjects[question.subject];

        return `
            <div class="question-header mb-6">
                <div class="flex items-center mb-4">
                    <div class="w-12 h-12 bg-gradient-to-r from-${subjectData?.color || 'purple'}-400 to-${subjectData?.color || 'purple'}-600 rounded-xl flex items-center justify-center text-white text-xl mr-4">
                        ${subjectData?.icon || '📚'}
                    </div>
                    <div>
                        <h3 class="text-lg font-semibold text-slate-800">${subjectData?.name || 'Materia'}</h3>
                        <p class="text-sm text-slate-500">Pregunta ${this.currentQuestionIndex + 1}</p>
                    </div>
                </div>
                <h2 class="text-2xl font-bold text-slate-800 leading-relaxed">${question.question}</h2>
            </div>

            <div class="options-grid space-y-3">
                ${question.options.map((option, index) => `
                    <button data-option-index="${index}"
                            class="option-button w-full text-left p-4 bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-xl hover:shadow-md hover:scale-[1.02] transition-all duration-300 group ${this.answers[this.currentQuestionIndex] === index ? 'selected bg-purple-50 border-purple-300' : ''}">
                        <div class="flex items-center">
                            <span class="option-letter w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 group-hover:bg-purple-600">
                                ${String.fromCharCode(65 + index)}
                            </span>
                            <div class="flex-1">
                                <div class="font-medium text-slate-800">${option.text}</div>
                            </div>
                            <div class="ml-2 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                </svg>
                            </div>
                        </div>
                    </button>
                `).join('')}
            </div>
        `;
    }

    /**
     * Seleccionar respuesta
     */
    selectAnswer(optionIndex) {
        this.answers[this.currentQuestionIndex] = optionIndex;

        const question = this.questions[this.currentQuestionIndex];
        const isCorrect = optionIndex === question.correctAnswer; // Usar el campo correctAnswer

        // Actualizar visual con feedback de correcto/incorrecto
        document.querySelectorAll('.option-button').forEach((btn, index) => {
            // Remover clases anteriores
            btn.classList.remove('selected', 'bg-purple-50', 'border-purple-300',
                               'bg-green-50', 'border-green-300', 'text-green-700',
                               'bg-red-50', 'border-red-300', 'text-red-700',
                               'bg-green-100', 'border-green-400', 'text-green-800',
                               'bg-red-100', 'border-red-400', 'text-red-800');

            // Deshabilitar todas las opciones después de seleccionar
            btn.disabled = true;
            btn.classList.add('cursor-not-allowed');

            if (index === optionIndex) {
                // Aplicar estilo según si es correcto o incorrecto
                btn.classList.add('selected');
                if (isCorrect) {
                    btn.classList.add('bg-green-50', 'border-green-300', 'text-green-700');
                    // Agregar icono de check a la derecha
                    if (!btn.querySelector('.feedback-icon')) {
                        const icon = document.createElement('span');
                        icon.className = 'feedback-icon absolute top-3 right-3 text-sm';
                        icon.innerHTML = '✅';
                        btn.style.position = 'relative';
                        btn.appendChild(icon);
                    }
                } else {
                    btn.classList.add('bg-red-50', 'border-red-300', 'text-red-700');
                    // Agregar icono de error a la derecha
                    if (!btn.querySelector('.feedback-icon')) {
                        const icon = document.createElement('span');
                        icon.className = 'feedback-icon absolute top-3 right-3 text-sm';
                        icon.innerHTML = '❌';
                        btn.style.position = 'relative';
                        btn.appendChild(icon);
                    }
                }
                // La opción seleccionada no debe aparecer deshabilitada visualmente
                btn.classList.remove('cursor-not-allowed');
            } else {
                // Las opciones no seleccionadas se ven ligeramente atenuadas
                btn.classList.add('opacity-50');
            }
        });

        // Habilitar botón siguiente después de mostrar el feedback
        // REMOVIDO: avance automático para que el usuario controle el ritmo
        setTimeout(() => {
            const nextBtn = document.getElementById('next-btn');
            if (nextBtn) {
                nextBtn.disabled = false;
                nextBtn.classList.remove('opacity-50', 'cursor-not-allowed');
                // Enfocar el botón para facilitar navegación con teclado
                nextBtn.focus();
            }
        }, 1200); // Tiempo suficiente para ver el feedback sin ser invasivo
    }

    /**
     * Resetear estado visual de las opciones
     */
    resetOptionsState() {
        document.querySelectorAll('.option-button').forEach(btn => {
            // Re-habilitar todas las opciones
            btn.disabled = false;
            btn.classList.remove('cursor-not-allowed', 'opacity-60', 'opacity-50');

            // Remover iconos de feedback anteriores
            const feedbackIcon = btn.querySelector('.feedback-icon');
            if (feedbackIcon) {
                feedbackIcon.remove();
            }
        });
    }

    /**
     * Avanzar a siguiente pregunta
     */
    nextQuestion() {
        if (this.answers[this.currentQuestionIndex] === undefined) {
            alert('Por favor selecciona una respuesta antes de continuar.');
            return;
        }

        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.updateQuestion();
        } else {
            this.completeAssessment();
        }
    }

    /**
     * Retroceder a pregunta anterior
     */
    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.updateQuestion();
        }
    }

    /**
     * Actualizar pregunta mostrada
     */
    updateQuestion() {
        const questionContent = document.getElementById('question-content');
        questionContent.innerHTML = this.renderQuestion();

        // Limpiar estado de feedback visual y re-habilitar opciones
        this.resetOptionsState();
        this.updateProgress();
        this.updateControls();

        // Re-configurar event listeners para las nuevas opciones
        this.setupQuestionEventListeners();
    }

    /**
     * Configurar event listeners específicos para la pregunta actual
     */
    setupQuestionEventListeners() {
        // Remover listeners anteriores si existen
        const optionButtons = this.container.querySelectorAll('.option-button');
        optionButtons.forEach((button, index) => {
            button.onclick = () => this.selectAnswer(index);
        });
    }

    /**
     * Actualizar progreso
     */
    updateProgress() {
        const currentSpan = document.getElementById('current-question');
        const progressBar = document.getElementById('progress-bar');

        if (currentSpan) currentSpan.textContent = this.currentQuestionIndex + 1;
        if (progressBar) {
            const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
            progressBar.style.width = `${progress}%`;
        }

        // Actualizar indicadores de puntos
        const indicators = document.querySelectorAll('.controls-area .w-3');
        indicators.forEach((indicator, index) => {
            indicator.className = 'w-3 h-3 rounded-full ' +
                (index < this.currentQuestionIndex ? 'bg-green-500' :
                 index === this.currentQuestionIndex ? 'bg-purple-500' : 'bg-slate-300');
        });
    }

    /**
     * Actualizar controles de navegación
     */
    updateControls() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');

        // Botón anterior
        if (prevBtn) {
            prevBtn.disabled = this.currentQuestionIndex === 0;
            prevBtn.classList.toggle('opacity-50', this.currentQuestionIndex === 0);
            prevBtn.classList.toggle('cursor-not-allowed', this.currentQuestionIndex === 0);
        }

        // Botón siguiente
        if (nextBtn) {
            if (this.currentQuestionIndex === this.questions.length - 1) {
                nextBtn.innerHTML = '<span class="mr-2">Finalizar</span> ✓';
                nextBtn.className = 'btn-success flex items-center';
            } else {
                nextBtn.innerHTML = '<span class="mr-2">Siguiente</span> →';
                nextBtn.className = 'btn-primary flex items-center';
            }

            // Habilitar solo si hay respuesta seleccionada
            const hasAnswer = this.answers[this.currentQuestionIndex] !== undefined;
            nextBtn.disabled = !hasAnswer;
            nextBtn.classList.toggle('opacity-50', !hasAnswer);
            nextBtn.classList.toggle('cursor-not-allowed', !hasAnswer);
        }
    }

    /**
     * Completar evaluación y calcular resultados
     */
    completeAssessment() {
        const results = this.calculateResults();
        this.showResults(results);

        // Guardar resultados
        localStorage.setItem('userAssessment', JSON.stringify({
            answers: this.answers,
            results: results,
            completedAt: new Date().toISOString()
        }));

        // Llamar callback
        this.onComplete(results);
    }

    /**
     * Calcular resultados de la evaluación
     */
    calculateResults() {
        let totalScore = 0;
        let subjectScores = {};

        this.questions.forEach((question, index) => {
            const answer = this.answers[index];
            const option = question.options[answer];

            if (option) {
                totalScore += option.value;

                if (!subjectScores[question.subject]) {
                    subjectScores[question.subject] = { score: 0, total: 0 };
                }
                subjectScores[question.subject].score += option.value;
                subjectScores[question.subject].total += 3; // Máximo por pregunta
            }
        });

        // Determinar nivel general
        const maxScore = this.questions.length * 3;
        const percentage = (totalScore / maxScore) * 100;

        let generalLevel = 'basico';
        if (percentage >= 70) generalLevel = 'avanzado';
        else if (percentage >= 50) generalLevel = 'intermedio';

        return {
            totalScore,
            maxScore,
            percentage: Math.round(percentage),
            generalLevel,
            subjectScores,
            recommendations: this.generateRecommendations(subjectScores, generalLevel)
        };
    }

    /**
     * Generar recomendaciones basadas en resultados
     */
    generateRecommendations(subjectScores, generalLevel) {
        const recommendations = [];

        if (generalLevel === 'basico') {
            recommendations.push('Recomendamos empezar con lecciones básicas para fortalecer los fundamentos.');
        } else if (generalLevel === 'intermedio') {
            recommendations.push('Tienes una base sólida. Puedes acceder a lecciones intermedias.');
        } else {
            recommendations.push('¡Excelente! Puedes acceder a contenido avanzado.');
        }

        // Recomendaciones por materia
        Object.keys(subjectScores).forEach(subject => {
            const score = subjectScores[subject];
            const percentage = (score.score / score.total) * 100;
            const subjectName = window.lessonManager?.subjects[subject]?.name || subject;

            if (percentage < 40) {
                recommendations.push(`En ${subjectName}: Enfócate en conceptos básicos.`);
            } else if (percentage < 70) {
                recommendations.push(`En ${subjectName}: Buen nivel, puedes avanzar a temas intermedios.`);
            } else {
                recommendations.push(`En ${subjectName}: ¡Excelente dominio! Listo para contenido avanzado.`);
            }
        });

        return recommendations;
    }

    /**
     * Mostrar resultados de la evaluación
     */
    showResults(results) {
        this.container.innerHTML = `
            <div class="results-wrapper max-w-4xl mx-auto animate-fade-in">
                <!-- Header de resultados -->
                <div class="text-center mb-8">
                    <div class="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-4xl shadow-2xl animate-bounce">
                        🎉
                    </div>
                    <h1 class="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-3">
                        ¡Evaluación Completada!
                    </h1>
                    <p class="text-slate-600 text-lg">
                        Hemos determinado tu nivel académico
                    </p>
                </div>

                <!-- Puntuación general -->
                <div class="score-card bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 mb-6 text-center">
                    <h2 class="text-2xl font-bold text-slate-800 mb-4">Tu Puntuación General</h2>
                    <div class="score-circle w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                        <div class="text-white text-center">
                            <div class="text-3xl font-bold">${results.percentage}%</div>
                            <div class="text-sm">${results.totalScore}/${results.maxScore}</div>
                        </div>
                    </div>
                    <div class="level-badge inline-block px-6 py-3 bg-gradient-to-r from-${results.generalLevel === 'avanzado' ? 'green' : results.generalLevel === 'intermedio' ? 'yellow' : 'blue'}-500 to-${results.generalLevel === 'avanzado' ? 'emerald' : results.generalLevel === 'intermedio' ? 'orange' : 'indigo'}-600 text-white rounded-2xl font-bold text-lg">
                        Nivel ${results.generalLevel.toUpperCase()}
                    </div>
                </div>

                <!-- Resultados por materia -->
                <div class="subjects-results grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                    ${Object.keys(results.subjectScores).map(subjectId => {
                        const score = results.subjectScores[subjectId];
                        const percentage = Math.round((score.score / score.total) * 100);
                        const subject = window.lessonManager?.subjects[subjectId];

                        return `
                            <div class="subject-card bg-white/80 backdrop-blur rounded-2xl p-6 border border-white/30">
                                <div class="flex items-center mb-4">
                                    <span class="text-2xl mr-3">${subject?.icon || '📚'}</span>
                                    <h3 class="font-bold text-slate-800">${subject?.name || subjectId}</h3>
                                </div>
                                <div class="progress-bar w-full bg-slate-200 rounded-full h-3 mb-2">
                                    <div class="bg-gradient-to-r from-${subject?.color || 'blue'}-500 to-${subject?.color || 'blue'}-600 h-3 rounded-full transition-all duration-1000" style="width: ${percentage}%"></div>
                                </div>
                                <div class="text-center">
                                    <span class="text-lg font-bold text-slate-800">${percentage}%</span>
                                    <span class="text-sm text-slate-500 ml-2">(${score.score}/${score.total})</span>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>

                <!-- Recomendaciones -->
                <div class="recommendations bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 mb-8">
                    <h2 class="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                        <span class="mr-3">💡</span>
                        Recomendaciones Personalizadas
                    </h2>
                    <div class="space-y-3">
                        ${results.recommendations.map(rec => `
                            <div class="flex items-start">
                                <span class="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                <p class="text-slate-700">${rec}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Selección de temas para estudiar -->
                <div class="topic-selection bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 mb-8">
                    <h2 class="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                        <span class="mr-3">🎯</span>
                        ¿Qué temas quieres estudiar con el tutor?
                    </h2>
                    <p class="text-slate-600 mb-6">Basándote en tus resultados, puedes elegir los temas que más te interesen o donde quieras mejorar:</p>

                    <!-- Temas recomendados -->
                    <div class="recommended-topics mb-8">
                        <h3 class="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                            <span class="mr-2">⭐</span>
                            Temas Recomendados para Ti
                        </h3>
                        <div id="recommended-topics-grid" class="grid md:grid-cols-2 gap-4">
                            ${this.generateRecommendedTopics(results)}
                        </div>
                    </div>

                    <!-- Todos los temas disponibles -->
                    <div class="all-topics">
                        <h3 class="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                            <span class="mr-2">📚</span>
                            Todos los Temas Disponibles
                        </h3>
                        <div id="all-topics-grid" class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            ${this.generateAllTopics()}
                        </div>
                    </div>
                </div>

                <!-- Botones de acción -->
                <div class="action-buttons text-center space-y-4">
                    <button id="start-selected-topics-btn"
                            class="btn-success text-lg px-8 py-4"
                            disabled>
                        <span class="mr-3">🚀</span>
                        Comenzar con Temas Seleccionados (<span id="selected-count">0</span>)
                    </button>
                    <div class="text-sm text-slate-500">
                        O puedes <button id="explore-all-btn" class="text-blue-600 hover:text-blue-800 underline font-medium">explorar todos los cursos disponibles</button>
                    </div>
                </div>
            </div>
        `;

        // Configurar event listeners para la selección de temas
        this.setupTopicSelectionListeners();
    }

    /**
     * Generar temas recomendados basados en resultados
     */
    generateRecommendedTopics(results) {
        const recommendations = [];

        // Analizar resultados por materia para hacer recomendaciones
        Object.keys(results.subjectScores).forEach(subjectId => {
            const score = results.subjectScores[subjectId];
            const percentage = (score.score / score.total) * 100;
            const subject = window.lessonManager?.subjects[subjectId];

            if (subject && subject.topics) {
                if (percentage < 60) {
                    // Si el score es bajo, recomendar temas básicos
                    subject.topics.slice(0, 2).forEach(topic => {
                        recommendations.push({
                            topic,
                            subject: subjectId,
                            reason: 'Fortalecer fundamentos',
                            priority: 'high'
                        });
                    });
                } else if (percentage < 80) {
                    // Si el score es medio, recomendar temas intermedios
                    subject.topics.slice(1, 3).forEach(topic => {
                        recommendations.push({
                            topic,
                            subject: subjectId,
                            reason: 'Mejorar nivel',
                            priority: 'medium'
                        });
                    });
                }
            }
        });

        return recommendations.slice(0, 6).map(rec => {
            const subject = window.lessonManager?.subjects[rec.subject];
            return `
                <div class="topic-card recommended-topic bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-4 cursor-pointer hover:shadow-lg transition-all duration-300"
                     data-topic="${rec.topic}" data-subject="${rec.subject}">
                    <div class="flex items-center mb-3">
                        <span class="text-2xl mr-3">${subject?.icon || '📚'}</span>
                        <div>
                            <h4 class="font-bold text-slate-800">${rec.topic}</h4>
                            <p class="text-sm text-slate-600">${subject?.name || 'Materia'}</p>
                        </div>
                    </div>
                    <div class="mb-3">
                        <span class="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                            ${rec.reason}
                        </span>
                        ${rec.priority === 'high' ? '<span class="inline-block px-3 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full ml-2">Alta prioridad</span>' : ''}
                    </div>
                    <div class="text-center">
                        <span class="topic-selector w-5 h-5 border-2 border-blue-400 rounded-full inline-block transition-all duration-200"></span>
                    </div>
                </div>
            `;
        }).join('');
    }

    /**
     * Generar todos los temas disponibles
     */
    generateAllTopics() {
        const allTopics = [];

        if (window.lessonManager?.subjects) {
            Object.values(window.lessonManager.subjects).forEach(subject => {
                if (subject.topics) {
                    subject.topics.forEach(topic => {
                        allTopics.push({
                            topic,
                            subject: subject.id,
                            subjectName: subject.name,
                            icon: subject.icon,
                            color: subject.color
                        });
                    });
                }
            });
        }

        return allTopics.map(item => `
            <div class="topic-card all-topic bg-white border border-slate-200 rounded-xl p-4 cursor-pointer hover:shadow-md transition-all duration-300"
                 data-topic="${item.topic}" data-subject="${item.subject}">
                <div class="flex items-center mb-3">
                    <span class="text-lg mr-3">${item.icon}</span>
                    <div class="flex-1">
                        <h4 class="font-medium text-slate-800 text-sm">${item.topic}</h4>
                        <p class="text-xs text-slate-500">${item.subjectName}</p>
                    </div>
                </div>
                <div class="text-center">
                    <span class="topic-selector w-4 h-4 border-2 border-slate-400 rounded-full inline-block transition-all duration-200"></span>
                </div>
            </div>
        `).join('');
    }

    /**
     * Configurar event listeners para selección de temas
     */
    setupTopicSelectionListeners() {
        let selectedTopics = new Set();

        // Event delegation para selección de temas
        this.container.addEventListener('click', (e) => {
            const topicCard = e.target.closest('.topic-card');
            if (topicCard) {
                const topic = topicCard.getAttribute('data-topic');
                const subject = topicCard.getAttribute('data-subject');
                const selector = topicCard.querySelector('.topic-selector');

                if (selectedTopics.has(`${subject}:${topic}`)) {
                    // Deseleccionar
                    selectedTopics.delete(`${subject}:${topic}`);
                    topicCard.classList.remove('selected');
                    selector.style.backgroundColor = '';
                    selector.style.borderColor = topicCard.classList.contains('recommended-topic') ? '#60a5fa' : '#94a3b8';
                } else {
                    // Seleccionar
                    selectedTopics.add(`${subject}:${topic}`);
                    topicCard.classList.add('selected');
                    selector.style.backgroundColor = '#10b981';
                    selector.style.borderColor = '#10b981';
                }

                this.updateSelectedCount(selectedTopics.size);
            }
        });

        // Botón para comenzar con temas seleccionados
        const startBtn = this.container.querySelector('#start-selected-topics-btn');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                if (selectedTopics.size > 0) {
                    this.startSelectedTopics(Array.from(selectedTopics));
                }
            });
        }

        // Botón para explorar todos los cursos
        const exploreBtn = this.container.querySelector('#explore-all-btn');
        if (exploreBtn) {
            exploreBtn.addEventListener('click', () => this.continueToLearning());
        }
    }

    /**
     * Actualizar contador de temas seleccionados
     */
    updateSelectedCount(count) {
        const countSpan = this.container.querySelector('#selected-count');
        const startBtn = this.container.querySelector('#start-selected-topics-btn');

        if (countSpan) countSpan.textContent = count;
        if (startBtn) {
            startBtn.disabled = count === 0;
            startBtn.classList.toggle('opacity-50', count === 0);
            startBtn.classList.toggle('cursor-not-allowed', count === 0);
        }
    }

    /**
     * Iniciar estudio con temas seleccionados
     */
    startSelectedTopics(selectedTopics) {
        // Guardar temas seleccionados
        const topicsData = selectedTopics.map(item => {
            const [subject, topic] = item.split(':');
            return { subject, topic };
        });

        localStorage.setItem('selectedTopicsForStudy', JSON.stringify(topicsData));
        localStorage.setItem('lastEvaluationCompleted', new Date().toISOString());

        console.log('LevelAssessment - startSelectedTopics: Temas seleccionados guardados');

        // Mostrar modal de confirmación
        this.showTopicSelectionConfirmation(topicsData);
    }

    /**
     * Mostrar confirmación de temas seleccionados
     */
    showTopicSelectionConfirmation(topicsData) {
        this.container.innerHTML = `
            <div class="confirmation-wrapper max-w-4xl mx-auto animate-fade-in">
                <div class="text-center mb-8">
                    <div class="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-4xl shadow-2xl animate-bounce">
                        ✅
                    </div>
                    <h1 class="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-3">
                        ¡Temas Seleccionados!
                    </h1>
                    <p class="text-slate-600 text-lg">
                        Has seleccionado ${topicsData.length} tema${topicsData.length !== 1 ? 's' : ''} para estudiar
                    </p>
                </div>

                <!-- Lista de temas seleccionados -->
                <div class="selected-topics-summary bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 mb-8">
                    <h2 class="text-2xl font-bold text-slate-800 mb-6 text-center">Tus Temas de Estudio</h2>
                    <div class="grid md:grid-cols-2 gap-4">
                        ${topicsData.map(item => {
                            const subject = window.lessonManager?.subjects[item.subject];
                            return `
                                <div class="topic-summary bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-4 border border-slate-200">
                                    <div class="flex items-center">
                                        <span class="text-2xl mr-4">${subject?.icon || '📚'}</span>
                                        <div>
                                            <h3 class="font-bold text-slate-800">${item.topic}</h3>
                                            <p class="text-sm text-slate-600">${subject?.name || 'Materia'}</p>
                                        </div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <!-- Próximos pasos -->
                <div class="next-steps bg-blue-50 rounded-2xl p-6 mb-8 border border-blue-200">
                    <h3 class="text-lg font-bold text-blue-800 mb-4 flex items-center">
                        <span class="mr-2">📋</span>
                        Próximos Pasos
                    </h3>
                    <div class="space-y-2 text-blue-700">
                        <p>✓ Accede al dashboard principal</p>
                        <p>✓ Ve a la sección de cada materia</p>
                        <p>✓ Selecciona el tema que quieres estudiar</p>
                        <p>✓ Inicia tu tutoría personalizada con IA</p>
                    </div>
                </div>

                <!-- Botón para continuar -->
                <div class="text-center">
                    <button id="go-to-dashboard-btn" class="btn-success text-lg px-8 py-4">
                        <span class="mr-3">🚀</span>
                        Ir al Dashboard
                    </button>
                </div>
            </div>
        `;

        // Event listener para ir al dashboard
        const dashboardBtn = this.container.querySelector('#go-to-dashboard-btn');
        if (dashboardBtn) {
            dashboardBtn.addEventListener('click', () => this.continueToLearning());
        }
    }

    /**
     * Continuar al aprendizaje después de la evaluación
     */
    continueToLearning() {
        // Evaluación completada - guardar resultados para referencia futura
        localStorage.setItem('lastEvaluationCompleted', new Date().toISOString());

        console.log('LevelAssessment - Evaluación completada, regresando al dashboard');

        // Redirigir al dashboard principal
        if (window.dashboardManager) {
            window.dashboardManager.navigateTo('inicio');
        } else {
            // Fallback si no está disponible el dashboardManager
            window.location.hash = '#inicio';
        }
    }

    /**
     * Iniciar temporizador de evaluación
     */
    startTimer() {
        let timeLeft = 15 * 60; // 15 minutos en segundos

        const timer = setInterval(() => {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;

            const timerElement = document.getElementById('timer');
            if (timerElement) {
                timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

                // Cambiar color cuando quede poco tiempo
                if (timeLeft <= 300) { // 5 minutos
                    timerElement.classList.add('text-red-500');
                }
            }

            if (timeLeft <= 0) {
                clearInterval(timer);
                this.completeAssessment();
            }

            timeLeft--;
        }, 1000);
    }

    /**
     * Mezclar array (Fisher-Yates shuffle)
     */
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
}

// Exportar para uso global
window.LevelAssessment = LevelAssessment;

// Exportar para módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LevelAssessment;
}