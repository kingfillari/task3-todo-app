// LocalStorage utility functions

const TODOS_STORAGE_KEY = 'sailket-todos';

// Load todos from localStorage
export const loadTodos = () => {
  try {
    const todos = localStorage.getItem(TODOS_STORAGE_KEY);
    return todos ? JSON.parse(todos) : null;
  } catch (error) {
    console.error('Error loading todos from localStorage:', error);
    return null;
  }
};

// Save todos to localStorage
export const saveTodos = (todos) => {
  try {
    localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Error saving todos to localStorage:', error);
  }
};

// Clear all todos from localStorage
export const clearTodos = () => {
  try {
    localStorage.removeItem(TODOS_STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing todos from localStorage:', error);
  }
};

// Get storage statistics
export const getStorageStats = () => {
  try {
    const todos = loadTodos() || [];
    return {
      total: todos.length,
      completed: todos.filter(todo => todo.completed).length,
      active: todos.filter(todo => !todo.completed).length
    };
  } catch (error) {
    console.error('Error getting storage stats:', error);
    return { total: 0, completed: 0, active: 0 };
  }
};