import React from "react";
import homeMercedes from "../homeMercedes.jfif";
export const Home = () => {
  return (
    <div className="Home">
      <div className="homeFlexbox">
        <h1> Mercedes Benz The Best or Nothing </h1>
        <img src={homeMercedes} alt="image" className="mercedesHomeImg" />
      </div>
    </div>
  );
};
