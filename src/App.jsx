import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect, createContext } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar"; // Navbar component
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import Home from "./pages/Home";
import Weather from "./components/Weather";
import TodoList from "./components/TodoList";
import "./App.css";
import { useStore } from "./Store";

export const MyContext = createContext();

function App() {
  const user = useStore((state) => state.user);

  const [darkmode, setdarkmode] = useState(() => {
    const saved = localStorage.getItem("darkmode");
    return saved ? JSON.parse(saved) : false;
  });

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("darkmode", JSON.stringify(darkmode));
    document.body.style.backgroundColor = darkmode ? "black" : "white";
    document.body.style.color = darkmode ? "white" : "black";
  }, [darkmode]);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <MyContext.Provider value={{ darkmode, setdarkmode, todos, setTodos }}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/dashboard" element={<DashboardPage />}>
            <Route path="weather" element={<Weather />} />
            <Route path="todo" element={<TodoList />} />
          </Route>
        </Routes>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          closeOnClick
          rtl={false}
          theme={darkmode ? "dark" : "light"}
        />
      </Router>
    </MyContext.Provider>
  );
}

export default App;
