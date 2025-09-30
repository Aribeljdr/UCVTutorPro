import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Subject from '../models/Subject.js';
import Lesson from '../models/Lesson.js';
import { initializeDatabase } from '../config/database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seedEducationalContent() {
  try {
    console.log('🌱 Iniciando seed de contenido educativo...');

    // Inicializar base de datos
    await initializeDatabase();

    // Leer el archivo de contenido educativo
    const contentPath = path.join(__dirname, '../data/educational-content.json');
    const contentData = JSON.parse(fs.readFileSync(contentPath, 'utf8'));

    const subjectModel = new Subject();
    const lessonModel = new Lesson();

    console.log('📚 Agregando materias...');

    // Agregar materias
    for (const subjectData of contentData.subjects) {
      const existingSubject = await subjectModel.findByName(subjectData.name);

      if (existingSubject) {
        console.log(`  ⚠️  Materia '${subjectData.name}' ya existe, actualizando...`);
        await subjectModel.update(existingSubject.id, subjectData);
      } else {
        console.log(`  ✅ Creando materia '${subjectData.name}'...`);
        await subjectModel.create(subjectData);
      }
    }

    console.log('📖 Agregando lecciones...');

    // Agregar lecciones
    for (const lessonData of contentData.lessons) {
      const existingLesson = await lessonModel.findByTopic(lessonData.topic);

      // Transformar los datos al formato esperado por el modelo
      const transformedLessonData = {
        topic: lessonData.topic,
        subject_id: null, // Se puede asignar después según la materia
        tutor_name: 'Profesor Virtual',
        tutor_img: '/images/tutor-avatar.png',
        title: lessonData.name,
        nodes: {
          name: lessonData.name,
          description: lessonData.description,
          difficulty: lessonData.difficulty,
          duration: lessonData.duration,
          content: lessonData.content,
          questions: lessonData.questions
        }
      };

      if (existingLesson) {
        console.log(`  ⚠️  Lección '${lessonData.topic}' ya existe, actualizando...`);
        await lessonModel.update(existingLesson.id, transformedLessonData);
      } else {
        console.log(`  ✅ Creando lección '${lessonData.topic}'...`);
        await lessonModel.create(transformedLessonData);
      }
    }

    console.log('🎉 Seed completado exitosamente!');
    console.log(`📊 Resumen:`);
    console.log(`   - ${contentData.subjects.length} materias procesadas`);
    console.log(`   - ${contentData.lessons.length} lecciones procesadas`);

    // Verificar contenido
    const allSubjects = await subjectModel.findAll();
    const allLessons = await lessonModel.findAll();

    console.log(`📈 Estado final de la base de datos:`);
    console.log(`   - ${allSubjects.length} materias en total`);
    console.log(`   - ${allLessons.length} lecciones en total`);

    process.exit(0);

  } catch (error) {
    console.error('❌ Error durante el seed:', error);
    process.exit(1);
  }
}

// Ejecutar si es el archivo principal
if (import.meta.url === `file://${process.argv[1]}`) {
  seedEducationalContent();
}

export default seedEducationalContent;