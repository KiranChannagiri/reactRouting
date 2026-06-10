import React from "react";
import { NavLink } from "react-router-dom";
import { toast } from "react-hot-toast";
export const LoginBtn = () => {
  return (
    <div>
      <NavLink to="/login">Login</NavLink>
    </div>
  );
};
