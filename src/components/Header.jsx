import React from "react";
import list from "../images/add.png";
const Header = () => {
  return (
    <>
      <div className="heading">
        <img className="icon" src={list} alt="" />
        <h1>To-Do List</h1>
      </div>
    </>
  );
};

export default Header;
