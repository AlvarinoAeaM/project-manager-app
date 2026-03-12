import { motion } from 'framer-motion';
import { Calendar, User, MessageSquare, ChevronRight } from 'lucide-react';
import { Task } from '@/types/project';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface TaskCardProps {
  task: Task;
  delay?: number;
  compact?: boolean;
  onClick?: () => void;
  onStatusChange?: (status: Task['status']) => void;
}

const statusConfig = {
  'pending': { label: 'Pendiente', class: 'bg-muted text-muted-foreground' },
  'in-progress': { label: 'En Progreso', class: 'bg-primary/10 text-primary' },
  'done': { label: 'Completado', class: 'bg-success/10 text-success' },
};

const priorityConfig = {
  'low': { label: 'Baja', class: 'bg-success' },
  'medium': { label: 'Media', class: 'bg-warning' },
  'high': { label: 'Alta', class: 'bg-destructive' },
};

export const TaskCard = ({ task, delay = 0, compact = false, onClick, onStatusChange }: TaskCardProps) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', { 
      day: 'numeric', 
      month: 'short' 
    }).format(date);
  };

  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay }}
        onClick={onClick}
        className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 cursor-pointer transition-colors group"
      >
        <div className={cn("priority-indicator", priorityConfig[task.priority].class)} />
        <span className="flex-1 text-sm text-foreground truncate">{task.title}</span>
        <span className={cn("status-badge", statusConfig[task.status].class)}>
          {statusConfig[task.status].label}
        </span>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ scale: 1.01 }}
      onClick={onClick}
      className="p-5 rounded-xl bg-secondary/30 border border-border hover:border-primary/30 cursor-pointer transition-all group"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <div className={cn("priority-indicator shrink-0", priorityConfig[task.priority].class)} />
            <h4 className="font-medium text-foreground truncate group-hover:text-primary transition-colors">
              {task.title}
            </h4>
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {task.description}
          </p>

          {/* Progress bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-muted-foreground">Progreso</span>
              <span className="font-medium text-foreground">{task.progress}%</span>
            </div>
            <Progress value={task.progress} className="h-1.5" />
          </div>

          {/* Meta info */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formatDate(task.startDate)} - {formatDate(task.endDate)}</span>
            </div>
            {task.assignee && (
              <div className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                <span>{task.assignee}</span>
              </div>
            )}
            {task.comments.length > 0 && (
              <div className="flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{task.comments.length}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col items-end gap-3">
          <span className={cn("status-badge", statusConfig[task.status].class)}>
            {statusConfig[task.status].label}
          </span>
          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
      </div>

      {/* Tags */}
      {task.tags.length > 0 && (
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
          {task.tags.map((tag) => (
            <span 
              key={tag}
              className="text-xs px-2 py-1 rounded-md bg-accent/10 text-accent font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
};
