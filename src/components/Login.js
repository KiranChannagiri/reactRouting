import React from "react";
import { Template } from "./Template";
export const Login = ({ isLoggedin, setLoggedIn }) => {
  return (
    <div>
      {/* login */}
      <Template
        title={"Welcome Back to Mercedes-Benz"}
        desOne={"Luxury & Minimalistic Design"}
        desTwo={"Sporty & Dynamic Design"}
        formtype="signin"
        isLoggedin={isLoggedin}
        setLoggedIn={setLoggedIn}
      ></Template>
    </div>
  );
};
