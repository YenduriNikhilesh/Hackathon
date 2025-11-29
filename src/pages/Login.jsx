import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authApi } from "../utils/storageApi";

export default function Login() {
  const nav = useNavigate();
  const [isRegister, setIsRegister] = useState(false);

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();

    try {
      if (isRegister) {
        if (!name || !email || !password) {
          alert("All fields required");
          return;
        }
        authApi.register({ name, email, password });
      } else {
        if (!email || !password) {
          alert("Enter email & password");
          return;
        }
        authApi.login({ email, password });
      }

      nav("/");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="login-wrapper">
      <form className="login-box" onSubmit={submit}>
        <h2>{isRegister ? "Create Account" : "Login"}</h2>

        {isRegister && (
          <input
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          {isRegister ? "Register" : "Login"}
        </button>

        <p style={{ marginTop: 12, fontSize: 14, color: "#555" }}>
          {isRegister ? (
            <>
              Already have an account?{" "}
              <span
                style={{ color: "#5a67d8", cursor: "pointer" }}
                onClick={() => setIsRegister(false)}
              >
                Login
              </span>
            </>
          ) : (
            <>
              New user?{" "}
              <span
                style={{ color: "#5a67d8", cursor: "pointer" }}
                onClick={() => setIsRegister(true)}
              >
                Register
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
}
