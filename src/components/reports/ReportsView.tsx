import { motion } from 'framer-motion';
import { 
  Download, 
  FileText, 
  TrendingUp, 
  Calendar,
  BarChart3,
  PieChart
} from 'lucide-react';
import { Project, DashboardStats } from '@/types/project';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ReportsViewProps {
  project: Project;
  stats: DashboardStats;
}

export const ReportsView = ({ project, stats }: ReportsViewProps) => {
  const weeklyProgress = [
    { day: 'Lun', tasks: 3, completed: 2 },
    { day: 'Mar', tasks: 5, completed: 4 },
    { day: 'Mié', tasks: 2, completed: 2 },
    { day: 'Jue', tasks: 4, completed: 3 },
    { day: 'Vie', tasks: 6, completed: 5 },
    { day: 'Sáb', tasks: 1, completed: 1 },
    { day: 'Dom', tasks: 0, completed: 0 },
  ];

  const maxTasks = Math.max(...weeklyProgress.map(d => d.tasks));

  return (
    <div className="p-8 space-y-8 overflow-y-auto scrollbar-thin">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reportes</h1>
          <p className="text-muted-foreground mt-1">
            Análisis y estadísticas del proyecto
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <FileText className="w-4 h-4" />
            Exportar PDF
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Exportar Excel
          </Button>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Productividad', value: '87%', trend: '+5%', color: 'text-success' },
          { label: 'Tareas/Semana', value: '21', trend: '+3', color: 'text-primary' },
          { label: 'Tiempo Promedio', value: '2.3d', trend: '-0.5d', color: 'text-success' },
          { label: 'Retrasos', value: '2', trend: '-1', color: 'text-success' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-xl bg-card border border-border"
          >
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-bold text-foreground">{stat.value}</span>
              <span className={cn("text-xs font-medium", stat.color)}>{stat.trend}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-2xl border border-border p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Actividad Semanal</h3>
                <p className="text-xs text-muted-foreground">Tareas completadas por día</p>
              </div>
            </div>
            <Button variant="ghost" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Esta semana
            </Button>
          </div>

          <div className="flex items-end justify-between h-48 gap-2">
            {weeklyProgress.map((day, index) => (
              <motion.div
                key={day.day}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex-1 flex flex-col items-center gap-2"
                style={{ originY: 1 }}
              >
                <div className="w-full relative" style={{ height: '160px' }}>
                  {/* Background bar */}
                  <div 
                    className="absolute bottom-0 w-full bg-secondary rounded-t-lg transition-all"
                    style={{ height: maxTasks > 0 ? `${(day.tasks / maxTasks) * 100}%` : '0%' }}
                  />
                  {/* Completed bar */}
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: maxTasks > 0 ? `${(day.completed / maxTasks) * 100}%` : '0%' }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                    className="absolute bottom-0 w-full bg-primary rounded-t-lg"
                  />
                </div>
                <span className="text-xs text-muted-foreground">{day.day}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-6 mt-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-secondary" />
              <span className="text-muted-foreground">Total</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-primary" />
              <span className="text-muted-foreground">Completadas</span>
            </div>
          </div>
        </motion.div>

        {/* Status Distribution */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-2xl border border-border p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <PieChart className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Distribución de Estados</h3>
              <p className="text-xs text-muted-foreground">Estado actual de las tareas</p>
            </div>
          </div>

          <div className="flex items-center justify-center py-8">
            <div className="relative w-48 h-48">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="hsl(var(--secondary))"
                  strokeWidth="12"
                />
                {/* Segments */}
                <motion.circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="hsl(var(--success))"
                  strokeWidth="12"
                  strokeDasharray={`${(stats.completedTasks / stats.totalTasks) * 251.2} 251.2`}
                  initial={{ strokeDashoffset: 251.2 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="12"
                  strokeDasharray={`${(stats.inProgressTasks / stats.totalTasks) * 251.2} 251.2`}
                  strokeDashoffset={-(stats.completedTasks / stats.totalTasks) * 251.2}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-foreground">{stats.totalTasks}</span>
                <span className="text-sm text-muted-foreground">Total</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-3 h-3 rounded-full bg-success" />
                <span className="text-lg font-bold text-foreground">{stats.completedTasks}</span>
              </div>
              <span className="text-xs text-muted-foreground">Completadas</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-lg font-bold text-foreground">{stats.inProgressTasks}</span>
              </div>
              <span className="text-xs text-muted-foreground">En Progreso</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-3 h-3 rounded-full bg-muted-foreground" />
                <span className="text-lg font-bold text-foreground">{stats.pendingTasks}</span>
              </div>
              <span className="text-xs text-muted-foreground">Pendientes</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-card rounded-2xl border border-border p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-success" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Actividad Reciente</h3>
              <p className="text-xs text-muted-foreground">Últimos cambios en el proyecto</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {project.tasks
            .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
            .slice(0, 5)
            .map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30"
              >
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  task.status === 'done' ? 'bg-success' :
                  task.status === 'in-progress' ? 'bg-primary' : 'bg-muted-foreground'
                )} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{task.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {task.status === 'done' ? 'Completada' : 
                     task.status === 'in-progress' ? `${task.progress}% completado` : 'Pendiente'}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Intl.DateTimeFormat('es-ES', { 
                    day: 'numeric', 
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  }).format(task.updatedAt)}
                </span>
              </motion.div>
            ))}
        </div>
      </motion.div>
    </div>
  );
};
