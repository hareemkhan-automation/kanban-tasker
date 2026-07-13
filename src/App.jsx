import React, { useState, useEffect } from 'react';
import { LogOut, Plus, Search, Shield, User, Filter, CheckSquare, BarChart3, Database } from 'lucide-react';
import { getTasks, saveTasks, initStorage, getUsers } from './utils/storage';
import AuthScreen from './components/AuthScreen';
import KanbanBoard from './components/KanbanBoard';
import TaskModal from './components/TaskModal';
import ReviewModal from './components/ReviewModal';

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = sessionStorage.getItem('kt_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [assigneeFilter, setAssigneeFilter] = useState('all');
  const [reporterFilter, setReporterFilter] = useState('all');
  
  // Modals state
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  // Initialize storage & tasks
  useEffect(() => {
    initStorage();
    setTasks(getTasks());
    setUsers(getUsers());
  }, [currentUser]);

  // Update localStorage when tasks change
  const updateTasks = (newTasks) => {
    setTasks(newTasks);
    saveTasks(newTasks);
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    sessionStorage.setItem('kt_current_user', JSON.stringify(user));
    setUsers(getUsers());
  };

  const handleLogout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem('kt_current_user');
  };

  // Task Operations
  const handleMoveTask = (taskId, targetStatus) => {
    const updated = tasks.map((t) => {
      if (t.id === taskId) {
        return { ...t, status: targetStatus };
      }
      return t;
    });
    updateTasks(updated);

    // If review modal is open for this task, update the selectedTask state too
    if (selectedTask && selectedTask.id === taskId) {
      setSelectedTask((prev) => ({ ...prev, status: targetStatus }));
    }
  };

  const handleSaveTask = (savedTask) => {
    const exists = tasks.some((t) => t.id === savedTask.id);
    let updated;
    if (exists) {
      // Edit task
      updated = tasks.map((t) => (t.id === savedTask.id ? savedTask : t));
    } else {
      // Create new task
      updated = [savedTask, ...tasks];
    }
    updateTasks(updated);
    setIsTaskModalOpen(false);
    setSelectedTask(null);
  };

  const handleDeleteTask = (taskId) => {
    const updated = tasks.filter((t) => t.id !== taskId);
    updateTasks(updated);
  };

  // Trigger modals
  const handleReviewTask = (task) => {
    setSelectedTask(task);
    setIsReviewModalOpen(true);
  };

  const handleEditTask = (task) => {
    setSelectedTask(task);
    setIsTaskModalOpen(true);
  };

  const handleAddNewTaskClick = () => {
    setSelectedTask(null);
    setIsTaskModalOpen(true);
  };

  // Filters logic
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    const matchesAssignee = assigneeFilter === 'all' || task.assignee === assigneeFilter;
    const matchesReporter = reporterFilter === 'all' || task.reporter === reporterFilter;
    return matchesSearch && matchesPriority && matchesAssignee && matchesReporter;
  });

  // Stats calculation
  const totalTasks = tasks.length;
  const todoCount = tasks.filter((t) => t.status === 'todo').length;
  const progressCount = tasks.filter((t) => t.status === 'in-progress').length;
  const completeCount = tasks.filter((t) => t.status === 'complete').length;

  if (!currentUser) {
    return <AuthScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div style={styles.appContainer} className="animate-fade-in">
      {/* Header bar */}
      <header style={styles.header} className="glass">
        <div style={styles.logoGroup}>
          <div style={styles.logoIcon}>
            <CheckSquare size={20} color="#ffffff" />
          </div>
          <div>
            <h1 style={styles.logoTitle}>KanbanTasker</h1>
            <p style={styles.logoSubtitle}>Project Workspace</p>
          </div>
        </div>

        {/* User stats indicator */}
        <div style={styles.statsSummary}>
          <div style={styles.statMiniItem}>
            <span style={{ ...styles.statMiniDot, backgroundColor: 'hsl(var(--color-todo))' }} />
            <span>To Do: {todoCount}</span>
          </div>
          <div style={styles.statMiniItem}>
            <span style={{ ...styles.statMiniDot, backgroundColor: 'hsl(var(--color-progress))' }} />
            <span>In Progress: {progressCount}</span>
          </div>
          <div style={styles.statMiniItem}>
            <span style={{ ...styles.statMiniDot, backgroundColor: 'hsl(var(--color-complete))' }} />
            <span>Completed: {completeCount}</span>
          </div>
        </div>

        {/* Profile and Logout */}
        <div style={styles.profileArea}>
          <div style={styles.userBadge} className="glass">
            {currentUser.role === 'admin' ? (
              <Shield size={14} style={{ color: 'hsl(var(--primary))' }} />
            ) : (
              <User size={14} style={{ color: '#38bdf8' }} />
            )}
            <span style={styles.username}>{currentUser.username}</span>
            <span
              style={{
                ...styles.roleLabel,
                backgroundColor: currentUser.role === 'admin' ? 'hsl(var(--primary) / 15%)' : 'rgba(56, 189, 248, 0.15)',
                color: currentUser.role === 'admin' ? 'hsl(var(--primary))' : '#38bdf8',
              }}
            >
              {currentUser.role}
            </span>
          </div>

          <button onClick={handleLogout} style={styles.logoutBtn} title="Sign Out">
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Workspace content */}
      <main style={styles.mainContent}>
        {/* Controls: Search, filter, Create button */}
        <div style={styles.controlsBar}>
          <div style={styles.filtersGroup}>
            <div style={styles.searchWrapper} className="glass">
              <Search size={16} style={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={styles.searchInput}
              />
            </div>

            <div style={styles.filterWrapper} className="glass">
              <Filter size={14} style={styles.filterIcon} />
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                style={styles.filterSelect}
              >
                <option value="all">All Priorities</option>
                <option value="high">High Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="low">Low Priority</option>
              </select>
            </div>

            <div style={styles.filterWrapper} className="glass">
              <User size={14} style={styles.filterIcon} />
              <select
                value={assigneeFilter}
                onChange={(e) => setAssigneeFilter(e.target.value)}
                style={styles.filterSelect}
              >
                <option value="all">All Assignees</option>
                <option value="">Unassigned</option>
                {users.map((u) => (
                  <option key={u.username} value={u.username}>
                    Assigned: {u.username}
                  </option>
                ))}
              </select>
            </div>

            <div style={styles.filterWrapper} className="glass">
              <User size={14} style={styles.filterIcon} />
              <select
                value={reporterFilter}
                onChange={(e) => setReporterFilter(e.target.value)}
                style={styles.filterSelect}
              >
                <option value="all">All Reporters</option>
                {users.map((u) => (
                  <option key={u.username} value={u.username}>
                    Reporter: {u.username}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {currentUser.role === 'admin' && (
            <button onClick={handleAddNewTaskClick} style={styles.createTaskBtn}>
              <Plus size={18} style={{ marginRight: '6px' }} />
              Create Task
            </button>
          )}
        </div>

        {/* Board */}
        <KanbanBoard
          tasks={filteredTasks}
          userRole={currentUser.role}
          onMoveTask={handleMoveTask}
          onReviewTask={handleReviewTask}
          onEditTask={handleEditTask}
          onDeleteTask={handleDeleteTask}
          onAddNewTaskClick={handleAddNewTaskClick}
        />
      </main>

      {/* Modals */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setSelectedTask(null);
        }}
        onSave={handleSaveTask}
        task={selectedTask}
        users={users}
        currentUser={currentUser}
      />

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => {
          setIsReviewModalOpen(false);
          setSelectedTask(null);
        }}
        task={selectedTask}
        userRole={currentUser.role}
        onStatusChange={handleMoveTask}
        onEdit={handleEditTask}
        onDelete={handleDeleteTask}
      />
    </div>
  );
}

const styles = {
  appContainer: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'hsl(var(--bg-base))',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 40px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    flexWrap: 'wrap',
    gap: '16px',
  },
  logoGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoIcon: {
    width: '38px',
    height: '38px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, #8b5cf6 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.2)',
  },
  logoTitle: {
    fontSize: '18px',
    fontWeight: '800',
    letterSpacing: '-0.3px',
    background: 'linear-gradient(135deg, #ffffff 40%, #c7d2fe 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  logoSubtitle: {
    fontSize: '11px',
    fontWeight: '600',
    color: 'hsl(var(--text-muted))',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  statsSummary: {
    display: 'flex',
    gap: '24px',
    flexWrap: 'wrap',
  },
  statMiniItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13px',
    fontWeight: '600',
    color: 'hsl(var(--text-secondary))',
  },
  statMiniDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
  },
  profileArea: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  userBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 14px',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    background: 'rgba(255, 255, 255, 0.02)',
  },
  username: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#ffffff',
  },
  roleLabel: {
    fontSize: '10px',
    fontWeight: '800',
    textTransform: 'uppercase',
    padding: '2px 6px',
    borderRadius: '4px',
    letterSpacing: '0.5px',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 14px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '600',
    color: 'hsl(var(--text-secondary))',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
    ':hover': {
      color: '#ffffff',
      background: 'rgba(239, 68, 68, 0.1)',
      borderColor: 'rgba(239, 68, 68, 0.2)',
    }
  },
  mainContent: {
    flexGrow: 1,
    padding: '40px',
    maxWidth: '1600px',
    width: '100%',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
  },
  controlsBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
  },
  filtersGroup: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    flex: 1,
    maxWidth: '600px',
  },
  searchWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    flex: 1,
    minWidth: '240px',
    borderRadius: '10px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    backgroundColor: 'rgba(15, 23, 42, 0.3)',
  },
  searchIcon: {
    position: 'absolute',
    left: 14,
    color: 'hsl(var(--text-muted))',
  },
  searchInput: {
    width: '100%',
    padding: '10px 14px 10px 42px',
    background: 'transparent',
    border: 'none',
    outline: 'none',
    fontSize: '14px',
    color: '#ffffff',
  },
  filterWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    borderRadius: '10px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    backgroundColor: 'rgba(15, 23, 42, 0.3)',
    paddingLeft: '14px',
  },
  filterIcon: {
    color: 'hsl(var(--text-muted))',
  },
  filterSelect: {
    padding: '10px 14px 10px 4px',
    background: 'transparent',
    border: 'none',
    outline: 'none',
    fontSize: '14px',
    color: 'hsl(var(--text-secondary))',
    cursor: 'pointer',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.6)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 14px center',
    backgroundSize: '12px',
    paddingRight: '36px',
  },
  createTaskBtn: {
    background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, #8b5cf6 100%)',
    color: '#ffffff',
    padding: '10px 20px',
    borderRadius: '10px',
    fontWeight: '600',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    boxShadow: '0 4px 15px rgba(99, 102, 241, 0.2)',
  },
};
