import Lesson from '../models/Lesson.js';
import Subject from '../models/Subject.js';

const lessonModel = new Lesson();
const subjectModel = new Subject();

// Get all lessons
export const getAllLessons = async (req, res) => {
  try {
    const { subject_id } = req.query;

    let lessons;
    if (subject_id) {
      lessons = await lessonModel.findBySubject(subject_id);
    } else {
      lessons = await lessonModel.findAll();
    }

    res.json({
      success: true,
      data: {
        lessons,
        count: lessons.length,
        subject_id: subject_id || 'all'
      }
    });
  } catch (error) {
    console.error('Error getting lessons:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'LESSONS_FETCH_ERROR',
        message: 'Error al obtener las lecciones'
      }
    });
  }
};

// Get lesson by topic and subject
export const getLessonByTopic = async (req, res) => {
  try {
    const { topic } = req.params;
    const { subject_id } = req.query;

    const lesson = await lessonModel.findByTopic(topic, subject_id);

    if (!lesson) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'LESSON_NOT_FOUND',
          message: 'Lección no encontrada'
        }
      });
    }

    res.json({
      success: true,
      data: {
        lesson
      }
    });
  } catch (error) {
    console.error('Error getting lesson:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'LESSON_FETCH_ERROR',
        message: 'Error al obtener la lección'
      }
    });
  }
};

// Get lesson conversation flow
export const getLessonFlow = async (req, res) => {
  try {
    const { topic } = req.params;
    const { subject_id } = req.query;

    const lessonFlow = await lessonModel.getLessonFlow(topic, subject_id);

    if (!lessonFlow) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'LESSON_NOT_FOUND',
          message: 'Lección no encontrada'
        }
      });
    }

    res.json({
      success: true,
      data: {
        lessonFlow
      }
    });
  } catch (error) {
    console.error('Error getting lesson flow:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'LESSON_FLOW_ERROR',
        message: 'Error al obtener el flujo de la lección'
      }
    });
  }
};

// Get lessons by subject
export const getLessonsBySubject = async (req, res) => {
  try {
    const { subject_id } = req.params;

    // Verify subject exists
    const subject = await subjectModel.findById(subject_id);
    if (!subject) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'SUBJECT_NOT_FOUND',
          message: 'Materia no encontrada'
        }
      });
    }

    const lessons = await lessonModel.findBySubject(subject_id);

    res.json({
      success: true,
      data: {
        subject: subject.name,
        subject_id,
        lessons,
        count: lessons.length
      }
    });
  } catch (error) {
    console.error('Error getting lessons by subject:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'LESSONS_FETCH_ERROR',
        message: 'Error al obtener las lecciones de la materia'
      }
    });
  }
};

// Create lesson (admin only)
export const createLesson = async (req, res) => {
  try {
    const { topic, subject_id, tutor_name, tutor_img, title, nodes } = req.body;

    // Validate required fields
    if (!topic || !subject_id || !tutor_name || !tutor_img || !title || !nodes) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Todos los campos son obligatorios'
        }
      });
    }

    // Verify subject exists
    const subject = await subjectModel.findById(subject_id);
    if (!subject) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'SUBJECT_NOT_FOUND',
          message: 'La materia especificada no existe'
        }
      });
    }

    // Check if lesson already exists
    const existingLesson = await lessonModel.findByTopic(topic, subject_id);
    if (existingLesson) {
      return res.status(409).json({
        success: false,
        error: {
          code: 'LESSON_EXISTS',
          message: 'Ya existe una lección para este tema en esta materia'
        }
      });
    }

    const lesson = await lessonModel.create({
      topic,
      subject_id,
      tutor_name,
      tutor_img,
      title,
      nodes
    });

    res.status(201).json({
      success: true,
      data: {
        lesson,
        message: 'Lección creada exitosamente'
      }
    });
  } catch (error) {
    console.error('Error creating lesson:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'LESSON_CREATE_ERROR',
        message: 'Error al crear la lección'
      }
    });
  }
};

// Update lesson (admin only)
export const updateLesson = async (req, res) => {
  try {
    const { id } = req.params;
    const { topic, subject_id, tutor_name, tutor_img, title, nodes } = req.body;

    // Validate required fields
    if (!topic || !subject_id || !tutor_name || !tutor_img || !title || !nodes) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Todos los campos son obligatorios'
        }
      });
    }

    // Verify subject exists
    const subject = await subjectModel.findById(subject_id);
    if (!subject) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'SUBJECT_NOT_FOUND',
          message: 'La materia especificada no existe'
        }
      });
    }

    const lesson = await lessonModel.update(id, {
      topic,
      subject_id,
      tutor_name,
      tutor_img,
      title,
      nodes
    });

    if (!lesson) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'LESSON_NOT_FOUND',
          message: 'Lección no encontrada'
        }
      });
    }

    res.json({
      success: true,
      data: {
        lesson,
        message: 'Lección actualizada exitosamente'
      }
    });
  } catch (error) {
    console.error('Error updating lesson:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'LESSON_UPDATE_ERROR',
        message: 'Error al actualizar la lección'
      }
    });
  }
};

// Delete lesson (admin only)
export const deleteLesson = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await lessonModel.delete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'LESSON_NOT_FOUND',
          message: 'Lección no encontrada'
        }
      });
    }

    res.json({
      success: true,
      data: {
        message: 'Lección eliminada exitosamente'
      }
    });
  } catch (error) {
    console.error('Error deleting lesson:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'LESSON_DELETE_ERROR',
        message: 'Error al eliminar la lección'
      }
    });
  }
};