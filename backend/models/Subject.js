import database from '../config/database.js';

class Subject {
  constructor() {
    // Tables are initialized in database.js initTables()
  }

  // Create a new subject
  async create(subjectData) {
    const { id, name, icon, color, description, topics } = subjectData;

    await database.run(`
      INSERT INTO subjects (id, name, icon, color, description, topics)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [id, name, icon, color, description, JSON.stringify(topics)]);

    return this.findById(id);
  }

  // Get all subjects
  async findAll() {
    const subjects = await database.all('SELECT * FROM subjects WHERE status = ? ORDER BY name', ['active']);

    // Parse topics JSON
    return subjects.map(subject => ({
      ...subject,
      topics: JSON.parse(subject.topics)
    }));
  }

  // Get subject by ID
  async findById(id) {
    const subject = await database.get('SELECT * FROM subjects WHERE id = ? AND status = ?', [id, 'active']);

    if (subject) {
      subject.topics = JSON.parse(subject.topics);
    }

    return subject;
  }

  // Get subject by name
  async findByName(name) {
    const subject = await database.get('SELECT * FROM subjects WHERE name = ? AND status = ?', [name, 'active']);

    if (subject) {
      subject.topics = JSON.parse(subject.topics);
    }

    return subject;
  }

  // Update subject
  async update(id, subjectData) {
    const { name, icon, color, description, topics } = subjectData;

    const result = await database.run(`
      UPDATE subjects
      SET name = ?, icon = ?, color = ?, description = ?, topics = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND status = ?
    `, [name, icon, color, description, JSON.stringify(topics), id, 'active']);

    if (result.changes === 0) {
      return null;
    }

    return this.findById(id);
  }

  // Soft delete subject
  async delete(id) {
    const result = await database.run(`
      UPDATE subjects
      SET status = 'deleted', updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND status = ?
    `, [id, 'active']);

    return result.changes > 0;
  }

  // Get subject topics
  async getTopics(id) {
    const subject = await this.findById(id);
    return subject ? subject.topics : [];
  }
}

export default Subject;