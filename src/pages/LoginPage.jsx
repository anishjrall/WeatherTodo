import { useStore } from "../Store";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
export default function LoginPage() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const user = useStore((state) => state.user);
    const login = useStore((state) => state.login);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!username || !password) {
            toast.error("Enter all the fields");
            return;
        }
        const ok = login(username, password);
        if (ok) navigate("/dashboard");
    };

    return (
        <div className="signup">
            {!user && (
                <form onSubmit={handleSubmit}>
                    <label htmlFor="username">Enter Your Username</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <br />
                    <label htmlFor="password">Enter Your Password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <br />
                    <button type="submit">Login</button>
                </form>
            )}

            {user && <p>Currently logged in as: {user}</p>}
        </div>
    );
}
