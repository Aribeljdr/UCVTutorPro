import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Import routes
import authRoutes from './routes/auth.js';
import textsRoutes from './routes/texts.js';
import subjectsRoutes from './routes/subjects.js';
import lessonsRoutes from './routes/lessons.js';

// Import database
import { initializeDatabase } from './config/database.js';

// Import Swagger
import { specs, swaggerUi } from './config/swagger.js';

// Initialize environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      scriptSrcAttr: ["'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Demasiadas solicitudes, intenta de nuevo en 15 minutos'
    }
  }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 auth requests per windowMs
  message: {
    success: false,
    error: {
      code: 'AUTH_RATE_LIMIT_EXCEEDED',
      message: 'Demasiados intentos de autenticación, intenta de nuevo en 15 minutos'
    }
  }
});

// CORS configuration - Allow all origins for testing
const corsOptions = {
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Apply rate limiting
app.use('/api/auth', authLimiter);
app.use('/api', limiter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    data: {
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development'
    }
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/texts', textsRoutes);
app.use('/api/subjects', subjectsRoutes);
app.use('/api/lessons', lessonsRoutes);

// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'UCVTutor API Documentation'
}));

// Serve test page directly from backend to avoid CORS issues
app.get('/test', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
    <title>Prueba Backend-Frontend - SIN CORS</title>
    <style>
        body { font-family: Arial; padding: 20px; background: #f0f0f0; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 20px; border-radius: 10px; }
        button { padding: 10px 20px; margin: 10px; font-size: 16px; cursor: pointer; background: #007bff; color: white; border: none; border-radius: 5px; }
        .success { background: #d4edda; padding: 10px; border-radius: 5px; margin: 10px 0; color: #155724; }
        .error { background: #f8d7da; padding: 10px; border-radius: 5px; margin: 10px 0; color: #721c24; }
        .data { background: #e2e3e5; padding: 10px; border-radius: 5px; margin: 10px 0; white-space: pre-wrap; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🧪 Prueba de Conexión Backend-Frontend</h1>
        <p><strong>Estado:</strong> Página servida desde el backend - Sin problemas de CORS</p>

        <h2>1. Probar Salud del Backend</h2>
        <button onclick="testHealth()">Test Health</button>
        <div id="health-result"></div>

        <h2>2. Obtener Materias</h2>
        <button onclick="getSubjects()">Obtener Materias</button>
        <div id="subjects-result"></div>

        <h2>3. Crear Usuario</h2>
        <button onclick="sendData()">Crear Usuario de Prueba</button>
        <div id="send-result"></div>

        <h2>4. Autenticación</h2>
        <button onclick="testAuth()">Login de Prueba</button>
        <div id="auth-result"></div>
    </div>

    <script>
        async function testHealth() {
            const result = document.getElementById('health-result');
            result.innerHTML = '<div>⏳ Probando...</div>';
            try {
                const response = await fetch('/health');
                const data = await response.json();
                result.innerHTML = '<div class="success">✅ Backend conectado: ' + data.data.status + '</div>';
            } catch (error) {
                result.innerHTML = '<div class="error">❌ Error: ' + error.message + '</div>';
            }
        }

        async function getSubjects() {
            const result = document.getElementById('subjects-result');
            result.innerHTML = '<div>⏳ Obteniendo materias...</div>';
            try {
                const response = await fetch('/api/subjects');
                const data = await response.json();
                if (data.success) {
                    result.innerHTML = '<div class="success">✅ Materias obtenidas: ' + data.data.count + ' materias</div><div class="data">' + JSON.stringify(data.data.subjects, null, 2) + '</div>';
                } else {
                    result.innerHTML = '<div class="error">❌ Error del servidor: ' + data.error.message + '</div>';
                }
            } catch (error) {
                result.innerHTML = '<div class="error">❌ Error de conexión: ' + error.message + '</div>';
            }
        }

        async function sendData() {
            const result = document.getElementById('send-result');
            result.innerHTML = '<div>⏳ Creando usuario...</div>';
            try {
                const userData = {
                    email: 'test' + Date.now() + '@test.com',
                    password: 'test123',
                    role: 'admin'
                };

                const response = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(userData)
                });

                const data = await response.json();
                if (data.success) {
                    result.innerHTML = '<div class="success">✅ Usuario creado exitosamente</div><div class="data">Email: ' + userData.email + '</div>';
                } else {
                    result.innerHTML = '<div class="error">❌ Error: ' + data.error.message + '</div>';
                }
            } catch (error) {
                result.innerHTML = '<div class="error">❌ Error de conexión: ' + error.message + '</div>';
            }
        }

        async function testAuth() {
            const result = document.getElementById('auth-result');
            result.innerHTML = '<div>⏳ Autenticando...</div>';
            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: 'admin@test.com', password: 'admin123' })
                });

                const data = await response.json();
                if (data.success) {
                    result.innerHTML = '<div class="success">✅ Login exitoso</div><div class="data">Token: ' + data.data.token.substring(0, 50) + '...</div>';
                } else {
                    result.innerHTML = '<div class="error">❌ Error de login: ' + data.error.message + '</div>';
                }
            } catch (error) {
                result.innerHTML = '<div class="error">❌ Error de conexión: ' + error.message + '</div>';
            }
        }

        window.onload = function() {
            console.log('🧪 Página de prueba cargada - Sin CORS');
            testHealth();
        }
    </script>
</body>
</html>
  `);
});

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'ENDPOINT_NOT_FOUND',
      message: 'Endpoint no encontrado'
    }
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error('Global error handler:', error);

  // Handle CORS errors
  if (error.message === 'No permitido por CORS') {
    return res.status(403).json({
      success: false,
      error: {
        code: 'CORS_ERROR',
        message: 'Origen no permitido por CORS'
      }
    });
  }

  // Handle JSON parsing errors
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: 'JSON malformado'
      }
    });
  }

  // Default error response
  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Error interno del servidor'
    }
  });
});

// Initialize database and start server
const startServer = async () => {
  try {
    console.log('🔄 Inicializando base de datos...');
    await initializeDatabase();
    console.log('✅ Base de datos inicializada correctamente');

    app.listen(PORT, () => {
      console.log(`🚀 Servidor ejecutándose en puerto ${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/health`);
      console.log(`🔐 Auth API: http://localhost:${PORT}/api/auth`);
      console.log(`📝 Texts API: http://localhost:${PORT}/api/texts`);
      console.log(`📚 API Docs: http://localhost:${PORT}/api-docs`);
      console.log(`🌍 Entorno: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('❌ Error al inicializar el servidor:', error);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Recibida señal SIGINT, cerrando servidor...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Recibida señal SIGTERM, cerrando servidor...');
  process.exit(0);
});

// Start the server
startServer();