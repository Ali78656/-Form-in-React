import React, { useState } from "react";
import "./LoginSignup.css";

import user_icon from "../Assests/user.png";
import email_icon from "../Assests/email.png";
import password_icon from "../Assests/password.png";

const LoginSignup = () => {
  const [action, setAction] = useState("Sign-Up");

  return (
    <div className="container">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
        <div className="inputs">
          {action === "Log-In" ? (
            <div></div>
          ) : (
            <div className="input">
              <img src={user_icon} alt="user_icon" width={30} />
              <input type="text" placeholder="Username" />
            </div>
          )}

          <div className="input">
            <img src={email_icon} alt="user_icon" width={30} />
            <input type="email" placeholder="E-mail" />
          </div>
          <div className="input">
            <img src={password_icon} alt="user_icon" width={30} />
            <input type="password" placeholder="Password" />
          </div>
        </div>
      </div>
      {action === "Sign-Up" ? (
        <div></div>
      ) : (
        <div className="forgot">
          Lost password? <span>Click Here</span>
        </div>
      )}

      <div className="submit-container">
        <div
          className={action === "Log-In" ? "submit gray" : "submit"}
          onClick={() => {
            setAction("Sign-Up");
          }}
        >
          Sign-Up
        </div>
        <div
          className={action === "Sign-Up" ? "submit gray" : "submit"}
          onClick={() => {
            setAction("Log-In");
          }}
        >
          Log-In
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
