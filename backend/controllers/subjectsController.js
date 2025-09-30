import Subject from '../models/Subject.js';

const subjectModel = new Subject();

// Get all subjects
export const getAllSubjects = async (req, res) => {
  try {
    const subjects = await subjectModel.findAll();

    res.json({
      success: true,
      data: {
        subjects,
        count: subjects.length
      }
    });
  } catch (error) {
    console.error('Error getting subjects:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SUBJECTS_FETCH_ERROR',
        message: 'Error al obtener las materias'
      }
    });
  }
};

// Get subject by ID
export const getSubjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const subject = await subjectModel.findById(id);

    if (!subject) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'SUBJECT_NOT_FOUND',
          message: 'Materia no encontrada'
        }
      });
    }

    res.json({
      success: true,
      data: {
        subject
      }
    });
  } catch (error) {
    console.error('Error getting subject:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SUBJECT_FETCH_ERROR',
        message: 'Error al obtener la materia'
      }
    });
  }
};

// Get subject topics
export const getSubjectTopics = async (req, res) => {
  try {
    const { id } = req.params;
    const topics = await subjectModel.getTopics(id);

    if (!topics) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'SUBJECT_NOT_FOUND',
          message: 'Materia no encontrada'
        }
      });
    }

    res.json({
      success: true,
      data: {
        subject_id: id,
        topics
      }
    });
  } catch (error) {
    console.error('Error getting subject topics:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'TOPICS_FETCH_ERROR',
        message: 'Error al obtener los temas de la materia'
      }
    });
  }
};

// Create subject (admin only)
export const createSubject = async (req, res) => {
  try {
    const { id, name, icon, color, description, topics } = req.body;

    // Validate required fields
    if (!id || !name || !icon || !color || !description || !Array.isArray(topics)) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Todos los campos son obligatorios y topics debe ser un array'
        }
      });
    }

    // Check if subject already exists
    const existingSubject = await subjectModel.findById(id);
    if (existingSubject) {
      return res.status(409).json({
        success: false,
        error: {
          code: 'SUBJECT_EXISTS',
          message: 'Ya existe una materia con este ID'
        }
      });
    }

    const subject = await subjectModel.create({
      id,
      name,
      icon,
      color,
      description,
      topics
    });

    res.status(201).json({
      success: true,
      data: {
        subject,
        message: 'Materia creada exitosamente'
      }
    });
  } catch (error) {
    console.error('Error creating subject:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SUBJECT_CREATE_ERROR',
        message: 'Error al crear la materia'
      }
    });
  }
};

// Update subject (admin only)
export const updateSubject = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, icon, color, description, topics } = req.body;

    // Validate required fields
    if (!name || !icon || !color || !description || !Array.isArray(topics)) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Todos los campos son obligatorios y topics debe ser un array'
        }
      });
    }

    const subject = await subjectModel.update(id, {
      name,
      icon,
      color,
      description,
      topics
    });

    if (!subject) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'SUBJECT_NOT_FOUND',
          message: 'Materia no encontrada'
        }
      });
    }

    res.json({
      success: true,
      data: {
        subject,
        message: 'Materia actualizada exitosamente'
      }
    });
  } catch (error) {
    console.error('Error updating subject:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SUBJECT_UPDATE_ERROR',
        message: 'Error al actualizar la materia'
      }
    });
  }
};

// Delete subject (admin only)
export const deleteSubject = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await subjectModel.delete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'SUBJECT_NOT_FOUND',
          message: 'Materia no encontrada'
        }
      });
    }

    res.json({
      success: true,
      data: {
        message: 'Materia eliminada exitosamente'
      }
    });
  } catch (error) {
    console.error('Error deleting subject:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'SUBJECT_DELETE_ERROR',
        message: 'Error al eliminar la materia'
      }
    });
  }
};