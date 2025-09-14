import React, { useState } from "react";

/**
 * App Component - Main Todo Application
 * Features:
 *  - Add, edit, delete todo items
 *  - Mark todo as completed
 *  - Set priority (High, Medium, Low)
 *  - Set due time for each task
 */
export function App() {
  // State to store all todo items
  const [todos, setTodos] = useState([]);

  // State to store current input text
  const [input, setInput] = useState("");

  // State to store selected due time for new todo
  const [time, setTime] = useState("");

  // State to store selected priority for new todo
  const [priority, setPriority] = useState("Medium");

  // States to manage editing of an existing todo
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const [editTime, setEditTime] = useState("");
  const [editPriority, setEditPriority] = useState("Medium");

  /**
   * addTodo - Adds a new todo item to the list
   * Prevents adding empty tasks
   * Resets input fields after adding
   */
  const addTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setTodos([
      ...todos,
      { text: input, completed: false, time: time, priority: priority },
    ]);

    // Reset input fields
    setInput("");
    setTime("");
    setPriority("Medium");
  };

  /**
   * toggleComplete - Toggles the completed status of a todo item
   * @param {number} index - Index of the todo in the list
   */
  const toggleComplete = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  /**
   * deleteTodo - Deletes a todo item from the list
   * @param {number} index - Index of the todo in the list
   */
  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  /**
   * startEditing - Initializes editing mode for a todo item
   * Fills input fields with the existing values
   * @param {number} index - Index of the todo to edit
   */
  const startEditing = (index) => {
    setEditingIndex(index);
    setEditText(todos[index].text);
    setEditTime(todos[index].time || "");
    setEditPriority(todos[index].priority || "Medium");
  };

  /**
   * editTodo - Saves the edited todo item
   * @param {number} index - Index of the todo being edited
   * @param {string} text - Edited task text
   * @param {string} time - Edited due time
   * @param {string} priority - Edited priority
   */
  const editTodo = (index, text, time, priority) => {
    const newTodos = [...todos];
    newTodos[index] = { ...newTodos[index], text, time, priority };
    setTodos(newTodos);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-500 to-indigo-600 flex items-center justify-center p-4">
      {/* Main container for the todo app */}
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          My To-Do List
        </h1>

        {/* Form for adding new todo */}
        <form onSubmit={addTodo} className="flex flex-col gap-2 mb-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new task..."
            className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full"
          />

          {/* Time and priority input fields */}
          <div className="flex gap-2 flex-wrap">
            <input
              type="datetime-local"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 flex-1 min-w-[140px]"
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <button
              type="submit"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
            >
              Add
            </button>
          </div>
        </form>

        {/* Todo List */}
        <ul className="space-y-2">
          {todos.map((todo, index) => (
            <li
              key={index}
              className="flex flex-col sm:flex-row sm:items-center justify-between bg-gray-100 p-3 rounded-lg shadow-sm flex-wrap"
            >
              {editingIndex === index ? (
                // Edit mode
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full flex-wrap">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                  <input
                    type="datetime-local"
                    value={editTime}
                    onChange={(e) => setEditTime(e.target.value)}
                    className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                  <select
                    value={editPriority}
                    onChange={(e) => setEditPriority(e.target.value)}
                    className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                  <div className="flex gap-2 mt-2 sm:mt-0 flex-wrap">
                    <button
                      onClick={() => {
                        editTodo(index, editText, editTime, editPriority);
                        setEditingIndex(null);
                      }}
                      className="text-green-600 hover:text-green-800 font-semibold"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingIndex(null)}
                      className="text-gray-500 hover:text-gray-700 font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                // Display mode
                <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full flex-wrap">
                  <div
                    onClick={() => toggleComplete(index)}
                    className={`flex-1 cursor-pointer break-words`}
                  >
                    <p
                      className={`font-medium ${
                        todo.completed ? "line-through text-gray-400" : ""
                      }`}
                    >
                      {todo.text}
                    </p>
                    <p className="text-sm text-gray-500">
                      {todo.time && `Due: ${new Date(todo.time).toLocaleString()}`}{" "}
                      | Priority: {todo.priority}
                    </p>
                  </div>
                  <div className="flex gap-2 mt-2 sm:mt-0 flex-wrap">
                    <button
                      onClick={() => startEditing(index)}
                      className="text-blue-600 hover:text-blue-800 font-semibold"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTodo(index)}
                      className="text-red-500 hover:text-red-700 font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Message for empty list */}
        {todos.length === 0 && (
          <p className="text-center text-gray-500 mt-4">No tasks yet</p>
        )}
      </div>
    </div>
  );
}
