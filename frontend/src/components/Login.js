import { useState } from "react";
import { loginUser } from "../services/authService";

function Login({onSwitch, onLogin}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        try {
            const res = await loginUser({ email, password });
            localStorage.setItem("token", res.data.token);
            onLogin();
        } catch (err) {
            setError("Invalid credentials");
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={submit}>
                <h2 className="auth-title">Login</h2>

                {error && <p style={{ color: "red" }}>{error}</p>}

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
                    Login
                </button>

                <div className="auth-switch">
                    New here?{" "}
                    <span className="auth-link" onClick={onSwitch}>
                        Register
                    </span>
                </div>
            </form>
        </div>
    );
}

// const styles = {
//     container: {
//         height: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center"
//     },
//     card: {
//         background: "#fff",
//         padding: 30,
//         borderRadius: 10,
//         minWidth: 300,
//         border: "1px solid var(--border)"
//     },
//     title: {
//         marginBottom: 20,
//         color: "var(--brown)"
//     },
//     input: {
//         width: "100%",
//         padding: 10,
//         marginBottom: 12,
//         borderRadius: 6,
//         border: "1px solid var(--border)",
//         backgroundColor: "#fff"
//     },
//     button: {
//         width: "100%",
//         padding: "12px",
//         backgroundColor: "var(--accent)",
//         border: "none",
//         color: "#fff",
//         borderRadius: "6px",
//         cursor: "pointer",
//         fontSize: "16px",
//         marginTop: "10px"
//     },
//     error: {
//         color: "red",
//         fontSize: 14
//     }
// };

export default Login;