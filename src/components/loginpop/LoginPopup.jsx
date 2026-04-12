import { useContext, useState } from "react";
import React from "react";
import "./login.css";
import { assets } from "../../assets/frontend_assets/assets";
import axios from "axios";
import { StoreContext } from "../context/StoreContext";

const LoginPopup = ({ setshowLogin }) => {
  const {url, settoken} = useContext(StoreContext)
  const [currState, setcurrState] = useState("Login");
  const [data, setdata] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onchangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setdata((data) => ({ ...data, [name]: value }));
  };

  const onLogin = async (e) => {
    e.preventDefault()
    let newUrl = url
    if(currState==="Login") {
      newUrl+= "/api/user/login"
    }
    else {
      newUrl+= "/api/user/register"
    }

    const response = await axios.post(newUrl,data)
    if(response.data.success) {
      settoken(response.data.token)
      localStorage.setItem("token", response.data.token)
      console.log(response.data.token);
      setshowLogin(false)
    }
    else {
      alert(response.data.message)
    }
  }

  return (
    <div className="login-popup">
      <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img
            onClick={() => setshowLogin(false)}
            src={assets.cross_icon}
            alt=""
          />
        </div>
        <div className="login-popup-input">
          {currState === "Login" ? (
            <></>
          ) : (
            <input
            name="name"
              type="text"
              placeholder="Name"
              required
              onChange={onchangeHandler}
              value={data.name}
            />
          )}

          <input
            name="email"
            onChange={onchangeHandler}
            value={data.email}
            type="email"
            placeholder="Email"
            required
          />
          <input
            name="password"
            onChange={onchangeHandler}
            value={data.password}
            type="password"
            placeholder="Password"
            required
          />
        </div>
        <button type="submit">{currState === "Sign Up" ? "Create Account" : "Login"}</button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms of use & privacy policy.</p>
        </div>
        {currState === "Login" ? (
          <p>
            Create a new account?{" "}
            <span onClick={() => setcurrState("Sign Up")}>Click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setcurrState("Login")}>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;
