# 🎓 UCV Tutor React

Sistema de tutoría inteligente desarrollado en React para la Universidad Central de Venezuela (UCV). Una plataforma moderna de aprendizaje personalizado con inteligencia artificial.

## ✨ Características

### 🔥 Core Features
- **Dashboard Interactivo**: Vista general de cursos y progreso
- **Sistema de Evaluaciones**: Evaluaciones personalizadas por materia
- **Historial de Exámenes**: Seguimiento completo de resultados
- **Temas por Repasar**: Identificación automática de áreas de mejora
- **Barras de Progreso**: Visualización del avance por tema y materia
- **Perfil de Usuario**: Información personal y estadísticas

### 🎨 Tecnologías Modernas
- **React 18**: Framework principal con hooks modernos
- **Vite**: Build tool ultra rápido
- **Tailwind CSS**: Estilos utilitarios y responsive design
- **Framer Motion**: Animaciones fluidas y interactivas
- **Zustand**: Estado global ligero y performante
- **React Router**: Navegación SPA moderna
- **Lucide React**: Iconos SVG optimizados

### 🏗️ Arquitectura
- **Componentes Reutilizables**: Sistema de componentes modular
- **Estado Global**: Gestión centralizada con Zustand
- **Routing Protegido**: Rutas autenticadas y públicas
- **Responsive Design**: Adaptable a todos los dispositivos
- **TypeScript Ready**: Preparado para migración a TypeScript

## 📁 Estructura del Proyecto

```
tutor-react/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── common/          # Componentes reutilizables
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   └── LoadingScreen.jsx
│   │   ├── layout/          # Componentes de layout
│   │   │   ├── Layout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Header.jsx
│   │   ├── forms/           # Componentes de formularios
│   │   └── quiz/            # Componentes del sistema de quiz
│   ├── pages/               # Páginas principales
│   │   ├── Dashboard.jsx
│   │   ├── Profile.jsx
│   │   ├── Topics.jsx
│   │   ├── Exams.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── stores/              # Estado global (Zustand)
│   │   └── useAppStore.js
│   ├── data/                # Datos estáticos
│   │   ├── subjects.js
│   │   └── lessons.js
│   ├── utils/               # Utilidades
│   │   └── cn.js
│   ├── styles/              # Estilos globales
│   │   └── globals.css
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js 16+
- npm o yarn

### Instalación

1. **Clonar el repositorio**
   ```bash
   cd tutor-react
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   # o
   yarn install
   ```

3. **Iniciar servidor de desarrollo**
   ```bash
   npm run dev
   # o
   yarn dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

### 🎯 Credenciales Demo
- **Email**: `demo@ucv.edu.pe`
- **Contraseña**: `demo123`

## 📋 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Producción
npm run build        # Construye para producción
npm run preview      # Preview de build de producción

# Calidad de código
npm run lint         # Ejecuta ESLint
```

## 🎨 Componentes Principales

### 🧩 Componentes Comunes

#### Button
```jsx
import Button from '@/components/common/Button'

<Button variant="primary" size="lg" onClick={handleClick}>
  Texto del botón
</Button>
```

#### Card
```jsx
import { Card, CardHeader, CardBody, CardTitle } from '@/components/common/Card'

<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
  </CardHeader>
  <CardBody>
    Contenido
  </CardBody>
</Card>
```

#### ProgressBar
```jsx
import ProgressBar from '@/components/common/ProgressBar'

<ProgressBar
  percentage={75}
  color="blue"
  label="Progreso"
  animated={true}
/>
```

### 🏗️ Layout Components

- **Layout**: Wrapper principal con autenticación
- **Sidebar**: Navegación lateral con animaciones
- **Header**: Cabecera con información del usuario

## 🗂️ Estado Global (Zustand)

El estado de la aplicación se gestiona con Zustand:

```javascript
import { useAppStore } from '@/stores/useAppStore'

const {
  currentUser,
  examHistory,
  addExamResult,
  getSubjectProgress
} = useAppStore()
```

### Estado Principal
- `currentUser`: Usuario actual autenticado
- `examHistory`: Historial de exámenes realizados
- `userAssessment`: Datos de evaluación del usuario
- `isAuthenticated`: Estado de autenticación

### Métodos Principales
- `setCurrentUser()`: Establece usuario actual
- `addExamResult()`: Agrega resultado de examen
- `getSubjectProgress()`: Calcula progreso por materia
- `getTopicProgress()`: Calcula progreso por tema

## 🎯 Funcionalidades Implementadas

### ✅ Completadas
- [x] Sistema de autenticación (Login/Register)
- [x] Dashboard con resumen de cursos
- [x] Perfil de usuario con estadísticas
- [x] Historial completo de exámenes
- [x] Temas por repasar con progreso
- [x] Barras de progreso dinámicas
- [x] Responsive design completo
- [x] Animaciones fluidas con Framer Motion
- [x] Sistema de routing protegido

### 🔄 En Desarrollo
- [ ] Sistema de quiz interactivo
- [ ] Chat con tutor IA
- [ ] Evaluaciones de nivel
- [ ] Certificados digitales
- [ ] Sistema de notificaciones

### 🔮 Próximas Funcionalidades
- [ ] Modo oscuro
- [ ] Internacionalización (i18n)
- [ ] Progressive Web App (PWA)
- [ ] Análiticas avanzadas
- [ ] Integración con APIs externas

## 🎨 Personalización de Temas

### Colores por Materia
```javascript
const subjectColors = {
  matematicas: 'blue',
  fisica: 'purple',
  ingles: 'green',
  historia: 'yellow',
  comunicacion: 'pink',
  civica: 'indigo'
}
```

### Animaciones Personalizadas
- Configuradas en `tailwind.config.js`
- Animaciones con Framer Motion
- Transiciones suaves entre páginas

## 🚀 Optimizaciones

### Performance
- **Lazy Loading**: Carga diferida de componentes
- **Code Splitting**: División automática de código
- **Tree Shaking**: Eliminación de código no usado
- **Bundle Analysis**: Análisis de tamaño de bundles

### SEO y Accesibilidad
- Meta tags optimizados
- Estructura semántica HTML
- Navegación por teclado
- Contraste de colores accesible

## 🤝 Contribución

### Estructura de Commits
```bash
git commit -m "feat: nueva funcionalidad"
git commit -m "fix: corrección de bug"
git commit -m "docs: actualización documentación"
git commit -m "style: cambios de estilo"
git commit -m "refactor: refactorización de código"
```

### Pull Requests
1. Fork del repositorio
2. Crear branch feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -am 'feat: agregar nueva funcionalidad'`)
4. Push al branch (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## 📱 Responsive Design

La aplicación es completamente responsive:

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**: sm, md, lg, xl, 2xl
- **Touch Friendly**: Elementos táctiles optimizados
- **Adaptive Layout**: Layout que se adapta al contenido

## 🔧 Configuración de Desarrollo

### ESLint
```json
{
  "extends": ["react", "react-hooks"],
  "rules": {
    "react/prop-types": "off",
    "react-hooks/exhaustive-deps": "warn"
  }
}
```

### Alias de Imports
```javascript
// Configurado en vite.config.js
import Component from '@/components/Component'
import { useStore } from '@/stores/useStore'
```

## 📊 Métricas y Analytics

### Performance Metrics
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Cumulative Layout Shift (CLS)
- First Input Delay (FID)

### Bundle Size
- Análisis con `npm run build`
- Optimización automática de assets
- Compresión gzip habilitada

## 🛡️ Seguridad

### Mejores Prácticas
- Validación de inputs
- Sanitización de datos
- Rutas protegidas
- Headers de seguridad

### Autenticación
- JWT tokens (preparado)
- Refresh tokens (preparado)
- Session management
- Protected routes

## 📚 Recursos

### Documentación Oficial
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Zustand](https://github.com/pmndrs/zustand)

### Tutoriales Útiles
- React Hooks
- Tailwind CSS Patterns
- Framer Motion Animations
- Zustand State Management

## 👥 Equipo

**Grupo 3 - UCV Machine Learning**
- Desarrollo completo de la plataforma
- Diseño UX/UI moderno
- Arquitectura escalable

## 📄 Licencia

MIT License - ver archivo `LICENSE` para detalles.

---

**🎓 UCV Tutor React** - Sistema de aprendizaje inteligente para el futuro de la educación.

> Desarrollado con ❤️ para la Universidad Central de Venezuela