/**
 * DashboardManager - Módulo principal para gestionar el dashboard
 */
class DashboardManager {
    constructor() {
        this.currentView = 'inicio';
        this.tutorChat = null;
        this.lessonManager = null;
        this.currentUser = null;

        this.init();
    }

    async init() {
        // Esperar a que LessonManager esté listo
        if (window.lessonManager) {
            this.lessonManager = window.lessonManager;
            await this.waitForManagerReady();
        }

        this.setupEventListeners();
        this.handleHashChange();
    }

    async waitForManagerReady() {
        while (!this.lessonManager.isReady()) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }

    setupEventListeners() {
        // Escuchar cambios en el hash de la URL
        window.addEventListener('hashchange', () => this.handleHashChange());

        // Event delegation para enlaces del sidebar
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-route]')) {
                e.preventDefault();
                const route = e.target.getAttribute('data-route');
                this.navigateTo(route);
            }
        });

        // Logout
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.logout();
            });
        }
    }

    handleHashChange() {
        const hash = window.location.hash.slice(1); // Remover #
        this.routeHandler(hash);
    }

    routeHandler(route) {
        const [view, ...params] = route.split('/');

        // Debug: log del estado de evaluación
        console.log('RouteHandler - hasCompletedAssessment:', this.hasCompletedAssessment(), 'view:', view);

        // SISTEMA SIMPLIFICADO: La evaluación inicial ahora es opcional
        // Los usuarios pueden acceder directamente a cualquier sección
        console.log('Sistema simplificado - evaluación opcional activado');

        // Actualizar sidebar activo
        this.updateActiveSidebar(view);

        switch (view) {
            case '':
            case 'inicio':
                console.log('Mostrando dashboard principal - evaluación opcional');
                this.showInicio();
                break;
            case 'evaluacion':
                this.showAssessment();
                break;
            case 'tutor':
                if (params.length > 0) {
                    const topicName = decodeURIComponent(params[0]);
                    this.showTutor(topicName);
                }
                break;
            case 'perfil':
                this.showPerfil();
                break;
            case 'temas':
                this.showTemas();
                break;
            case 'examenes':
                this.showExamenes();
                break;
            case 'exam':
                if (params.length > 0) {
                    this.showExam(params[0]);
                }
                break;
            default:
                this.show404();
        }
    }

    updateActiveSidebar(view) {
        // Remover clase activa de todos los enlaces
        document.querySelectorAll('.sidebar-link').forEach(link => {
            link.classList.remove('active');
        });

        // Agregar clase activa al enlace correspondiente
        const activeLink = document.querySelector(`[href="#${view}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    /**
     * Verificar si el usuario ha realizado alguna evaluación (opcional)
     */
    hasCompletedAssessment() {
        // Ahora es solo informativo - no bloquea el acceso
        const hasData = localStorage.getItem('lastEvaluationCompleted') !== null;
        console.log('DashboardManager - Usuario tiene evaluaciones previas:', hasData);
        return hasData;
    }

    /**
     * Mostrar evaluación de nivel inicial
     */
    showAssessment() {
        this.currentView = 'evaluacion';
        this.updatePageTitle('Evaluación de Nivel');

        const mainContent = document.getElementById('main-dashboard-content');
        if (!mainContent) return;

        mainContent.innerHTML = `
            <div id="assessment-container" class="w-full animate-fade-in">
                <!-- El componente LevelAssessment se cargará aquí -->
            </div>
        `;

        // Inicializar evaluación
        setTimeout(() => {
            const container = document.getElementById('assessment-container');
            if (container && window.LevelAssessment) {
                this.levelAssessment = new window.LevelAssessment({
                    container: container,
                    onComplete: (results) => {
                        // Cuando se complete la evaluación, ir al inicio
                        setTimeout(() => {
                            this.navigateTo('inicio');
                        }, 3000);
                    }
                });
            }
        }, 100);
    }

    showInicio() {
        this.currentView = 'inicio';
        this.updatePageTitle('Cursos Disponibles');

        const mainContent = document.getElementById('main-dashboard-content');
        if (!mainContent) return;

        const subjects = Object.values(this.lessonManager.subjects);

        mainContent.innerHTML = `
            ${this.renderEvaluationSection()}

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                ${subjects.map(subject => `
                    <div class="card hover:scale-105 transition-transform duration-300">
                        <div class="card-body">
                            <div class="text-center">
                                <div class="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-${subject.color}-400 to-${subject.color}-600 rounded-2xl flex items-center justify-center text-3xl">
                                    ${subject.icon}
                                </div>
                                <h3 class="text-xl font-bold text-slate-800 mb-2">${subject.name}</h3>
                                <p class="text-slate-600 mb-4">Explora los temas de ${subject.name.toLowerCase()}</p>
                                <div class="space-y-2">
                                    <button onclick="dashboardManager.showSubjectOptions('${subject.id}')"
                                            class="btn-primary w-full">
                                        <span class="mr-2">📚</span>
                                        Ver Temas
                                    </button>
                                    <button onclick="dashboardManager.startSubjectAssessment('${subject.id}')"
                                            class="btn-secondary w-full text-sm">
                                        <span class="mr-2">🎯</span>
                                        Evaluación de Nivel
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    /**
     * Iniciar evaluación específica de una materia
     */
    startSubjectAssessment(subjectId) {
        const subject = this.lessonManager.getSubjectById(subjectId);
        if (!subject) return;

        this.currentView = 'evaluacion-materia';
        this.updatePageTitle(`Evaluación de ${subject.name}`);

        const mainContent = document.getElementById('main-dashboard-content');
        if (!mainContent) return;

        mainContent.innerHTML = `
            <div id="subject-assessment-container" class="w-full animate-fade-in">
                <!-- El componente SubjectAssessment se cargará aquí -->
            </div>
        `;

        // Inicializar evaluación de materia
        setTimeout(() => {
            const container = document.getElementById('subject-assessment-container');
            if (container && window.LevelAssessment) {
                this.subjectAssessment = new window.LevelAssessment({
                    container: container,
                    subjectFilter: subjectId, // Filtrar solo preguntas de esta materia
                    onComplete: (results) => {
                        // Cuando se complete, mostrar resultados y regresar
                        setTimeout(() => {
                            this.showSubjectOptions(subjectId);
                        }, 3000);
                    }
                });
            }
        }, 100);
    }

    showSubjectOptions(subjectId) {
        const subject = this.lessonManager.getSubjectById(subjectId);
        if (!subject) return;

        this.updatePageTitle(`${subject.name} - ${subject.icon}`);

        const mainContent = document.getElementById('main-dashboard-content');
        mainContent.innerHTML = `
            <div class="max-w-4xl mx-auto animate-fade-in">
                <div class="card">
                    <div class="card-header text-center">
                        <div class="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-${subject.color}-500 to-${subject.color}-600 rounded-2xl flex items-center justify-center text-4xl">
                            ${subject.icon}
                        </div>
                        <h1 class="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                            ${subject.name}
                        </h1>
                        <p class="text-slate-600 mt-2">Selecciona un tema para comenzar tu tutoría personalizada</p>
                    </div>
                    <div class="card-body">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            ${subject.topics.map(topic => `
                                <div class="option-button" onclick="dashboardManager.navigateTo('tutor/${encodeURIComponent(topic)}')">
                                    <div class="flex items-center">
                                        <span class="w-8 h-8 bg-${subject.color}-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                                            📖
                                        </span>
                                        <div class="flex-1">
                                            <div class="font-medium text-slate-800">${topic}</div>
                                            <div class="text-sm text-slate-500">Lección interactiva con tutor IA</div>
                                        </div>
                                        <div class="ml-2 text-slate-400">
                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>

                        <div class="mt-8 text-center">
                            <button onclick="dashboardManager.showExam('${subject.id}')"
                                    class="btn-success">
                                <span class="mr-2">📝</span>
                                Ir Directamente al Examen
                            </button>
                        </div>

                        <div class="mt-6 pt-4 border-t border-slate-200">
                            <button onclick="dashboardManager.navigateTo('inicio')"
                                    class="btn-ghost">
                                <span class="mr-1">←</span> Volver a Cursos
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    showTutor(topicName) {
        this.currentView = 'tutor';
        this.updatePageTitle(`${topicName} - Tutoría IA`);

        const lessonData = this.lessonManager.getLessonByTopic(topicName);
        if (!lessonData) {
            this.showError(`Lección "${topicName}" no encontrada`);
            return;
        }

        const tutorProfile = this.lessonManager.getTutorBySubject(lessonData.subject);

        const mainContent = document.getElementById('main-dashboard-content');
        mainContent.innerHTML = `
            <div class="animate-fade-in">
                <!-- Breadcrumb -->
                <div class="mb-6">
                    <nav class="flex items-center space-x-2 text-sm text-slate-600">
                        <a href="#inicio" class="hover:text-slate-800">Cursos</a>
                        <span>›</span>
                        <a href="#inicio" class="hover:text-slate-800">${this.lessonManager.getSubjectById(lessonData.subject)?.name}</a>
                        <span>›</span>
                        <span class="text-slate-800 font-medium">${topicName}</span>
                    </nav>
                </div>

                <!-- Container del chat -->
                <div id="tutor-chat-container"></div>

                <!-- Controles de navegación -->
                <div class="mt-6 flex justify-between items-center">
                    <button onclick="history.back()" class="btn-ghost">
                        <span class="mr-1">←</span> Volver
                    </button>
                    <button onclick="dashboardManager.showExam('${lessonData.subject}')"
                            class="btn-success">
                        <span class="mr-2">📝</span> Ir al Examen
                    </button>
                </div>
            </div>
        `;

        // Inicializar el chat del tutor
        setTimeout(() => {
            const container = document.getElementById('tutor-chat-container');
            if (container && window.TutorChat) {
                this.tutorChat = new window.TutorChat({
                    container: container,
                    onComplete: () => {
                        // Redirigir al examen al completar la lección
                        this.showExam(lessonData.subject);
                    }
                });

                this.tutorChat.startLesson(lessonData, tutorProfile);
            }
        }, 100);
    }

    showPerfil() {
        this.currentView = 'perfil';
        this.updatePageTitle('Mi Perfil');

        const mainContent = document.getElementById('main-dashboard-content');

        // Calcular estadísticas del usuario
        const totalTopics = 0; // Por implementar con datos reales
        const completedTopics = 0; // Por implementar con datos reales
        const completionRate = 0; // Por implementar con datos reales
        const studiedSubjects = Object.values(this.lessonManager.subjects).slice(0, 3); // Ejemplo

        // Calcular clasificación por grado escolar basado en evaluación
        const gradeClassification = this.calculateGradeClassification();

        mainContent.innerHTML = `
            <div class="max-w-6xl mx-auto">
                <!-- Header del perfil -->
                <div class="text-center mb-10 animate-fade-in">
                    <div class="relative inline-block">
                        <div class="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-6xl shadow-2xl animate-pulse relative overflow-hidden">
                            <div class="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full"></div>
                            <span class="relative z-10 text-white">👨‍🎓</span>
                        </div>
                        <div class="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg animate-bounce">
                            ✓
                        </div>
                    </div>
                    <h1 class="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                        ${this.currentUser?.name || 'Usuario'}
                    </h1>
                    <p class="text-lg text-slate-600">Estudiante de Tutor Pro</p>

                    <!-- Clasificación por grado escolar -->
                    ${gradeClassification.hasEvaluation ? `
                        <div class="mt-4 space-y-2">
                            <div class="inline-flex items-center px-6 py-3 ${gradeClassification.bgColor} ${gradeClassification.textColor} rounded-2xl font-bold text-lg shadow-lg">
                                <span class="text-2xl mr-3">${gradeClassification.icon}</span>
                                ${gradeClassification.message}
                            </div>
                            <div class="text-sm text-slate-600 mt-2">
                                Basado en tu evaluación: ${gradeClassification.percentage}% de respuestas correctas
                            </div>
                        </div>
                    ` : `
                        <div class="mt-4 inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                            <span class="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                            Activo en la plataforma
                        </div>
                    `}
                </div>

                <!-- Estadísticas principales -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                    <div class="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 p-6 rounded-2xl border border-blue-200/30 text-center animate-fade-in" style="animation-delay: 0.1s">
                        <div class="text-3xl font-bold text-blue-600">${totalTopics}</div>
                        <div class="text-sm text-slate-600 mt-1">Temas Asignados</div>
                    </div>
                    <div class="bg-gradient-to-r from-green-500/10 to-emerald-500/10 p-6 rounded-2xl border border-green-200/30 text-center animate-fade-in" style="animation-delay: 0.2s">
                        <div class="text-3xl font-bold text-green-600">${completedTopics}</div>
                        <div class="text-sm text-slate-600 mt-1">Completados</div>
                    </div>
                    <div class="bg-gradient-to-r from-indigo-500/10 to-slate-500/10 p-6 rounded-2xl border border-indigo-200/30 text-center animate-fade-in" style="animation-delay: 0.3s">
                        <div class="text-3xl font-bold text-indigo-600">${completionRate}%</div>
                        <div class="text-sm text-slate-600 mt-1">Progreso</div>
                    </div>
                    <div class="bg-gradient-to-r from-slate-500/10 to-blue-500/10 p-6 rounded-2xl border border-slate-200/30 text-center animate-fade-in" style="animation-delay: 0.4s">
                        <div class="text-3xl font-bold text-slate-600">${studiedSubjects.length}</div>
                        <div class="text-sm text-slate-600 mt-1">Materias</div>
                    </div>
                </div>

                <!-- Información personal y progreso -->
                <div class="grid md:grid-cols-2 gap-8">
                    <!-- Información personal -->
                    <div class="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 animate-fade-in" style="animation-delay: 0.5s">
                        <div class="flex items-center mb-6">
                            <div class="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white text-xl mr-4">
                                📋
                            </div>
                            <h2 class="text-2xl font-bold text-slate-800">Información Personal</h2>
                        </div>
                        <div class="space-y-4">
                            <div class="flex items-center p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
                                <div class="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mr-4">
                                    👤
                                </div>
                                <div>
                                    <div class="text-sm text-slate-500">Nombre completo</div>
                                    <div class="font-semibold text-slate-800">${this.currentUser?.name || 'Usuario'}</div>
                                </div>
                            </div>
                            <div class="flex items-center p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
                                <div class="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mr-4">
                                    🆔
                                </div>
                                <div>
                                    <div class="text-sm text-slate-500">DNI</div>
                                    <div class="font-semibold text-slate-800">${this.currentUser?.dni || 'No especificado'}</div>
                                </div>
                            </div>
                            <div class="flex items-center p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
                                <div class="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mr-4">
                                    📧
                                </div>
                                <div>
                                    <div class="text-sm text-slate-500">Correo electrónico</div>
                                    <div class="font-semibold text-slate-800">${this.currentUser?.email || 'usuario@ejemplo.com'}</div>
                                </div>
                            </div>
                            <div class="flex items-center p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
                                <div class="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 mr-4">
                                    📅
                                </div>
                                <div>
                                    <div class="text-sm text-slate-500">Fecha de registro</div>
                                    <div class="font-semibold text-slate-800">${new Date().toLocaleDateString('es')}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Progreso por materias -->
                    <div class="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 animate-fade-in" style="animation-delay: 0.6s">
                        <div class="flex items-center mb-6">
                            <div class="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white text-xl mr-4">
                                📊
                            </div>
                            <h2 class="text-2xl font-bold text-slate-800">Progreso por Materias</h2>
                        </div>
                        <div class="space-y-4">
                            ${studiedSubjects.map((subject, index) => {
                                const progress = this.getSubjectProgress(subject.id);
                                return `
                                <div class="p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors animate-fade-in" style="animation-delay: ${0.7 + index * 0.1}s">
                                    <div class="flex items-center justify-between mb-2">
                                        <div class="flex items-center">
                                            <span class="text-2xl mr-3">${subject.icon}</span>
                                            <div>
                                                <div class="font-semibold text-slate-800">${subject.name}</div>
                                                <div class="text-sm text-slate-500">${progress.completedTopics} de ${progress.totalTopics} temas completados</div>
                                                <div class="text-xs text-slate-400 mt-1">${progress.status}</div>
                                            </div>
                                        </div>
                                        <div class="text-right">
                                            <div class="text-lg font-bold text-slate-800">${progress.percentage}%</div>
                                            <div class="text-xs text-slate-500">Completado</div>
                                        </div>
                                    </div>
                                    <div class="w-full bg-slate-200 rounded-full h-3">
                                        <div class="bg-gradient-to-r from-${subject.color}-500 to-${subject.color}-600 h-3 rounded-full transition-all duration-500" style="width: ${progress.percentage}%"></div>
                                    </div>
                                    ${progress.percentage >= 70 ? `
                                        <div class="mt-2 text-xs text-green-600 font-semibold">
                                            ✅ ¡Bien hecho! Sigue así
                                        </div>
                                    ` : progress.percentage >= 25 ? `
                                        <div class="mt-2 text-xs text-yellow-600 font-semibold">
                                            📈 En progreso - Continúa estudiando
                                        </div>
                                    ` : `
                                        <div class="mt-2 text-xs text-blue-600 font-semibold">
                                            🚀 ¡Comienza tu aprendizaje!
                                        </div>
                                    `}
                                </div>
                            `;
                            }).join('')}
                        </div>

                        <!-- Botón de acción -->
                        <div class="mt-6 text-center">
                            <button onclick="dashboardManager.navigateTo('inicio')" class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 transform hover:scale-105">
                                <span class="mr-2">🎯</span>
                                Comenzar Aprendizaje
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    showTemas() {
        this.currentView = 'temas';
        this.updatePageTitle('Temas por Repasar');

        const mainContent = document.getElementById('main-dashboard-content');
        const temasRepasar = this.getTemasParaRepasar();

        if (temasRepasar.length === 0) {
            // No hay temas para repasar
            mainContent.innerHTML = `
                <div class="max-w-4xl mx-auto animate-fade-in">
                    <div class="card">
                        <div class="card-header text-center">
                            <h1 class="text-3xl font-bold text-slate-800">📚 Temas por Repasar</h1>
                            <p class="text-slate-600 mt-2">Repasa los temas que necesitas fortalecer</p>
                        </div>
                        <div class="card-body">
                            <div class="text-center py-12">
                                <div class="text-6xl mb-4">🎉</div>
                                <h3 class="text-xl font-semibold text-slate-700 mb-2">¡Excelente!</h3>
                                <p class="text-slate-600 mb-6">
                                    ${localStorage.getItem('lastEvaluationCompleted') ?
                                        'No tienes temas pendientes por repasar. ¡Has demostrado buen dominio!' :
                                        'Completa una evaluación para identificar temas a repasar.'}
                                </p>
                                <button onclick="dashboardManager.navigateTo('${localStorage.getItem('lastEvaluationCompleted') ? 'inicio' : 'evaluacion'}')" class="btn-primary">
                                    <span class="mr-2">${localStorage.getItem('lastEvaluationCompleted') ? '🎯' : '📊'}</span>
                                    ${localStorage.getItem('lastEvaluationCompleted') ? 'Explorar Cursos' : 'Realizar Evaluación'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            // Mostrar temas para repasar
            mainContent.innerHTML = `
                <div class="max-w-6xl mx-auto animate-fade-in">
                    <!-- Header -->
                    <div class="bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl p-8 text-white mb-8">
                        <div class="flex items-center justify-between">
                            <div>
                                <h1 class="text-4xl font-bold mb-2">📚 Temas por Repasar</h1>
                                <p class="text-orange-100 text-lg">Basado en tu última evaluación - ${temasRepasar.length} tema${temasRepasar.length !== 1 ? 's' : ''} identificado${temasRepasar.length !== 1 ? 's' : ''}</p>
                            </div>
                            <div class="text-6xl opacity-50 hidden md:block">🎯</div>
                        </div>
                    </div>

                    <!-- Temas para repasar -->
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        ${temasRepasar.map(tema => {
                            const subject = window.lessonManager?.subjects[tema.subject];
                            const progress = this.getTopicProgress(tema.subject, tema.question);
                            return `
                                <div class="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                                    <div class="bg-gradient-to-r from-${subject?.color || 'orange'}-400 to-${subject?.color || 'orange'}-600 p-6 text-white">
                                        <div class="flex items-center justify-between">
                                            <div class="text-4xl">${subject?.icon || '📚'}</div>
                                            <div class="text-right">
                                                <div class="text-xs opacity-80">Para repasar</div>
                                                <div class="font-bold">${subject?.name || tema.subject}</div>
                                            </div>
                                        </div>
                                        <!-- Barra de progreso del tema -->
                                        <div class="mt-4">
                                            <div class="flex justify-between items-center mb-2">
                                                <span class="text-xs text-white/80">Progreso del tema</span>
                                                <span class="text-xs text-white font-semibold">${progress.percentage}%</span>
                                            </div>
                                            <div class="w-full bg-white/20 rounded-full h-2">
                                                <div class="bg-white h-2 rounded-full transition-all duration-500" style="width: ${progress.percentage}%"></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="p-6">
                                        <h3 class="text-xl font-bold text-slate-800 mb-3">${tema.question}</h3>
                                        <p class="text-slate-600 mb-4">
                                            <span class="text-red-600 font-semibold">Respuesta incorrecta:</span> ${tema.incorrectAnswer}
                                        </p>
                                        <p class="text-slate-600 mb-6">
                                            <span class="text-green-600 font-semibold">Respuesta correcta:</span> ${tema.correctAnswer}
                                        </p>

                                        <!-- Indicador de progreso -->
                                        <div class="mb-4 p-3 bg-slate-50 rounded-xl">
                                            <div class="flex items-center justify-between text-sm">
                                                <span class="text-slate-600">Estado del tema:</span>
                                                <span class="font-semibold ${progress.percentage >= 70 ? 'text-green-600' : progress.percentage >= 40 ? 'text-yellow-600' : 'text-red-600'}">
                                                    ${progress.status}
                                                </span>
                                            </div>
                                        </div>

                                        <div class="space-y-3">
                                            <button onclick="dashboardManager.showSubjectOptions('${tema.subject}')"
                                                    class="w-full bg-gradient-to-r from-${subject?.color || 'orange'}-500 to-${subject?.color || 'orange'}-600 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all duration-300">
                                                <span class="mr-2">📖</span>
                                                Estudiar ${subject?.name || tema.subject}
                                            </button>
                                            <button onclick="dashboardManager.startExamManual('${tema.subject}')"
                                                    class="w-full bg-slate-100 text-slate-700 font-semibold py-2 px-6 rounded-xl hover:bg-slate-200 transition-all duration-300 text-sm">
                                                <span class="mr-2">📝</span>
                                                Repetir Examen
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>

                    <!-- Estadísticas -->
                    <div class="bg-blue-50 rounded-3xl p-8 border border-blue-200">
                        <h3 class="text-2xl font-bold text-blue-800 mb-4 flex items-center">
                            <span class="mr-3">📊</span>
                            Progreso de Repaso
                        </h3>
                        <div class="grid md:grid-cols-3 gap-6 text-blue-700">
                            <div class="text-center">
                                <div class="text-3xl font-bold text-blue-600">${temasRepasar.length}</div>
                                <div class="text-sm">Temas por repasar</div>
                            </div>
                            <div class="text-center">
                                <div class="text-3xl font-bold text-green-600">0</div>
                                <div class="text-sm">Temas dominados</div>
                            </div>
                            <div class="text-center">
                                <div class="text-3xl font-bold text-orange-600">${new Set(temasRepasar.map(t => t.subject)).size}</div>
                                <div class="text-sm">Materias involucradas</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    /**
     * Obtener temas que el usuario necesita repasar basado en respuestas incorrectas
     */
    getTemasParaRepasar() {
        const userAssessment = JSON.parse(localStorage.getItem('userAssessment') || 'null');
        if (!userAssessment || !userAssessment.answers) return [];

        const temasRepasar = [];
        const questions = this.getEvaluationQuestions(); // Necesitamos obtener las preguntas originales

        if (questions && userAssessment.answers) {
            questions.forEach((question, index) => {
                const userAnswer = userAssessment.answers[index];
                if (userAnswer !== undefined && userAnswer !== question.correctAnswer) {
                    // El usuario respondió incorrectamente
                    temasRepasar.push({
                        subject: question.subject,
                        question: question.question,
                        incorrectAnswer: question.options[userAnswer]?.text || 'Sin respuesta',
                        correctAnswer: question.options[question.correctAnswer]?.text || 'Desconocida'
                    });
                }
            });
        }

        return temasRepasar;
    }

    /**
     * Obtener las preguntas de evaluación originales (sincronizadas con LevelAssessment.js)
     */
    getEvaluationQuestions() {
        return [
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
    }

    showExam(subjectId) {
        this.currentView = 'exam';
        this.updatePageTitle(`Examen de ${subjectId}`);

        console.log(`Iniciando examen para: ${subjectId}`);

        // Verificar si existe el sistema de quiz
        if (!window.QuizSystem) {
            this.showError('Sistema de exámenes no disponible. Por favor, recarga la página.');
            return;
        }

        // Obtener preguntas para la materia
        const questions = this.getQuestionsForSubject(subjectId);
        if (!questions || questions.length === 0) {
            this.showError(`No hay preguntas disponibles para ${subjectId}`);
            return;
        }

        // Mostrar interfaz del examen
        this.mainContent.innerHTML = `
            <div class="max-w-4xl mx-auto animate-fade-in">
                <div class="bg-gradient-to-r from-red-500 to-pink-600 rounded-3xl p-8 text-white mb-8">
                    <div class="flex items-center justify-between">
                        <div>
                            <h1 class="text-4xl font-bold mb-2">Examen de ${this.getSubjectName(subjectId)}</h1>
                            <p class="text-red-100">Demuestra tus conocimientos</p>
                        </div>
                        <div class="text-6xl opacity-50">📝</div>
                    </div>
                </div>

                <!-- Contenedor del examen -->
                <div id="exam-container" class="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
                    <div class="p-8">
                        <div class="text-center">
                            <div class="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-4xl">
                                ⏱️
                            </div>
                            <h2 class="text-2xl font-bold text-slate-800 mb-4">¿Listo para comenzar?</h2>
                            <p class="text-slate-600 mb-6">
                                Este examen contiene ${questions.length} preguntas sobre ${this.getSubjectName(subjectId)}.<br>
                                Tendrás tiempo limitado para completarlo.
                            </p>
                            <button id="start-exam-btn" class="btn-primary text-lg px-8 py-4">
                                <span class="mr-2">🚀</span>
                                Comenzar Examen
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Configurar el botón de inicio
        document.getElementById('start-exam-btn').addEventListener('click', () => {
            this.startQuizSystem(subjectId, questions);
        });
    }

    /**
     * Obtener preguntas para una materia específica
     */
    getQuestionsForSubject(subjectId) {
        // Esta función debería conectarse con el sistema de preguntas existente
        // Por ahora, retornamos preguntas de ejemplo
        const sampleQuestions = {
            matematicas: [
                { q: "¿Cuánto es 2 + 2?", a: [{ text: "3" }, { text: "4", correct: true }, { text: "5" }] },
                { q: "¿Cuál es la raíz cuadrada de 16?", a: [{ text: "3" }, { text: "4", correct: true }, { text: "5" }] },
                { q: "¿Cuánto es 3 × 7?", a: [{ text: "20" }, { text: "21", correct: true }, { text: "22" }] }
            ],
            fisica: [
                { q: "¿Cuál es la unidad de fuerza?", a: [{ text: "Newton", correct: true }, { text: "Joule" }, { text: "Watt" }] },
                { q: "¿Qué mide la velocidad?", a: [{ text: "Tiempo" }, { text: "Distancia/Tiempo", correct: true }, { text: "Masa" }] }
            ],
            // Agregar más materias según sea necesario
        };

        return sampleQuestions[subjectId] || [];
    }

    /**
     * Obtener nombre de la materia
     */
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

    /**
     * Iniciar el sistema de quiz
     */
    startQuizSystem(subjectId, questions) {
        // Verificar si QuizSystem está disponible
        if (window.QuizSystem) {
            const quizSystem = new window.QuizSystem();
            quizSystem.startQuiz(subjectId, questions);
        } else {
            // Fallback: implementación básica
            alert('Iniciando examen básico...');
            console.log('Questions:', questions);
        }
    }

    showError(message) {
        const mainContent = document.getElementById('main-dashboard-content');
        mainContent.innerHTML = `
            <div class="max-w-lg mx-auto animate-fade-in">
                <div class="card text-center">
                    <div class="card-body">
                        <div class="text-6xl mb-4">😕</div>
                        <h2 class="text-2xl font-bold text-slate-800 mb-2">¡Oops!</h2>
                        <p class="text-slate-600 mb-6">${message}</p>
                        <button onclick="dashboardManager.navigateTo('inicio')" class="btn-primary">
                            <span class="mr-2">🏠</span> Volver al Inicio
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    show404() {
        this.showError('Página no encontrada');
    }

    navigateTo(route) {
        window.location.hash = `#${route}`;
    }

    updatePageTitle(title) {
        const pageTitle = document.getElementById('page-title');
        if (pageTitle) {
            pageTitle.textContent = title;
        }
        document.title = `${title} - Tutor Interactivo`;
    }

    logout() {
        if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
            localStorage.removeItem('currentUser');
            window.location.href = 'login-clean.html';
        }
    }

    /**
     * Mostrar sección de exámenes
     */
    showExamenes() {
        this.currentView = 'examenes';
        this.updatePageTitle('Exámenes');

        const mainContent = document.getElementById('main-dashboard-content');

        // Obtener historial de exámenes
        const examHistory = this.getExamHistory();

        mainContent.innerHTML = `
            <div class="space-y-8 animate-fade-in">
                <!-- Header de Exámenes -->
                <div class="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-3xl p-8 text-white">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center">
                            <div class="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl mr-6">
                                📝
                            </div>
                            <div>
                                <h1 class="text-4xl font-bold mb-2">Centro de Exámenes</h1>
                                <p class="text-purple-100 text-lg">Evalúa tus conocimientos y revisa tu historial</p>
                            </div>
                        </div>
                        <div class="text-right text-white/80">
                            <div class="text-3xl font-bold">${examHistory.length}</div>
                            <div class="text-sm">Exámenes realizados</div>
                        </div>
                    </div>
                </div>

                ${examHistory.length > 0 ? this.renderExamHistory(examHistory) : ''}

                <!-- Sección para realizar nuevos exámenes -->
                <div class="bg-white rounded-3xl shadow-xl border border-slate-200 p-8">
                    <h2 class="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                        <span class="mr-3">🚀</span>
                        Realizar Nuevo Examen
                    </h2>

                    <!-- Materias disponibles para examen -->
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        ${window.lessonManager?.subjects ? Object.entries(window.lessonManager.subjects).map(([id, subject]) => `
                            <div class="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                                <div class="bg-gradient-to-r from-${subject.color}-400 to-${subject.color}-600 p-4 text-white">
                                    <div class="flex items-center justify-between">
                                        <div class="text-3xl">${subject.icon}</div>
                                        <div class="text-right">
                                            <div class="text-xs opacity-80">Examen de</div>
                                            <div class="font-bold">${subject.name}</div>
                                        </div>
                                    </div>
                                </div>
                                <div class="p-4">
                                    <h3 class="text-lg font-bold text-slate-800 mb-2">${subject.name}</h3>
                                    <p class="text-slate-600 mb-4 text-sm">Evaluación completa de conocimientos</p>

                                    <div class="space-y-2 mb-4">
                                        <div class="flex items-center text-xs text-slate-600">
                                            <span class="mr-2">⏱️</span>
                                            <span>Duración: 30 min</span>
                                        </div>
                                        <div class="flex items-center text-xs text-slate-600">
                                            <span class="mr-2">📊</span>
                                            <span>15 preguntas</span>
                                        </div>
                                    </div>

                                    <button onclick="dashboardManager.startExamManual('${id}')"
                                            class="w-full bg-gradient-to-r from-${subject.color}-500 to-${subject.color}-600 text-white font-semibold py-2 px-4 rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm">
                                        <span class="mr-2">🚀</span>
                                        Comenzar Examen
                                    </button>
                                </div>
                            </div>
                        `).join('') : '<p class="text-center text-slate-500">No hay materias disponibles</p>'}
                    </div>
                </div>

                <!-- Información adicional -->
                <div class="bg-blue-50 rounded-3xl p-8 border border-blue-200">
                    <h3 class="text-2xl font-bold text-blue-800 mb-4 flex items-center">
                        <span class="mr-3">ℹ️</span>
                        Información sobre los Exámenes
                    </h3>
                    <div class="grid md:grid-cols-2 gap-6 text-blue-700">
                        <div>
                            <h4 class="font-semibold mb-2">📋 Formato del Examen</h4>
                            <ul class="space-y-1 text-sm">
                                <li>• Preguntas de opción múltiple</li>
                                <li>• Tiempo límite por pregunta</li>
                                <li>• Progreso guardado automáticamente</li>
                                <li>• Resultado inmediato</li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-semibold mb-2">🎯 Calificación</h4>
                            <ul class="space-y-1 text-sm">
                                <li>• Mínimo 70% para aprobar</li>
                                <li>• Certificado digital al aprobar</li>
                                <li>• Recomendaciones personalizadas</li>
                                <li>• Posibilidad de retomar</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Iniciar examen manualmente desde la sección de exámenes
     */
    startExamManual(subjectId) {
        if (!subjectId) {
            console.error('ID de materia requerido para el examen');
            return;
        }

        console.log(`Iniciando examen manual para: ${subjectId}`);

        // Confirmar inicio del examen
        if (confirm('¿Estás listo para comenzar el examen? Una vez iniciado, se activará el cronómetro.')) {
            this.navigateTo(`exam/${subjectId}`);
        }
    }

    /**
     * Renderizar sección de evaluación (resultados o invitación)
     */
    renderEvaluationSection() {
        const lastEvaluation = localStorage.getItem('lastEvaluationCompleted');
        const userAssessment = JSON.parse(localStorage.getItem('userAssessment') || 'null');

        if (lastEvaluation && userAssessment) {
            // Mostrar resultados de evaluación
            return `
                <div class="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-6 text-white mb-8 animate-fade-in">
                    <div class="flex items-center justify-between">
                        <div>
                            <h2 class="text-2xl font-bold mb-2">✅ Evaluación Completada</h2>
                            <p class="text-green-100 mb-4">
                                Última evaluación: ${new Date(lastEvaluation).toLocaleDateString('es-ES')}
                            </p>
                            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                ${this.renderEvaluationResults(userAssessment.results)}
                            </div>
                            <div class="flex gap-3">
                                <button onclick="dashboardManager.navigateTo('evaluacion')" class="bg-white text-green-600 px-4 py-2 rounded-xl font-semibold hover:bg-green-50 transition-colors text-sm">
                                    🔄 Repetir Evaluación
                                </button>
                                <button onclick="dashboardManager.navigateTo('temas')" class="bg-green-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-green-700 transition-colors text-sm">
                                    📚 Ver Temas a Repasar
                                </button>
                            </div>
                        </div>
                        <div class="text-6xl opacity-50 hidden md:block">📊</div>
                    </div>
                </div>
            `;
        } else {
            // Mostrar invitación a evaluar
            return `
                <div class="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-3xl p-6 text-white mb-8 animate-fade-in">
                    <div class="flex items-center justify-between">
                        <div>
                            <h2 class="text-2xl font-bold mb-2">💡 Evaluación de Nivel General</h2>
                            <p class="text-purple-100 mb-4">¿Quieres conocer tu nivel académico? Realiza una evaluación opcional para recibir recomendaciones personalizadas.</p>
                            <button onclick="dashboardManager.navigateTo('evaluacion')" class="bg-white text-purple-600 px-6 py-2 rounded-xl font-semibold hover:bg-purple-50 transition-colors">
                                🎯 Realizar Evaluación
                            </button>
                        </div>
                        <div class="text-6xl opacity-50 hidden md:block">📊</div>
                    </div>
                </div>
            `;
        }
    }

    /**
     * Renderizar resultados de evaluación
     */
    renderEvaluationResults(results) {
        if (!results || !results.subjectScores) return '';

        return Object.entries(results.subjectScores).map(([subjectId, score]) => {
            const percentage = Math.round((score.score / score.total) * 100);
            const subject = window.lessonManager?.subjects[subjectId];
            const colorClass = percentage >= 70 ? 'bg-green-500' : percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500';

            return `
                <div class="text-center">
                    <div class="text-2xl mb-1">${subject?.icon || '📚'}</div>
                    <div class="text-xs text-green-100">${subject?.name || subjectId}</div>
                    <div class="text-lg font-bold">${percentage}%</div>
                </div>
            `;
        }).join('');
    }

    setCurrentUser(user) {
        this.currentUser = user;
    }

    /**
     * Calcular clasificación por grado escolar basado en evaluación
     */
    calculateGradeClassification() {
        const userAssessment = JSON.parse(localStorage.getItem('userAssessment') || 'null');

        if (!userAssessment || !userAssessment.results) {
            return {
                hasEvaluation: false,
                message: '',
                icon: '',
                bgColor: '',
                textColor: '',
                percentage: 0
            };
        }

        const percentage = userAssessment.results.percentage;
        let classification = {};

        if (percentage >= 95) {
            classification = {
                message: '¡Felicidades! Has superado el nivel de secundaria',
                icon: '🎓',
                bgColor: 'bg-gradient-to-r from-yellow-400 to-yellow-500',
                textColor: 'text-yellow-900',
                grade: 'Nivel Universitario'
            };
        } else if (percentage >= 85) {
            classification = {
                message: 'Estás cursando 5to año de secundaria',
                icon: '📚',
                bgColor: 'bg-gradient-to-r from-purple-500 to-purple-600',
                textColor: 'text-white',
                grade: '5to Secundaria'
            };
        } else if (percentage >= 75) {
            classification = {
                message: 'Estás cursando 4to año de secundaria',
                icon: '📖',
                bgColor: 'bg-gradient-to-r from-indigo-500 to-indigo-600',
                textColor: 'text-white',
                grade: '4to Secundaria'
            };
        } else if (percentage >= 65) {
            classification = {
                message: 'Estás cursando 3ro año de secundaria',
                icon: '📝',
                bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600',
                textColor: 'text-white',
                grade: '3ro Secundaria'
            };
        } else if (percentage >= 55) {
            classification = {
                message: 'Estás cursando 2do año de secundaria',
                icon: '📓',
                bgColor: 'bg-gradient-to-r from-cyan-500 to-cyan-600',
                textColor: 'text-white',
                grade: '2do Secundaria'
            };
        } else if (percentage >= 45) {
            classification = {
                message: 'Estás cursando 1ro año de secundaria',
                icon: '📘',
                bgColor: 'bg-gradient-to-r from-teal-500 to-teal-600',
                textColor: 'text-white',
                grade: '1ro Secundaria'
            };
        } else if (percentage >= 35) {
            classification = {
                message: 'Estás cursando 6to grado de primaria',
                icon: '📒',
                bgColor: 'bg-gradient-to-r from-green-500 to-green-600',
                textColor: 'text-white',
                grade: '6to Primaria'
            };
        } else if (percentage >= 25) {
            classification = {
                message: 'Estás cursando 5to grado de primaria',
                icon: '📙',
                bgColor: 'bg-gradient-to-r from-lime-500 to-lime-600',
                textColor: 'text-white',
                grade: '5to Primaria'
            };
        } else if (percentage >= 20) {
            classification = {
                message: 'Estás cursando 4to grado de primaria',
                icon: '📗',
                bgColor: 'bg-gradient-to-r from-yellow-500 to-yellow-600',
                textColor: 'text-white',
                grade: '4to Primaria'
            };
        } else if (percentage >= 15) {
            classification = {
                message: 'Estás cursando 3ro grado de primaria',
                icon: '📕',
                bgColor: 'bg-gradient-to-r from-orange-500 to-orange-600',
                textColor: 'text-white',
                grade: '3ro Primaria'
            };
        } else if (percentage >= 10) {
            classification = {
                message: 'Estás cursando 2do grado de primaria',
                icon: '📔',
                bgColor: 'bg-gradient-to-r from-red-500 to-red-600',
                textColor: 'text-white',
                grade: '2do Primaria'
            };
        } else {
            classification = {
                message: 'Estás cursando 1ro grado de primaria',
                icon: '📚',
                bgColor: 'bg-gradient-to-r from-pink-500 to-pink-600',
                textColor: 'text-white',
                grade: '1ro Primaria'
            };
        }

        return {
            hasEvaluation: true,
            ...classification,
            percentage: percentage
        };
    }

    /**
     * Obtener historial de exámenes
     */
    getExamHistory() {
        return JSON.parse(localStorage.getItem('examHistory') || '[]').sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    /**
     * Renderizar historial de exámenes
     */
    renderExamHistory(examHistory) {
        if (!examHistory || examHistory.length === 0) {
            return '';
        }

        // Calcular estadísticas del historial
        const totalExams = examHistory.length;
        const passedExams = examHistory.filter(exam => exam.passed).length;
        const averageScore = examHistory.reduce((sum, exam) => sum + exam.percentage, 0) / totalExams;

        return `
            <!-- Historial de Exámenes -->
            <div class="bg-white rounded-3xl shadow-xl border border-slate-200 p-8">
                <div class="flex items-center justify-between mb-6">
                    <h2 class="text-2xl font-bold text-slate-800 flex items-center">
                        <span class="mr-3">📋</span>
                        Historial de Exámenes
                    </h2>
                    <div class="flex gap-4 text-sm">
                        <div class="text-center">
                            <div class="text-lg font-bold text-green-600">${passedExams}</div>
                            <div class="text-slate-500">Aprobados</div>
                        </div>
                        <div class="text-center">
                            <div class="text-lg font-bold text-red-600">${totalExams - passedExams}</div>
                            <div class="text-slate-500">Reprobados</div>
                        </div>
                        <div class="text-center">
                            <div class="text-lg font-bold text-blue-600">${Math.round(averageScore)}%</div>
                            <div class="text-slate-500">Promedio</div>
                        </div>
                    </div>
                </div>

                <!-- Lista de exámenes -->
                <div class="space-y-4 max-h-96 overflow-y-auto">
                    ${examHistory.map(exam => this.renderExamCard(exam)).join('')}
                </div>

                ${examHistory.length > 5 ? `
                    <div class="text-center mt-6">
                        <button onclick="dashboardManager.showFullExamHistory()" class="text-blue-600 hover:text-blue-800 font-semibold">
                            Ver historial completo →
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    /**
     * Renderizar tarjeta individual de examen
     */
    renderExamCard(exam) {
        const date = new Date(exam.date);
        const formattedDate = date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        const statusColor = exam.passed ? 'green' : 'red';
        const statusIcon = exam.passed ? '✅' : '❌';
        const statusText = exam.passed ? 'Aprobado' : 'Reprobado';

        return `
            <div class="border border-slate-200 rounded-2xl p-4 hover:shadow-md transition-shadow">
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-4">
                        <div class="w-12 h-12 bg-gradient-to-r from-${this.getSubjectColor(exam.subject)}-400 to-${this.getSubjectColor(exam.subject)}-600 rounded-xl flex items-center justify-center text-white text-xl">
                            ${this.getSubjectIcon(exam.subject)}
                        </div>
                        <div>
                            <h3 class="font-semibold text-slate-800">${exam.subjectName}</h3>
                            <p class="text-sm text-slate-500">${formattedDate}</p>
                        </div>
                    </div>
                    <div class="text-right">
                        <div class="flex items-center space-x-2 mb-1">
                            <span class="text-lg">${statusIcon}</span>
                            <span class="font-semibold text-${statusColor}-600">${statusText}</span>
                        </div>
                        <div class="text-2xl font-bold text-slate-800">${exam.percentage}%</div>
                        <div class="text-xs text-slate-500">${exam.score}/${exam.totalQuestions} correctas</div>
                    </div>
                </div>

                ${exam.failedTopics && exam.failedTopics.length > 0 ? `
                    <div class="mt-3 pt-3 border-t border-slate-100">
                        <p class="text-xs text-slate-600 mb-2">
                            <span class="font-semibold">Temas a repasar:</span>
                            ${exam.failedTopics.slice(0, 3).map(topic => topic.topicName).join(', ')}
                            ${exam.failedTopics.length > 3 ? ` y ${exam.failedTopics.length - 3} más` : ''}
                        </p>
                        <button onclick="dashboardManager.showSubjectOptions('${exam.subject}')"
                                class="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-200 transition-colors">
                            📚 Estudiar temas
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    /**
     * Obtener color de la materia
     */
    getSubjectColor(subjectId) {
        const colors = {
            matematicas: 'blue',
            fisica: 'purple',
            ingles: 'green',
            historia: 'yellow',
            comunicacion: 'pink',
            civica: 'indigo'
        };
        return colors[subjectId] || 'gray';
    }

    /**
     * Obtener icono de la materia
     */
    getSubjectIcon(subjectId) {
        const icons = {
            matematicas: '🔢',
            fisica: '⚛️',
            ingles: '🇬🇧',
            historia: '📜',
            comunicacion: '💬',
            civica: '🏛️'
        };
        return icons[subjectId] || '📚';
    }

    /**
     * Obtener progreso de un tema específico
     */
    getTopicProgress(subjectId, topicQuestion) {
        // Obtener historial de exámenes
        const examHistory = this.getExamHistory();

        // Filtrar exámenes de la materia específica
        const subjectExams = examHistory.filter(exam => exam.subject === subjectId);

        if (subjectExams.length === 0) {
            return {
                percentage: 0,
                status: 'Sin progreso',
                attemptsCount: 0,
                lastAttempt: null
            };
        }

        // Calcular progreso basado en mejora en los exámenes
        const totalExams = subjectExams.length;
        const passedExams = subjectExams.filter(exam => exam.passed).length;
        const averageScore = subjectExams.reduce((sum, exam) => sum + exam.percentage, 0) / totalExams;

        // Determinar el progreso del tema específico
        let topicProgress = 0;
        let status = 'Sin progreso';

        if (totalExams >= 3 && passedExams >= 2) {
            topicProgress = 100;
            status = 'Dominado ✅';
        } else if (totalExams >= 2 && passedExams >= 1) {
            topicProgress = 70;
            status = 'En progreso 📈';
        } else if (totalExams >= 1 && averageScore >= 50) {
            topicProgress = 50;
            status = 'Progresando 📚';
        } else if (totalExams >= 1) {
            topicProgress = 25;
            status = 'Necesita refuerzo 🔄';
        }

        return {
            percentage: Math.round(topicProgress),
            status: status,
            attemptsCount: totalExams,
            lastAttempt: subjectExams[0]?.date || null
        };
    }

    /**
     * Obtener progreso general de una materia
     */
    getSubjectProgress(subjectId) {
        const examHistory = this.getExamHistory();
        const subjectExams = examHistory.filter(exam => exam.subject === subjectId);

        if (subjectExams.length === 0) {
            return {
                percentage: 0,
                completedTopics: 0,
                totalTopics: this.getSubjectTopicCount(subjectId),
                status: 'Sin comenzar'
            };
        }

        // Calcular progreso basado en exámenes aprobados
        const passedExams = subjectExams.filter(exam => exam.passed).length;
        const totalTopics = this.getSubjectTopicCount(subjectId);
        const averageScore = subjectExams.reduce((sum, exam) => sum + exam.percentage, 0) / subjectExams.length;

        let progressPercentage = 0;
        let status = 'Sin progreso';

        if (passedExams >= 3) {
            progressPercentage = 100;
            status = 'Completado';
        } else if (passedExams >= 2) {
            progressPercentage = 75;
            status = 'Avanzado';
        } else if (passedExams >= 1) {
            progressPercentage = 50;
            status = 'En progreso';
        } else if (averageScore >= 40) {
            progressPercentage = 25;
            status = 'Iniciado';
        }

        return {
            percentage: Math.round(progressPercentage),
            completedTopics: passedExams,
            totalTopics: totalTopics,
            status: status
        };
    }

    /**
     * Obtener cantidad de temas de una materia
     */
    getSubjectTopicCount(subjectId) {
        const subject = window.lessonManager?.subjects[subjectId];
        return subject?.topics?.length || 5; // Valor por defecto
    }
}

// Crear instancia global
window.dashboardManager = new DashboardManager();

// Exportar para módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DashboardManager;
}