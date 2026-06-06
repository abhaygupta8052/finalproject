import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_URL || "http://localhost:3002";

function SignUp() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", confirmPassword: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    if (!isLogin && form.password !== form.confirmPassword) {
      setMsg("Passwords do not match");
      return;
    }

    try {
      const endpoint = isLogin ? "/login" : "/register";
      const res = await axios.post(`${API}${endpoint}`, {
        email: form.email,
        password: form.password,
      });
      setMsg(res.data.message);
      if (isLogin) {
        setTimeout(() => navigate("/"), 1500);
      } else {
        setTimeout(() => setIsLogin(true), 1500);
      }
    } catch (err) {
      setMsg(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="container">
      <div className="row p-5 mt-5">
        <div className="col-6 offset-3">
          <div className="card shadow-sm p-4">
            <h2 className="text-center mb-4">{isLogin ? "Login" : "Create Account"}</h2>

            <ul className="nav nav-pills nav-justified mb-4">
              <li className="nav-item">
                <button
                  className={`nav-link ${!isLogin ? "active" : ""}`}
                  onClick={() => setIsLogin(false)}
                >
                  Sign Up
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link ${isLogin ? "active" : ""}`}
                  onClick={() => setIsLogin(true)}
                >
                  Login
                </button>
              </li>
            </ul>

            {msg && (
              <div className={`alert ${msg.includes("successful") || msg.includes("registered") ? "alert-success" : "alert-danger"}`}>
                {msg}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              {!isLogin && (
                <div className="mb-3">
                  <label className="form-label">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    className="form-control"
                    placeholder="Confirm password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              <button type="submit" className="btn btn-primary w-100 mb-3">
                {isLogin ? "Login" : "Sign Up"}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  className="btn btn-link text-decoration-none"
                  onClick={() => setIsLogin(!isLogin)}
                >
                  {isLogin
                    ? "Don't have an account? Sign Up"
                    : "Already have an account? Login"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
