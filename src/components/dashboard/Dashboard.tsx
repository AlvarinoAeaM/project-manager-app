import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ListTodo,
  Activity,
  Plus
} from 'lucide-react';
import { StatsCard } from './StatsCard';
import { ProgressRing } from './ProgressRing';
import { TaskCard } from '../tasks/TaskCard';
import { Project, DashboardStats, Task, TaskStatus } from '@/types/project';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Priority } from '@/types/project';

interface DashboardProps {
  project: Project;
  stats: DashboardStats;
  onTaskClick?: (task: Task) => void;
  onStatusChange?: (taskId: string, status: Task['status']) => void;
  onAddTask?: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  newTaskTriggerRef?: React.MutableRefObject<(() => void) | null>;
}

export const Dashboard = ({ project, stats, onTaskClick, onStatusChange, onAddTask, newTaskTriggerRef }: DashboardProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskPriority, setTaskPriority] = useState<Priority>('medium');
  const [taskStatus, setTaskStatus] = useState<TaskStatus>('pending');
  const [taskAssignee, setTaskAssignee] = useState('');
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);

  // Connect the trigger ref to open dialog
  useEffect(() => {
    if (newTaskTriggerRef) {
      newTaskTriggerRef.current = () => setIsDialogOpen(true);
    }
    return () => {
      if (newTaskTriggerRef) {
        newTaskTriggerRef.current = null;
      }
    };
  }, [newTaskTriggerRef]);

  const recentTasks = [...project.tasks]
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
    .slice(0, 4);

  const tasksByStatus = {
    pending: project.tasks.filter(t => t.status === 'pending'),
    'in-progress': project.tasks.filter(t => t.status === 'in-progress'),
    done: project.tasks.filter(t => t.status === 'done'),
  };

  const handleCreateTask = () => {
    if (!taskTitle.trim() || !onAddTask) return;

    const newTask: Omit<Task, 'id' | 'createdAt' | 'updatedAt'> = {
      title: taskTitle,
      description: taskDescription,
      priority: taskPriority,
      status: taskStatus,
      progress: taskStatus === 'done' ? 100 : taskStatus === 'in-progress' ? 50 : 0,
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      assignee: taskAssignee || undefined,
      tags: [],
      subtasks: [],
      comments: [],
    };

    onAddTask(newTask);
    
    setTaskTitle('');
    setTaskDescription('');
    setTaskPriority('medium');
    setTaskStatus('pending');
    setTaskAssignee('');
    setIsDialogOpen(false);
  };

  const handleDragStart = (task: Task) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (status: TaskStatus) => {
    if (draggedTask && onStatusChange) {
      onStatusChange(draggedTask.id, status);
      setDraggedTask(null);
    }
  };

  const statusConfig = {
    pending: { label: 'Pendiente', color: 'bg-muted-foreground', icon: AlertCircle },
    'in-progress': { label: 'En Progreso', color: 'bg-primary', icon: Clock },
    done: { label: 'Completado', color: 'bg-success', icon: CheckCircle2 },
  };

  return (
    <div className="p-8 space-y-8 overflow-y-auto scrollbar-thin">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Resumen del proyecto {project.name}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Activity className="w-4 h-4 text-success animate-pulse" />
            <span>Actualizado hace 2 min</span>
          </div>
          
          {/* Quick Add Task Button */}
          <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Nueva tarea
          </Button>
        </div>
      </motion.div>

      {/* New Task Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Crear nueva tarea</DialogTitle>
            <DialogDescription>
              Agrega una nueva tarea al proyecto actual
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Título *</Label>
              <Input
                id="title"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Título de la tarea"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Descripción</Label>
              <Textarea
                id="description"
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                placeholder="Descripción de la tarea..."
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="priority">Prioridad</Label>
                <Select value={taskPriority} onValueChange={(value) => setTaskPriority(value as Priority)}>
                  <SelectTrigger id="priority">
                    <SelectValue placeholder="Selecciona prioridad" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Baja</SelectItem>
                    <SelectItem value="medium">Media</SelectItem>
                    <SelectItem value="high">Alta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="status">Estado</Label>
                <Select value={taskStatus} onValueChange={(value) => setTaskStatus(value as TaskStatus)}>
                  <SelectTrigger id="status">
                    <SelectValue placeholder="Selecciona estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pendiente</SelectItem>
                    <SelectItem value="in-progress">En Progreso</SelectItem>
                    <SelectItem value="done">Completado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="assignee">Asignado a</Label>
              <Input
                id="assignee"
                value={taskAssignee}
                onChange={(e) => setTaskAssignee(e.target.value)}
                placeholder="Nombre del responsable"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreateTask} disabled={!taskTitle.trim()}>
              Crear tarea
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total de tareas"
          value={stats.totalTasks}
          subtitle="En el proyecto actual"
          icon={ListTodo}
          variant="default"
          delay={0.1}
        />
        <StatsCard
          title="Completadas"
          value={stats.completedTasks}
          subtitle={`${Math.round((stats.completedTasks / stats.totalTasks) * 100) || 0}% del total`}
          icon={CheckCircle2}
          trend={{ value: 12, isPositive: true }}
          variant="success"
          delay={0.2}
        />
        <StatsCard
          title="En progreso"
          value={stats.inProgressTasks}
          subtitle="Tareas activas"
          icon={Clock}
          variant="primary"
          delay={0.3}
        />
        <StatsCard
          title="Pendientes"
          value={stats.pendingTasks}
          subtitle="Por iniciar"
          icon={AlertCircle}
          variant="warning"
          delay={0.4}
        />
      </div>

      {/* Drag & Drop Task Board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {(Object.keys(statusConfig) as TaskStatus[]).map((status, index) => {
          const config = statusConfig[status];
          const StatusIcon = config.icon;
          const tasks = tasksByStatus[status];

          return (
            <motion.div
              key={status}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(status)}
              className="bg-card rounded-2xl border border-border p-6 shadow-card"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${config.color}`} />
                  <h3 className="text-lg font-semibold text-foreground">{config.label}</h3>
                </div>
                <span className="text-sm text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                  {tasks.length}
                </span>
              </div>
              
              <div className="space-y-3 min-h-[200px]">
                {tasks.length > 0 ? (
                  tasks.slice(0, 4).map((task, taskIndex) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={() => handleDragStart(task)}
                      className="cursor-move"
                    >
                      <TaskCard 
                        task={task} 
                        delay={0.1 * taskIndex}
                        compact
                        onClick={() => onTaskClick?.(task)}
                      />
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <StatusIcon className="w-12 h-12 text-muted-foreground/30 mb-3" />
                    <p className="text-sm text-muted-foreground">
                      No hay tareas {config.label.toLowerCase()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Arrastra tareas aquí para cambiar su estado
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modules Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-card rounded-2xl border border-border p-6 shadow-card"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Módulos Detectados</h3>
          <span className="text-sm text-muted-foreground">
            {project.modules.length} componentes
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.modules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
              className="p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 transition-colors cursor-pointer group"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {module.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 truncate max-w-[200px]">
                    {module.path}
                  </p>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                  {module.type}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 rounded bg-accent/10 text-accent font-mono">
                  {module.language}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
