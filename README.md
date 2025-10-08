# Asistencia de Estudiantes (Frontend)

Proyecto React + Vite + Tailwind para gestionar asistencia de estudiantes (solo frontend).

## Requisitos
- Node.js 18+
- npm 9+

## Instalación
```bash
npm install
```

## Desarrollo
```bash
npm run dev
```
Abrir la URL que muestra la consola (por defecto http://localhost:5173).

## Build de producción
```bash
npm run build
npm run preview
```

## Estructura
- src/App.tsx: UI principal
- src/main.tsx: punto de entrada React
- src/index.css: estilos de Tailwind
- tailwind.config.cjs y postcss.config.cjs
- vite.config.ts

## Personalización
- Edita `initialData` en `App.tsx` para cargar estudiantes de ejemplo.
- Sustituye la lógica de estado por llamadas a APIs cuando tengas backend.
