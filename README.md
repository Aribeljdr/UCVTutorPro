# UCV Tutor

Sistema completo de tutoría académica con frontend React y backend Node.js.

## Estructura del Proyecto

```
UCVTutor/
├── frontend/          # Aplicación React (Cliente)
├── backend/           # API Node.js (Servidor)
├── components/        # Componentes compartidos del proyecto original
├── src/              # Código fuente compartido del proyecto original
├── data/             # Datos del proyecto original
└── utils/            # Utilidades compartidas
```

## Instalación

### Instalación completa (recomendado)
```bash
npm run install:all
```

### Instalación manual
```bash
# Instalar dependencias del proyecto raíz
npm install

# Instalar dependencias del frontend
cd frontend
npm install

# Instalar dependencias del backend
cd ../backend
npm install
```

## Desarrollo

### Ejecutar ambos servidores simultáneamente
```bash
npm run dev
```

### Ejecutar por separado
```bash
# Solo frontend (puerto 5173)
npm run dev:frontend

# Solo backend (puerto 3000)
npm run dev:backend
```

## Producción

### Build del frontend
```bash
npm run build
```

### Ejecutar servidor de producción
```bash
npm start
```

## Tecnologías

### Frontend
- React
- Vite
- Tailwind CSS
- ESLint

### Backend
- Node.js
- Express
- Base de datos (ver backend/README.md)

## Documentación

- [Frontend README](./frontend/README.md)
- [Backend README](./backend/README.md)
- [Guía Completa del Proyecto](./GUIA_COMPLETA_PROYECTO.md)