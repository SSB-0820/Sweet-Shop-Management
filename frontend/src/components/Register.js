import { useState } from "react";
import { registerUser } from "../services/authService";

function Register({ onSwitch }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        try {
            await registerUser({ name, email, password });
            alert("Registration successful. Please login.");
            onSwitch();
        } catch {
            setError("Registration failed");
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={submit}>
                <h2 className="auth-title">Register</h2>

                {error && <p style={{ color: "red" }}>{error}</p>}

                <input
                    className="auth-input"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    className="auth-input"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    className="auth-input"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit" className="auth-btn">
                    Register
                </button>

                <div className="auth-switch">
                    Already have an account?{" "}
                    <span className="auth-link" onClick={onSwitch}>
                        Login
                    </span>
                </div>
            </form>
        </div>
    );
}

export default Register;