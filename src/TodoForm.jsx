import { useState } from "react";
import PropTypes from 'prop-types';

function TodoForm({ addTodo }) {
  const [input, setInput] = useState("");
  
  function handleSubmit(e) {
    e.preventDefault();
    if (input.trim() === "") {
      alert("Please enter a task!");
      return;
    }
    addTodo(input.trim());
    setInput(""); // clear input
  }
  
  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder="Enter a task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="todo-input"
      />
      <button type="submit" className="btn btn-add">
        Add Todo
      </button>
    </form>
  );
}

TodoForm.propTypes = {
  addTodo: PropTypes.func.isRequired,
};

export default TodoForm;
