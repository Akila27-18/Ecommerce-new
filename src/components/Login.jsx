import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import useForm from "../hooks/useForm";
import "../App.css";

export default function Login() {
  const { login } = useContext(AuthContext);
  const { values, handleChange } = useForm({ username: "", password: "" });

  const handleLogin = () => {
    login(values.username, "student");
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <input
        type="text"
        name="username"
        placeholder="Username"
        value={values.username}
        onChange={handleChange}
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={values.password}
        onChange={handleChange}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
