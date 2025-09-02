


import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { useState, useEffect, createContext } from "react";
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
        <div className="main-nav">
          <nav className="navbar">
            <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : "")}>
              Home
            </NavLink>
            <NavLink to="/login" className={({ isActive }) => (isActive ? "active-link" : "")}>
              Login
            </NavLink>
            {!user && (
              <NavLink to="/signup" className={({ isActive }) => (isActive ? "active-link" : "")}>
                Sign Up
              </NavLink>
            )}
            <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active-link" : "")}>
              Dashboard
            </NavLink>
          <div>
            <button onClick={()=>{setdarkmode(!darkmode)} }className="darkmode-btn" >{darkmode?"Light mode":"Darkmode"}</button>
            </div>

          </nav>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/dashboard" element={<DashboardPage />}>
            <Route path="weather" element={<Weather />} />
            <Route path="todo" element={<TodoList />} />
          </Route>
        </Routes>
      </Router>
    </MyContext.Provider>
  );
}

export default App;
