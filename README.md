# 📋 Project Manager - Task Management App

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

Una aplicación moderna de gestión de proyectos y tareas con interfaz intuitiva, múltiples vistas y análisis en tiempo real.

## ✨ Características Principales

### 📊 Dashboard Interactivo
- **Vista general** del proyecto con métricas clave
- **Gráficos en tiempo real** de progreso
- **Estadísticas detalladas** por estado de tareas
- **Cards visuales** para quick insights

### ✅ Gestión de Tareas
- **Crear, editar y eliminar** tareas fácilmente
- **Estados personalizables**: Pendiente, En Progreso, Completado
- **Filtros avanzados** por estado y prioridad
- **Vista de tabla** con ordenamiento
- **Drag & Drop** para reorganizar (próximamente)

### 📅 Vista de Timeline
- **Visualización temporal** de todas las tareas
- **Identificación de deadlines** y dependencias
- **Vista cronológica** clara y organizada

### 📈 Reportes y Análisis
- **Métricas de rendimiento** del proyecto
- **Gráficos de progreso** con Recharts
- **Análisis de productividad**
- **Exportación de reportes** (próximamente)

### 🗂️ Gestión de Proyectos
- **Múltiples proyectos** en una sola app
- **Switch rápido** entre proyectos
- **Datos persistentes** en localStorage

## 🛠️ Stack Tecnológico

```
Frontend Moderno
├── React 18.3          # Library UI
├── TypeScript 5.8      # Type safety
├── Vite 5.4           # Build tool ultra-rápido
├── React Router 6.30   # Navegación
├── TanStack Query 5.83 # Data fetching
└── Framer Motion 12.23 # Animaciones fluidas

UI Components
├── shadcn/ui          # Componentes de alta calidad
├── Radix UI           # Primitivos accesibles
├── Tailwind CSS 3.4   # Utility-first CSS
├── Lucide React       # Iconos modernos
└── Recharts 2.15      # Gráficos interactivos

Forms & Validation
├── React Hook Form 7.61
└── Zod 3.25           # Schema validation
```

## 🚀 Instalación

### Prerrequisitos
- Node.js 18.x o superior
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/AlvarinoAeaM/project-manager-app.git
cd project-manager-app
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

### Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build para producción
npm run preview      # Preview del build
npm run lint         # Linter ESLint
```

## 📖 Guía de Uso

### 1. Crear un Proyecto

1. Click en el botón **"+"** en el sidebar
2. Ingresa el nombre del proyecto
3. El proyecto aparecerá en la lista

### 2. Gestionar Tareas

#### Crear Tarea:
- Click en **"Nueva Tarea"** en el header
- Completa los detalles (título, descripción, fecha, prioridad)
- Guarda la tarea

#### Editar Tarea:
- Click en el ícono de edición en la tarea
- Modifica los campos necesarios
- Guarda los cambios

#### Cambiar Estado:
- Usa los botones de estado en cada tarea
- O usa drag & drop (próximamente)

### 3. Navegar entre Vistas

Usa el menú lateral para cambiar entre:
- **Dashboard**: Vista general
- **Tareas**: Lista completa de tareas
- **Timeline**: Vista cronológica
- **Reportes**: Análisis y métricas

### 4. Análisis de Reportes

En la vista de Reportes encontrarás:
- Gráfico de distribución de tareas
- Métricas de completitud
- Tendencias de productividad
- Estadísticas detalladas

## 📁 Estructura del Proyecto

```
project-manager-app/
│
├── src/
│   ├── components/
│   │   ├── dashboard/      # Componentes del dashboard
│   │   ├── tasks/          # Gestión de tareas
│   │   ├── timeline/       # Vista de timeline
│   │   ├── reports/        # Reportes y gráficos
│   │   ├── layout/         # Layout components (Header, Sidebar)
│   │   └── ui/             # Componentes UI de shadcn
│   │
│   ├── hooks/              # Custom React hooks
│   │   └── useProjects.ts  # Hook principal de gestión
│   │
│   ├── types/              # TypeScript interfaces
│   ├── lib/                # Utilidades y helpers
│   ├── pages/              # Páginas de la app
│   │   ├── Index.tsx       # Página principal
│   │   └── NotFound.tsx    # 404
│   │
│   ├── App.tsx             # Componente raíz
│   └── main.tsx            # Entry point
│
├── public/                 # Assets estáticos
├── index.html             # HTML template
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── vite.config.ts         # Vite config
└── tailwind.config.ts     # Tailwind config
```

## 🎨 Personalización

### Temas

La app soporta modo claro/oscuro automático usando `next-themes`.

### Modificar Colores

Edita `tailwind.config.ts` para cambiar la paleta:

```typescript
colors: {
  primary: {
    DEFAULT: '#your-color',
    // ...
  }
}
```

### Agregar Nuevas Vistas

1. Crea componente en `src/components/`
2. Agrega ruta en `src/App.tsx`
3. Actualiza el sidebar con la nueva opción

## 💾 Persistencia de Datos

Los datos se guardan automáticamente en **localStorage**:

- Proyectos
- Tareas
- Configuraciones

**Nota:** Los datos persisten en el navegador. Para compartir entre dispositivos, considera implementar backend.

## 🔧 Características Avanzadas

### Custom Hooks

#### `useProjects`
Hook principal que maneja:
- Estado de proyectos
- CRUD de tareas
- Cálculo de estadísticas
- Persistencia en localStorage

```typescript
const {
  projects,
  selectedProject,
  addTask,
  updateTask,
  deleteTask,
  // ...más métodos
} = useProjects();
```

### Validación con Zod

Todos los forms usan Zod para validación robusta:

```typescript
const taskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  // ...
});
```

## 📝 Roadmap

### Próximas Funcionalidades
- [ ] Backend con API REST
- [ ] Autenticación de usuarios
- [ ] Colaboración en tiempo real
- [ ] Notificaciones push
- [ ] Exportación de reportes (PDF/Excel)
- [ ] Integración con calendarios
- [ ] App móvil con React Native
- [ ] Drag & Drop para tasks

### Mejoras Técnicas
- [ ] Testing con Vitest
- [ ] CI/CD con GitHub Actions
- [ ] Docker containerization
- [ ] PWA para uso offline
- [ ] Optimización de bundle size

## 🚢 Deployment

### Vercel (Recomendado)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build
npm run build

# Deploy carpeta dist/
```

### GitHub Pages

```bash
# Configurar en vite.config.ts
base: '/project-manager-app/'

# Build y deploy
npm run build
gh-pages -d dist
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👤 Autor

**Enrique Alvarino**
- LinkedIn: [Enrique Alvarino](https://www.linkedin.com/in/abdenago-enrique-alvarino-medina-a1882814b/)
- GitHub: [@AlvarinoAeaM](https://github.com/AlvarinoAeaM)
- Email: alvarinomedina@gmail.com

## 🙏 Agradecimientos

- shadcn/ui por los componentes
- Radix UI por los primitivos accesibles
- Tailwind CSS por el sistema de diseño
- La comunidad de React

---

⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub!

**Última actualización**: Febrero 2026
