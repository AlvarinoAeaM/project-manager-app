import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { Task } from '@/types/project';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TimelineViewProps {
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
}

export const TimelineView = ({ tasks, onTaskClick }: TimelineViewProps) => {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState(0);

  // Calculate date range
  const { startDate, endDate, days, weeks } = useMemo(() => {
    if (tasks.length === 0) {
      const today = new Date();
      return {
        startDate: today,
        endDate: new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000),
        days: 30,
        weeks: 5,
      };
    }

    const allDates = tasks.flatMap(t => [t.startDate, t.endDate]);
    const minDate = new Date(Math.min(...allDates.map(d => d.getTime())));
    const maxDate = new Date(Math.max(...allDates.map(d => d.getTime())));
    
    // Add padding
    minDate.setDate(minDate.getDate() - 3);
    maxDate.setDate(maxDate.getDate() + 7);

    const diffTime = Math.abs(maxDate.getTime() - minDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return {
      startDate: minDate,
      endDate: maxDate,
      days: diffDays,
      weeks: Math.ceil(diffDays / 7),
    };
  }, [tasks]);

  const dayWidth = 40 * zoom;

  const getTaskPosition = (task: Task) => {
    const taskStart = Math.max(0, Math.floor((task.startDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)));
    const taskDuration = Math.ceil((task.endDate.getTime() - task.startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    
    return {
      left: taskStart * dayWidth,
      width: taskDuration * dayWidth - 8,
    };
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short' }).format(date);
  };

  const getDayOfWeek = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', { weekday: 'short' }).format(date);
  };

  const priorityColors = {
    low: 'bg-success',
    medium: 'bg-warning',
    high: 'bg-destructive',
  };

  const statusOpacity = {
    'pending': 'opacity-60',
    'in-progress': 'opacity-100',
    'done': 'opacity-40',
  };

  // Generate day headers
  const dayHeaders = useMemo(() => {
    const headers = [];
    const current = new Date(startDate);
    
    for (let i = 0; i < days; i++) {
      headers.push({
        date: new Date(current),
        isWeekend: current.getDay() === 0 || current.getDay() === 6,
        isToday: current.toDateString() === new Date().toDateString(),
      });
      current.setDate(current.getDate() + 1);
    }
    
    return headers;
  }, [startDate, days]);

  return (
    <div className="p-8 h-full flex flex-col overflow-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Timeline</h1>
          <p className="text-muted-foreground mt-1">
            Vista de cronograma del proyecto
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-secondary rounded-lg">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
              className="h-9"
            >
              <ZoomOut className="w-4 h-4" />
            </Button>
            <span className="px-3 text-sm font-medium text-foreground">
              {Math.round(zoom * 100)}%
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setZoom(Math.min(2, zoom + 0.25))}
              className="h-9"
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
          </div>

          <Button variant="outline" size="sm" onClick={() => setOffset(o => o - 7)}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => setOffset(0)}>
            Hoy
          </Button>
          <Button variant="outline" size="sm" onClick={() => setOffset(o => o + 7)}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>

      {/* Timeline Container */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex-1 bg-card rounded-2xl border border-border overflow-hidden flex flex-col"
      >
        {/* Timeline Header - Days */}
        <div className="flex border-b border-border bg-secondary/30 shrink-0">
          {/* Task names column */}
          <div className="w-64 shrink-0 p-4 border-r border-border">
            <span className="text-sm font-medium text-muted-foreground">Tarea</span>
          </div>
          
          {/* Days scroll area */}
          <div className="flex-1 overflow-x-auto scrollbar-thin">
            <div 
              className="flex"
              style={{ 
                width: days * dayWidth,
                transform: `translateX(${-offset * dayWidth}px)`,
                transition: 'transform 0.3s ease'
              }}
            >
              {dayHeaders.map((day, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex flex-col items-center justify-center py-2 border-r border-border/50",
                    day.isWeekend && "bg-muted/30",
                    day.isToday && "bg-primary/10"
                  )}
                  style={{ width: dayWidth }}
                >
                  <span className="text-xs text-muted-foreground uppercase">
                    {getDayOfWeek(day.date)}
                  </span>
                  <span className={cn(
                    "text-sm font-medium",
                    day.isToday ? "text-primary" : "text-foreground"
                  )}>
                    {day.date.getDate()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline Body - Tasks */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          {tasks.map((task, taskIndex) => {
            const position = getTaskPosition(task);
            
            return (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: taskIndex * 0.05 }}
                className="flex border-b border-border/50 hover:bg-secondary/20 transition-colors"
              >
                {/* Task name */}
                <div 
                  className="w-64 shrink-0 p-4 border-r border-border flex items-center gap-3 cursor-pointer"
                  onClick={() => onTaskClick?.(task)}
                >
                  <div className={cn("w-2 h-2 rounded-full shrink-0", priorityColors[task.priority])} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{task.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {task.assignee || 'Sin asignar'}
                    </p>
                  </div>
                </div>

                {/* Gantt bar */}
                <div className="flex-1 relative overflow-x-auto scrollbar-thin">
                  <div 
                    className="h-14 relative"
                    style={{ 
                      width: days * dayWidth,
                      transform: `translateX(${-offset * dayWidth}px)`,
                      transition: 'transform 0.3s ease'
                    }}
                  >
                    {/* Weekend backgrounds */}
                    {dayHeaders.map((day, i) => (
                      day.isWeekend && (
                        <div
                          key={i}
                          className="absolute top-0 bottom-0 bg-muted/20"
                          style={{ left: i * dayWidth, width: dayWidth }}
                        />
                      )
                    ))}
                    
                    {/* Today line */}
                    {dayHeaders.findIndex(d => d.isToday) >= 0 && (
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-primary z-10"
                        style={{ left: dayHeaders.findIndex(d => d.isToday) * dayWidth + dayWidth / 2 }}
                      />
                    )}

                    {/* Task bar */}
                    <motion.div
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ delay: 0.3 + taskIndex * 0.05, duration: 0.4 }}
                      className={cn(
                        "absolute top-3 h-8 rounded-lg cursor-pointer transition-all hover:brightness-110",
                        priorityColors[task.priority],
                        statusOpacity[task.status]
                      )}
                      style={{
                        left: position.left + 4,
                        width: position.width,
                        originX: 0,
                      }}
                      onClick={() => onTaskClick?.(task)}
                    >
                      <div className="h-full flex items-center px-3 gap-2">
                        <span className="text-xs font-medium text-white truncate">
                          {task.title}
                        </span>
                        <span className="ml-auto text-xs text-white/80 shrink-0">
                          {task.progress}%
                        </span>
                      </div>
                      
                      {/* Progress overlay */}
                      <div 
                        className="absolute inset-y-0 left-0 bg-black/20 rounded-l-lg"
                        style={{ width: `${task.progress}%` }}
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center justify-center gap-8 mt-6 text-sm text-muted-foreground"
      >
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-success" />
          <span>Prioridad Baja</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-warning" />
          <span>Prioridad Media</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-destructive" />
          <span>Prioridad Alta</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-0.5 h-4 bg-primary" />
          <span>Hoy</span>
        </div>
      </motion.div>
    </div>
  );
};
