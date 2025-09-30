import dotenv from 'dotenv';
import User from '../models/User.js';
import Text from '../models/Text.js';
import { initializeDatabase } from '../config/database.js';

dotenv.config();

const sampleTexts = [
  // Navigation texts
  {
    key: 'nav.home',
    namespace: 'navigation',
    language: 'es',
    content: 'Inicio',
    description: 'Texto del menú principal - Inicio'
  },
  {
    key: 'nav.courses',
    namespace: 'navigation',
    language: 'es',
    content: 'Cursos',
    description: 'Texto del menú principal - Cursos'
  },
  {
    key: 'nav.exams',
    namespace: 'navigation',
    language: 'es',
    content: 'Exámenes',
    description: 'Texto del menú principal - Exámenes'
  },
  {
    key: 'nav.subjects',
    namespace: 'navigation',
    language: 'es',
    content: 'Temas',
    description: 'Texto del menú principal - Temas'
  },
  {
    key: 'nav.logout',
    namespace: 'navigation',
    language: 'es',
    content: 'Cerrar Sesión',
    description: 'Texto del botón de cerrar sesión'
  },

  // Authentication texts
  {
    key: 'auth.login.title',
    namespace: 'auth',
    language: 'es',
    content: 'Iniciar Sesión',
    description: 'Título del formulario de login'
  },
  {
    key: 'auth.login.email',
    namespace: 'auth',
    language: 'es',
    content: 'Correo Electrónico',
    description: 'Etiqueta del campo email'
  },
  {
    key: 'auth.login.password',
    namespace: 'auth',
    language: 'es',
    content: 'Contraseña',
    description: 'Etiqueta del campo contraseña'
  },
  {
    key: 'auth.login.button',
    namespace: 'auth',
    language: 'es',
    content: 'Entrar',
    description: 'Texto del botón de login'
  },

  // Dashboard texts
  {
    key: 'dashboard.welcome',
    namespace: 'dashboard',
    language: 'es',
    content: 'Bienvenido al Sistema de Tutoría UCV',
    description: 'Mensaje de bienvenida en el dashboard'
  },
  {
    key: 'dashboard.stats.exams',
    namespace: 'dashboard',
    language: 'es',
    content: 'Exámenes Realizados',
    description: 'Estadística de exámenes'
  },
  {
    key: 'dashboard.stats.average',
    namespace: 'dashboard',
    language: 'es',
    content: 'Promedio General',
    description: 'Estadística de promedio'
  },

  // Exam texts
  {
    key: 'exam.start.title',
    namespace: 'exam',
    language: 'es',
    content: 'Comenzar Examen',
    description: 'Título para iniciar examen'
  },
  {
    key: 'exam.history.title',
    namespace: 'exam',
    language: 'es',
    content: 'Historial de Exámenes',
    description: 'Título del historial de exámenes'
  },
  {
    key: 'exam.score',
    namespace: 'exam',
    language: 'es',
    content: 'Puntuación',
    description: 'Etiqueta de puntuación del examen'
  },

  // Subject texts
  {
    key: 'subject.mathematics',
    namespace: 'subjects',
    language: 'es',
    content: 'Matemáticas',
    description: 'Nombre de la materia Matemáticas'
  },
  {
    key: 'subject.physics',
    namespace: 'subjects',
    language: 'es',
    content: 'Física',
    description: 'Nombre de la materia Física'
  },
  {
    key: 'subject.english',
    namespace: 'subjects',
    language: 'es',
    content: 'Inglés',
    description: 'Nombre de la materia Inglés'
  },

  // English versions
  {
    key: 'nav.home',
    namespace: 'navigation',
    language: 'en',
    content: 'Home',
    description: 'Main menu text - Home'
  },
  {
    key: 'nav.courses',
    namespace: 'navigation',
    language: 'en',
    content: 'Courses',
    description: 'Main menu text - Courses'
  },
  {
    key: 'nav.exams',
    namespace: 'navigation',
    language: 'en',
    content: 'Exams',
    description: 'Main menu text - Exams'
  },
  {
    key: 'auth.login.title',
    namespace: 'auth',
    language: 'en',
    content: 'Sign In',
    description: 'Login form title'
  },
  {
    key: 'dashboard.welcome',
    namespace: 'dashboard',
    language: 'en',
    content: 'Welcome to UCV Tutoring System',
    description: 'Welcome message in dashboard'
  }
];

const seedDatabase = async () => {
  try {
    console.log('🌱 Iniciando seed de la base de datos...');

    // Initialize database
    await initializeDatabase();

    // Create admin user if it doesn't exist
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@test.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

    const existingAdmin = await User.findByEmail(adminEmail);
    if (!existingAdmin) {
      console.log('👤 Creando usuario administrador...');
      const admin = await User.create({
        email: adminEmail,
        password: adminPassword,
        role: 'admin'
      });
      console.log(`✅ Usuario administrador creado: ${admin.email}`);
    } else {
      console.log(`ℹ️  Usuario administrador ya existe: ${existingAdmin.email}`);
    }

    // Seed sample texts
    console.log('📝 Creando textos de ejemplo...');
    let createdTexts = 0;
    let skippedTexts = 0;

    for (const textData of sampleTexts) {
      const existing = await Text.findByKey(
        textData.key,
        textData.namespace,
        textData.language
      );

      if (!existing) {
        const userId = (await User.findByEmail(adminEmail)).id;
        await Text.create({
          ...textData,
          status: 'published'
        }, userId);
        createdTexts++;
      } else {
        skippedTexts++;
      }
    }

    console.log(`✅ Textos creados: ${createdTexts}`);
    console.log(`ℹ️  Textos omitidos (ya existían): ${skippedTexts}`);

    console.log('🎉 Seed completado exitosamente');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error durante el seed:', error);
    process.exit(1);
  }
};

// Run if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase();
}

export { seedDatabase };