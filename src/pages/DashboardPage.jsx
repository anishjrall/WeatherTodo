import { useStore } from "../Store";
import { useNavigate, Outlet, Link } from "react-router-dom";
import { useContext } from "react";
import { MyContext } from "../App";

export default function DashboardPage() {
  const user = useStore((state) => state.user);
  const logout = useStore((state) => state.logout);
  const navigate = useNavigate();
  const { todos } = useContext(MyContext);

  const handlelogout = () => {
    logout();
    navigate("/login");
    alert("Login to open dashboard");
  };

  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.done).length;

  return (
    <>
      <div className="dashboard-btns">
        <div className="logout">
          <h1>Dashboard Page</h1>
          {user && <button onClick={handlelogout}>Click to Logout</button>}
        </div>

        {!user && (
          <h2>
            <Link style={{ color: "aqua" }} to="/login">
              Login
            </Link>{" "}
            to see content
          </h2>
        )}
        <div className="dash-desc">
          {user && <p>Hello {user}</p>} 

        {user && (
          <nav >
            <Link to="weather">
              <button>Weather</button>
            </Link>{" "}
            |{" "}
            <Link to="todo">
              <button>Todo List</button>
            </Link>
          </nav>
        )}

        </div>
        
        {user && (
          <div
            className="dashboard-summary"
            style={{ display: "flex", gap: "15px", marginBottom: "20px" }}
          >
            <div style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px", minWidth: "100px", textAlign: "center" }}>
              <p>Total To-Dos</p>
              <h3>{totalTodos}</h3>
            </div>
            <div style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px", minWidth: "100px", textAlign: "center" }}>
              <p>Completed</p>
              <h3>{completedTodos}</h3>
            </div>
          </div>
        )}
      </div>

      <Outlet />
    </>
  );
}
