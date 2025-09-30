import express from 'express';
import {
  getAllSubjects,
  getSubjectById,
  getSubjectTopics,
  createSubject,
  updateSubject,
  deleteSubject
} from '../controllers/subjectsController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllSubjects);
router.get('/:id', getSubjectById);
router.get('/:id/topics', getSubjectTopics);

// Admin routes (require authentication)
router.post('/', authenticateToken, requireAdmin, createSubject);
router.put('/:id', authenticateToken, requireAdmin, updateSubject);
router.delete('/:id', authenticateToken, requireAdmin, deleteSubject);

export default router;