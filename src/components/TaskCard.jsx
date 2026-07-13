import React from 'react';
import { Calendar, AlertCircle, Edit2, Trash2, Eye } from 'lucide-react';

export default function TaskCard({ task, userRole, onDragStart, onDragEnd, onReview, onEdit, onDelete }) {
  const priorityClass = `priority-${task.priority}`;
  
  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
    onDragStart(task.id);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      style={styles.card}
      className="glass-card animate-fade-in task-card"
    >
      {/* Top row: Priority and Due Date */}
      <div style={styles.topRow}>
        <span style={styles.priorityBadge} className={priorityClass}>
          {task.priority}
        </span>
        {task.dueDate && (
          <div style={styles.dueDate}>
            <Calendar size={12} style={{ marginRight: '4px' }} />
            <span>{task.dueDate}</span>
          </div>
        )}
      </div>

      {/* Task Content */}
      <div style={styles.content} onClick={() => onReview(task)}>
        <h4 style={styles.title}>{task.title}</h4>
        {task.description && (
          <p style={styles.description}>
            {task.description.length > 80
              ? `${task.description.substring(0, 80)}...`
              : task.description}
          </p>
        )}
      </div>

      <div style={styles.footer}>
        <div style={styles.peopleContainer}>
          <div style={styles.assignee}>
            <div style={styles.avatar} title={`Assignee: ${task.assignee || 'Unassigned'}`}>
              {task.assignee ? task.assignee.charAt(0).toUpperCase() : 'U'}
            </div>
            <span style={styles.assigneeName}>{task.assignee || 'Unassigned'}</span>
          </div>
          <span style={styles.reporterText}>Rep: {task.reporter || 'admin'}</span>
        </div>

        <div style={styles.actions}>
          <button
            title="Review Task"
            onClick={() => onReview(task)}
            style={styles.actionBtn}
            className="glass"
          >
            <Eye size={13} />
          </button>
          
          {userRole === 'admin' && (
            <>
              <button
                title="Edit Task"
                onClick={() => onEdit(task)}
                style={styles.actionBtn}
                className="glass"
              >
                <Edit2 size={13} />
              </button>
              <button
                title="Delete Task"
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete this task?')) {
                    onDelete(task.id);
                  }
                }}
                style={{ ...styles.actionBtn, ...styles.deleteBtn }}
                className="glass delete-btn-hover"
              >
                <Trash2 size={13} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: '16px',
    borderRadius: '12px',
    cursor: 'grab',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s, border-color 0.2s',
    userSelect: 'none',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    background: 'rgba(23, 29, 48, 0.5)',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priorityBadge: {
    fontSize: '11px',
    fontWeight: '700',
    textTransform: 'uppercase',
    padding: '2px 8px',
    borderRadius: '6px',
    letterSpacing: '0.5px',
  },
  dueDate: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '11px',
    color: 'hsl(var(--text-secondary))',
    fontWeight: '500',
  },
  content: {
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  title: {
    fontSize: '15px',
    fontWeight: '700',
    color: '#ffffff',
    lineHeight: 1.3,
  },
  description: {
    fontSize: '13px',
    color: 'hsl(var(--text-secondary))',
    lineHeight: 1.4,
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: '10px',
    marginTop: '4px',
  },
  peopleContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    alignItems: 'flex-start',
  },
  reporterText: {
    fontSize: '10px',
    color: 'hsl(var(--text-muted))',
    fontWeight: '500',
    paddingLeft: '4px',
  },
  assignee: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  avatar: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, #8b5cf6 100%)',
    color: '#ffffff',
    fontSize: '10px',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  assigneeName: {
    fontSize: '12px',
    color: 'hsl(var(--text-secondary))',
    fontWeight: '500',
  },
  actions: {
    display: 'flex',
    gap: '6px',
  },
  actionBtn: {
    padding: '6px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'hsl(var(--text-secondary))',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  deleteBtn: {
    color: 'hsl(var(--color-danger))',
  }
};;
