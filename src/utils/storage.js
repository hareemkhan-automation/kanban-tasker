const INITIAL_USERS = [
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'user', password: 'user123', role: 'user' }
];

const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: 'Design Premium Glassmorphic Landing Page',
    description: 'Create high-fidelity mockups, define primary/secondary gradients, and set up modern typography layout tokens.',
    status: 'todo',
    priority: 'high',
    dueDate: '2026-07-15',
    assignee: 'admin',
    reporter: 'admin',
    createdAt: '2026-06-29'
  },
  {
    id: 'task-2',
    title: 'Implement Custom HTML5 Drag & Drop Board',
    description: 'Build native drag-and-drop support in React columns to avoid external library overhead and version mismatches.',
    status: 'in-progress',
    priority: 'medium',
    dueDate: '2026-07-08',
    assignee: 'user',
    reporter: 'admin',
    createdAt: '2026-06-30'
  },
  {
    id: 'task-3',
    title: 'Configure Project Base Boilerplate',
    description: 'Bootstrap React using Vite, clean up unused boilerplate codes, and configure custom styling variables.',
    status: 'complete',
    priority: 'low',
    dueDate: '2026-06-30',
    assignee: 'admin',
    reporter: 'user',
    createdAt: '2026-06-28'
  }
];

export const initStorage = () => {
  if (!localStorage.getItem('kt_users')) {
    localStorage.setItem('kt_users', JSON.stringify(INITIAL_USERS));
  }
  if (!localStorage.getItem('kt_tasks')) {
    localStorage.setItem('kt_tasks', JSON.stringify(INITIAL_TASKS));
  }
};

export const getUsers = () => {
  initStorage();
  return JSON.parse(localStorage.getItem('kt_users'));
};

export const saveUsers = (users) => {
  localStorage.setItem('kt_users', JSON.stringify(users));
};

export const getTasks = () => {
  initStorage();
  return JSON.parse(localStorage.getItem('kt_tasks'));
};

export const saveTasks = (tasks) => {
  localStorage.setItem('kt_tasks', JSON.stringify(tasks));
};
