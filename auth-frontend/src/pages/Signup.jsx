import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await API.post("/auth/signup", { email, password });
      alert("Signup successful!");
      navigate("/");
    } catch (err) {
      alert(err.err || "Error");
    }
  };

  return (
  <div className="container">
    <div className="form">
      <h2>Signup</h2>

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

      <button className="button" onClick={handleSignup}>
        Signup
      </button>

      <p className="link">
        Already have an account?{" "}
        <span onClick={() => navigate("/")}>Login</span>
      </p>
    </div>
  </div>
);
}

export default Signup;