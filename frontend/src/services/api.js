const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      throw error;
    }
  }

  // Texts API
  async getBundle(namespace = 'general', language = 'es') {
    return this.request(`/texts/bundle/${namespace}/${language}`);
  }

  async getText(key, namespace = 'general', language = 'es') {
    const params = new URLSearchParams({ key, namespace, language });
    return this.request(`/texts/text?${params}`);
  }

  async getLanguages() {
    return this.request('/texts/languages');
  }

  async getNamespaces() {
    return this.request('/texts/namespaces');
  }

  // Admin texts API (requires authentication)
  async getAllTexts(filters = {}, token) {
    const params = new URLSearchParams(filters);
    return this.request(`/texts?${params}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  async createText(textData, token) {
    return this.request('/texts', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(textData),
    });
  }

  async updateText(id, textData, token) {
    return this.request(`/texts/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(textData),
    });
  }

  async deleteText(id, token) {
    return this.request(`/texts/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // Subjects API
  async getAllSubjects() {
    return this.request('/subjects');
  }

  async getSubjectById(id) {
    return this.request(`/subjects/${id}`);
  }

  async getSubjectTopics(id) {
    return this.request(`/subjects/${id}/topics`);
  }

  async createSubject(subjectData, token) {
    return this.request('/subjects', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(subjectData),
    });
  }

  async updateSubject(id, subjectData, token) {
    return this.request(`/subjects/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(subjectData),
    });
  }

  async deleteSubject(id, token) {
    return this.request(`/subjects/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // Lessons API
  async getAllLessons(subjectId = null) {
    const params = subjectId ? `?subject_id=${subjectId}` : '';
    return this.request(`/lessons${params}`);
  }

  async getLessonByTopic(topic, subjectId = null) {
    const params = subjectId ? `?subject_id=${subjectId}` : '';
    return this.request(`/lessons/topic/${encodeURIComponent(topic)}${params}`);
  }

  async getLessonFlow(topic, subjectId = null) {
    const params = subjectId ? `?subject_id=${subjectId}` : '';
    return this.request(`/lessons/topic/${encodeURIComponent(topic)}/flow${params}`);
  }

  async getLessonsBySubject(subjectId) {
    return this.request(`/lessons/subject/${subjectId}`);
  }

  async createLesson(lessonData, token) {
    return this.request('/lessons', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(lessonData),
    });
  }

  async updateLesson(id, lessonData, token) {
    return this.request(`/lessons/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(lessonData),
    });
  }

  async deleteLesson(id, token) {
    return this.request(`/lessons/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // Auth API
  async login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(email, password, role = 'admin') {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, role }),
    });
  }

  async getProfile(token) {
    return this.request('/auth/profile', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  async refreshToken(token) {
    return this.request('/auth/refresh', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
}

const apiService = new ApiService();
export default apiService;