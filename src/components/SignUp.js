import React from "react";
import { Template } from "./Template";
export const SignUp = ({ isLogged, setLoggedIn }) => {
  return (
    <div>
      <Template
        title={"Create Your Mercedes-Benz Account"}
        desOne={
          "Highlights exclusivity and the sense of belonging to the brand"
        }
        desTwo={"Focuses on community and invites all users to Mercedes-Benz"}
        formtype="signUp"
        isLogged={isLogged}
        setLoggedIn={setLoggedIn}
      ></Template>
    </div>
  );
};
