import { useContext, useState } from "react";
import { MyContext } from "../App";
import { toast } from "react-toastify";

export default function TodoList() {
  const { todos, setTodos } = useContext(MyContext);
  const [todo, setTodo] = useState("");
  const [filter, setFilter] = useState("all");

  const handleTodo = () => {
    if (!todo.trim()) return toast.error("Please enter a todo");
    setTodos([...todos, { text: todo.trim(), done: false }]);
    setTodo("");
    toast.success("Todo added successfully!");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
    toast.info("Todo deleted!");
  };

  const toggleTodo = (index) => {
    setTodos(
      todos.map((item, i) =>
        i === index ? { ...item, done: !item.done } : item
      )
    );
    toast.success("Todo updated!");
  };

  const filteredTodos = todos.filter((item) => {
    if (filter === "all") return true;
    if (filter === "pending") return !item.done;
    if (filter === "completed") return item.done;
  });

  return (
    <div className="main-todo">
      <div className="top">
        <h1>Todo App</h1>
      </div>

      <div className="addtodo">
        <input
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleTodo()}
          placeholder="Enter a todo"
        />
        <button onClick={handleTodo}>Add</button>
      </div>

      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("pending")}>Not Completed</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <ul className="todos-list">
        {filteredTodos.length === 0 && <p>No todos to show.</p>}
        {filteredTodos.map((item, index) => (
          <li key={index} className="todo-item">
            <span
              style={{
                textDecoration: item.done ? "line-through" : "none",
                flex: 1,
              }}
            >
              {index + 1}. {item.text}
            </span>
            <button onClick={() => toggleTodo(index)}>
              {item.done ? "Undo" : "Complete"}
            </button>
            <button onClick={() => deleteTodo(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
