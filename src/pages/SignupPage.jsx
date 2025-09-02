import { useStore } from "../Store";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const user = useStore((state) => state.user);
    const signup = useStore((state) => state.signup);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!username || !password) {
            alert("Enter all the fields");
            return;
        }   
             if (password.length<6) {
            alert("Password length should be greater than 6")
            return
        }
        const ok = signup({ username, password });
        if (ok) navigate("/login"); // after signup go to login page
    };

    return (
        <div className="signup">
            {!user && (
                <form onSubmit={handleSubmit}>
                    <label htmlFor="username">Enter a username</label>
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
                    <button type="submit">Sign up</button>
                </form>
            )}
        </div>
    );
}
