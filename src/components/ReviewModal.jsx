import React from 'react';
import { X, Calendar, Shield, User, Clock, AlertTriangle, Edit2, Trash2 } from 'lucide-react';

export default function ReviewModal({ isOpen, onClose, task, userRole, onStatusChange, onEdit, onDelete }) {
  if (!isOpen || !task) return null;

  const priorityLabel = task.priority.charAt(0).toUpperCase() + task.priority.slice(1);
  const statusLabel = task.status === 'todo' ? 'To Do' : task.status === 'in-progress' ? 'In Progress' : 'Complete';

  const handleStatusSelect = (e) => {
    onStatusChange(task.id, e.target.value);
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div
        style={styles.modal}
        className="glass-card animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div style={styles.header}>
          <div style={styles.titleArea}>
            <span style={styles.metaLabel}>Task Details & Review</span>
            <h2 style={styles.taskTitle}>{task.title}</h2>
          </div>
          <button style={styles.closeBtn} onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={styles.body}>
          {/* Top Info Grid */}
          <div style={styles.infoGrid}>
            <div style={styles.infoBox} className="glass">
              <span style={styles.boxLabel}>Status</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                <span
                  style={{
                    ...styles.statusDot,
                    backgroundColor:
                      task.status === 'todo'
                        ? 'hsl(var(--color-todo))'
                        : task.status === 'in-progress'
                        ? 'hsl(var(--color-progress))'
                        : 'hsl(var(--color-complete))',
                  }}
                />
                <span style={styles.boxValue}>{statusLabel}</span>
              </div>
            </div>

            <div style={styles.infoBox} className="glass">
              <span style={styles.boxLabel}>Priority</span>
              <span
                style={{
                  ...styles.priorityBadge,
                  color:
                    task.priority === 'high'
                      ? 'hsl(var(--color-danger))'
                      : task.priority === 'medium'
                      ? 'hsl(var(--color-progress))'
                      : 'hsl(var(--color-todo))',
                  background:
                    task.priority === 'high'
                      ? 'var(--color-danger-bg)'
                      : task.priority === 'medium'
                      ? 'var(--color-progress-bg)'
                      : 'var(--color-todo-bg)',
                }}
              >
                {priorityLabel}
              </span>
            </div>

            <div style={styles.infoBox} className="glass">
              <span style={styles.boxLabel}>Due Date</span>
              <div style={styles.boxValueWithIcon}>
                <Calendar size={14} style={{ color: 'hsl(var(--text-secondary))' }} />
                <span>{task.dueDate || 'No due date'}</span>
              </div>
            </div>

            <div style={styles.infoBox} className="glass">
              <span style={styles.boxLabel}>Created At</span>
              <div style={styles.boxValueWithIcon}>
                <Clock size={14} style={{ color: 'hsl(var(--text-secondary))' }} />
                <span>{task.createdAt || 'N/A'}</span>
              </div>
            </div>

            <div style={styles.infoBox} className="glass">
              <span style={styles.boxLabel}>Assignee</span>
              <div style={styles.boxValueWithIcon}>
                <User size={14} style={{ color: 'hsl(var(--text-secondary))' }} />
                <span>{task.assignee || 'Unassigned'}</span>
              </div>
            </div>

            <div style={styles.infoBox} className="glass">
              <span style={styles.boxLabel}>Reporter</span>
              <div style={styles.boxValueWithIcon}>
                <User size={14} style={{ color: 'hsl(var(--text-secondary))' }} />
                <span>{task.reporter || 'admin'}</span>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Description</h3>
            <p style={styles.descriptionText} className="glass">
              {task.description ? task.description : 'No description provided for this task.'}
            </p>
          </div>

          {/* User Role Actions panel */}
          <div style={{ ...styles.section, ...styles.actionsPanel }} className="glass">
            <div style={styles.actionsLeft}>
              <span style={styles.roleIndicator}>
                {userRole === 'admin' ? (
                  <Shield size={14} style={{ color: 'hsl(var(--primary))', marginRight: '4px' }} />
                ) : (
                  <User size={14} style={{ color: '#38bdf8', marginRight: '4px' }} />
                )}
                Role: <strong style={{ textTransform: 'capitalize' }}>{userRole}</strong>
              </span>

              {/* Status control for everyone (User role can only change status of tasks) */}
              <div style={styles.statusSelectGroup}>
                <label style={styles.selectLabel}>Update Status:</label>
                <select
                  value={task.status}
                  onChange={handleStatusSelect}
                  style={styles.statusSelect}
                  className="glass"
                >
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="complete">Complete</option>
                </select>
              </div>
            </div>

            {/* Admin-only controls: Edit and Delete */}
            {userRole === 'admin' && (
              <div style={styles.actionsRight}>
                <button
                  style={styles.editBtn}
                  onClick={() => {
                    onEdit(task);
                    onClose();
                  }}
                >
                  <Edit2 size={14} />
                  Edit Task
                </button>
                <button
                  style={styles.deleteBtn}
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete this task?')) {
                      onDelete(task.id);
                      onClose();
                    }
                  }}
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(5, 5, 10, 0.7)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
  },
  modal: {
    width: '100%',
    maxWidth: '640px',
    padding: '32px',
    maxHeight: '90vh',
    overflowY: 'auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '28px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    paddingBottom: '16px',
  },
  titleArea: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  metaLabel: {
    fontSize: '11px',
    fontWeight: '700',
    color: 'hsl(var(--primary))',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  taskTitle: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#ffffff',
    marginTop: '4px',
    lineHeight: 1.3,
  },
  closeBtn: {
    color: 'hsl(var(--text-secondary))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6px',
    borderRadius: '8px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  body: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
    gap: '12px',
  },
  infoBox: {
    padding: '12px 16px',
    borderRadius: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  boxLabel: {
    fontSize: '11px',
    fontWeight: '600',
    color: 'hsl(var(--text-muted))',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  boxValue: {
    fontSize: '14px',
    fontWeight: '600',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
  },
  priorityBadge: {
    fontSize: '12px',
    fontWeight: '700',
    padding: '2px 8px',
    borderRadius: '6px',
    alignSelf: 'flex-start',
    marginTop: '4px',
  },
  boxValueWithIcon: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '14px',
    fontWeight: '500',
    marginTop: '4px',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  sectionTitle: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  descriptionText: {
    padding: '16px 20px',
    borderRadius: '12px',
    fontSize: '14px',
    color: 'hsl(var(--text-secondary))',
    lineHeight: 1.6,
    whiteSpace: 'pre-wrap',
    background: 'rgba(0, 0, 0, 0.15)',
    border: '1px solid rgba(255, 255, 255, 0.04)',
  },
  actionsPanel: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '16px',
    padding: '16px 20px',
    borderRadius: '12px',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    marginTop: '12px',
  },
  actionsLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  roleIndicator: {
    fontSize: '13px',
    color: 'hsl(var(--text-secondary))',
    display: 'flex',
    alignItems: 'center',
  },
  statusSelectGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  selectLabel: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'hsl(var(--text-secondary))',
  },
  statusSelect: {
    padding: '6px 12px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '600',
    outline: 'none',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    cursor: 'pointer',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.6)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 8px center',
    backgroundSize: '12px',
    paddingRight: '28px',
  },
  actionsRight: {
    display: 'flex',
    gap: '8px',
  },
  editBtn: {
    padding: '8px 16px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#ffffff',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  deleteBtn: {
    padding: '8px 16px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#ffffff',
    background: 'linear-gradient(135deg, hsl(var(--color-danger)) 0%, #ef4444 100%)',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    boxShadow: '0 4px 12px rgba(239, 68, 68, 0.15)',
  },
};
