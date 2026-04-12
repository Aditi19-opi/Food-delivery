import React from "react";
import "./footer.css";
import { assets } from "../../assets/frontend_assets/assets";

const Footerd = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus
            sint iure impedit asperiores modi fugiat deleniti odio ipsa, cumque
            inventore quis, quaerat praesentium eaque recusandae maiores ipsum.
            Laudantium, maxime quam.
          </p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+21-232-4678-876</li>
                <li>contact@tomato.com</li>
            </ul>
        </div>
      </div>
        <hr/>
        <p className="footer-copyright">Copyright 2024 ©️ tomato.com  All Right Reserved</p>
    </div>
  );
};

export default Footerd;
