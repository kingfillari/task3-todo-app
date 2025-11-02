import React from 'react';
import TodoItem from './TodoItem';
import '../styles/TodoList.css';

const TodoList = ({ todos, onDelete, onToggle, onEdit }) => {
  if (todos.length === 0) {
    return (
      <div className="todo-list empty">
        <div className="empty-state">
          <p>🎉 No tasks found!</p>
          <p>Add a new task or try changing the filter.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default TodoList;