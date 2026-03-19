import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await API.post("/auth/login", { email, password });
      alert("Login successful!");
      navigate("/dashboard");
    } catch (err) {
      alert(e.err || "Error");
    }
  };

return (
  <div className="container">
    <div className="form">
      <h2>Login</h2>

      <input
        className="input"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="input"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="button" onClick={handleLogin}>
        Login
      </button>

       <p className="link"> Don't have an account?
        <span onClick={() => navigate("/signup")}>Signup</span>
      </p>
    </div>
  </div>
);
}

export default Login;