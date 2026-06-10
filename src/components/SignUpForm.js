import React from "react";
import { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
export const SignUpForm = ({ isLoggedin, setLoggedIn }) => {
  let navigation = useNavigate();
  let [visibility, setVisibilty] = useState(false);
  let [VisibilityTwo, setVisibilityTwo] = useState(false);
  function visibilityHandler() {
    setVisibilty((prev) => {
      return !prev;
    });
  }
  function VisibilityTwoHandler() {
    setVisibilityTwo((prev) => {
      return !prev;
    });
  }
  function SubmitHandler(event) {
    event.preventDefault();
    toast.success("Account Created Successfully");
    setLoggedIn(true);
    navigation("/Dashboard");
  }
  return (
    <div>
      <form action="" onSubmit={SubmitHandler} className="formsp">
        <div className="sfname">
          <div className="fname">
            <label htmlFor="fname">
              First Name<sup>*</sup>
            </label>
            <br />
            <input type="text" placeholder="Enter first name" id="fname" />
          </div>
          <div className="lname">
            <label htmlFor="lname">
              Last Name<sup>*</sup>
            </label>
            <br />
            <input type="text" placeholder="Enter last name" id="lname" />
          </div>
        </div>
        <div className="sfemail">
          <label htmlFor="email">Email</label>
          <sup> *</sup>
          <br />
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter email address"
          />
        </div>
        <div className="sfpassword">
          <div className="crtp">
            <label htmlFor="">Create Password</label>
            <br />
            <input
              type={visibility ? "text" : "password"}
              name="Createp"
              id="Createp"
              placeholder="Enter Password"
            />
            <span onClick={visibilityHandler}>
              {visibility ? <FaRegEye /> : <FaRegEyeSlash />}
            </span>
          </div>
          <div className="confp">
            <label htmlFor="Confirmp">Confirm Password</label>
            <br />
            <input
              type={VisibilityTwo ? "text" : "password"}
              name="Confirmp"
              id="Confirmp"
              placeholder="Confirm Password"
            />
            <span onClick={VisibilityTwoHandler}>
              {VisibilityTwo ? <FaRegEye /> : <FaRegEyeSlash />}
            </span>
          </div>
        </div>
        <button className="signin crtacc">Create Account</button>
      </form>
    </div>
  );
};
