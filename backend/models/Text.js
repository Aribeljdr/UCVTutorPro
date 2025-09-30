import database from '../config/database.js';

class Text {
  constructor(data) {
    this.id = data.id;
    this.key = data.key;
    this.namespace = data.namespace;
    this.language = data.language;
    this.content = data.content;
    this.description = data.description;
    this.status = data.status;
    this.version = data.version;
    this.created_by = data.created_by;
    this.updated_by = data.updated_by;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  static async create(textData, userId) {
    const {
      key,
      namespace = 'general',
      language = 'es',
      content,
      description = null,
      status = 'draft'
    } = textData;

    const result = await database.run(
      `INSERT INTO texts (key, namespace, language, content, description, status, created_by, updated_by, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
      [key, namespace, language, content, description, status, userId, userId]
    );

    return this.findById(result.id);
  }

  static async findById(id) {
    const row = await database.get(
      'SELECT * FROM texts WHERE id = ?',
      [id]
    );
    return row ? new Text(row) : null;
  }

  static async findByKey(key, namespace = 'general', language = 'es') {
    const row = await database.get(
      'SELECT * FROM texts WHERE key = ? AND namespace = ? AND language = ?',
      [key, namespace, language]
    );
    return row ? new Text(row) : null;
  }

  static async getByNamespace(namespace, language = 'es', status = 'published') {
    const rows = await database.all(
      'SELECT * FROM texts WHERE namespace = ? AND language = ? AND status = ? ORDER BY key ASC',
      [namespace, language, status]
    );
    return rows.map(row => new Text(row));
  }

  static async getAll(filters = {}) {
    let sql = 'SELECT * FROM texts WHERE 1=1';
    const params = [];

    if (filters.namespace) {
      sql += ' AND namespace = ?';
      params.push(filters.namespace);
    }

    if (filters.language) {
      sql += ' AND language = ?';
      params.push(filters.language);
    }

    if (filters.status) {
      sql += ' AND status = ?';
      params.push(filters.status);
    }

    if (filters.search) {
      sql += ' AND (key LIKE ? OR content LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    // Pagination
    const limit = parseInt(filters.limit) || 50;
    const offset = parseInt(filters.offset) || 0;

    sql += ' ORDER BY updated_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const rows = await database.all(sql, params);
    return rows.map(row => new Text(row));
  }

  static async getBundleForNamespace(namespace, language = 'es', status = 'published') {
    const texts = await this.getByNamespace(namespace, language, status);
    const bundle = {};

    texts.forEach(text => {
      // Convert dot notation to nested object
      const keys = text.key.split('.');
      let current = bundle;

      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) {
          current[keys[i]] = {};
        }
        current = current[keys[i]];
      }

      current[keys[keys.length - 1]] = text.content;
    });

    return bundle;
  }

  static async getLanguages() {
    const rows = await database.all(
      'SELECT DISTINCT language FROM texts ORDER BY language ASC'
    );
    return rows.map(row => row.language);
  }

  static async getNamespaces() {
    const rows = await database.all(
      'SELECT DISTINCT namespace FROM texts ORDER BY namespace ASC'
    );
    return rows.map(row => row.namespace);
  }

  static async bulkUpdateStatus(ids, status, userId) {
    const placeholders = ids.map(() => '?').join(',');
    const params = [status, userId, ...ids];

    const result = await database.run(
      `UPDATE texts SET status = ?, updated_by = ?, version = version + 1, updated_at = CURRENT_TIMESTAMP
       WHERE id IN (${placeholders})`,
      params
    );

    return result.changes;
  }

  async update(textData, userId) {
    const updates = [];
    const values = [];

    if (textData.content !== undefined) {
      updates.push('content = ?');
      values.push(textData.content);
    }

    if (textData.description !== undefined) {
      updates.push('description = ?');
      values.push(textData.description);
    }

    if (textData.status !== undefined) {
      updates.push('status = ?');
      values.push(textData.status);
    }

    if (textData.namespace !== undefined) {
      updates.push('namespace = ?');
      values.push(textData.namespace);
    }

    if (textData.language !== undefined) {
      updates.push('language = ?');
      values.push(textData.language);
    }

    updates.push('updated_by = ?', 'version = version + 1', 'updated_at = CURRENT_TIMESTAMP');
    values.push(userId, this.id);

    await database.run(
      `UPDATE texts SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    return Text.findById(this.id);
  }

  async delete() {
    await database.run('DELETE FROM texts WHERE id = ?', [this.id]);
    return true;
  }

  async publish(userId) {
    return this.update({ status: 'published' }, userId);
  }

  async unpublish(userId) {
    return this.update({ status: 'draft' }, userId);
  }

  async archive(userId) {
    return this.update({ status: 'archived' }, userId);
  }

  toJSON() {
    return {
      id: this.id,
      key: this.key,
      namespace: this.namespace,
      language: this.language,
      content: this.content,
      description: this.description,
      status: this.status,
      version: this.version,
      created_by: this.created_by,
      updated_by: this.updated_by,
      created_at: this.created_at,
      updated_at: this.updated_at
    };
  }
}

export default Text;