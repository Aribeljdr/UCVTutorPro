import express from 'express';
import {
  getAllLessons,
  getLessonByTopic,
  getLessonFlow,
  getLessonsBySubject,
  createLesson,
  updateLesson,
  deleteLesson
} from '../controllers/lessonsController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllLessons);
router.get('/topic/:topic', getLessonByTopic);
router.get('/topic/:topic/flow', getLessonFlow);
router.get('/subject/:subject_id', getLessonsBySubject);

// Admin routes (require authentication)
router.post('/', authenticateToken, requireAdmin, createLesson);
router.put('/:id', authenticateToken, requireAdmin, updateLesson);
router.delete('/:id', authenticateToken, requireAdmin, deleteLesson);

export default router;