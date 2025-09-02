import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Your App!</h1>
      <p>Check out your Dashboard or add some To-Dos</p>

      <div className="home-btns" style={{ marginTop: "30px" }}>
        <button onClick={() => navigate("/dashboard")}>Weather</button>
        <button onClick={() => navigate("/dashboard")}>To-Do List</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <p>Toggle Dark Mode from the navbar above!</p>
      </div>
    </div>
  );
}
