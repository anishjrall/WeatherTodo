import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { MyContext } from "../App";
import { useStore } from "../Store";
import { toast } from "react-toastify";

export default function Navbar() {
  const { darkmode, setdarkmode } = useContext(MyContext);
  const user = useStore((state) => state.user);

  const handleDarkMode = () => {
    setdarkmode(!darkmode);
    const newMode = !darkmode;
    toast.success(
      `${newMode ? "Dark Mode set successfully" : "Light Mode set successfully"}`
    );
  };

  return (
    <div className="main-nav">

    
    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : "")}>
        Home
      </NavLink>

      {!user && (
        <>
          <NavLink to="/login" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Login
          </NavLink>
          <NavLink to="/signup" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Sign Up
          </NavLink>
        </>
      )}

      <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active-link" : "")}>
        Dashboard
      </NavLink>

      <button onClick={handleDarkMode} className="darkmode-btn">
        {darkmode ? "Light Mode" : "Dark Mode"}
      </button>
    </nav>
    </div>
  );
}
