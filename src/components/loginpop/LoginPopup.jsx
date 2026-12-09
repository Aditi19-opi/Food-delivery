import { useContext, useEffect, useState } from "react";
import React from "react";
import "./login.css";
import axios from "axios";
import { StoreContext } from "../context/StoreContext";
import { FiX, FiMail, FiLock, FiUser, FiEye, FiEyeOff } from "react-icons/fi";

const LoginPopup = ({ setshowLogin }) => {
  const { url, settoken } = useContext(StoreContext);
  const [currState, setcurrState] = useState("Login");
  const [showPassword, setShowPassword] = useState(false);
  const [data, setdata] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setshowLogin(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setshowLogin]);

  const onchangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setdata((data) => ({ ...data, [name]: value }));
  };

  const onLogin = async (e) => {
    e.preventDefault();
    let newUrl = url;
    if (currState === "Login") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/user/register";
    }

    const response = await axios.post(newUrl, data);
    if (response.data.success) {
      settoken(response.data.token);
      localStorage.setItem("token", response.data.token);
      setshowLogin(false);
    } else {
      alert(response.data.message);
    }
  };

  return (
    <div
      className="login-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setshowLogin(false);
      }}
    >
      <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-popup-title">
          <div>
            <span className="login-eyebrow">Tomato Account</span>
            <h2 id="auth-modal-title">
              {currState === "Login" ? "Welcome back" : "Create your account"}
            </h2>
          </div>
          <button
            type="button"
            className="login-close-btn"
            onClick={() => setshowLogin(false)}
            aria-label="Close authentication modal"
          >
            <FiX />
          </button>
        </div>

        <div className="login-mode-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={currState === "Login"}
            className={currState === "Login" ? "active" : ""}
            onClick={() => setcurrState("Login")}
          >
            Login
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={currState === "Sign Up"}
            className={currState === "Sign Up" ? "active" : ""}
            onClick={() => setcurrState("Sign Up")}
          >
            Sign Up
          </button>
        </div>

        <div className="login-popup-input">
          {currState !== "Login" && (
            <label className="auth-field">
              <span>Full Name</span>
              <div className="auth-input-wrap">
                <FiUser className="auth-input-icon" />
                <input
                  name="name"
                  type="text"
                  placeholder="Alex Morgan"
                  required
                  onChange={onchangeHandler}
                  value={data.name}
                />
              </div>
            </label>
          )}

          <label className="auth-field">
            <span>Email Address</span>
            <div className="auth-input-wrap">
              <FiMail className="auth-input-icon" />
              <input
                name="email"
                onChange={onchangeHandler}
                value={data.email}
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
          </label>

          <label className="auth-field">
            <span>Password</span>
            <div className="auth-input-wrap">
              <FiLock className="auth-input-icon" />
              <input
                name="password"
                onChange={onchangeHandler}
                value={data.password}
                type={showPassword ? "text" : "password"}
                placeholder={currState === "Sign Up" ? "Minimum 8 characters" : "Enter password"}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </label>
        </div>

        <button type="submit" className="login-submit-btn">
          {currState === "Sign Up" ? "Create Account" : "Sign In"}
        </button>

        <label className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms of use &amp; privacy policy.</p>
        </label>

        <p className="login-switch-text">
          {currState === "Login" ? (
            <>
              New to Tomato?{" "}
              <span onClick={() => setcurrState("Sign Up")}>Create an account</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={() => setcurrState("Login")}>Login here</span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default LoginPopup;
