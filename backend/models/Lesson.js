import database from '../config/database.js';

class Lesson {
  constructor() {
    // Tables are initialized in database.js initTables()
  }

  // Create a new lesson
  async create(lessonData) {
    const { topic, subject_id, tutor_name, tutor_img, title, nodes } = lessonData;

    const result = await database.run(`
      INSERT INTO lessons (topic, subject_id, tutor_name, tutor_img, title, nodes)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [topic, subject_id, tutor_name, tutor_img, title, JSON.stringify(nodes)]);

    return this.findById(result.id);
  }

  // Get all lessons
  async findAll() {
    const lessons = await database.all('SELECT * FROM lessons WHERE status = ? ORDER BY subject_id, topic', ['active']);

    // Parse nodes JSON
    return lessons.map(lesson => ({
      ...lesson,
      nodes: JSON.parse(lesson.nodes)
    }));
  }

  // Get lessons by subject
  async findBySubject(subject_id) {
    const lessons = await database.all('SELECT * FROM lessons WHERE subject_id = ? AND status = ? ORDER BY topic', [subject_id, 'active']);

    // Parse nodes JSON
    return lessons.map(lesson => ({
      ...lesson,
      nodes: JSON.parse(lesson.nodes)
    }));
  }

  // Get lesson by topic
  async findByTopic(topic, subject_id = null) {
    let lesson;

    if (subject_id) {
      lesson = await database.get('SELECT * FROM lessons WHERE topic = ? AND subject_id = ? AND status = ?', [topic, subject_id, 'active']);
    } else {
      lesson = await database.get('SELECT * FROM lessons WHERE topic = ? AND status = ?', [topic, 'active']);
    }

    if (lesson) {
      lesson.nodes = JSON.parse(lesson.nodes);
    }

    return lesson;
  }

  // Get lesson by ID
  async findById(id) {
    const lesson = await database.get('SELECT * FROM lessons WHERE id = ? AND status = ?', [id, 'active']);

    if (lesson) {
      lesson.nodes = JSON.parse(lesson.nodes);
    }

    return lesson;
  }

  // Update lesson
  async update(id, lessonData) {
    const { topic, subject_id, tutor_name, tutor_img, title, nodes } = lessonData;

    const result = await database.run(`
      UPDATE lessons
      SET topic = ?, subject_id = ?, tutor_name = ?, tutor_img = ?, title = ?, nodes = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND status = ?
    `, [topic, subject_id, tutor_name, tutor_img, title, JSON.stringify(nodes), id, 'active']);

    if (result.changes === 0) {
      return null;
    }

    return this.findById(id);
  }

  // Soft delete lesson
  async delete(id) {
    const result = await database.run(`
      UPDATE lessons
      SET status = 'deleted', updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND status = ?
    `, [id, 'active']);

    return result.changes > 0;
  }

  // Get lesson conversation flow for a specific topic
  async getLessonFlow(topic, subject_id = null) {
    const lesson = await this.findByTopic(topic, subject_id);

    if (!lesson) {
      return null;
    }

    return {
      id: lesson.id,
      topic: lesson.topic,
      subject: lesson.subject_id,
      name: lesson.tutor_name,
      img: lesson.tutor_img,
      title: lesson.title,
      nodes: lesson.nodes
    };
  }
}

export default Lesson;