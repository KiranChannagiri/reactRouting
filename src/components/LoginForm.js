import React from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
export const LoginForm = ({ isLoggedin, setLoggedIn }) => {
  let navigation = useNavigate();
  let [visibility, setVisibilty] = useState(false);
  function visibilityHandler() {
    setVisibilty((prev) => {
      return !prev;
    });
  }
  function SignInHandler(event) {
    event.preventDefault();
    toast.success("Logged In");
    setLoggedIn(true);
    navigation("/Dashboard");
  }
  return (
    <div>
      {/* LoginForm */}
      <form action="">
        <div className="emaillf">
          <div>
            <label htmlFor="email">Email</label>
            <sup> *</sup>
          </div>
          <div className="lfemailinput">
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter email address"
            />
          </div>
        </div>
        <div className="passwordlf">
          <div>
            <label htmlFor="password">Password</label>
            <sup> *</sup>
          </div>
          <div className="lfpasswordinput">
            <input
              type={visibility ? "text" : "password"}
              name="password"
              id="password"
              placeholder="Enter password"
            />
            <span className="lfpasswordeye" onClick={visibilityHandler}>
              {visibility ? <FaRegEye /> : <FaRegEyeSlash />}
            </span>
          </div>
        </div>
        <p className="forgotp">Forgot password?</p>
        <button onClick={SignInHandler} className="signin">
          Sign in
        </button>
      </form>
    </div>
  );
};
