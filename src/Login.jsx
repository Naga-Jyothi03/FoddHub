import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "./userSlice"; 
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import apiurl from "./Config";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await apiurl.post("/api/v1/products/login", {
        email,
        password,
      });

      if (res.data.status) {
        // Save user & token
        dispatch(setUser(res.data.user));
        localStorage.setItem("token", res.data.token);

        alert("Login Successful");

        // Redirect to homepage
        navigate("/");
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Server Error, Try Again");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px" }}>
      <h2 className="text-center">Login</h2>

      <form onSubmit={handleLogin}>
        {/* Email */}
        <div style={{ marginBottom: "10px" }}>
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: "10px" }}>
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Login Button */}
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          Login
        </button>
      </form>

      {/* Register Link */}
      <p style={{ textAlign: "center", marginTop: "15px" }}>
        New User?{" "}
        <Link to="/register" style={{ color: "blue", textDecoration: "underline" }}>
          Register Here
        </Link>
      </p>
    </div>
  );
}
