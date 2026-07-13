import React, { useState } from 'react';
import { Plus, ListTodo, Play, CheckCircle } from 'lucide-react';
import TaskCard from './TaskCard';

export default function KanbanBoard({
  tasks,
  userRole,
  onMoveTask,
  onReviewTask,
  onEditTask,
  onDeleteTask,
  onAddNewTaskClick,
}) {
  const [activeDragId, setActiveDragId] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  const columns = [
    { id: 'todo', title: 'To Do', icon: <ListTodo size={18} style={{ color: 'hsl(var(--color-todo))' }} />, color: 'todo' },
    { id: 'in-progress', title: 'In Progress', icon: <Play size={18} style={{ color: 'hsl(var(--color-progress))' }} />, color: 'progress' },
    { id: 'complete', title: 'Completed', icon: <CheckCircle size={18} style={{ color: 'hsl(var(--color-complete))' }} />, color: 'complete' },
  ];

  const handleDragStart = (taskId) => {
    setActiveDragId(taskId);
  };

  const handleDragEnd = () => {
    setActiveDragId(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (e, columnId) => {
    e.preventDefault();
    if (dragOverColumn !== columnId) {
      setDragOverColumn(columnId);
    }
  };

  const handleDragLeave = (e) => {
    // Only clear if we actually left the column element
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX;
    const y = e.clientY;
    
    // Check if pointer is outside column boundaries
    if (x < rect.left || x >= rect.right || y < rect.top || y >= rect.bottom) {
      setDragOverColumn(null);
    }
  };

  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain') || activeDragId;
    if (taskId) {
      onMoveTask(taskId, targetStatus);
    }
    setActiveDragId(null);
    setDragOverColumn(null);
  };

  return (
    <div style={styles.boardContainer}>
      {columns.map((column) => {
        const columnTasks = tasks.filter((t) => t.status === column.id);
        const isOver = dragOverColumn === column.id;

        return (
          <div
            key={column.id}
            style={styles.column}
            className={`glass-card ${isOver ? 'drag-over' : ''}`}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            {/* Column Header */}
            <div style={styles.columnHeader}>
              <div style={styles.columnHeaderLeft}>
                {column.icon}
                <h3 style={styles.columnTitle}>{column.title}</h3>
                <span style={styles.taskCount} className="glass">
                  {columnTasks.length}
                </span>
              </div>
              
              {column.id === 'todo' && userRole === 'admin' && (
                <button
                  onClick={onAddNewTaskClick}
                  style={styles.addTaskBtn}
                  className="glass"
                  title="Create new task"
                >
                  <Plus size={16} />
                </button>
              )}
            </div>

            {/* Task List container */}
            <div style={styles.taskList}>
              {columnTasks.length > 0 ? (
                columnTasks.map((task) => (
                  <div
                    key={task.id}
                    className={activeDragId === task.id ? 'dragging' : ''}
                    style={{ transition: 'all 0.2s ease' }}
                  >
                    <TaskCard
                      task={task}
                      userRole={userRole}
                      onDragStart={handleDragStart}
                      onDragEnd={handleDragEnd}
                      onReview={onReviewTask}
                      onEdit={onEditTask}
                      onDelete={onDeleteTask}
                    />
                  </div>
                ))
              ) : (
                <div style={styles.emptyState}>
                  <p style={styles.emptyText}>No Tasks</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  boardContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '24px',
    alignItems: 'start',
    width: '100%',
  },
  column: {
    padding: '24px 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    background: 'rgba(15, 23, 42, 0.35)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '16px',
    minHeight: '560px',
    transition: 'background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
  },
  columnHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    paddingBottom: '14px',
  },
  columnHeaderLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  columnTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#ffffff',
  },
  taskCount: {
    fontSize: '12px',
    fontWeight: '700',
    padding: '2px 8px',
    borderRadius: '20px',
    color: 'hsl(var(--text-secondary))',
    background: 'rgba(255, 255, 255, 0.04)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
  },
  addTaskBtn: {
    padding: '6px',
    borderRadius: '8px',
    color: 'hsl(var(--text-secondary))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    ':hover': {
      color: '#ffffff',
      background: 'hsl(var(--primary) / 20%)',
      borderColor: 'hsl(var(--primary) / 40%)',
    }
  },
  taskList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    flexGrow: 1,
    minHeight: '440px',
  },
  emptyState: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexGrow: 1,
    border: '2px dashed rgba(255, 255, 255, 0.03)',
    borderRadius: '12px',
    minHeight: '200px',
  },
  emptyText: {
    fontSize: '13px',
    color: 'hsl(var(--text-muted))',
    fontWeight: '500',
  },
};
