// Sistema de Quiz/Exámenes modular
class QuizSystem {
    constructor() {
        this.quizState = {};
        this.quizModalContainer = document.getElementById('quiz-modal-container');
        if (!this.quizModalContainer) {
            console.warn('Quiz modal container not found - quiz functionality may not work');
        }
    }

    // Inicializar quiz para una materia
    startQuiz(subjectId, questions) {
        if (!questions || questions.length === 0) {
            alert('No hay preguntas disponibles para este curso.');
            return;
        }

        this.quizState = {
            subject: subjectId,
            questions: [...questions],
            currentIndex: 0,
            score: 0,
            failedTopics: []
        };
        
        this.displayQuizQuestion();
    }

    // Mostrar pregunta actual
    displayQuizQuestion() {
        if (!this.quizModalContainer) {
            console.error('Quiz modal container not available');
            return;
        }

        if (this.quizState.currentIndex >= this.quizState.questions.length) {
            this.showQuizResults();
            return;
        }

        const question = this.quizState.questions[this.quizState.currentIndex];
        const answersHtml = question.a.map((answer, index) =>
            `<button data-index="${index}" class="answer-btn w-full text-left p-4 my-2 bg-slate-200 rounded-lg hover:bg-slate-300 transition-colors">${answer.text}</button>`
        ).join('');

        this.quizModalContainer.innerHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in z-50">
                <div class="bg-white rounded-xl shadow-2xl w-full max-w-2xl animate-fade-in">
                    <div class="p-8 relative">
                        <button id="close-quiz-btn" class="absolute top-4 right-5 text-slate-500 hover:text-slate-800 text-4xl font-light">&times;</button>
                        <div class="mb-6">
                            <div class="flex items-center justify-between mb-4">
                                <h2 class="text-2xl font-bold text-slate-800">Pregunta ${this.quizState.currentIndex + 1}</h2>
                                <span class="text-sm text-slate-500">${this.quizState.currentIndex + 1} de ${this.quizState.questions.length}</span>
                            </div>
                            <div class="w-full bg-slate-200 rounded-full h-2 mb-4">
                                <div class="bg-blue-500 h-2 rounded-full transition-all duration-300" style="width: ${((this.quizState.currentIndex + 1) / this.quizState.questions.length) * 100}%"></div>
                            </div>
                        </div>
                        <h3 class="text-xl mb-6 text-slate-700 leading-relaxed">${question.q}</h3>
                        <div class="grid grid-cols-1 gap-3">${answersHtml}</div>
                        <div class="mt-6 text-center">
                            <span class="text-xs text-slate-400">Tema: ${question.topicName}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Event listeners
        document.getElementById('close-quiz-btn').addEventListener('click', () => {
            this.quizModalContainer.innerHTML = '';
        });

        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleAnswer(e));
        });
    }

    // Manejar respuesta seleccionada
    handleAnswer(event) {
        const selectedIndex = parseInt(event.target.getAttribute('data-index'));
        const question = this.quizState.questions[this.quizState.currentIndex];
        const selectedAnswer = question.a[selectedIndex];
        
        // Verificar si es correcta
        if (selectedAnswer.correct) {
            this.quizState.score++;
            event.target.classList.add('bg-green-200', 'border-green-400');
        } else {
            // Agregar a temas fallados
            if (!this.quizState.failedTopics.find(t => t.topicName === question.topicName)) {
                this.quizState.failedTopics.push({
                    topicName: question.topicName,
                    subject: this.quizState.subject
                });
            }
            event.target.classList.add('bg-red-200', 'border-red-400');
            
            // Mostrar respuesta correcta
            document.querySelectorAll('.answer-btn').forEach((btn, index) => {
                if (question.a[index].correct) {
                    btn.classList.add('bg-green-200', 'border-green-400');
                }
            });
        }

        // Deshabilitar todos los botones
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.disabled = true;
            btn.classList.add('cursor-not-allowed');
        });

        // Continuar al siguiente después de un delay
        setTimeout(() => {
            this.quizState.currentIndex++;
            this.displayQuizQuestion();
        }, 1500);
    }

    // Mostrar resultados del quiz
    showQuizResults() {
        const percentage = Math.round((this.quizState.score / this.quizState.questions.length) * 100);
        const passed = percentage >= 70;

        // Guardar examen en el historial
        this.saveExamToHistory(percentage, passed);

        // Actualizar temas asignados del usuario
        if (this.quizState.failedTopics.length > 0 && window.currentUser) {
            this.quizState.failedTopics.forEach(failedTopic => {
                const existingTopic = window.currentUser.assignedTopics.find(t => t.topicName === failedTopic.topicName);
                if (!existingTopic) {
                    window.currentUser.assignedTopics.push({
                        topicName: failedTopic.topicName,
                        subject: failedTopic.subject,
                        status: 'pendiente'
                    });
                }
            });

            // Guardar cambios
            if (window.saveCurrentUser) {
                window.saveCurrentUser();
            }
        }

        const resultsHtml = `
            <div class="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in z-50">
                <div class="bg-white rounded-xl shadow-2xl w-full max-w-2xl animate-fade-in">
                    <div class="p-8 text-center">
                        <div class="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center text-4xl ${passed ? 'bg-green-100' : 'bg-orange-100'}">
                            ${passed ? '🎉' : '📚'}
                        </div>
                        <h2 class="text-3xl font-bold mb-4 ${passed ? 'text-green-600' : 'text-orange-600'}">
                            ${passed ? '¡Excelente trabajo!' : '¡Sigue practicando!'}
                        </h2>
                        <p class="text-xl mb-6 text-slate-600">
                            Obtuviste ${this.quizState.score} de ${this.quizState.questions.length} respuestas correctas
                        </p>
                        <div class="text-4xl font-bold mb-6 ${passed ? 'text-green-600' : 'text-orange-600'}">
                            ${percentage}%
                        </div>
                        
                        ${this.quizState.failedTopics.length > 0 ? `
                            <div class="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6 text-left">
                                <h3 class="font-semibold text-blue-800 mb-2">📝 Temas recomendados para repasar:</h3>
                                <ul class="text-blue-700 space-y-1">
                                    ${this.quizState.failedTopics.map(topic => `<li>• ${topic.topicName}</li>`).join('')}
                                </ul>
                                <p class="text-blue-600 mt-3 text-sm">💡 Estos temas han sido agregados a tu plan de estudio personalizado</p>
                            </div>
                        ` : ''}
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            ${this.quizState.failedTopics.length > 0 ? `
                                <button id="meet-tutor-btn" class="bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-3 px-6 rounded-xl hover:from-purple-600 hover:to-pink-700 transition-all transform hover:scale-105">
                                    <span class="mr-2">🎓</span> Conocer a mi Tutor
                                </button>
                            ` : ''}
                            <button id="view-topics-btn" class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 px-6 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all transform hover:scale-105">
                                <span class="mr-2">📚</span> Ver Mis Temas
                            </button>
                            <button id="try-another-btn" class="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-6 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105">
                                <span class="mr-2">🔄</span> Otro Examen
                            </button>
                            <button id="view-progress-btn" class="bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold py-3 px-6 rounded-xl hover:from-orange-600 hover:to-amber-700 transition-all transform hover:scale-105">
                                <span class="mr-2">📊</span> Mi Progreso
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.quizModalContainer.innerHTML = resultsHtml;
        this.attachResultsEventListeners();
    }

    // Event listeners para los resultados
    attachResultsEventListeners() {
        const meetTutorBtn = document.getElementById('meet-tutor-btn');
        const viewTopicsBtn = document.getElementById('view-topics-btn');
        const tryAnotherBtn = document.getElementById('try-another-btn');
        const viewProgressBtn = document.getElementById('view-progress-btn');
        
        if (meetTutorBtn) {
            meetTutorBtn.addEventListener('click', () => {
                this.quizModalContainer.innerHTML = '';
                if (window.showTutorChat) {
                    window.showTutorChat(this.quizState.subject, this.quizState.failedTopics);
                }
            });
        }
        
        if (viewTopicsBtn) {
            viewTopicsBtn.addEventListener('click', () => {
                this.quizModalContainer.innerHTML = '';
                window.location.hash = '#temas';
            });
        }
        
        if (tryAnotherBtn) {
            tryAnotherBtn.addEventListener('click', () => {
                this.quizModalContainer.innerHTML = '';
                window.location.hash = '#inicio';
            });
        }
        
        if (viewProgressBtn) {
            viewProgressBtn.addEventListener('click', () => {
                this.quizModalContainer.innerHTML = '';
                window.location.hash = '#perfil';
            });
        }
    }

    // Limpiar modal
    closeQuiz() {
        this.quizModalContainer.innerHTML = '';
        this.quizState = {};
    }

    // Guardar examen en el historial
    saveExamToHistory(percentage, passed) {
        const examResult = {
            id: Date.now(), // ID único basado en timestamp
            subject: this.quizState.subject,
            subjectName: this.getSubjectName(this.quizState.subject),
            date: new Date().toISOString(),
            score: this.quizState.score,
            totalQuestions: this.quizState.questions.length,
            percentage: percentage,
            passed: passed,
            failedTopics: [...this.quizState.failedTopics],
            duration: this.calculateDuration(), // Duración estimada
            status: passed ? 'aprobado' : 'reprobado'
        };

        // Obtener historial existente
        const existingHistory = JSON.parse(localStorage.getItem('examHistory') || '[]');

        // Agregar nuevo examen al historial
        existingHistory.push(examResult);

        // Guardar historial actualizado
        localStorage.setItem('examHistory', JSON.stringify(existingHistory));

        console.log('Examen guardado en historial:', examResult);
    }

    // Obtener nombre de la materia
    getSubjectName(subjectId) {
        const subjects = {
            matematicas: 'Matemáticas',
            fisica: 'Física',
            ingles: 'Inglés',
            historia: 'Historia',
            comunicacion: 'Comunicación',
            civica: 'Cívica'
        };
        return subjects[subjectId] || subjectId;
    }

    // Calcular duración estimada del examen
    calculateDuration() {
        const estimatedTimePerQuestion = 2; // 2 minutos por pregunta
        return this.quizState.questions.length * estimatedTimePerQuestion;
    }

    // Método estático para obtener historial de exámenes
    static getExamHistory() {
        return JSON.parse(localStorage.getItem('examHistory') || '[]');
    }

    // Método estático para limpiar historial (útil para desarrollo)
    static clearExamHistory() {
        localStorage.removeItem('examHistory');
    }
}

// Instancia global del sistema de quiz
window.quizSystem = new QuizSystem();

// Exportar para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuizSystem;
}