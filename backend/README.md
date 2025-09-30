# UCVTutor Backend API

Sistema backend para gestión de textos e internacionalización (i18n) del proyecto UCVTutor.

## 🚀 Características

- **API RESTful** completa para gestión de textos multiidioma
- **Autenticación JWT** con roles de administrador
- **Base de datos SQLite** con modelos ORM personalizados
- **Validación robusta** usando Joi
- **CORS configurado** para desarrollo y producción
- **Rate limiting** para protección contra ataques
- **Middleware de seguridad** con Helmet
- **Logging** estructurado para debugging

## 📋 Requisitos

- Node.js 18.0.0 o superior
- npm o yarn

## 🛠️ Instalación

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno:**
   ```bash
   cp .env.example .env
   ```

   Editar `.env` con tus configuraciones específicas.

3. **Crear usuario administrador:**
   ```bash
   # El servidor automáticamente inicializa la base de datos
   # Luego crear admin vía API:
   curl -X POST http://localhost:5000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@test.com","password":"admin123","role":"admin"}'
   ```

## 🚦 Uso

### Desarrollo
```bash
npm run dev
```
Servidor en: http://localhost:5000

### Producción
```bash
npm start
```

### Scripts disponibles
- `npm start` - Ejecutar servidor en producción
- `npm run dev` - Ejecutar con nodemon para desarrollo
- `npm run seed` - Poblar base de datos con datos de ejemplo

## 📚 API Endpoints

### Health Check
```
GET /health
```

### Autenticación
```
POST /api/auth/register  # Crear usuario admin
POST /api/auth/login     # Iniciar sesión
GET  /api/auth/profile   # Obtener perfil (requiere auth)
POST /api/auth/refresh   # Renovar token (requiere auth)
```

### Textos (Públicos)
```
GET /api/texts/bundle/:namespace/:language  # Obtener bundle de textos
GET /api/texts/text?key=&namespace=&language=  # Obtener texto específico
GET /api/texts/languages     # Obtener idiomas disponibles
GET /api/texts/namespaces    # Obtener namespaces disponibles
```

### Textos (Administración)
```
GET    /api/texts           # Listar todos los textos (requiere admin)
POST   /api/texts           # Crear texto (requiere admin)
PUT    /api/texts/:id       # Actualizar texto (requiere admin)
DELETE /api/texts/:id       # Eliminar texto (requiere admin)
PUT    /api/texts/bulk-status  # Actualización masiva (requiere admin)
PUT    /api/texts/:id/publish    # Publicar texto (requiere admin)
PUT    /api/texts/:id/unpublish  # Despublicar texto (requiere admin)
```

## 📄 Formatos de Datos

### Texto
```json
{
  "id": 1,
  "key": "nav.home",
  "namespace": "navigation",
  "language": "es",
  "content": "Inicio",
  "description": "Texto del menú principal",
  "status": "published",
  "version": 1,
  "created_by": 1,
  "updated_by": 1,
  "created_at": "2025-09-28T04:31:57.000Z",
  "updated_at": "2025-09-28T04:31:57.000Z"
}
```

### Bundle (formato anidado)
```json
{
  "success": true,
  "data": {
    "namespace": "navigation",
    "language": "es",
    "bundle": {
      "nav": {
        "home": "Inicio",
        "courses": "Cursos",
        "exams": "Exámenes"
      }
    }
  }
}
```

## 🔐 Autenticación

### Registro de Admin
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@test.com",
    "password": "admin123",
    "role": "admin"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@test.com",
    "password": "admin123"
  }'
```

### Uso del Token
```bash
# Incluir en headers de requests autenticados
Authorization: Bearer <tu-jwt-token>
```

## 📊 Ejemplos de Uso

### 1. Crear texto nuevo
```bash
curl -X POST http://localhost:5000/api/texts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "key": "welcome.message",
    "namespace": "dashboard",
    "language": "es",
    "content": "Bienvenido al sistema",
    "description": "Mensaje de bienvenida",
    "status": "published"
  }'
```

### 2. Obtener bundle para React
```bash
curl http://localhost:5000/api/texts/bundle/dashboard/es
```

### 3. Búsqueda de textos (admin)
```bash
curl "http://localhost:5000/api/texts?namespace=dashboard&language=es&status=published" \
  -H "Authorization: Bearer <token>"
```

## 🗂️ Estructura del Proyecto

```
backend/
├── config/
│   └── database.js          # Configuración de SQLite
├── controllers/
│   ├── authController.js    # Lógica de autenticación
│   └── textsController.js   # Lógica de textos
├── middleware/
│   ├── auth.js             # Middleware de autenticación
│   └── validation.js       # Validación con Joi
├── models/
│   ├── User.js             # Modelo de usuario
│   └── Text.js             # Modelo de texto
├── routes/
│   ├── auth.js             # Rutas de autenticación
│   └── texts.js            # Rutas de textos
├── scripts/
│   └── seed.js             # Script de seed
├── data/
│   ├── database.sqlite     # Base de datos SQLite
│   └── backups/            # Respaldos automáticos
├── .env                    # Variables de entorno
├── .env.example            # Ejemplo de configuración
├── package.json
└── server.js               # Punto de entrada
```

## 🌍 Variables de Entorno

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_PATH=./data/database.sqlite
DB_BACKUP_PATH=./data/backups

# JWT Configuration
JWT_SECRET=ucv-tutor-secret-key-2024-change-in-production
JWT_EXPIRE=7d

# CORS Configuration
FRONTEND_URLS=http://localhost:3003

# Admin Configuration
ADMIN_EMAIL=admin@test.com
ADMIN_PASSWORD=admin123

# Logging
LOG_LEVEL=info
```

## 🔒 Seguridad

- **Rate Limiting**: 100 requests/15min general, 5 requests/15min para auth
- **CORS**: Configurado para dominios específicos
- **Helmet**: Headers de seguridad automáticos
- **JWT**: Tokens con expiración configurable
- **Validación**: Sanitización de inputs con Joi
- **Passwords**: Hash con bcrypt

## 🔧 Integración con Frontend (React)

### Hook personalizado para textos
```javascript
// useTexts.js
import { useState, useEffect } from 'react';

export const useTexts = (namespace = 'general', language = 'es') => {
  const [texts, setTexts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/texts/bundle/${namespace}/${language}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setTexts(data.data.bundle);
        }
        setLoading(false);
      });
  }, [namespace, language]);

  return { texts, loading };
};
```

### Uso en componentes
```jsx
function Navigation() {
  const { texts, loading } = useTexts('navigation', 'es');

  if (loading) return <div>Cargando...</div>;

  return (
    <nav>
      <a href="/">{texts.nav?.home}</a>
      <a href="/courses">{texts.nav?.courses}</a>
      <a href="/exams">{texts.nav?.exams}</a>
    </nav>
  );
}
```

## 📝 Notas de Desarrollo

1. **Base de datos**: SQLite para simplicidad de desarrollo y despliegue
2. **Versionado**: Los textos mantienen versión para historial
3. **Status**: draft → published → archived
4. **Namespaces**: Organización lógica (navigation, dashboard, auth, etc.)
5. **Bundle format**: Conversión automática de keys con puntos a objetos anidados

## 🚀 Próximos Pasos

- [ ] Implementar backup automático de base de datos
- [ ] Agregar logs más detallados
- [ ] Implementar cache Redis para bundles
- [ ] Agregar endpoints de importación/exportación
- [ ] Implementar webhooks para actualizaciones
- [ ] Agregar métricas de uso

---

**Desarrollado para el proyecto UCVTutor** 🎓