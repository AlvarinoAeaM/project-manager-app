import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { TasksView } from '@/components/tasks/TasksView';
import { TimelineView } from '@/components/timeline/TimelineView';
import { ReportsView } from '@/components/reports/ReportsView';
import { useProjects } from '@/hooks/useProjects';

const Index = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const newTaskTriggerRef = useRef<(() => void) | null>(null);
  
  const {
    projects,
    selectedProject,
    selectedProjectId,
    setSelectedProjectId,
    getProjectStats,
    updateTaskStatus,
    addTask,
    updateTask,
    deleteTask,
    addProject,
    updateProject,
    deleteProject,
  } = useProjects();

  const stats = getProjectStats(selectedProjectId);

  const handleNewTaskClick = () => {
    if (newTaskTriggerRef.current) {
      newTaskTriggerRef.current();
    }
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard 
            project={selectedProject} 
            stats={stats}
            onStatusChange={(taskId, status) => updateTaskStatus(selectedProjectId, taskId, status)}
            onAddTask={(task) => addTask(selectedProjectId, task)}
            newTaskTriggerRef={newTaskTriggerRef}
          />
        );
      case 'tasks':
        return (
          <TasksView 
            tasks={selectedProject.tasks}
            onStatusChange={(taskId, status) => updateTaskStatus(selectedProjectId, taskId, status)}
            onAddTask={(task) => addTask(selectedProjectId, task)}
            onEditTask={(taskId, updates) => updateTask(selectedProjectId, taskId, updates)}
            onDeleteTask={(taskId) => deleteTask(selectedProjectId, taskId)}
            newTaskTriggerRef={newTaskTriggerRef}
          />
        );
      case 'timeline':
        return <TimelineView tasks={selectedProject.tasks} />;
      case 'reports':
        return <ReportsView project={selectedProject} stats={stats} />;
      default:
        return (
          <Dashboard 
            project={selectedProject} 
            stats={stats}
          />
        );
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelectProject={setSelectedProjectId}
        activeView={activeView}
        onViewChange={setActiveView}
        onAddProject={addProject}
        onEditProject={updateProject}
        onDeleteProject={deleteProject}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header 
          projectName={selectedProject.name}
          onNewTask={handleNewTaskClick}
        />
        
        <motion.div
          key={activeView}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="flex-1 overflow-hidden"
        >
          {renderView()}
        </motion.div>
      </main>
    </div>
  );
};

export default Index;
