import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'UCVTutor API',
      version: '1.0.0',
      description: 'API para gestión de textos e internacionalización del sistema UCVTutor',
      contact: {
        name: 'UCVTutor Team',
        email: 'admin@ucvtutor.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Servidor de desarrollo'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        User: {
          type: 'object',
          required: ['email', 'password', 'role'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID único del usuario'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email del usuario'
            },
            password: {
              type: 'string',
              minLength: 6,
              description: 'Contraseña del usuario'
            },
            role: {
              type: 'string',
              enum: ['admin', 'user'],
              description: 'Rol del usuario'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de creación'
            }
          }
        },
        Text: {
          type: 'object',
          required: ['key', 'namespace', 'language', 'content'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID único del texto'
            },
            key: {
              type: 'string',
              description: 'Clave identificadora del texto'
            },
            namespace: {
              type: 'string',
              description: 'Namespace o categoría del texto'
            },
            language: {
              type: 'string',
              description: 'Código de idioma (es, en, etc.)'
            },
            content: {
              type: 'string',
              description: 'Contenido del texto'
            },
            description: {
              type: 'string',
              description: 'Descripción opcional del texto'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de creación'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de última actualización'
            }
          }
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'admin@test.com'
            },
            password: {
              type: 'string',
              example: 'admin123'
            }
          }
        },
        LoginResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            data: {
              type: 'object',
              properties: {
                token: {
                  type: 'string',
                  description: 'JWT token de autenticación'
                },
                user: {
                  $ref: '#/components/schemas/User'
                }
              }
            },
            message: {
              type: 'string',
              example: 'Login exitoso'
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            error: {
              type: 'string',
              description: 'Mensaje de error'
            }
          }
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: [
    './routes/*.js',
    './controllers/*.js',
    './server.js'
  ]
};

const specs = swaggerJsdoc(options);

export { specs, swaggerUi };