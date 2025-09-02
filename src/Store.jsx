import { create } from "zustand";

const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
const savedUser = JSON.parse(localStorage.getItem("user")) || null;

export const useStore = create((set, get) => ({
  user: savedUser,
  users: savedUsers,
  darkmode: false,
  
  signup: (newUser) => {
    const { users } = get();
    const exists = users.find((u) => u.username === newUser.username);
    if (exists) {
      alert("Username already exists! \n Type a diffferent username");
      return false;
    }
    const updatedUsers = [...users, newUser];
    set({ users: updatedUsers });
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    alert("Signup successful! Please login.");
    return true;
  },

  login: (username, password) => {
    const { users } = get();
    const found = users.find(
      (u) => u.username === username && u.password === password
    );
    if (!found) {
      alert("Invalid username or password");
      return false;
    }
    set({ user: username });
    localStorage.setItem("user", JSON.stringify(username));
    return true;
  },

  logout: () => {
    set({ user: null });
    localStorage.removeItem("user");
  },
}));

