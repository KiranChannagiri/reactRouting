import React from "react";
import { LoginForm } from "./LoginForm";
import { SignUpForm } from "./SignUpForm";
import { FcGoogle } from "react-icons/fc";
//project completed
export const Template = ({
  title,
  desOne,
  desTwo,
  formtype,
  setLoggedIn,
  isLoggedin,
}) => {
  return (
    <div className="loginFormFlexBox">
      <div className="leftdiv">
        <h2 className="title">{title}</h2>
        <div>
          <p className="desOne">{desOne}</p>
          <p className="desTwo">{desTwo}</p>
        </div>
        {formtype === "signin" ? (
          <LoginForm
            isLoggedin={isLoggedin}
            setLoggedIn={setLoggedIn}
          ></LoginForm>
        ) : (
          <SignUpForm
            isLoggedin={isLoggedin}
            setLoggedIn={setLoggedIn}
          ></SignUpForm>
        )}
        <div className="underlinefb">
          <div className="leftline"></div>
          <p>OR</p>
          <div className="rightline"></div>
        </div>
        <button className="lging"><FcGoogle className="fcgoogle"/>Sign Up With Google</button>
      </div>
      <div className="loginFormimg">
        <img src="../../images/amgGt.jfif" alt="" />
      </div>
    </div>
  );
};
