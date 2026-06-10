import React from "react";
import { NavLink } from "react-router-dom";
import { toast } from "react-hot-toast";
export const LogOutBtn = (props) => {
  let isLoggedin = props.isLoggedin;
  let setLoggedIn = props.setLoggedIn;
  function loggedOut() {
    setLoggedIn(false);
    toast.success("Logged out successfull");
  }
  return (
    <div>
      <NavLink to="/" onClick={loggedOut}>
        LogOut
      </NavLink>
    </div>
  );
};
