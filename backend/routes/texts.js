import express from 'express';
import {
  getBundle,
  getText,
  getAllTexts,
  createText,
  updateText,
  deleteText,
  bulkUpdateStatus,
  publishText,
  unpublishText,
  getLanguages,
  getNamespaces
} from '../controllers/textsController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';
import { validate, textSchemas, validateParams } from '../middleware/validation.js';

const router = express.Router();

// Public endpoints - No authentication required

/**
 * @swagger
 * /api/texts/bundle/{namespace}/{language}:
 *   get:
 *     summary: Obtener bundle de textos publicados
 *     tags: [Texts]
 *     parameters:
 *       - in: path
 *         name: namespace
 *         required: true
 *         schema:
 *           type: string
 *         description: Namespace de los textos (ej. navigation, general)
 *       - in: path
 *         name: language
 *         required: true
 *         schema:
 *           type: string
 *         description: Código de idioma (ej. es, en)
 *     responses:
 *       200:
 *         description: Bundle de textos obtenido exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     bundle:
 *                       type: object
 *                       description: Objeto con todos los textos organizados por clave
 *       404:
 *         description: Namespace o idioma no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/bundle/:namespace/:language',
  validateParams.namespace,
  validateParams.language,
  getBundle
);

/**
 * @route   GET /api/texts/text
 * @desc    Get specific published text by key
 * @access  Public
 * @query   key (required), namespace (optional), language (optional)
 */
router.get('/text', getText);

/**
 * @route   GET /api/texts/languages
 * @desc    Get available languages
 * @access  Public
 */
router.get('/languages', getLanguages);

/**
 * @route   GET /api/texts/namespaces
 * @desc    Get available namespaces
 * @access  Public
 */
router.get('/namespaces', getNamespaces);

// Admin endpoints - Authentication required

/**
 * @route   GET /api/texts
 * @desc    Get all texts with filters (admin only)
 * @access  Private (Admin)
 */
router.get('/',
  authenticateToken,
  requireAdmin,
  validate(textSchemas.query, 'query'),
  getAllTexts
);

/**
 * @route   POST /api/texts
 * @desc    Create new text (admin only)
 * @access  Private (Admin)
 */
router.post('/',
  authenticateToken,
  requireAdmin,
  validate(textSchemas.create),
  createText
);

/**
 * @route   PUT /api/texts/:id
 * @desc    Update text (admin only)
 * @access  Private (Admin)
 */
router.put('/:id',
  authenticateToken,
  requireAdmin,
  validateParams.id,
  validate(textSchemas.update),
  updateText
);

/**
 * @route   DELETE /api/texts/:id
 * @desc    Delete text (admin only)
 * @access  Private (Admin)
 */
router.delete('/:id',
  authenticateToken,
  requireAdmin,
  validateParams.id,
  deleteText
);

/**
 * @route   PUT /api/texts/bulk-status
 * @desc    Bulk update text status (admin only)
 * @access  Private (Admin)
 */
router.put('/bulk-status',
  authenticateToken,
  requireAdmin,
  validate(textSchemas.bulkUpdate),
  bulkUpdateStatus
);

/**
 * @route   PUT /api/texts/:id/publish
 * @desc    Publish text (admin only)
 * @access  Private (Admin)
 */
router.put('/:id/publish',
  authenticateToken,
  requireAdmin,
  validateParams.id,
  publishText
);

/**
 * @route   PUT /api/texts/:id/unpublish
 * @desc    Unpublish text (admin only)
 * @access  Private (Admin)
 */
router.put('/:id/unpublish',
  authenticateToken,
  requireAdmin,
  validateParams.id,
  unpublishText
);

export default router;