import Joi from 'joi';

// Standard error response format
const sendValidationError = (res, error) => {
  const details = error.details.map(detail => ({
    field: detail.path.join('.'),
    message: detail.message,
    value: detail.context.value
  }));

  return res.status(400).json({
    success: false,
    error: {
      code: 'VALIDATION_ERROR',
      message: 'Datos de entrada inválidos',
      details
    }
  });
};

// Text validation schemas
export const textSchemas = {
  create: Joi.object({
    key: Joi.string()
      .pattern(/^[a-zA-Z0-9_.]+$/)
      .min(1)
      .max(200)
      .required()
      .messages({
        'string.pattern.base': 'La clave solo puede contener letras, números, puntos y guiones bajos',
        'string.max': 'La clave no puede exceder 200 caracteres'
      }),
    namespace: Joi.string()
      .pattern(/^[a-zA-Z0-9_]+$/)
      .min(1)
      .max(50)
      .default('general')
      .messages({
        'string.pattern.base': 'El namespace solo puede contener letras, números y guiones bajos'
      }),
    language: Joi.string()
      .pattern(/^[a-z]{2}(-[A-Z]{2})?$/)
      .default('es')
      .messages({
        'string.pattern.base': 'El idioma debe seguir el formato ISO (ej: es, en, es-PE)'
      }),
    content: Joi.string()
      .min(1)
      .max(10000)
      .required()
      .messages({
        'string.max': 'El contenido no puede exceder 10,000 caracteres'
      }),
    description: Joi.string()
      .max(500)
      .allow(null, '')
      .messages({
        'string.max': 'La descripción no puede exceder 500 caracteres'
      }),
    status: Joi.string()
      .valid('draft', 'published', 'archived')
      .default('draft')
  }),

  update: Joi.object({
    content: Joi.string()
      .min(1)
      .max(10000)
      .messages({
        'string.max': 'El contenido no puede exceder 10,000 caracteres'
      }),
    description: Joi.string()
      .max(500)
      .allow(null, '')
      .messages({
        'string.max': 'La descripción no puede exceder 500 caracteres'
      }),
    status: Joi.string()
      .valid('draft', 'published', 'archived'),
    namespace: Joi.string()
      .pattern(/^[a-zA-Z0-9_]+$/)
      .min(1)
      .max(50)
      .messages({
        'string.pattern.base': 'El namespace solo puede contener letras, números y guiones bajos'
      }),
    language: Joi.string()
      .pattern(/^[a-z]{2}(-[A-Z]{2})?$/)
      .messages({
        'string.pattern.base': 'El idioma debe seguir el formato ISO (ej: es, en, es-PE)'
      })
  }).min(1),

  bulkUpdate: Joi.object({
    ids: Joi.array()
      .items(Joi.number().integer().positive())
      .min(1)
      .max(100)
      .required()
      .messages({
        'array.max': 'No se pueden actualizar más de 100 elementos a la vez'
      }),
    status: Joi.string()
      .valid('draft', 'published', 'archived')
      .required()
  }),

  query: Joi.object({
    namespace: Joi.string()
      .pattern(/^[a-zA-Z0-9_]+$/)
      .messages({
        'string.pattern.base': 'El namespace solo puede contener letras, números y guiones bajos'
      }),
    language: Joi.string()
      .pattern(/^[a-z]{2}(-[A-Z]{2})?$/)
      .messages({
        'string.pattern.base': 'El idioma debe seguir el formato ISO'
      }),
    status: Joi.string()
      .valid('draft', 'published', 'archived'),
    search: Joi.string()
      .max(100)
      .messages({
        'string.max': 'La búsqueda no puede exceder 100 caracteres'
      }),
    limit: Joi.number()
      .integer()
      .min(1)
      .max(100)
      .default(50),
    offset: Joi.number()
      .integer()
      .min(0)
      .default(0)
  })
};

// Auth validation schemas
export const authSchemas = {
  login: Joi.object({
    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.email': 'Debe ser un email válido'
      }),
    password: Joi.string()
      .min(6)
      .required()
      .messages({
        'string.min': 'La contraseña debe tener al menos 6 caracteres'
      })
  }),

  register: Joi.object({
    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.email': 'Debe ser un email válido'
      }),
    password: Joi.string()
      .min(6)
      .required()
      .messages({
        'string.min': 'La contraseña debe tener al menos 6 caracteres'
      }),
    role: Joi.string()
      .valid('admin')
      .default('admin')
  })
};

// Middleware factory for validation
export const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const data = source === 'query' ? req.query : req.body;
    const { error, value } = schema.validate(data, {
      abortEarly: false,
      stripUnknown: true,
      convert: true
    });

    if (error) {
      return sendValidationError(res, error);
    }

    if (source === 'query') {
      req.query = value;
    } else {
      req.body = value;
    }

    next();
  };
};

// Parameter validation
export const validateParams = {
  id: (req, res, next) => {
    const { id } = req.params;
    const numericId = parseInt(id);

    if (!Number.isInteger(numericId) || numericId <= 0) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_PARAMETER',
          message: 'ID debe ser un número entero positivo'
        }
      });
    }

    req.params.id = numericId;
    next();
  },

  namespace: (req, res, next) => {
    const { namespace } = req.params;
    const schema = Joi.string().pattern(/^[a-zA-Z0-9_]+$/).required();
    const { error } = schema.validate(namespace);

    if (error) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_PARAMETER',
          message: 'Namespace inválido'
        }
      });
    }

    next();
  },

  language: (req, res, next) => {
    const { language } = req.params;
    const schema = Joi.string().pattern(/^[a-z]{2}(-[A-Z]{2})?$/).required();
    const { error } = schema.validate(language);

    if (error) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_PARAMETER',
          message: 'Código de idioma inválido'
        }
      });
    }

    next();
  }
};