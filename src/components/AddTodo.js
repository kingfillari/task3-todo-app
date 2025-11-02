import React, { useState } from 'react';

const AddTodo = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div className="add-todo-section">
      <form onSubmit={handleSubmit} className="add-todo-form">
        <div className="input-group">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="What needs to be done?"
            className="todo-input"
            maxLength="200"
          />
          <button type="submit" className="add-btn" disabled={!text.trim()}>
            Add Task
          </button>
        </div>
        {text.length > 180 && (
          <div className="character-count">
            {text.length}/200 characters
          </div>
        )}
      </form>
    </div>
  );
};

export default AddTodo;