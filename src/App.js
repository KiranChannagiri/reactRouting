import "./App.css";
import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import { Login } from "./components/Login";
import { SignUp } from "./components/SignUp";
import { Home } from "./components/Home";
import { Dashboard } from "./components/Dashboard";
import { Navbar } from "./components/Navbar";
import { useState } from "react";
function App() {
  let [isLoggedin, setLoggedIn] = useState(false);
  return (
    <div className="App">
      <Navbar isLoggedin={isLoggedin} setLoggedIn={setLoggedIn}></Navbar>
        <Routes>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/login" element={<Login isLoggedin={isLoggedin} setLoggedIn={setLoggedIn}></Login>}></Route>
          <Route path="/Dashboard" element={<Dashboard></Dashboard>}></Route>
          <Route path="/Signup" element={<SignUp isLoggedin={isLoggedin} setLoggedIn={setLoggedIn}></SignUp>}></Route>
        </Routes>
  
    </div>
  );
}

export default App;
