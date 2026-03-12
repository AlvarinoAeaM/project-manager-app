import { useState, useCallback } from 'react';
import { Project, Task, TaskStatus, Priority, DashboardStats } from '@/types/project';

const generateId = () => Math.random().toString(36).substr(2, 9);

const initialProjects: Project[] = [
  {
    id: '1',
    name: 'DevFlow App',
    description: 'Aplicación de gestión de proyectos para desarrolladores',
    color: 'hsl(191, 91%, 56%)',
    modules: [
      { id: '1', name: 'TaskManager', type: 'class', path: 'src/managers/TaskManager.ts', language: 'TypeScript' },
      { id: '2', name: 'Dashboard', type: 'component', path: 'src/components/Dashboard.tsx', language: 'TypeScript' },
      { id: '3', name: 'useProjects', type: 'function', path: 'src/hooks/useProjects.ts', language: 'TypeScript' },
    ],
    tasks: [
      {
        id: '1',
        title: 'Diseñar sistema de autenticación',
        description: 'Implementar login/registro con JWT y OAuth',
        priority: 'high',
        status: 'done',
        progress: 100,
        startDate: new Date('2024-01-10'),
        endDate: new Date('2024-01-15'),
        assignee: 'Carlos',
        tags: ['backend', 'security'],
        subtasks: [
          { id: '1', title: 'Configurar JWT', completed: true },
          { id: '2', title: 'Crear endpoints de auth', completed: true },
        ],
        comments: [],
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-15'),
      },
      {
        id: '2',
        title: 'Crear componente Timeline',
        description: 'Vista Gantt interactiva para visualizar tareas',
        priority: 'high',
        status: 'in-progress',
        progress: 65,
        startDate: new Date('2024-01-16'),
        endDate: new Date('2024-01-25'),
        assignee: 'María',
        tags: ['frontend', 'ui'],
        subtasks: [
          { id: '1', title: 'Diseñar UI del timeline', completed: true },
          { id: '2', title: 'Implementar drag & drop', completed: true },
          { id: '3', title: 'Agregar zoom y scroll', completed: false },
        ],
        comments: [],
        createdAt: new Date('2024-01-16'),
        updatedAt: new Date('2024-01-20'),
      },
      {
        id: '3',
        title: 'Integración con Git',
        description: 'Conectar con repositorios Git para tracking de commits',
        priority: 'medium',
        status: 'in-progress',
        progress: 30,
        startDate: new Date('2024-01-20'),
        endDate: new Date('2024-02-01'),
        assignee: 'Pedro',
        tags: ['backend', 'integration'],
        subtasks: [
          { id: '1', title: 'Configurar API de GitHub', completed: true },
          { id: '2', title: 'Parsear commits', completed: false },
          { id: '3', title: 'Mostrar historial', completed: false },
        ],
        comments: [],
        createdAt: new Date('2024-01-20'),
        updatedAt: new Date('2024-01-22'),
      },
      {
        id: '4',
        title: 'Sistema de notificaciones',
        description: 'Alertas en tiempo real para cambios de estado',
        priority: 'low',
        status: 'pending',
        progress: 0,
        startDate: new Date('2024-02-01'),
        endDate: new Date('2024-02-10'),
        assignee: 'Ana',
        tags: ['frontend', 'realtime'],
        subtasks: [],
        comments: [],
        createdAt: new Date('2024-01-25'),
        updatedAt: new Date('2024-01-25'),
      },
      {
        id: '5',
        title: 'Exportar reportes PDF',
        description: 'Generar reportes de avance en formato PDF',
        priority: 'medium',
        status: 'pending',
        progress: 0,
        startDate: new Date('2024-02-05'),
        endDate: new Date('2024-02-15'),
        tags: ['backend', 'reports'],
        subtasks: [],
        comments: [],
        createdAt: new Date('2024-01-26'),
        updatedAt: new Date('2024-01-26'),
      },
    ],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-26'),
  },
  {
    id: '2',
    name: 'API Backend',
    description: 'Microservicios REST para la plataforma',
    color: 'hsl(262, 83%, 68%)',
    modules: [
      { id: '1', name: 'UserController', type: 'class', path: 'src/controllers/UserController.py', language: 'Python' },
      { id: '2', name: 'database', type: 'module', path: 'src/database/__init__.py', language: 'Python' },
    ],
    tasks: [
      {
        id: '6',
        title: 'Configurar Docker',
        description: 'Containerización de servicios',
        priority: 'high',
        status: 'done',
        progress: 100,
        startDate: new Date('2024-01-05'),
        endDate: new Date('2024-01-08'),
        assignee: 'Carlos',
        tags: ['devops'],
        subtasks: [],
        comments: [],
        createdAt: new Date('2024-01-05'),
        updatedAt: new Date('2024-01-08'),
      },
      {
        id: '7',
        title: 'Implementar CRUD usuarios',
        description: 'Endpoints para gestión de usuarios',
        priority: 'high',
        status: 'in-progress',
        progress: 80,
        startDate: new Date('2024-01-09'),
        endDate: new Date('2024-01-18'),
        assignee: 'Pedro',
        tags: ['backend', 'api'],
        subtasks: [
          { id: '1', title: 'GET /users', completed: true },
          { id: '2', title: 'POST /users', completed: true },
          { id: '3', title: 'PUT /users/:id', completed: true },
          { id: '4', title: 'DELETE /users/:id', completed: false },
        ],
        comments: [],
        createdAt: new Date('2024-01-09'),
        updatedAt: new Date('2024-01-20'),
      },
    ],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-20'),
  },
];

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(initialProjects[0].id);

  const selectedProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const getStats = useCallback((): DashboardStats => {
    const allTasks = projects.flatMap(p => p.tasks);
    const completedTasks = allTasks.filter(t => t.status === 'done').length;
    const inProgressTasks = allTasks.filter(t => t.status === 'in-progress').length;
    const pendingTasks = allTasks.filter(t => t.status === 'pending').length;
    const totalTasks = allTasks.length;
    
    const overallProgress = totalTasks > 0 
      ? Math.round(allTasks.reduce((sum, t) => sum + t.progress, 0) / totalTasks)
      : 0;

    return {
      totalTasks,
      completedTasks,
      inProgressTasks,
      pendingTasks,
      overallProgress,
    };
  }, [projects]);

  const getProjectStats = useCallback((projectId: string): DashboardStats => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return { totalTasks: 0, completedTasks: 0, inProgressTasks: 0, pendingTasks: 0, overallProgress: 0 };

    const tasks = project.tasks;
    const completedTasks = tasks.filter(t => t.status === 'done').length;
    const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
    const pendingTasks = tasks.filter(t => t.status === 'pending').length;
    const totalTasks = tasks.length;
    
    const overallProgress = totalTasks > 0 
      ? Math.round(tasks.reduce((sum, t) => sum + t.progress, 0) / totalTasks)
      : 0;

    return {
      totalTasks,
      completedTasks,
      inProgressTasks,
      pendingTasks,
      overallProgress,
    };
  }, [projects]);

  const addTask = useCallback((projectId: string, task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    setProjects(prev => prev.map(p => {
      if (p.id !== projectId) return p;
      return {
        ...p,
        tasks: [...p.tasks, {
          ...task,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date(),
        }],
        updatedAt: new Date(),
      };
    }));
  }, []);

  const updateTask = useCallback((projectId: string, taskId: string, updates: Partial<Task>) => {
    setProjects(prev => prev.map(p => {
      if (p.id !== projectId) return p;
      return {
        ...p,
        tasks: p.tasks.map(t => 
          t.id === taskId 
            ? { ...t, ...updates, updatedAt: new Date() }
            : t
        ),
        updatedAt: new Date(),
      };
    }));
  }, []);

  const updateTaskStatus = useCallback((projectId: string, taskId: string, status: TaskStatus) => {
    const progress = status === 'done' ? 100 : status === 'pending' ? 0 : undefined;
    updateTask(projectId, taskId, { status, ...(progress !== undefined && { progress }) });
  }, [updateTask]);

  const deleteTask = useCallback((projectId: string, taskId: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id !== projectId) return p;
      return {
        ...p,
        tasks: p.tasks.filter(t => t.id !== taskId),
        updatedAt: new Date(),
      };
    }));
  }, []);

  const addProject = useCallback((project: Omit<Project, 'id' | 'tasks' | 'modules' | 'createdAt' | 'updatedAt'>) => {
    const newProject: Project = {
      ...project,
      id: generateId(),
      tasks: [],
      modules: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setProjects(prev => [...prev, newProject]);
    return newProject;
  }, []);

  const updateProject = useCallback((projectId: string, updates: Partial<Omit<Project, 'id' | 'tasks' | 'modules' | 'createdAt' | 'updatedAt'>>) => {
    setProjects(prev => prev.map(p => 
      p.id === projectId 
        ? { ...p, ...updates, updatedAt: new Date() }
        : p
    ));
  }, []);

  const deleteProject = useCallback((projectId: string) => {
    setProjects(prev => {
      const remaining = prev.filter(p => p.id !== projectId);
      // If we're deleting the selected project, select the first remaining one
      if (projectId === selectedProjectId && remaining.length > 0) {
        setSelectedProjectId(remaining[0].id);
      }
      return remaining;
    });
  }, [selectedProjectId]);

  return {
    projects,
    selectedProject,
    selectedProjectId,
    setSelectedProjectId,
    getStats,
    getProjectStats,
    addTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
    addProject,
    updateProject,
    deleteProject,
  };
};
