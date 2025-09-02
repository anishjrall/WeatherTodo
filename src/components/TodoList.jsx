import { useContext, useState } from "react";
import { MyContext } from "../App";

export default function TodoList() {
  const { todos, setTodos } = useContext(MyContext);
  const [todo, setTodo] = useState("");
  const [filter, setFilter] = useState("all");

  const handleTodo = () => {
    if (!todo.trim()) return alert("Please enter a todo");
    setTodos([...todos, { text: todo, done: false }]);
    setTodo("");
  };

  const deleteTodo = (index) => setTodos(todos.filter((_, i) => i !== index));
  const marked = (index) =>
    setTodos(todos.map((item, i) => (i === index ? { ...item, done: !item.done } : item)));

  const filteredTodos = todos.filter(item => {
    if (filter === "all") return true;
    if (filter === "pending") return !item.done;
    if (filter === "completed") return item.done;
  });

  return (
    <div
      className="main-todo"
      
    >
      <div className="top">
        <h1>Todo App</h1>
        
      </div>

      <div className="addtodo">
        <input
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleTodo()}
          placeholder="Enter a Todo"
        />
        <button onClick={handleTodo}>Add</button>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("pending")}>Not completed</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <div className="todos">
        <ul style={{ width: "650px" }}>
          {filteredTodos.map((item, index) => (
            <li key={index}>
              <span style={{ textDecoration: item.done ? "line-through" : "none", width: "550px" }}>
                {index + 1}. {item.text}
              </span>
              <button onClick={() => deleteTodo(index)}>Delete</button>
              <button onClick={() => marked(index)}>{item.done ? "Undo" : "Complete"}</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
