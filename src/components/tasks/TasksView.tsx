import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, SortAsc, Grid, List as ListIcon, Plus, Edit, Trash2, MoreVertical } from 'lucide-react';
import { Task, TaskStatus, Priority } from '@/types/project';
import { TaskCard } from './TaskCard';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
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

interface TasksViewProps {
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
  onStatusChange?: (taskId: string, status: TaskStatus) => void;
  onAddTask?: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onEditTask?: (taskId: string, updates: Partial<Task>) => void;
  onDeleteTask?: (taskId: string) => void;
  newTaskTriggerRef?: React.MutableRefObject<(() => void) | null>;
}

type ViewMode = 'list' | 'kanban';
type FilterStatus = TaskStatus | 'all';

const statusColumns: { status: TaskStatus; label: string; color: string }[] = [
  { status: 'pending', label: 'Pendiente', color: 'bg-muted-foreground' },
  { status: 'in-progress', label: 'En Progreso', color: 'bg-primary' },
  { status: 'done', label: 'Completado', color: 'bg-success' },
];

export const TasksView = ({ tasks, onTaskClick, onStatusChange, onAddTask, onEditTask, onDeleteTask, newTaskTriggerRef }: TasksViewProps) => {
  const [viewMode, setViewMode] = useState<ViewMode>('kanban');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);
  
  // Form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskPriority, setTaskPriority] = useState<Priority>('medium');
  const [taskStatus, setTaskStatus] = useState<TaskStatus>('pending');
  const [taskAssignee, setTaskAssignee] = useState('');

  // Connect the trigger ref to open dialog
  useEffect(() => {
    if (newTaskTriggerRef) {
      newTaskTriggerRef.current = () => setIsAddDialogOpen(true);
    }
    return () => {
      if (newTaskTriggerRef) {
        newTaskTriggerRef.current = null;
      }
    };
  }, [newTaskTriggerRef]);

  const filteredTasks = filterStatus === 'all' 
    ? tasks 
    : tasks.filter(t => t.status === filterStatus);

  const getTasksByStatus = (status: TaskStatus) => 
    tasks.filter(t => t.status === status);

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
    
    // Reset form
    resetForm();
    setIsAddDialogOpen(false);
  };

  const handleEditTask = () => {
    if (!editingTask || !taskTitle.trim() || !onEditTask) return;

    onEditTask(editingTask.id, {
      title: taskTitle,
      description: taskDescription,
      priority: taskPriority,
      status: taskStatus,
      assignee: taskAssignee || undefined,
      progress: taskStatus === 'done' ? 100 : taskStatus === 'pending' ? 0 : editingTask.progress,
    });

    setEditingTask(null);
    resetForm();
    setIsEditDialogOpen(false);
  };

  const handleDeleteTask = () => {
    if (!deletingTaskId || !onDeleteTask) return;
    onDeleteTask(deletingTaskId);
    setDeletingTaskId(null);
    setIsDeleteDialogOpen(false);
  };

  const openEditDialog = (task: Task) => {
    setEditingTask(task);
    setTaskTitle(task.title);
    setTaskDescription(task.description);
    setTaskPriority(task.priority);
    setTaskStatus(task.status);
    setTaskAssignee(task.assignee || '');
    setIsEditDialogOpen(true);
  };

  const openDeleteDialog = (taskId: string) => {
    setDeletingTaskId(taskId);
    setIsDeleteDialogOpen(true);
  };

  const resetForm = () => {
    setTaskTitle('');
    setTaskDescription('');
    setTaskPriority('medium');
    setTaskStatus('pending');
    setTaskAssignee('');
  };

  return (
    <div className="p-8 h-full flex flex-col overflow-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tareas</h1>
          <p className="text-muted-foreground mt-1">
            {tasks.length} tareas en total
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Add Task Button */}
          <Button onClick={() => setIsAddDialogOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Nueva tarea
          </Button>

          {/* View Toggle */}
          <div className="flex items-center bg-secondary rounded-lg p-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode('kanban')}
              className={cn(
                "h-8 px-3",
                viewMode === 'kanban' && "bg-background shadow-sm"
              )}
            >
              <Grid className="w-4 h-4 mr-2" />
              Kanban
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode('list')}
              className={cn(
                "h-8 px-3",
                viewMode === 'list' && "bg-background shadow-sm"
              )}
            >
              <ListIcon className="w-4 h-4 mr-2" />
              Lista
            </Button>
          </div>

          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="w-4 h-4" />
            Filtrar
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <SortAsc className="w-4 h-4" />
            Ordenar
          </Button>
        </div>
      </motion.div>

      {/* Add Task Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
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
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreateTask} disabled={!taskTitle.trim()}>
              Crear tarea
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Task Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Editar tarea</DialogTitle>
            <DialogDescription>
              Modifica los detalles de la tarea
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-title">Título *</Label>
              <Input
                id="edit-title"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Título de la tarea"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-description">Descripción</Label>
              <Textarea
                id="edit-description"
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                placeholder="Descripción de la tarea..."
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-priority">Prioridad</Label>
                <Select value={taskPriority} onValueChange={(value) => setTaskPriority(value as Priority)}>
                  <SelectTrigger id="edit-priority">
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
                <Label htmlFor="edit-status">Estado</Label>
                <Select value={taskStatus} onValueChange={(value) => setTaskStatus(value as TaskStatus)}>
                  <SelectTrigger id="edit-status">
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
              <Label htmlFor="edit-assignee">Asignado a</Label>
              <Input
                id="edit-assignee"
                value={taskAssignee}
                onChange={(e) => setTaskAssignee(e.target.value)}
                placeholder="Nombre del responsable"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleEditTask} disabled={!taskTitle.trim()}>
              Guardar cambios
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Task Alert */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Se eliminará la tarea permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteTask}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {viewMode === 'kanban' ? (
          <div className="grid grid-cols-3 gap-6 h-full">
            {statusColumns.map((column, colIndex) => (
              <motion.div
                key={column.status}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: colIndex * 0.1 }}
                className="flex flex-col bg-secondary/30 rounded-2xl p-4 overflow-hidden"
              >
                {/* Column Header */}
                <div className="flex items-center gap-3 mb-4 px-2">
                  <div className={cn("w-3 h-3 rounded-full", column.color)} />
                  <h3 className="font-semibold text-foreground">{column.label}</h3>
                  <span className="ml-auto text-sm text-muted-foreground bg-background px-2 py-0.5 rounded-full">
                    {getTasksByStatus(column.status).length}
                  </span>
                </div>

                {/* Tasks */}
                <div className="flex-1 overflow-y-auto space-y-3 scrollbar-thin pr-1">
                  <AnimatePresence mode="popLayout">
                    {getTasksByStatus(column.status).map((task, index) => (
                      <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ delay: index * 0.05 }}
                        className="relative group"
                      >
                        <KanbanCard 
                          task={task} 
                          onClick={() => onTaskClick?.(task)}
                        />
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity bg-background"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <MoreVertical className="h-3 w-3" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openEditDialog(task)}>
                              <Edit className="mr-2 h-4 w-4" />
                              <span>Editar</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => openDeleteDialog(task.id)}
                              className="text-destructive focus:text-destructive"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              <span>Eliminar</span>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-4 overflow-y-auto h-full pr-2 scrollbar-thin">
            <AnimatePresence mode="popLayout">
              {filteredTasks.map((task, index) => (
                <div key={task.id} className="relative group">
                  <TaskCard
                    task={task}
                    delay={index * 0.05}
                    onClick={() => onTaskClick?.(task)}
                    onStatusChange={(status) => onStatusChange?.(task.id, status)}
                  />
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-4 right-4 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => openEditDialog(task)}>
                        <Edit className="mr-2 h-4 w-4" />
                        <span>Editar</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => openDeleteDialog(task.id)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>Eliminar</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

// Kanban Card Component
const KanbanCard = ({ task, onClick }: { task: Task; onClick?: () => void }) => {
  const priorityColors = {
    low: 'bg-success',
    medium: 'bg-warning',
    high: 'bg-destructive',
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      onClick={onClick}
      className="p-4 rounded-xl bg-card border border-border hover:border-primary/30 cursor-pointer transition-all shadow-sm"
    >
      <div className="flex items-start gap-3 mb-3">
        <div className={cn("w-2 h-2 rounded-full mt-2 shrink-0", priorityColors[task.priority])} />
        <h4 className="font-medium text-foreground text-sm leading-tight">{task.title}</h4>
      </div>
      
      <p className="text-xs text-muted-foreground line-clamp-2 mb-3 ml-5">
        {task.description}
      </p>

      {/* Progress */}
      <div className="mb-3 ml-5">
        <div className="h-1 bg-secondary rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${task.progress}%` }}
            className="h-full bg-primary rounded-full"
            transition={{ duration: 0.5 }}
          />
        </div>
        <span className="text-xs text-muted-foreground mt-1 inline-block">{task.progress}%</span>
      </div>

      {/* Tags & Assignee */}
      <div className="flex items-center justify-between ml-5">
        <div className="flex gap-1.5">
          {task.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="text-xs px-1.5 py-0.5 rounded bg-accent/10 text-accent">
              {tag}
            </span>
          ))}
        </div>
        {task.assignee && (
          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-xs font-medium text-primary">
              {task.assignee.charAt(0)}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
