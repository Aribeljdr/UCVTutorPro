import dotenv from 'dotenv';
import User from '../models/User.js';
import Text from '../models/Text.js';
import { initializeDatabase } from '../config/database.js';

dotenv.config();

// Datos de lecciones del frontend
const lessonsData = [
  // Matemáticas
  {
    key: 'lesson.mathematics.algebra.title',
    namespace: 'lessons',
    language: 'es',
    content: 'Álgebra Básica',
    description: 'Título de lección de álgebra'
  },
  {
    key: 'lesson.mathematics.algebra.intro',
    namespace: 'lessons',
    language: 'es',
    content: '¡Hola! Soy tu tutor de álgebra. Hoy aprenderemos sobre ecuaciones lineales básicas.',
    description: 'Introducción a álgebra'
  },
  {
    key: 'lesson.mathematics.algebra.what_is_variable',
    namespace: 'lessons',
    language: 'es',
    content: 'Una variable es una letra que representa un número desconocido. Por ejemplo, en la ecuación x + 3 = 7, la x es una variable.',
    description: 'Explicación de variables'
  },
  {
    key: 'lesson.mathematics.algebra.solve_example',
    namespace: 'lessons',
    language: 'es',
    content: 'Para resolver x + 3 = 7, restamos 3 de ambos lados: x + 3 - 3 = 7 - 3, entonces x = 4.',
    description: 'Ejemplo de resolución'
  },

  // Física
  {
    key: 'lesson.physics.mechanics.title',
    namespace: 'lessons',
    language: 'es',
    content: 'Mecánica Clásica',
    description: 'Título de lección de mecánica'
  },
  {
    key: 'lesson.physics.mechanics.intro',
    namespace: 'lessons',
    language: 'es',
    content: 'Bienvenido al estudio de la mecánica. Exploraremos las leyes que gobiernan el movimiento.',
    description: 'Introducción a mecánica'
  },
  {
    key: 'lesson.physics.mechanics.newtons_laws',
    namespace: 'lessons',
    language: 'es',
    content: 'Las leyes de Newton describen la relación entre fuerzas y movimiento. La primera ley dice que un objeto en reposo permanece en reposo.',
    description: 'Leyes de Newton'
  },

  // Inglés
  {
    key: 'lesson.english.grammar.title',
    namespace: 'lessons',
    language: 'es',
    content: 'Gramática Básica en Inglés',
    description: 'Título de lección de gramática'
  },
  {
    key: 'lesson.english.grammar.intro',
    namespace: 'lessons',
    language: 'es',
    content: 'Hello! Today we will learn basic English grammar. Let\'s start with verb tenses.',
    description: 'Introducción a gramática inglesa'
  },
  {
    key: 'lesson.english.grammar.present_simple',
    namespace: 'lessons',
    language: 'es',
    content: 'Present Simple se usa para acciones habituales. Example: "I study English every day."',
    description: 'Presente simple en inglés'
  },

  // Comunicación
  {
    key: 'lesson.communication.speaking.title',
    namespace: 'lessons',
    language: 'es',
    content: 'Técnicas de Comunicación',
    description: 'Título de lección de comunicación'
  },
  {
    key: 'lesson.communication.speaking.intro',
    namespace: 'lessons',
    language: 'es',
    content: 'La comunicación efectiva es clave para el éxito. Aprenderemos técnicas para expresarnos mejor.',
    description: 'Introducción a comunicación'
  },

  // Historia
  {
    key: 'lesson.history.peru.title',
    namespace: 'lessons',
    language: 'es',
    content: 'Historia del Perú',
    description: 'Título de lección de historia'
  },
  {
    key: 'lesson.history.peru.intro',
    namespace: 'lessons',
    language: 'es',
    content: 'Exploraremos los eventos más importantes de la historia peruana, desde las culturas preincaicas hasta la actualidad.',
    description: 'Introducción a historia del Perú'
  },

  // Cívica
  {
    key: 'lesson.civics.democracy.title',
    namespace: 'lessons',
    language: 'es',
    content: 'Principios Democráticos',
    description: 'Título de lección de cívica'
  },
  {
    key: 'lesson.civics.democracy.intro',
    namespace: 'lessons',
    language: 'es',
    content: 'La democracia es un sistema donde el poder reside en el pueblo. Estudiaremos sus principios fundamentales.',
    description: 'Introducción a democracia'
  },

  // Textos de navegación y UI
  {
    key: 'nav.home',
    namespace: 'navigation',
    language: 'es',
    content: 'Inicio',
    description: 'Texto del menú - Inicio'
  },
  {
    key: 'nav.courses',
    namespace: 'navigation',
    language: 'es',
    content: 'Cursos',
    description: 'Texto del menú - Cursos'
  },
  {
    key: 'nav.exams',
    namespace: 'navigation',
    language: 'es',
    content: 'Exámenes',
    description: 'Texto del menú - Exámenes'
  },
  {
    key: 'nav.subjects',
    namespace: 'navigation',
    language: 'es',
    content: 'Temas',
    description: 'Texto del menú - Temas'
  },
  {
    key: 'nav.logout',
    namespace: 'navigation',
    language: 'es',
    content: 'Cerrar Sesión',
    description: 'Texto del botón de logout'
  },

  // Dashboard
  {
    key: 'dashboard.welcome',
    namespace: 'dashboard',
    language: 'es',
    content: 'Bienvenido al Sistema de Tutoría UCV',
    description: 'Mensaje de bienvenida'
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

  // Chat/Lessons UI
  {
    key: 'chat.start_lesson',
    namespace: 'chat',
    language: 'es',
    content: 'Comenzar Lección',
    description: 'Botón para iniciar lección'
  },
  {
    key: 'chat.next',
    namespace: 'chat',
    language: 'es',
    content: 'Siguiente',
    description: 'Botón siguiente en chat'
  },
  {
    key: 'chat.previous',
    namespace: 'chat',
    language: 'es',
    content: 'Anterior',
    description: 'Botón anterior en chat'
  },
  {
    key: 'chat.complete',
    namespace: 'chat',
    language: 'es',
    content: 'Completar Lección',
    description: 'Botón completar lección'
  },
  {
    key: 'chat.tutor_says',
    namespace: 'chat',
    language: 'es',
    content: 'Tutor dice:',
    description: 'Indicador del tutor en chat'
  },

  // Subjects
  {
    key: 'subject.mathematics',
    namespace: 'subjects',
    language: 'es',
    content: 'Matemáticas',
    description: 'Nombre de materia'
  },
  {
    key: 'subject.physics',
    namespace: 'subjects',
    language: 'es',
    content: 'Física',
    description: 'Nombre de materia'
  },
  {
    key: 'subject.english',
    namespace: 'subjects',
    language: 'es',
    content: 'Inglés',
    description: 'Nombre de materia'
  },
  {
    key: 'subject.communication',
    namespace: 'subjects',
    language: 'es',
    content: 'Comunicación',
    description: 'Nombre de materia'
  },
  {
    key: 'subject.history',
    namespace: 'subjects',
    language: 'es',
    content: 'Historia',
    description: 'Nombre de materia'
  },
  {
    key: 'subject.civics',
    namespace: 'subjects',
    language: 'es',
    content: 'Cívica',
    description: 'Nombre de materia'
  }
];

const seedLessons = async () => {
  try {
    console.log('🌱 Poblando backend con datos de lecciones...');

    await initializeDatabase();

    // Get admin user
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@test.com';
    const admin = await User.findByEmail(adminEmail);

    if (!admin) {
      console.error('❌ Usuario administrador no encontrado. Ejecuta primero el registro.');
      process.exit(1);
    }

    let created = 0;
    let skipped = 0;

    for (const textData of lessonsData) {
      const existing = await Text.findByKey(
        textData.key,
        textData.namespace,
        textData.language
      );

      if (!existing) {
        await Text.create({
          ...textData,
          status: 'published'
        }, admin.id);
        created++;
        console.log(`✅ Creado: ${textData.key}`);
      } else {
        skipped++;
        console.log(`⏭️  Omitido: ${textData.key} (ya existe)`);
      }
    }

    console.log(`\n📊 Resumen:`);
    console.log(`✅ Textos creados: ${created}`);
    console.log(`⏭️  Textos omitidos: ${skipped}`);
    console.log(`🎉 Seed de lecciones completado!`);

    process.exit(0);

  } catch (error) {
    console.error('❌ Error durante el seed de lecciones:', error);
    process.exit(1);
  }
};

// Run if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedLessons();
}

export { seedLessons };