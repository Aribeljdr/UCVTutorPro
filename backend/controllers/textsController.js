import Text from '../models/Text.js';

// Public endpoint - Get published texts bundle for a namespace and language
export const getBundle = async (req, res) => {
  try {
    const { namespace, language } = req.params;

    const bundle = await Text.getBundleForNamespace(namespace, language, 'published');

    res.json({
      success: true,
      data: {
        namespace,
        language,
        bundle
      }
    });
  } catch (error) {
    console.error('Get bundle error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }
};

// Public endpoint - Get specific text
export const getText = async (req, res) => {
  try {
    const { key, namespace = 'general', language = 'es' } = req.query;

    if (!key) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'MISSING_KEY',
          message: 'La clave del texto es requerida'
        }
      });
    }

    const text = await Text.findByKey(key, namespace, language);

    if (!text || text.status !== 'published') {
      return res.status(404).json({
        success: false,
        error: {
          code: 'TEXT_NOT_FOUND',
          message: 'Texto no encontrado'
        }
      });
    }

    res.json({
      success: true,
      data: {
        text: text.toJSON()
      }
    });
  } catch (error) {
    console.error('Get text error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }
};

// Admin endpoint - Get all texts with filters
export const getAllTexts = async (req, res) => {
  try {
    const filters = req.query;
    const texts = await Text.getAll(filters);

    // Get total count for pagination (simplified)
    const total = texts.length;

    res.json({
      success: true,
      data: {
        texts: texts.map(text => text.toJSON()),
        pagination: {
          total,
          limit: filters.limit || 50,
          offset: filters.offset || 0
        }
      }
    });
  } catch (error) {
    console.error('Get all texts error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }
};

// Admin endpoint - Create new text
export const createText = async (req, res) => {
  try {
    const textData = req.body;
    const userId = req.user.id;

    // Check if text with same key/namespace/language already exists
    const existing = await Text.findByKey(
      textData.key,
      textData.namespace || 'general',
      textData.language || 'es'
    );

    if (existing) {
      return res.status(409).json({
        success: false,
        error: {
          code: 'TEXT_EXISTS',
          message: 'Ya existe un texto con esta clave, namespace e idioma'
        }
      });
    }

    const text = await Text.create(textData, userId);

    res.status(201).json({
      success: true,
      data: {
        text: text.toJSON()
      }
    });
  } catch (error) {
    console.error('Create text error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }
};

// Admin endpoint - Update text
export const updateText = async (req, res) => {
  try {
    const { id } = req.params;
    const textData = req.body;
    const userId = req.user.id;

    const text = await Text.findById(id);
    if (!text) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'TEXT_NOT_FOUND',
          message: 'Texto no encontrado'
        }
      });
    }

    const updatedText = await text.update(textData, userId);

    res.json({
      success: true,
      data: {
        text: updatedText.toJSON()
      }
    });
  } catch (error) {
    console.error('Update text error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }
};

// Admin endpoint - Delete text
export const deleteText = async (req, res) => {
  try {
    const { id } = req.params;

    const text = await Text.findById(id);
    if (!text) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'TEXT_NOT_FOUND',
          message: 'Texto no encontrado'
        }
      });
    }

    await text.delete();

    res.json({
      success: true,
      data: {
        message: 'Texto eliminado exitosamente'
      }
    });
  } catch (error) {
    console.error('Delete text error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }
};

// Admin endpoint - Bulk update status
export const bulkUpdateStatus = async (req, res) => {
  try {
    const { ids, status } = req.body;
    const userId = req.user.id;

    const updated = await Text.bulkUpdateStatus(ids, status, userId);

    res.json({
      success: true,
      data: {
        message: `${updated} textos actualizados exitosamente`,
        updated_count: updated
      }
    });
  } catch (error) {
    console.error('Bulk update error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }
};

// Admin endpoint - Publish text
export const publishText = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const text = await Text.findById(id);
    if (!text) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'TEXT_NOT_FOUND',
          message: 'Texto no encontrado'
        }
      });
    }

    const publishedText = await text.publish(userId);

    res.json({
      success: true,
      data: {
        text: publishedText.toJSON()
      }
    });
  } catch (error) {
    console.error('Publish text error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }
};

// Admin endpoint - Unpublish text
export const unpublishText = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const text = await Text.findById(id);
    if (!text) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'TEXT_NOT_FOUND',
          message: 'Texto no encontrado'
        }
      });
    }

    const unpublishedText = await text.unpublish(userId);

    res.json({
      success: true,
      data: {
        text: unpublishedText.toJSON()
      }
    });
  } catch (error) {
    console.error('Unpublish text error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }
};

// Public endpoint - Get available languages
export const getLanguages = async (req, res) => {
  try {
    const languages = await Text.getLanguages();

    res.json({
      success: true,
      data: {
        languages
      }
    });
  } catch (error) {
    console.error('Get languages error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }
};

// Public endpoint - Get available namespaces
export const getNamespaces = async (req, res) => {
  try {
    const namespaces = await Text.getNamespaces();

    res.json({
      success: true,
      data: {
        namespaces
      }
    });
  } catch (error) {
    console.error('Get namespaces error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }
};