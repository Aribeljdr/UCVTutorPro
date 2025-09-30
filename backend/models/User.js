import bcrypt from 'bcryptjs';
import database from '../config/database.js';

class User {
  constructor(data) {
    this.id = data.id;
    this.email = data.email;
    this.role = data.role;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  static async create(userData) {
    const { email, password, role = 'admin' } = userData;

    // Hash password
    const saltRounds = 12;
    const password_hash = await bcrypt.hash(password, saltRounds);

    const result = await database.run(
      `INSERT INTO users (email, password_hash, role, updated_at)
       VALUES (?, ?, ?, CURRENT_TIMESTAMP)`,
      [email, password_hash, role]
    );

    return this.findById(result.id);
  }

  static async findById(id) {
    const row = await database.get(
      'SELECT id, email, role, created_at, updated_at FROM users WHERE id = ?',
      [id]
    );
    return row ? new User(row) : null;
  }

  static async findByEmail(email) {
    const row = await database.get(
      'SELECT id, email, role, created_at, updated_at FROM users WHERE email = ?',
      [email]
    );
    return row ? new User(row) : null;
  }

  static async authenticate(email, password) {
    const row = await database.get(
      'SELECT id, email, password_hash, role, created_at, updated_at FROM users WHERE email = ?',
      [email]
    );

    if (!row) {
      return null;
    }

    const isValid = await bcrypt.compare(password, row.password_hash);
    if (!isValid) {
      return null;
    }

    return new User({
      id: row.id,
      email: row.email,
      role: row.role,
      created_at: row.created_at,
      updated_at: row.updated_at
    });
  }

  static async getAll() {
    const rows = await database.all(
      'SELECT id, email, role, created_at, updated_at FROM users ORDER BY created_at DESC'
    );
    return rows.map(row => new User(row));
  }

  async update(userData) {
    const updates = [];
    const values = [];

    if (userData.email) {
      updates.push('email = ?');
      values.push(userData.email);
    }

    if (userData.password) {
      const password_hash = await bcrypt.hash(userData.password, 12);
      updates.push('password_hash = ?');
      values.push(password_hash);
    }

    if (userData.role) {
      updates.push('role = ?');
      values.push(userData.role);
    }

    updates.push('updated_at = CURRENT_TIMESTAMP');
    values.push(this.id);

    await database.run(
      `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    return User.findById(this.id);
  }

  async delete() {
    await database.run('DELETE FROM users WHERE id = ?', [this.id]);
    return true;
  }

  toJSON() {
    return {
      id: this.id,
      email: this.email,
      role: this.role,
      created_at: this.created_at,
      updated_at: this.updated_at
    };
  }
}

export default User;