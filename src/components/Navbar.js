import React from "react";
import { NavLink } from "react-router-dom";
import { LoginBtn } from "./LoginBtn";
import { SignUpBtn } from "./SignUpBtn";
import { LogOutBtn } from "./LogOutBtn";
import { DashBoardBtn } from "./DashBoardBtn";
import "../index.css";
export const Navbar = ({ setLoggedIn, isLoggedin }) => {
  return (
    <div className="navBar">
      <div className="navImgFlexbox">
        <NavLink to="/">
          <img
            src="../../images/logoMercedes.png"
            alt="image"
            width={70}
            height={70}
          />
        </NavLink>
        <h1 style={{ color: "white" }}>Mercedes-Benz</h1>
      </div>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/">About</NavLink>
        <NavLink to="/">Conatct</NavLink>
      </nav>
      <nav className="switchbtn">
        {isLoggedin ? <LogOutBtn></LogOutBtn> : <LoginBtn></LoginBtn>}
        {isLoggedin ? <DashBoardBtn></DashBoardBtn> : <SignUpBtn></SignUpBtn>}
      </nav>
    </div>
  );
};
