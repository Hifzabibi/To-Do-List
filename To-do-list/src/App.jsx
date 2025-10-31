import React, { useState } from "react";
import "./App.css";

function App() {
  //****State variables*****//
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  //*****Add or update task****//
  const handleAddTask = () => {
    if (task.trim() === "") return;

    if (editingIndex !== null) {
      const updatedTodos = todos.map((item, index) =>
        index === editingIndex ? { ...item, text: task } : item
      );
      setTodos(updatedTodos);
      setEditingIndex(null);
    } else {
      setTodos([...todos, { text: task, completed: false }]);
    }
    setTask("");
  };

  //*****Delete task******//
  const handleDelete = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  //*****Toggle complete******//
  const handleComplete = (index) => {
    const newTodos = todos.map((item, i) =>
      i === index ? { ...item, completed: !item.completed } : item
    );
    setTodos(newTodos);
  };

  //***** */ Edit task*****//
  const handleEdit = (index) => {
    setTask(todos[index].text);
    setEditingIndex(index);
  };

  return (
    <div className="todo-container">
      <h1>My To-Do List</h1>

      {/*Input area */}
      <div className="input-area">
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAddTask}>
          {editingIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      {/*Task list */}
      <ul>
        {todos.map((item, index) => (
          <li key={index} className={item.completed ? "completed" : ""}>
            <span onClick={() => handleComplete(index)}>{item.text}</span>
            <div className="btns">
              <button className="edit" onClick={() => handleEdit(index)}>
                ✏️
              </button>
              <button className="delete" onClick={() => handleDelete(index)}>
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p className="empty-text">No tasks yet! Add something ✨</p>
      )}
    </div>
  );
}

export default App;
